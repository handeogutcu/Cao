import { getEventById as getMockEventById } from '@/data/mockEvents';
import { getTicketById as getMockTicketById, getTicketsByGuest } from '@/data/mockTickets';
import { isSupabaseConfigured } from '@/services/mockMode';
import { mapDbTicketToMockTicket } from '@/services/mappers/dbMappers';
import {
  getMockEventsState,
  getMockTicketsState,
  setMockTicketsState,
} from '@/services/mockState';
import { getSupabaseClient, mapSupabaseError } from '@/services/supabase';
import type { DbTicket } from '@/types/database';
import { ScanResult, TicketStatus } from '@/types/enums';
import type { MockTicket, QrPayload } from '@/types/models';
import { fail, ok, type ServiceResult } from '@/types/service';
import { ServiceErrorCode } from '@/types/service';

export interface CheckInResult {
  ticket: MockTicket;
  scanResult: (typeof ScanResult)[keyof typeof ScanResult];
  message: string;
}

export interface ValidateQrResult {
  valid: boolean;
  reason?: string;
  payload?: QrPayload;
}

function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function generateToken(): string {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);
}

function findMockTicket(ticketId: string): MockTicket | undefined {
  return getMockTicketsState().find((ticket) => ticket.id === ticketId) ?? getMockTicketById(ticketId);
}

function updateMockTicket(ticketId: string, updater: (ticket: MockTicket) => MockTicket): MockTicket | null {
  const tickets = getMockTicketsState();
  const index = tickets.findIndex((ticket) => ticket.id === ticketId);

  if (index === -1) {
    return null;
  }

  const updated = updater(tickets[index]);
  const next = [...tickets];
  next[index] = updated;
  setMockTicketsState(next);
  return updated;
}

function buildQrExpiry(refreshIntervalSeconds: number): string {
  return new Date(Date.now() + refreshIntervalSeconds * 1000).toISOString();
}

function findMockEvent(eventId: string) {
  return getMockEventsState().find((event) => event.id === eventId) ?? getMockEventById(eventId);
}

export async function createTicket(
  eventId: string,
  userId: string,
): Promise<ServiceResult<MockTicket>> {
  if (!eventId || !userId) {
    return fail(ServiceErrorCode.Validation, 'Event id and user id are required.');
  }

  if (!isSupabaseConfigured()) {
    const event = findMockEvent(eventId);
    if (!event) {
      return fail(ServiceErrorCode.NotFound, 'Event not found.');
    }
    const existing = getMockTicketsState().find(
      (ticket) => ticket.eventId === eventId && ticket.guestId === userId,
    );

    if (existing) {
      return ok(existing);
    }

    const ticket: MockTicket = {
      id: generateId('ticket'),
      eventId,
      guestId: userId,
      status: TicketStatus.Approved,
      scanCount: 0,
      maxScanCount: event.maxScanCountPerTicket,
      lastScannedAt: null,
      scannedByHostId: null,
      qrToken: generateToken(),
      qrTokenExpiresAt: buildQrExpiry(event.qrRefreshIntervalSeconds),
      reEntryToken: null,
      qrDisabled: false,
      issuedAt: new Date().toISOString(),
      checkedInAt: null,
    };

    setMockTicketsState([ticket, ...getMockTicketsState()]);
    return ok(ticket);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('tickets')
      .insert({
        event_id: eventId,
        user_id: userId,
        status: TicketStatus.Approved,
        ticket_code: generateToken(),
      })
      .select('*')
      .single();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok(mapDbTicketToMockTicket(data as unknown as DbTicket));
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function getTickets(userId: string): Promise<ServiceResult<MockTicket[]>> {
  return getMyTickets(userId);
}

export async function getTicketById(ticketId: string): Promise<ServiceResult<MockTicket>> {
  if (!ticketId) {
    return fail(ServiceErrorCode.Validation, 'Ticket id is required.');
  }

  if (!isSupabaseConfigured()) {
    const ticket = findMockTicket(ticketId);
    if (!ticket) {
      return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
    }
    return ok(ticket);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client.from('tickets').select('*').eq('id', ticketId).single();

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok(mapDbTicketToMockTicket(data as unknown as DbTicket));
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function refreshQr(ticketId: string): Promise<ServiceResult<QrPayload>> {
  return refreshQrToken(ticketId);
}

export async function getMyTickets(userId: string): Promise<ServiceResult<MockTicket[]>> {
  if (!userId) {
    return fail(ServiceErrorCode.Validation, 'User id is required.');
  }

  if (!isSupabaseConfigured()) {
    let tickets = getMockTicketsState().filter((ticket) => ticket.guestId === userId);

    if (tickets.length === 0) {
      tickets = getMockTicketsState().filter((ticket) => ticket.guestId === 'user-current');
    }

    return ok(tickets);
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client.from('tickets').select('*').eq('user_id', userId);

    if (error) {
      const mapped = mapSupabaseError(error);
      return fail(mapped.code, mapped.message);
    }

    return ok((data ?? []).map((row) => mapDbTicketToMockTicket(row as unknown as DbTicket)));
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function refreshQrToken(ticketId: string): Promise<ServiceResult<QrPayload>> {
  if (!ticketId) {
    return fail(ServiceErrorCode.Validation, 'Ticket id is required.');
  }

  if (!isSupabaseConfigured()) {
    const ticket = findMockTicket(ticketId);

    if (!ticket) {
      return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
    }

    if (ticket.qrDisabled) {
      return fail(ServiceErrorCode.Conflict, 'QR code is disabled for this ticket.');
    }

    const event = findMockEvent(ticket.eventId);
    const refreshInterval = event?.qrRefreshIntervalSeconds ?? 60;
    const qrToken = generateToken();
    const expiresAt = buildQrExpiry(refreshInterval);

    const updated = updateMockTicket(ticketId, (current) => ({
      ...current,
      qrToken,
      qrTokenExpiresAt: expiresAt,
    }));

    if (!updated) {
      return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
    }

    return ok({ ticketId, qrToken, expiresAt });
  }

  try {
    const client = getSupabaseClient();
    const qrToken = generateToken();
    const expiresAt = buildQrExpiry(60);
    const { data, error } = await client
      .from('tickets')
      .update({ qr_token: qrToken, qr_token_expires_at: expiresAt })
      .eq('id', ticketId)
      .select('*')
      .single();

    if (error) {
      return fail(ServiceErrorCode.Network, error.message);
    }

    return ok({
      ticketId,
      qrToken,
      expiresAt,
    });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function validateQrToken(
  ticketId: string,
  qrToken: string,
): Promise<ServiceResult<ValidateQrResult>> {
  if (!ticketId || !qrToken) {
    return fail(ServiceErrorCode.Validation, 'Ticket id and QR token are required.');
  }

  if (!isSupabaseConfigured()) {
    const ticket = findMockTicket(ticketId);

    if (!ticket) {
      return ok({ valid: false, reason: 'Ticket not found.' });
    }

    if (ticket.qrDisabled) {
      return ok({ valid: false, reason: 'QR code is disabled.' });
    }

    if (ticket.status !== TicketStatus.Approved && ticket.status !== TicketStatus.CheckedIn) {
      return ok({ valid: false, reason: 'Ticket is not approved.' });
    }

    if (ticket.qrToken !== qrToken) {
      return ok({ valid: false, reason: 'Invalid QR token.' });
    }

    if (new Date(ticket.qrTokenExpiresAt).getTime() <= Date.now()) {
      return ok({ valid: false, reason: 'QR token expired.' });
    }

    return ok({
      valid: true,
      payload: {
        ticketId: ticket.id,
        qrToken: ticket.qrToken,
        expiresAt: ticket.qrTokenExpiresAt,
      },
    });
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client
      .from('tickets')
      .select('*')
      .eq('id', ticketId)
      .eq('qr_token', qrToken)
      .single();

    if (error || !data) {
      return ok({ valid: false, reason: 'Invalid QR token.' });
    }

    const ticket = data as unknown as MockTicket;
    if (new Date(ticket.qrTokenExpiresAt).getTime() <= Date.now()) {
      return ok({ valid: false, reason: 'QR token expired.' });
    }

    return ok({
      valid: true,
      payload: {
        ticketId,
        qrToken,
        expiresAt: ticket.qrTokenExpiresAt,
      },
    });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

export async function checkInTicket(
  ticketId: string,
  hostId: string,
  qrToken?: string,
  reEntryToken?: string,
): Promise<ServiceResult<CheckInResult>> {
  if (!ticketId || !hostId) {
    return fail(ServiceErrorCode.Validation, 'Ticket id and host id are required.');
  }

  if (!isSupabaseConfigured()) {
    const ticket = findMockTicket(ticketId);

    if (!ticket) {
      return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
    }

    const event = findMockEvent(ticket.eventId);
    if (!event) {
      return fail(ServiceErrorCode.NotFound, 'Event not found.');
    }

    if (qrToken) {
      const validation = await validateQrToken(ticketId, qrToken);
      if (validation.error) {
        return fail(validation.error.code, validation.error.message);
      }
      if (!validation.data?.valid) {
        return fail(ServiceErrorCode.Validation, validation.data?.reason ?? 'Invalid QR token.');
      }
    }

    if (ticket.status === TicketStatus.Rejected || ticket.status === TicketStatus.Cancelled) {
      return fail(ServiceErrorCode.Conflict, 'Ticket is not valid for check-in.');
    }

    if (ticket.scanCount >= ticket.maxScanCount) {
      return ok({
        ticket,
        scanResult: ScanResult.AlreadyUsed,
        message: 'Maximum scan count reached.',
      });
    }

    const now = new Date().toISOString();
    const isFirstScan = ticket.scanCount === 0;

    if (isFirstScan) {
      const updated = updateMockTicket(ticketId, (current) => ({
        ...current,
        status: TicketStatus.CheckedIn,
        scanCount: current.scanCount + 1,
        checkedInAt: now,
        lastScannedAt: now,
        scannedByHostId: hostId,
        reEntryToken: event.reEntryAllowed ? generateToken() : null,
        qrDisabled: !event.reEntryAllowed,
      }));

      if (!updated) {
        return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
      }

      return ok({
        ticket: updated,
        scanResult: ScanResult.Valid,
        message: 'Guest checked in successfully.',
      });
    }

    if (!event.reEntryAllowed) {
      return ok({
        ticket,
        scanResult: ScanResult.AlreadyUsed,
        message: 'Re-entry is not allowed for this event.',
      });
    }

    if (!reEntryToken || reEntryToken !== ticket.reEntryToken) {
      return ok({
        ticket,
        scanResult: ScanResult.Invalid,
        message: 'Invalid re-entry token.',
      });
    }

    const updated = updateMockTicket(ticketId, (current) => ({
      ...current,
      scanCount: current.scanCount + 1,
      lastScannedAt: now,
      scannedByHostId: hostId,
    }));

    if (!updated) {
      return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
    }

    return ok({
      ticket: updated,
      scanResult: ScanResult.ReEntry,
      message: 'Re-entry scan accepted.',
    });
  }

  try {
    const client = getSupabaseClient();
    const { data, error } = await client.from('tickets').select('*').eq('id', ticketId).single();

    if (error || !data) {
      return fail(ServiceErrorCode.NotFound, 'Ticket not found.');
    }

    const ticket = data as unknown as MockTicket;
    const now = new Date().toISOString();
    const { error: checkInError } = await client.from('event_checkins').insert({
      event_id: ticket.eventId,
      ticket_id: ticketId,
      scanned_by: hostId,
      scanned_at: now,
      scan_result: ScanResult.Valid,
    });

    if (checkInError) {
      return fail(ServiceErrorCode.Network, checkInError.message);
    }

    const { data: updated, error: updateError } = await client
      .from('tickets')
      .update({
        checked_in: true,
        checked_in_at: now,
        scan_count: ticket.scanCount + 1,
      })
      .eq('id', ticketId)
      .select('*')
      .single();

    if (updateError) {
      return fail(ServiceErrorCode.Network, updateError.message);
    }

    return ok({
      ticket: updated as unknown as MockTicket,
      scanResult: ScanResult.Valid,
      message: 'Guest checked in successfully.',
    });
  } catch (error) {
    return fail(ServiceErrorCode.Unknown, String(error));
  }
}

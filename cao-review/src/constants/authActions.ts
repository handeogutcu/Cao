import { copy, formatCopy } from '@/constants/copy';
import type { AuthModalConfig } from '@/types/authIntent';

export function joinEventAuthConfig(eventTitle: string, eventId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.joinEvent.title,
    description: formatCopy(copy.auth.modal.joinEvent.description, { eventTitle }),
    action: { type: 'join_event', eventId },
  };
}

export function requestAccessAuthConfig(eventTitle: string, eventId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.requestAccess.title,
    description: formatCopy(copy.auth.modal.requestAccess.description, { eventTitle }),
    action: { type: 'join_event', eventId },
  };
}

export function buyTicketAuthConfig(eventTitle: string, eventId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.buyTicket.title,
    description: formatCopy(copy.auth.modal.buyTicket.description, { eventTitle }),
    action: { type: 'buy_ticket', eventId },
  };
}

export function rsvpAuthConfig(eventTitle: string, eventId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.rsvp.title,
    description: formatCopy(copy.auth.modal.rsvp.description, { eventTitle }),
    action: { type: 'rsvp', eventId },
  };
}

export function chatHostAuthConfig(eventTitle: string, eventId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.chatHost.title,
    description: formatCopy(copy.auth.modal.chatHost.description, { eventTitle }),
    action: { type: 'chat_host', eventId },
  };
}

export function unlockAddressAuthConfig(eventTitle: string, eventId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.unlockAddress.title,
    description: formatCopy(copy.auth.modal.unlockAddress.description, { eventTitle }),
    action: { type: 'unlock_address', eventId },
  };
}

export function viewTicketAuthConfig(eventTitle: string, ticketId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.viewTicket.title,
    description: formatCopy(copy.auth.modal.viewTicket.description, { eventTitle }),
    action: { type: 'view_ticket', ticketId },
  };
}

export function viewQrAuthConfig(eventTitle: string, ticketId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.viewQr.title,
    description: formatCopy(copy.auth.modal.viewQr.description, { eventTitle }),
    action: { type: 'view_qr', ticketId },
  };
}

export function saveFavoriteAuthConfig(eventTitle: string, eventId: string): AuthModalConfig {
  return {
    title: copy.auth.modal.saveFavorite.title,
    description: formatCopy(copy.auth.modal.saveFavorite.description, { eventTitle }),
    action: { type: 'save_favorite', eventId },
  };
}

export function unlockTicketsAuthConfig(): AuthModalConfig {
  return {
    title: copy.auth.modal.unlockTickets.title,
    description: copy.auth.modal.unlockTickets.description,
    action: { type: 'navigate_tickets' },
  };
}

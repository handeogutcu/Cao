export type AuthIntentAction =
  | { type: 'join_event'; eventId: string }
  | { type: 'buy_ticket'; eventId: string }
  | { type: 'rsvp'; eventId: string }
  | { type: 'save_favorite'; eventId: string }
  | { type: 'chat_host'; eventId: string }
  | { type: 'unlock_address'; eventId: string }
  | { type: 'view_ticket'; ticketId: string }
  | { type: 'view_qr'; ticketId: string }
  | { type: 'navigate_create' }
  | { type: 'navigate_tickets' }
  | { type: 'navigate_profile' };

export type AuthModalConfig = {
  title: string;
  description: string;
  action: AuthIntentAction;
};

export type AuthScreenMode = 'login' | 'signup';

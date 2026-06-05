# Access → Approval → Ticket Flow

Curated private-events model for Ćao.

- **Open events:** guests request access directly. If `approvalRequired` is on, tickets are issued after host approval; if off, guests auto-join with a ticket.
- **Invite-only events:** guests must enter a valid **invite code first**. Host approval is **optional** at create time. Open requests without a code are not accepted.

## State model

| Access state | Meaning |
| --- | --- |
| `not_requested` | Guest has not requested access |
| `pending_approval` | Request sent; awaiting host decision |
| `approved_ticket_ready` | Host approved; ticket exists |
| `rejected` | Host declined the request |
| `checked_in` | Guest checked in at door |
| `expired` | Ticket cancelled, expired, or rejected at ticket layer |

Resolved in `src/utils/eventAccessFlow.ts` via `resolveGuestAccessState()`.

## CTA map

### Open events

| Access state | CTA label | Enabled |
| --- | --- | --- |
| `not_requested` (capacity available) | Request Access | Yes |
| `not_requested` (at capacity) | Join Waitlist | Yes (placeholder) |
| `pending_approval` | Request Pending | No |
| `approved_ticket_ready` | View Ticket | Yes (requires ticket id) |
| `checked_in` | View Ticket | Yes (requires ticket id) |
| `rejected` | Access Declined | No |
| `expired` | Expired | No |

### Invite-only events — approval ON (`approvalRequired: true`)

| Access state | Has invite access? | CTA label | Enabled |
| --- | --- | --- | --- |
| `not_requested` | No | Enter Invite Code | Yes |
| `not_requested` | Yes (code validated) | Ask to Join | Yes |
| `pending_approval` | — | Request Pending | No |
| `approved_ticket_ready` | — | View Ticket | Yes (requires ticket id) |
| `checked_in` | — | View Ticket | Yes (requires ticket id) |
| `rejected` | — | Access Declined | No |
| `expired` | — | Expired | No |

### Invite-only events — approval OFF (`approvalRequired: false`)

| Access state | Has invite access? | CTA label | Enabled |
| --- | --- | --- | --- |
| `not_requested` | No | Enter Invite Code | Yes |
| `not_requested` | Yes (code validated) | Join | Yes |
| `approved_ticket_ready` | — | View Ticket | Yes (requires ticket id) |
| `checked_in` | — | View Ticket | Yes (requires ticket id) |
| `expired` | — | Expired | No |

Resolved in `src/utils/eventCtaState.ts` via `resolveEventCtaState()`.

## Guest flow — open events

### 1. View event

Primary CTA is **Request Access**.

### 2. Request Access

- Service: `requestAccess()` → `requestToJoinEvent()` in `eventGuestService.ts`
- If `approvalRequired`: RSVP status → `Pending`, no ticket, navigates with `mode: 'pending'`
- If `!approvalRequired`: RSVP status → `Approved`, ticket created on join, navigates with `mode: 'confirmed'`

## Guest flow — invite-only events (approval ON)

### 1. Discover event

Depends on host feed visibility (see below). Guests cannot submit an open request without a code.

### 2. Enter invite code

- CTA: **Enter Invite Code**
- Service: `validateInviteCode()` in `eventGuestService.ts`
- On success: unlocks the join step via `inviteAccessStore` (does **not** create an RSVP or ticket)
- Hidden-from-feed events: detail page stays locked until code is entered

### 3. Ask to Join

- CTA: **Ask to Join** (only after valid code)
- Service: `requestAccess()` → `requestToJoinEvent()` — blocked if invite access is not unlocked
- RSVP status → `Pending`
- Access state → `pending_approval`
- **No ticket created**
- Navigates to `RSVPConfirmationScreen` with `mode: 'pending'`

### 4. Host review → approve / reject → ticket on approve

Same as open-event approval path via `approveGuest()`.

## Guest flow — invite-only events (approval OFF)

### 1–2. Discover + enter invite code

Same code gate as approval-on flow.

### 3. Join

- CTA: **Join** (only after valid code)
- Service: `requestAccess()` → `requestToJoinEvent()`
- RSVP status → `Approved`
- Ticket created immediately via `shouldCreateTicketOnJoin()`
- Navigates to `RSVPConfirmationScreen` with `mode: 'confirmed'`

No host review step.

## Invite-only feed visibility

| `feedVisible` | Behavior |
| --- | --- |
| `true` (default) | Event appears on the home feed as a teaser; full detail is visible; guests must enter an invite code before **Ask to Join** or **Join** |
| `false` | Hidden from feed; detail is locked until invite code is entered; then same code → join flow |

Resolved in `src/utils/eventDiscovery.ts`.

Host can toggle **Approval required** in create/edit wizard for invite-only events. Default when switching from Open → Invite Only is `true`, but the host may turn it off.

## Ticket creation rules

Tickets are **never** created in UI components.

| Trigger | Creates ticket? | Location |
| --- | --- | --- |
| Enter invite code | No | — |
| Ask to Join / Request Access (`approvalRequired: true`) | No | — |
| Join / Request Access (`approvalRequired: false`) | Yes | `requestToJoinEvent()` via `shouldCreateTicketOnJoin()` |
| Host approve | Yes | `approveGuest()` |

Helpers in `eventAccessFlow.ts`:

- `eventRequiresApproval(event)` → `event.approvalRequired`
- `shouldCreateTicketOnJoin(event)` → `!event.approvalRequired`
- `shouldCreateTicketOnApproval()` → always `true`
- `canIssueTicket()` → gate for ticket issuance

## Architecture

| Concern | Module |
| --- | --- |
| Access / ticket decisions | `src/utils/eventAccessFlow.ts` |
| CTA label + disabled state | `src/utils/eventCtaState.ts` |
| Invite code validation | `src/services/events/eventGuestService.ts` |
| Request / approve / reject | `src/services/events/eventGuestService.ts` |
| Ticket CRUD | `src/services/ticketService.ts` |
| Mock RSVP + status helpers | `src/services/events/eventMockFallback.ts` |
| Feed discovery rules | `src/utils/eventDiscovery.ts` |
| Create/edit approval toggle | `RulesPublishStep`, `useCreateEvent`, `useEditEvent` |
| Screen orchestration | `useEventDetail`, thin screen handlers |

Screens read state, call services, navigate, and pass CTA state to the sticky footer.

## Production TODOs

- [ ] Push / in-app notifications when host approves or rejects
- [ ] Waitlist queue instead of Join Waitlist placeholder
- [ ] Supabase RSVP status mapping (`requested` ↔ `Pending`, etc.)
- [ ] Idempotent ticket creation (prevent duplicates on retry)
- [ ] Event capacity enforcement at request time

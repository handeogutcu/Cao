# Mobile MVP Smoke Fix

Fixes for visible MVP usability bugs and corrected event access/payment/ticket logic. No visual redesign, navigation changes, or real payment integration.

## Root Causes

### Missing sticky footers (Event Detail, Create Event)
`ScreenContainer` inner view uses `flexGrow: 1` without `flex: 1`. ScrollViews without `flex: 1` expanded to full content height and pushed sticky footers below the visible viewport. Tab bar scene padding did not help because the footer was off-screen inside the screen layout, not hidden under the tab bar.

### Ticket Detail duplicate Share Invite
`TicketWalletActions` rendered both `copy.tickets.detail.shareInvite` (native share) and `copy.common.shareInvite` (navigate to Invite screen) with the same label.

### Scan count text
`TicketEntryInstructions` prefixed the formatted template with a literal label (`{copy.tickets.detail.scans}: {count}`), producing `Scans: {scanCount}/{maxScanCount}: 0/3`.

### Bottom content clipped
Several scroll views used fixed `spacing.xl` bottom padding instead of shared tab-screen tokens. Cards and security sections near the bottom felt hidden despite tab scene offset.

### Ticket created too early
`requestToJoinEvent` and `approveGuest` always called `createTicket` on approval, ignoring paid events and approval/payment ordering. Paid events showed `Buy Ticket` even when approval was still required.

## Files Changed

| Area | Files |
|------|-------|
| Layout tokens | `src/constants/theme.ts`, `src/utils/screenLayout.ts` |
| Access / payment flow | `src/utils/eventAccessFlow.ts`, `src/utils/eventCtaState.ts`, `src/services/mockState.ts`, `src/services/events/eventGuestService.ts`, `src/services/events/eventMockFallback.ts`, `src/services/events/index.ts` |
| Copy | `src/constants/copy/eventCopy.ts`, `src/constants/copy/commonCopy.ts` |
| Hooks / screens | `src/hooks/useEventDetail.ts`, `src/screens/EventDetailScreen/EventDetailScreen.tsx`, `src/screens/CreateEventScreen/CreateEventScreen.tsx`, `src/screens/TicketsScreen/TicketsScreen.tsx`, `src/screens/TicketDetailScreen/TicketDetailScreen.tsx` |
| Presentational | `src/screens/event-detail/components/eventDetailStyles.ts`, `src/screens/create-event/components/createEventStepStyles.ts`, `src/screens/create-event/components/CreateEventFooter.tsx`, `src/screens/ticket-detail/components/TicketWalletActions.tsx`, `src/screens/ticket-detail/components/TicketEntryInstructions.tsx`, `src/screens/ticket-detail/components/ticketDetailStyles.ts` |
| Typecheck shim | `cao-review/src/hooks/useEventDetail.ts` (4th arg for updated CTA resolver) |

## Validation Checklist

- [x] **EventDetail CTA** — `EventDetailStickyFooter` restored with `flex: 1` screen body + `flexShrink: 0` footer shell
- [x] **CreateEvent footer** — Same layout pattern; Next / Back / Publish visible on every step
- [x] **Duplicate Share Invite removed** — Single Share Invite button in wallet actions
- [x] **Scan count text** — Uses `formatCopy(copy.tickets.detail.scans, …)` → `Scans: 0/3`
- [x] **Bottom content not hidden** — Shared `tabScreenScrollPadding` / `scrollPaddingAboveStickyFooter` applied
- [x] **Ticket timing** — Tickets only after approval (when required) and mock payment (when paid)
- [x] **Modular organization** — Logic in services/utils; screens stay thin; copy in copy modules
- [x] **Typecheck** — `npm run typecheck` passes

## Access / Payment / Ticket Flow

| Scenario | CTA | Ticket created |
|----------|-----|----------------|
| Free, no approval | Join Event | Immediately on join |
| Free, approval required | Request Access → Request Pending → View Ticket | After host approval |
| Paid, no approval | Buy Ticket | After mock payment placeholder |
| Paid + approval | Request Access → Request Pending → Complete Payment → View Ticket | After approval + mock payment |
| Invite-only | Request Access first; payment only after approval if paid | After required steps complete |
| Rejected | Access Declined | Never |
| Full | Join Waitlist | Placeholder only |

Mock payment uses `completeEventPayment()` with an Alert placeholder — no real gateway.

## Shared Layout Tokens

Added to `layout` in `src/constants/theme.ts`:

- `tabBarSafeBottomPadding`
- `screenBottomPaddingWithTab`
- `stickyFooterBottomOffset`

Helpers in `src/utils/screenLayout.ts`:

- `tabScreenScrollPadding` — scroll lists on tab stacks
- `scrollPaddingAboveStickyFooter` — scroll content above in-screen sticky footers

## Bottom Safe Area Audit

| Screen | Status |
|--------|--------|
| HomeFeedScreen | Already uses `bottomSpacer` + `layout.bottomSpacer` |
| EventDetailScreen | Sticky footer + `scrollPaddingAboveStickyFooter` |
| CreateEventScreen | Sticky footer + `scrollPaddingAboveStickyFooter` |
| TicketsScreen | `tabScreenScrollPadding` |
| TicketDetailScreen | `tabScreenScrollPadding` |
| ProfileScreen | `bottomSpacer` view |
| HostDashboardScreen | `bottomSpacer` view |
| GuestListScreen | Scroll padding present |
| MyEventsScreen | `bottomSpacer` view |
| SubscriptionScreen | `bottomSpacer` view |
| BillingScreen | `bottomSpacer` view |
| InviteScreen | `ScreenContainer scrollable` (includes `bottomSpacer`) |
| ExploreMapScreen | Map layout with preview row padding |
| NotificationsScreen | `ScreenContainer scrollable` |
| RSVPConfirmationScreen | `ScreenContainer scrollable` |

Tab bar inset is applied globally via `MainTabNavigator` `sceneStyle.paddingBottom`.

## Runtime fix — read-only `Event.NONE`

If you see `Cannot assign to read-only property 'NONE'`, React Native defines `Event.NONE` (and related phase constants) as read-only while `event-target-shim` (used by fetch / Supabase) expects to assign them. The payment/access service work increased fetch usage and made this surface more often.

Fix (app code, no `node_modules` patch):

- `src/polyfills/eventPhaseConstants.ts` — redefines Event phase constants as writable on startup
- `App.tsx` — imports polyfill before `react-native-gesture-handler`

Additional hardening:

- Removed spreading frozen `as const` layout/style objects into `StyleSheet.create`
- `eventCtaState.ts` resolves CTA labels via `getCtaLabel()` instead of a shared map
- `ensureApprovedMockGuestRsvp` clones event snapshots before use
- `PrimaryButton` inlines disabled shadow reset instead of spreading `theme.shadows.none`

## Manual Smoke Test

1. Open a free public event → **Join Event** → ticket appears → **View Ticket**
2. Open an approval-required event → **Request Access** → **Request Pending** (no ticket) → host approves → **View Ticket**
3. Open a paid event → **Buy Ticket** → mock payment alert → ticket created
4. Open paid + approval event → request → approve → **Complete Payment** → ticket
5. Create Event wizard → footer visible on steps 0–4
6. Ticket Detail → one Share Invite; security shows `Scans: 0/3`; actions scroll above tab bar

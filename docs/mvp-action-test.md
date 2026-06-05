# MVP Action Test — Navigation + Clickability

Checkpoint: verify the Ćao app is fully clickable as an MVP without UI redesign.

**Test date:** 2026-05-22  
**Scope:** Bottom tabs, stack navigation, button actions, placeholder flows, back behavior  
**Typecheck:** `npm run typecheck` — pass

---

## 1. Bottom tabs

| Tab | Root screen | Status |
|-----|-------------|--------|
| Home | `HomeFeed` | Working |
| Create | `CreateEvent` (via `CreateEventGate`) | Working |
| Tickets | `Tickets` | Working |
| Profile | `Profile` (via `ProfileGate`) | Working |

Tab re-press resets nested stack to each tab root (`MainTabNavigator`).

---

## 2. Working actions

### HomeFeed
- Event / featured / small cards → `EventDetail`
- Category pills → filter mock feed (`useHomeFeed.toggleFilter`)
- Notifications icon → `Notifications`
- Explore on Map → `ExploreMap`
- Save (♡/♥) on `EventCard` / `FeaturedEventCard` → toggles `savedEventsStore`
- Inline search field → filters events locally

### EventDetail
- Back → `goBack()`
- Share → native `Share.share`
- Favorite (save) → toggles saved state
- Join Event / Request to Join / Buy ticket → auth guard → RSVP flow → `RSVPConfirmation`
- View Ticket → `TicketsTab` → `TicketDetail`
- Open in Maps → `ExploreMap`
- Report → placeholder `Alert`
- Host card → placeholder `Alert`

### CreateEvent
- Next / Back steps with field validation
- Save Draft → alert → `ProfileTab` → `MyEvents`
- Publish → alert → `EventDetail` or `MyEvents`
- Cancel → `goBack()` or fallback to `HomeFeed`

### Tickets
- Ticket cards (approved / pending / past) → `TicketDetail`
- Wallet buttons → `WalletPlaceholder`
- Share invite / open invite screen / refresh QR / open maps
- Back on stack screens

### Profile
- Host Dashboard, My Events, Subscription, Billing, Invite Friends
- Logout → `Auth` modal
- Edit Profile → placeholder `Alert`
- Shortcut rows + event cards navigate correctly

### Host
- Guest List, Scan Ticket, Create Event, Edit Event from dashboard / My Events
- Approve / Reject → updates mock RSVP + creates ticket on approve
- Report / Blacklist → confirm → updates mock moderation state
- Pending approval rows → Guest List

### Placeholder screens (registered + back)
`Notifications`, `ExploreMap`, `RSVPConfirmation`, `WalletPlaceholder`, `Invite`, `MyEvents`, `TicketScannerPlaceholder`, `Subscription`, `Billing`, `EditEvent`

---

## 3. Fixed in this checkpoint

| Issue | Fix |
|-------|-----|
| City pill cycled silently | `FeedHeader` shows placeholder alert; Continue cycles city |
| Search icon had no placeholder feedback | `HomeFeed` shows search placeholder alert on icon press |
| Free events showed "Request to Join" | `eventCtaState` uses `join_event` + "Join Event" label |
| `join_event` CTA did nothing | `EventDetail` switch handles `join_event` |
| RSVP confirmation always "pending" copy | Route param `mode: pending \| confirmed` + distinct copy |
| Auto-approved join did not create ticket | `requestToJoinEvent` calls `createTicket` when approved |
| Create cancel on tab root was no-op | Falls back to `HomeFeed` |
| Step validation failed silently | Alert on failed Next with `fixStep` copy |
| Save on card could bubble to card press | `SaveEventButton` stops propagation |
| Loading/error states missing back | `ScreenHeader` on Notifications, MyEvents, HostDashboard, GuestList, EventDetail loading/unavailable |

---

## 4. Placeholder actions (intentional MVP stubs)

| Action | Behavior |
|--------|----------|
| City selector | Alert → cycle featured cities (full picker TODO) |
| Search icon | Alert + inline search still works |
| Join waitlist | Auth + placeholder alert |
| Host profile tap | Alert |
| Report event | Alert |
| Edit profile | Alert |
| Edit event save/delete | Alert → navigates to My Events |
| Revenue / payment methods / invoices | Alert or static placeholder UI |
| Ticket scanner | Placeholder screen |
| Wallet add | Placeholder screen |
| External maps from ticket detail | Alert if mock open fails |
| Guest remove | Placeholder alert |
| Live map recenter | Placeholder alert |

---

## 5. Remaining TODOs (post-MVP)

- [ ] Real city picker modal (replace alert + cycle)
- [ ] Dedicated advanced search screen
- [ ] Waitlist request persistence + notification
- [ ] Paid checkout / Stripe flow (buy ticket currently uses join mock)
- [ ] Production host / guest profile screens
- [ ] Real map deep links (Apple/Google Maps)
- [ ] Camera QR scanner
- [ ] Apple / Google Wallet SDK integration
- [ ] Edit event form (currently placeholder screen)
- [ ] Supabase-backed RSVP/ticket sync when backend is connected
- [ ] Push notifications (in-app list is mock)

---

## 6. Manual test checklist

```
[ ] Tap each bottom tab → correct root screen
[ ] Re-tap tab while deep in stack → returns to root
[ ] HomeFeed: open event, filter pill, city alert, search alert, notifications, map, save toggle
[ ] EventDetail: back, share, save, join/request, view ticket, maps, report
[ ] CreateEvent: all 5 steps, validation block, draft, publish, cancel
[ ] Tickets: open pending + approved, wallet placeholder, invite, QR refresh, back
[ ] Profile: all shortcuts, logout → Auth, edit profile alert
[ ] Host: guest list approve/reject, scanner placeholder, edit event
[ ] Every stack screen: back control works in loading/error states
```

---

## 7. Files changed (this checkpoint)

- `src/types/navigation.ts` — RSVPConfirmation `mode` param
- `src/constants/copy.ts` — city/search placeholders, join CTA, RSVP copy, validation message
- `src/utils/eventCtaState.ts` — join vs request CTA logic
- `src/services/eventService.ts` — auto-create ticket on instant approve
- `src/screens/EventDetailScreen/EventDetailScreen.tsx` — join flow, back on loading/error
- `src/screens/RSVPConfirmationScreen/RSVPConfirmationScreen.tsx` — pending/confirmed modes
- `src/screens/HomeFeedScreen/HomeFeedScreen.tsx` — search placeholder alert
- `src/components/FeedHeader.tsx` — city placeholder alert
- `src/components/SaveEventButton.tsx` — stop card press propagation
- `src/screens/CreateEventScreen/CreateEventScreen.tsx` — cancel fallback, validation alert
- `src/screens/NotificationsScreen/NotificationsScreen.tsx` — back while loading
- `src/screens/MyEventsScreen/MyEventsScreen.tsx` — back while loading
- `src/screens/HostDashboardScreen/HostDashboardScreen.tsx` — back while loading/error
- `src/screens/GuestListScreen/GuestListScreen.tsx` — back while loading/error
- `docs/mvp-action-test.md` — this document

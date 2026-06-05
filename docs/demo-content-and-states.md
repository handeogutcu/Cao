# Demo Content, Empty States & Loading States

Stage 3 documentation for Ćao mock data, empty states, loading placeholders, and fake activity layer. No backend — all data is local mock only.

---

## Mock data added

### Events (`src/data/mockEvents.ts`)

Eight premium demo events:

| Event | Type | Host | City |
| --- | --- | --- | --- |
| Sunset Villa Party | Invite Only | Elena Papadaki (4.8★) | Mykonos |
| Yacht Night | Invite Only | Claire Dubois (5.0★) | Monaco |
| Rooftop Dinner | Paid (180 AED) | Omar Al Khaleeji (4.9★) | Dubai |
| Beach Club Evening | Paid (95 EUR) | Marco Silva (4.7★) | Ibiza |
| Private Networking Night | Free | Sofia Martinez (4.8★) | New York |
| Concert Afterparty | Paid (65 USD) | Tyler Brooks (4.7★) | Los Angeles |
| Secret Garden Dinner | Paid (240 GBP) | James Whitmore (4.9★) | London |
| Poolside Social | Free | Omar Al Khaleeji (4.6★) | Dubai |

Each event includes: premium description, category, event type, host avatar, verified state, guest avatars, going/capacity, location with hidden-address rules, approval rules, dress code, age limit, tags, QR settings, and joined/ticket state via tickets/RSVPs.

### Users (`src/data/mockUsers.ts`)

- 6 verified hosts with ratings **4.6–5.0**
- Guest mix including **VIP** profiles (Alexis Voss, Marcus Cole) and regular guests (Lina, Noah, Amira, Luca, Zoe)

### Tickets & RSVPs (`src/data/mockTickets.ts`)

Current-user ticket mix:

- **Approved**: Beach Club Evening, Yacht Night
- **Pending Approval**: Rooftop Dinner, Secret Garden Dinner, Poolside Social
- **Checked In**: Concert Afterparty, Sunset Villa Party (past)
- **Past/expired**: Private Networking Night

Guest list RSVPs mix **VIP**, **regular**, and **pending** statuses across hosted events.

### Notifications (`mockWalletNotifications`)

Demo activity types:

- Approval accepted / Pending Approval
- Invite received (Yacht Night)
- Event reminder (Beach Club, Poolside Social)
- Ticket ready (Yacht Night, Concert Afterparty)
- Address unlocked (Beach Club)
- Checked In (Concert Afterparty)

New notification enum values: `invite_received`, `ticket_ready`.

### Host dashboard snapshot (`src/data/mockHostDashboard.ts`)

`mockHostDashboardDemo` — static reference for Omar's hosted events, pending approval count, and featured active event IDs.

### Saved events seed (`src/store/savedEventsStore.ts`)

Pre-seeded: Sunset Villa Party, Yacht Night.

---

## Empty states added

Central copy in `copy.emptyStates` (`src/constants/copy.ts`). Screens use the shared `EmptyState` component (compact mode inside sections).

| Screen / context | Copy key | CTA |
| --- | --- | --- |
| Home feed — no results | `noEventsFound` | Clear filters |
| Profile — saved | `noSavedEvents` | Explore More |
| Profile — upcoming | `noUpcomingEvents` | Explore More |
| Profile — past | `noPastEvents` | — |
| Tickets tab | `noTickets` | Explore More |
| Notifications | `noNotifications` | — |
| Guest list tab | `noPendingGuests` | — |
| Host dashboard sections | `noActiveEvents`, `noDraftEvents`, `noCompletedEvents`, `noPendingGuests` | Create Event (active) |
| My Events — hosted | `noHostedEvents` | Create Event |
| My Events — joined | `noJoinedEvents` | Explore More |
| Billing history | `noBillingHistory` | — |

Tone: exclusive, warm, premium, social — not corporate.

---

## Loading states added

Uses existing `LoadingState` component — no skeleton library.

| Screen | Hook | Delay | Message |
| --- | --- | --- | --- |
| HomeFeed | `useHomeFeed` | 250ms (initial) | `homeFeed.loading` |
| EventDetail | `useEventDetail` | 300ms | `eventDetail.loading` |
| Tickets | `useTickets` | 280ms | `tickets.loading` |
| Profile | `useProfile` | 280ms | `polish.loadingProfile` |
| HostDashboard | `useHostDashboard` | 280ms | `polish.loadingDashboard` |
| MyEvents | `useMyEvents` | 280ms | `common.loading` |
| Notifications | `useWalletNotifications` | 280ms | `polish.loadingNotifications` |

---

## Fake activity added

- **Notifications**: 11 items covering approval flow, invites, reminders, ticket ready, address unlock, check-in
- **Tickets**: approved / pending / checked-in / expired mix for demo user
- **Guests**: VIP badge on guest list (`guestTier: 'vip' | 'regular'`)
- **Hosts**: all demo hosts rated 4.6–5.0

---

## Copy polish

Updated in `src/constants/copy.ts`:

**CTAs:** Join Event, Request Access, View Ticket, Explore More, Save Event

**Statuses:** Pending Approval, Approved, Rejected, Checked In, Waitlist

**Microcopy:** ticket messages, notification titles, empty states, placeholder alerts (navigation polish keys unchanged)

---

## Backend TODO

When connecting production backend, replace mock layer with:

1. **Events API** — CRUD, discovery filters, trending/near-you, address unlock rules
2. **Auth** — real sign-in (Google, Apple, email), session persistence
3. **RSVP / tickets** — request access, approval workflow, QR token refresh, check-in
4. **Notifications** — push + in-app feed from server events
5. **Saved events** — sync favorites to user profile
6. **Host dashboard** — live stats, revenue, guest moderation actions
7. **Billing / subscriptions** — Stripe or equivalent, invoice history
8. **Guest list** — VIP tiers, blacklist, report flows
9. **Wallet passes** — Apple Wallet / Google Wallet integration
10. **Map** — live geolocation and event pins

Keep mock services (`eventService`, `ticketService`, `hostService`, `walletService`) as adapters — swap implementations when Supabase/API is ready.

---

## Files changed (Stage 3)

- `src/data/mockEvents.ts`
- `src/data/mockUsers.ts`
- `src/data/mockTickets.ts`
- `src/data/mockHostDashboard.ts`
- `src/data/index.ts`
- `src/types/enums.ts`
- `src/types/models.ts`
- `src/constants/copy.ts`
- `src/store/savedEventsStore.ts`
- `src/components/GuestListItem.tsx`
- `src/hooks/useEventDetail.ts`
- `src/hooks/useProfile.ts`
- `src/hooks/useHostDashboard.ts`
- `src/hooks/useMyEvents.ts`
- `src/hooks/useTickets.ts`
- `src/hooks/useWalletNotifications.ts`
- `src/screens/HomeFeedScreen/HomeFeedScreen.tsx`
- `src/screens/TicketsScreen/TicketsScreen.tsx`
- `src/screens/ProfileScreen/ProfileScreen.tsx`
- `src/screens/HostDashboardScreen/HostDashboardScreen.tsx`
- `src/screens/MyEventsScreen/MyEventsScreen.tsx`
- `src/screens/NotificationsScreen/NotificationsScreen.tsx`
- `src/screens/GuestListScreen/GuestListScreen.tsx`
- `src/screens/BillingScreen/BillingScreen.tsx`
- `docs/demo-content-and-states.md`

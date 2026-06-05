# Stage 4 — Real Backend Integration (Supabase)

Architecture for moving Ćao from mock prototype to Supabase-backed data. UI, navigation, and 4-tab structure are unchanged.

---

## Overview

| Mode | Trigger | Data source | Auth persistence |
| --- | --- | --- | --- |
| **Mock** | `EXPO_PUBLIC_SUPABASE_*` empty | `src/data/*` + `mockState` | SecureStore (`cao_mock_auth_user`) |
| **Supabase** | Env vars set | Supabase Postgres + Auth | SecureStore via Supabase adapter |

All services follow the same pattern: **try Supabase → fall back to mock** when env is not configured.

---

## Environment setup

File: `.env.example` → copy to `.env`

```
EXPO_PUBLIC_SUPABASE_URL=
EXPO_PUBLIC_SUPABASE_ANON_KEY=
```

Config helper: `src/config/env.ts`  
Detection: `src/services/mockMode.ts` → `isSupabaseConfigured()`

**Never hardcode keys.** The anon key is public by design; Row Level Security protects data server-side.

---

## Supabase client

File: `src/services/supabase.ts`

- Typed client: `Database` from `src/types/database.ts`
- Secure session storage (Expo SecureStore)
- Auto refresh + persist session
- Exports: `supabase`, `getSupabaseClient()`, `isSupabaseClientAvailable()`, `getSupabaseConfigStatus()`
- Error mapping: `mapSupabaseError()`, `SupabaseServiceError`

---

## Database tables

TypeScript models in `src/types/database.ts`. Suggested Postgres schema:

### `users`
| Column | Type |
| --- | --- |
| id | uuid (PK, auth.users) |
| full_name | text |
| username | text |
| avatar_url | text |
| city | text |
| bio | text |
| verified | boolean |
| rating | numeric |
| trust_score | integer |
| role | text |
| created_at | timestamptz |

### `host_profiles`
Extended host stats (revenue, events hosted). Linked by `user_id`.

### `events`
| Column | Type |
| --- | --- |
| id | uuid |
| host_id | uuid → users |
| title, description | text |
| category, event_type, status, visibility | text |
| city, location_name, address | text |
| latitude, longitude | numeric |
| address_hidden, address_unlocked, approval_required | boolean |
| capacity, going_count | integer |
| price | numeric |
| currency | text |
| dress_code | text |
| age_limit | integer |
| start_datetime, end_datetime | timestamptz |
| tags | text[] |
| re_entry_allowed | boolean |
| created_at | timestamptz |

### `event_guests`
RSVP + approval workflow (`rsvp_status`, `approval_status`, `guest_tier`).

### `tickets`
| Column | Type |
| --- | --- |
| id | uuid |
| event_id | uuid |
| user_id | uuid |
| status | text |
| qr_token | text |
| qr_token_expires_at | timestamptz |
| checked_in | boolean |
| checked_in_at | timestamptz |
| wallet_created | boolean |
| scan_count, max_scan_count | integer |
| created_at | timestamptz |

### `event_checkins`
Scan audit log (ticket_id, scanned_by, scan_result).

### `notifications`
In-app alerts (approval, invite, reminder, ticket ready, address unlocked).

### `saved_events`
| Column | Type |
| --- | --- |
| user_id | uuid |
| event_id | uuid |
| created_at | timestamptz |

Unique: `(user_id, event_id)`

### Other tables
- `host_plans`, `host_subscriptions` — billing (no payment integration yet)
- `reports`, `blacklist` — moderation
- `invites` — invite links

Row mappers: `src/services/mappers/dbMappers.ts` (DB row → app `MockEvent` / `MockUser` / `MockTicket`).

---

## Services

### `authService.ts`
| Function | Description |
| --- | --- |
| `signUpEmail` / `signUp` | Email registration |
| `loginEmail` / `signIn` | Email login |
| `logout` / `signOut` | End session |
| `getCurrentUser` | Current profile |
| `restoreSession` | Launch bootstrap (Supabase session or mock user) |
| `continueAsGuest` | Clear auth, browse without account |
| `signInWithGoogle` | Placeholder (mock only today) |
| `signInWithApple` | Placeholder (mock only today) |

### `userService.ts` (placeholder)
- `getUserProfile(userId)`
- `updateUserProfile(userId, updates)`
- `getHostProfile(userId)`

### `eventService.ts`
| Function | Mock fallback |
| --- | --- |
| `createEvent`, `updateEvent`, `deleteEvent` | `mockState` events |
| `getEvents`, `getEventById` | Static + mutable mock events |
| `joinEvent`, `requestAccess`, `requestToJoinEvent` | Mock RSVPs + auto-ticket |
| `approveGuest`, `rejectGuest`, `getGuestList` | Mock guest RSVPs |
| `saveEvent`, `unsaveEvent`, `getSavedEvents` | Mock saved IDs |
| `getHostedEvents`, `getJoinedEvents` | Host/join queries via mock |

### `ticketService.ts`
| Function | Notes |
| --- | --- |
| `createTicket` | Issues QR placeholder token |
| `getTickets` / `getMyTickets` | User tickets |
| `getTicketById` | Single ticket |
| `refreshQr` / `refreshQrToken` | Rotates QR token |
| `checkInTicket` | Mock scan + Supabase checkins insert |
| `validateQrToken` | QR validation stub |

### `notificationService.ts`
| Function | Mock fallback |
| --- | --- |
| `getNotifications` | `mockWalletNotifications` |
| `markRead`, `markAllRead` | Local state update |
| `createDemoNotification` | Inserts demo row |
| `getRsvpStatusForEvent` | Mock RSVP lookup |

### Existing services (unchanged pattern)
- `hostService.ts` — dashboard, pending approvals
- `walletService.ts` — maps, wallet pass placeholders
- `subscriptionService.ts` — plans (no payments)
- `reportService.ts` — reports stub

---

## Auth flow

```mermaid
sequenceDiagram
  participant App
  participant RootNavigator
  participant authService
  participant Supabase
  participant MockStore

  App->>RootNavigator: mount
  RootNavigator->>authService: restoreSession()
  alt Supabase configured
    authService->>Supabase: auth.getSession()
    Supabase-->>authService: session + user id
    authService->>Supabase: users.select
  else Mock mode
    authService->>MockStore: read mock user
  end
  authService-->>RootNavigator: MockUser | null
  RootNavigator->>App: render Main or Splash
```

**Guest mode:** user browses without signing in (`user === null`). Saved events stay local until login; then `savedEventsStore.syncFromBackend()` runs.

**Logged in:** session restored on launch; saved events synced from Supabase.

---

## Fallback flow

```
Service call
    │
    ├─ isSupabaseConfigured() === false
    │       └─ mockState / src/data/*
    │
    └─ isSupabaseConfigured() === true
            ├─ success → map DB row → app model
            └─ error → ServiceResult.fail (no silent mock switch)
```

Hooks use services exclusively for primary reads:

| Screen / hook | Service |
| --- | --- |
| `useHomeFeed` | `eventService.getEvents` |
| `useExploreMap` | `eventService.getEvents` |
| `useEventDetail` | `eventService`, `ticketService`, `notificationService` |
| `useTickets` | `ticketService.getMyTickets` |
| `useTicketDetail` | `ticketService.getTicketById` |
| `useProfile` | `userService`, `eventService`, `hostService`, `ticketService` |
| `useWalletNotifications` | `notificationService.getNotifications` |

Some screens still resolve event titles synchronously from `src/data/mockEvents` for list rendering when event objects are not embedded on tickets — replace with ticket+event join when backend is live.

---

## Persistence

| Data | Guest | Logged in (mock) | Logged in (Supabase) |
| --- | --- | --- | --- |
| Auth session | — | SecureStore | Supabase + SecureStore |
| Saved events | Zustand local | Zustand + mockState | `saved_events` table + Zustand |
| Tickets / RSVPs | — | mockState | Supabase tables |
| Notifications | Demo mock | Demo mock | `notifications` table |

---

## Remaining TODOs

### Database (Supabase project)
1. Run SQL migrations for all tables + RLS policies
2. Auth trigger: create `users` row on sign-up
3. Indexes: `events(city)`, `tickets(user_id)`, `saved_events(user_id)`
4. Realtime subscriptions for notifications (optional)

### Auth
5. Google OAuth (Expo AuthSession + Supabase provider)
6. Apple Sign In (iOS)
7. Email verification flow

### Services
8. Full Supabase row mapping for all event fields (invited users, co-hosts)
9. Replace sync mock event lookups in list screens with embedded joins
10. `eventDiscovery` async RSVP lookup for invite-only filtering with live data
11. Seed script to import Stage 3 demo content into Supabase

### Product (out of scope for Stage 4)
12. Stripe / payments
13. Apple Wallet / Google Wallet passes
14. QR camera scanner
15. Push notifications (Expo Notifications + Supabase Edge Functions)

---

## Files added / updated (Stage 4)

**New**
- `src/config/env.ts`
- `src/types/database.ts`
- `src/services/mappers/dbMappers.ts`
- `src/services/userService.ts`
- `src/services/notificationService.ts`
- `docs/stage-4-backend.md`

**Updated**
- `src/services/supabase.ts`
- `src/services/mockMode.ts`
- `src/services/authService.ts`
- `src/services/eventService.ts`
- `src/services/ticketService.ts`
- `src/services/mockState.ts`
- `src/store/savedEventsStore.ts`
- `src/hooks/useHomeFeed.ts`
- `src/hooks/useExploreMap.ts`
- `src/hooks/useEventDetail.ts`
- `src/hooks/useTicketDetail.ts`
- `src/hooks/useWalletNotifications.ts`
- `src/hooks/useProfile.ts`
- `src/hooks/useAuth.ts`
- `.env.example`

# Ćao — App Navigation Map

> **Purpose:** Complete navigation schema and user-flow reference for the **currently implemented** app.  
> **Scope:** Inspect-only documentation — no assumed screens, no inactive auth flows.  
> **Architecture:** Root stack → 4 bottom tabs → nested stacks per tab.

**Status legend**

| Status | Meaning |
|--------|---------|
| **working** | Navigates or updates in-app state as implemented |
| **placeholder** | Alert, mock action, or deferred production behavior |
| **missing** | Expected control absent or back action unavailable during a state |
| **in-place** | No route change; filter/state update only |

---

## Navigation architecture

```mermaid
flowchart TB
  subgraph Root["Root stack"]
    Splash --> Onboarding
    Onboarding -->|"replace (finish/skip)"| Auth
    Splash -->|"replace (returning user)"| Main
    Auth -->|"goBack / replace"| Main
    Main --> Auth
  end

  subgraph Main["Main (bottom tabs)"]
    HomeTab
    CreateTab
    TicketsTab
    ProfileTab
  end

  Main --- HomeTab
  Main --- CreateTab
  Main --- TicketsTab
  Main --- ProfileTab

  subgraph HomeStack["HomeTab stack"]
    HomeFeed --> EventDetail
    HomeFeed --> ExploreMap
    HomeFeed --> Notifications
    EventDetail --> RSVPConfirmation
    EventDetail --> ExploreMap
    ExploreMap --> EventDetail
  end

  subgraph CreateStack["CreateTab stack"]
    CreateEventGate --> CreateEvent
    CreateEventGate --> AuthRequiredInline
    EditEvent
  end

  subgraph TicketsStack["TicketsTab stack"]
    Tickets --> TicketDetail
    TicketDetail --> WalletPlaceholder
  end

  subgraph ProfileStack["ProfileTab stack"]
    ProfileGate --> Profile
    ProfileGate --> ProfileAuth
    Profile --> HostDashboard
    Profile --> MyEvents
    Profile --> Subscription
    Profile --> Billing
    Profile --> Invite
    HostDashboard --> GuestList
    HostDashboard --> TicketScannerPlaceholder
  end
```

**Route constants:** `src/constants/routes.ts`  
**Navigators:** `RootNavigator`, `MainTabNavigator`, per-tab stack navigators in `src/navigation/`

---

## Entry flow

```mermaid
flowchart LR
  A[App launch] --> B{Onboarding complete?}
  B -->|No| C[Splash]
  C --> D[Get Started]
  D --> E[Onboarding slides]
  E --> F[Continue / Get Started / Skip]
  F --> G[Auth modal]
  G --> H{User choice}
  H -->|Sign in / Sign up success| I[Main → HomeFeed]
  H -->|Continue browsing| I
  B -->|Yes| C
  D -->|Returning user shortcut| I
```

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| Root (bootstrap) | Session + onboarding hydrate | Splash (initial) | — | working | Shows spinner until `useAuth` + onboarding store ready |
| SplashScreen | Get Started (first launch) | Onboarding | — | working | `hasCompletedOnboarding === false` |
| SplashScreen | Get Started (returning user) | Main → HomeTab → HomeFeed | — | working | `navigation.replace(Main)`; skips Onboarding and Auth |
| OnboardingScreen | Continue (mid slides) | Next slide (in-place) | Back → previous slide | working | Horizontal `FlatList` paging |
| OnboardingScreen | Continue / Get Started (last slide) | Auth (replace) | — | working | Marks onboarding complete |
| OnboardingScreen | Skip | Auth (replace) | — | working | Same as finish |
| OnboardingScreen | Back | Previous slide or Splash | `goBack()` on slide 0 | working | Header back button |
| OnboardingScreen | Slide swipe | Slide index update | — | in-place | Gesture only |
| AuthScreen | Email login / signup success | Modal dismiss or Main → HomeFeed | `goBack()` if modal stack allows | working | Via `AuthForm`; intent resume handled by `AuthIntentProvider` |
| AuthScreen | Continue browsing | Modal dismiss or Main → HomeFeed | — | working | Clears pending auth intent; does **not** call `continueAsGuest()` service |
| AuthScreen | Google / Apple (mock mode) | Same as email success | — | working | Mock users when Supabase not configured |
| AuthScreen | Google / Apple (Supabase configured) | — | — | placeholder | Alert with “not configured yet” error |

**Auth is not forced on every launch.** Returning users land on Main directly. Auth appears after onboarding (first run), from logout, from `AuthRequiredModal`, or from inline gates on Create / Profile tabs.

---

## Bottom tabs

```mermaid
flowchart LR
  subgraph Tabs["MainTabNavigator"]
    H[Home]
    C[Create]
    T[Tickets]
    P[Profile]
  end
```

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| Any tab | Home tab | HomeTab → HomeFeed | Re-tap resets nested stack to HomeFeed | working | `MainTabNavigator` tabPress listener |
| Any tab | Create tab | CreateTab → CreateEvent (gate) | Re-tap resets to CreateEvent | working | Shows `AuthRequiredScreen` if guest |
| Any tab | Tickets tab | TicketsTab → Tickets | Re-tap resets to Tickets | working | Guest sees unlock empty state |
| Any tab | Profile tab | ProfileTab → Profile (gate) | Re-tap resets to Profile | working | Shows `ProfileAuthScreen` if guest |

Icons: `home` / `add-circle` / `ticket` / `person` (Ionicons outlined vs filled).

---

## Global modals & auth gates

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| Global | AuthRequiredModal → Log In | Root Auth `{ mode: login }` | Modal closes | working | `GlobalAuthRequiredModal` via `navigationRef` |
| Global | AuthRequiredModal → Sign Up | Root Auth `{ mode: signup }` | Modal closes | working | |
| Global | AuthRequiredModal → Continue browsing | In-place | Modal closes | working | Clears pending intent |
| Global | AuthRequiredModal backdrop tap | In-place | Modal closes | working | `onRequestClose` / backdrop press |
| Global | Post-login intent resume | Per `AuthIntentProvider` | — | working | e.g. ticket detail, create, event detail |
| CreateEventGate | Inline auth (guest) | AuthForm on Create tab | Continue browsing → HomeTab → HomeFeed | working | No stack push; replaces Create screen content |
| ProfileAuthScreen | Inline auth (guest) | AuthForm on Profile tab | Continue browsing → HomeTab → HomeFeed | working | |
| ProfileAuthScreen | Continue browsing | HomeTab → HomeFeed | — | working | Cross-tab via parent navigator |

**Auth modal triggers (working):** save event, join/buy/request ticket, view ticket, unlock tickets list, host/create flows via intent configs in `useAuthGuard` / `authActions`.

---

## HomeTab stack

### HomeFeedScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| HomeFeedScreen | FeaturedEventCard | EventDetail `{ eventId }` | Stack back | working | |
| HomeFeedScreen | EventCard / SmallEventCard / HorizontalEventRow | EventDetail | Stack back | working | |
| HomeFeedScreen | CategoryPill (quick filters) | In-place filter | — | in-place | |
| HomeFeedScreen | Search icon (FeedHeader) | Alert + focus search input | — | placeholder | Alert: search modal copy; inline search still filters feed |
| HomeFeedScreen | SearchBar text | In-place filter | — | in-place | Live filter via `useHomeFeed` |
| HomeFeedScreen | Notification icon | Notifications | ScreenHeader back → HomeFeed | working | |
| HomeFeedScreen | City selector pill | Alert → cycle city | — | placeholder | Alert confirms; then cycles mock cities |
| HomeFeedScreen | Explore on Map CTA | ExploreMap | ScreenHeader back | working | |
| HomeFeedScreen | Save icon (on cards) | Toggle saved / AuthRequiredModal | — | working | Via card-level save if present |
| HomeFeedScreen | Clear filters (empty state) | In-place reset | — | in-place | When no visible events |

### EventDetailScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| EventDetailScreen | ScreenHeader back | Previous Home stack screen | `goBack()` | working | Present during load, error, and content |
| EventDetailScreen | SaveEventButton (heart) | Toggle saved / AuthRequiredModal | — | working | Guest → modal → Auth |
| EventDetailScreen | Share (DetailActionBar) | Native share sheet | — | working | No navigation |
| EventDetailScreen | HostCard press | Alert placeholder | — | placeholder | Host profile not implemented |
| EventDetailScreen | Join / Request / Buy CTA | RSVPConfirmation `{ eventId, mode }` | Stack back | working | Auth-guarded; `mode` pending vs confirmed |
| EventDetailScreen | View Ticket CTA | TicketsTab → TicketDetail | Tab + stack back | working | Auth-guarded if guest |
| EventDetailScreen | Join Waitlist CTA | Alert placeholder | — | placeholder | Auth required first |
| EventDetailScreen | Open in Maps | ExploreMap | Stack back | working | Hidden when addressHidden |
| EventDetailScreen | Report Event | Alert placeholder | — | placeholder | |
| EventDetailScreen | Pending / rejected status banner | — | — | in-place | No CTA; label only |

### ExploreMapScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| ExploreMapScreen | (loading state) | — | **No back control** | missing | Title + LoadingState only (~350ms) |
| ExploreMapScreen | ScreenHeader back | HomeFeed (typical) | `goBack()` | working | After load |
| ExploreMapScreen | Map pin | Select event (in-place) | — | in-place | |
| ExploreMapScreen | MapEventPreviewCard | EventDetail | Stack back | working | Horizontal list + selected card |
| ExploreMapScreen | View Event button | EventDetail | Stack back | working | Selected event panel |
| ExploreMapScreen | Category filter (MapFilterBar) | In-place filter | — | in-place | |
| ExploreMapScreen | Search bar | In-place filter | — | in-place | |
| ExploreMapScreen | Recenter | Alert placeholder | — | placeholder | GPS not wired |
| ExploreMapScreen | Clear filters (empty state) | In-place reset | — | in-place | |
| ExploreMapScreen | Event type filter | — | — | missing | `eventTypeFilter` in hook; no UI control |

### NotificationsScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| NotificationsScreen | ScreenHeader back | HomeFeed | `goBack()` | working | Including loading/error states |
| NotificationsScreen | Notification row | TicketsTab → TicketDetail `{ ticketId }` | Tab + stack back | working | Marks notification read |

### RSVPConfirmationScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| RSVPConfirmationScreen | ScreenHeader back | EventDetail | `goBack()` | working | |
| RSVPConfirmationScreen | View Ticket | TicketsTab → TicketDetail or Tickets | Tab + stack back | working | Finds ticket by guest + event |
| RSVPConfirmationScreen | Back to Home | HomeFeed | — | working | Same-stack navigate |
| RSVPConfirmationScreen | Share Invite | Native share sheet | — | working | |
| RSVPConfirmationScreen | Invite Friends | ProfileTab → Invite `{ eventId }` | Cross-tab + stack back | working | |

---

## CreateTab stack

### CreateEventScreen (authenticated) / CreateEventGate (guest)

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| CreateEventGate | Guest view | Inline AuthRequiredScreen | Continue browsing → HomeFeed | working | Intent: `navigate_create` |
| CreateEventScreen | Cancel | Pop Create stack or HomeFeed | `goBack()` or cross-tab HomeFeed | working | If stack empty, falls back to Home |
| CreateEventScreen | Wizard Next / Back | In-place step | Step index | in-place | |
| CreateEventScreen | Event type / category cards | In-place form | — | in-place | |
| CreateEventScreen | Toggles (address, approval, re-entry) | In-place form | — | in-place | |
| CreateEventScreen | Save Draft | Alert → ProfileTab → MyEvents | Cross-tab | working | Draft saved locally |
| CreateEventScreen | Publish Event | Alert choice → EventDetail or MyEvents | Cross-tab | working | Validation errors stay on wizard |

**Entry points to EditEvent:** Host Dashboard active/draft cards, My Events edit button → CreateTab → EditEvent `{ eventId }`.

### EditEventScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| EditEventScreen | ScreenHeader back | Previous stack screen | `goBack()` | working | |
| EditEventScreen | Cancel | Previous stack screen | `goBack()` | working | |
| EditEventScreen | Save Changes | Alert → ProfileTab → MyEvents | Cross-tab | placeholder | No real edit API |
| EditEventScreen | Delete Event | Confirm alert → MyEvents | Cross-tab | placeholder | No real delete API |

---

## TicketsTab stack

### TicketsScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| TicketsScreen | TicketCard | TicketDetail `{ ticketId }` | ScreenHeader back | working | Authenticated only |
| TicketsScreen | Unlock tickets (guest empty state) | AuthRequiredModal → Auth | — | working | |
| TicketsScreen | Explore Events (guest secondary) | HomeTab → HomeFeed | Tab switch | working | |
| TicketsScreen | Explore Events (empty tickets) | HomeTab → HomeFeed | Tab switch | working | |

### TicketDetailScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| TicketDetailScreen | (loading state) | — | **No back control** | missing | LoadingState only |
| TicketDetailScreen | ScreenHeader back (loaded / not found) | Tickets | `goBack()` | working | |
| TicketDetailScreen | Go Back text button (not found) | Tickets | `goBack()` | working | |
| TicketDetailScreen | Add to Apple Wallet | WalletPlaceholder `{ ticketId }` | Stack back | working | Placeholder screen |
| TicketDetailScreen | Add to Google Wallet | WalletPlaceholder `{ ticketId }` | Stack back | working | |
| TicketDetailScreen | Share Invite (share sheet) | Native share | — | working | |
| TicketDetailScreen | Share Invite (screen) | ProfileTab → Invite `{ eventId }` | Cross-tab | working | |
| TicketDetailScreen | Open in Maps | External maps or alert | — | working | Alert on failure |
| TicketDetailScreen | Refresh QR | In-place + success alert | — | working | Mock token refresh |

### WalletPlaceholderScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| WalletPlaceholderScreen | ScreenHeader back | TicketDetail | `goBack()` | working | |
| WalletPlaceholderScreen | Back to Ticket | TicketDetail | `goBack()` | working | |
| WalletPlaceholderScreen | Continue to Tickets | Tickets (stack root) | — | working | `navigate(Tickets)` |

---

## ProfileTab stack

### ProfileScreen (authenticated) / ProfileAuthScreen (guest)

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| ProfileAuthScreen | AuthForm success | Profile (in-place swap) | — | working | Gate re-renders to ProfileScreen |
| ProfileAuthScreen | Continue browsing | HomeTab → HomeFeed | — | working | |
| ProfileScreen | (loading, no profile) | — | Tab root | in-place | LoadingState; no header back |
| ProfileScreen | Upcoming event card | HomeTab → EventDetail | Cross-tab | working | |
| ProfileScreen | Upcoming “See all” | MyEvents | Stack back | working | When upcoming events exist |
| ProfileScreen | Past / Saved event cards | HomeTab → EventDetail | Cross-tab | working | |
| ProfileScreen | Empty section CTAs | HomeFeed or MyEvents | Cross-tab / stack | working | Explore or create paths |
| ProfileScreen | Shortcut: My Tickets | TicketsTab → Tickets | Tab switch | working | |
| ProfileScreen | Shortcut: Host Dashboard | HostDashboard | Stack back | working | |
| ProfileScreen | Shortcut: Subscription | Subscription | Stack back | working | |
| ProfileScreen | Shortcut: Billing | Billing | Stack back | working | |
| ProfileScreen | Shortcut: My Events | MyEvents | Stack back | working | |
| ProfileScreen | Shortcut: Invite Friends | Invite `{ eventId }` or Alert | Stack back | placeholder | Alert if no event to attach |
| ProfileScreen | Edit Profile | Alert placeholder | — | placeholder | No edit screen |
| ProfileScreen | Logout | Root Auth | — | working | `signOut()` then `navigate(Auth)` |

### HostDashboardScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| HostDashboardScreen | ScreenHeader back | Profile | `goBack()` | working | Including loading/error |
| HostDashboardScreen | Revenue card | Alert placeholder | — | placeholder | |
| HostDashboardScreen | Active event card | CreateTab → EditEvent | Cross-tab | working | |
| HostDashboardScreen | Draft event card | CreateTab → EditEvent | Cross-tab | working | |
| HostDashboardScreen | Completed event card | HomeTab → EventDetail | Cross-tab | working | |
| HostDashboardScreen | Pending approval row | GuestList `{ eventId }` | Stack back | working | |
| HostDashboardScreen | Tool: Scan Ticket | TicketScannerPlaceholder or alert | Stack back | working | Alert if no hosted event |
| HostDashboardScreen | Tool: Guest List | GuestList `{ eventId }` | Stack back | working | Alert if no hosted event |
| HostDashboardScreen | Tool: Create Event | CreateTab → CreateEvent | Tab switch | working | |
| HostDashboardScreen | Active events empty CTA | CreateTab → CreateEvent | Cross-tab | working | |
| HostDashboardScreen | Subscription banner | Subscription | Stack back | working | |
| HostDashboardScreen | Billing link | Billing | Stack back | working | |

### GuestListScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| GuestListScreen | ScreenHeader back | HostDashboard | `goBack()` | working | All states |
| GuestListScreen | Tab filters | In-place guest list | — | in-place | Pending / Approved / Rejected / Checked-in |
| GuestListScreen | Approve / Reject | In-place + confirm alert | — | working | Mock moderation |
| GuestListScreen | Mark checked in | In-place + confirm alert | — | working | |
| GuestListScreen | Remove guest | Alert placeholder | — | placeholder | |
| GuestListScreen | Restore (rejected tab) | In-place + alert | — | working | |
| GuestListScreen | View ticket (checked-in) | TicketsTab → TicketDetail | Cross-tab | working | Alert if ticket missing |
| GuestListScreen | Guest row press | Alert placeholder | — | placeholder | Guest profile stub |
| GuestListScreen | Report / Blacklist | Confirm alert + mock service | — | placeholder | Stays on GuestList |

### TicketScannerPlaceholderScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| TicketScannerPlaceholderScreen | ScreenHeader back | HostDashboard | `goBack()` | working | |
| TicketScannerPlaceholderScreen | Scan QR | Alert placeholder | — | placeholder | |
| TicketScannerPlaceholderScreen | Manual code entry | Alert placeholder | — | placeholder | |

### MyEventsScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| MyEventsScreen | ScreenHeader back | Profile (typical) | `goBack()` | working | All states |
| MyEventsScreen | Event card | HomeTab → EventDetail | Cross-tab | working | |
| MyEventsScreen | Edit event (hosted) | CreateTab → EditEvent | Cross-tab | working | |
| MyEventsScreen | Create new event | CreateTab → CreateEvent | Cross-tab | working | |
| MyEventsScreen | Empty / hosted empty CTA | CreateTab → CreateEvent | Cross-tab | working | |
| MyEventsScreen | Joined empty CTA | HomeTab → HomeFeed | Cross-tab | working | |

### SubscriptionScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| SubscriptionScreen | (loading state) | — | **No back control** | missing | LoadingState only |
| SubscriptionScreen | ScreenHeader back | Previous Profile screen | `goBack()` | working | After load |
| SubscriptionScreen | Plan card select | Billing | Stack back | working | Also sets selected plan |
| SubscriptionScreen | Upgrade | Billing | Stack back | working | |
| SubscriptionScreen | Manage plan | Billing | Stack back | working | |

### BillingScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| BillingScreen | (loading state) | — | **No back control** | missing | LoadingState only |
| BillingScreen | ScreenHeader back | Previous Profile screen | `goBack()` | working | After load |
| BillingScreen | Add payment method | Alert placeholder | — | placeholder | |
| BillingScreen | Billing history row | Alert placeholder | — | placeholder | Invoice detail not implemented |

### InviteScreen

| Screen | Action | Target | Back behavior | Status | Notes |
|--------|--------|--------|---------------|--------|-------|
| InviteScreen | ScreenHeader back | Previous screen | `goBack()` | working | |
| InviteScreen | Copy invite link | Alert (shows URL) | — | placeholder | Clipboard not wired |
| InviteScreen | Share invite | Native share sheet | — | working | |

**Invite entry points:** Profile shortcut, RSVP confirmation, Ticket detail.

---

## Cross-tab navigation patterns

| From | Action | Target | Status |
|------|--------|--------|--------|
| EventDetail / RSVP / Notifications / GuestList / Profile cards | Open ticket | `TicketsTab → TicketDetail` | working |
| EventDetail / MyEvents / HostDashboard / Profile | Open event | `HomeTab → EventDetail` | working |
| Create publish / draft / HostDashboard / MyEvents | Create or edit | `CreateTab → CreateEvent` or `EditEvent` | working |
| Profile / Tickets empty states | Explore | `HomeTab → HomeFeed` | working |
| TicketDetail / RSVP | Invite flow | `ProfileTab → Invite` | working |

Implementation: `navigation.getParent()?.navigate(ROUTES.XTab, { screen, params })`.

---

## Back-action reference

| Context | Back control | Behavior |
|---------|--------------|----------|
| Nested stack screens with `ScreenHeader` | Header back chevron | `navigation.goBack()` → previous screen in same stack |
| Tab root screens (HomeFeed, Tickets, Profile gate) | None | User switches tabs or uses in-app CTAs |
| Bottom tab re-tap | Tab bar | Resets that tab’s stack to root screen |
| Auth modal | Continue browsing / success | `goBack()` or `replace(Main)` |
| Android hardware back | System | Follows React Navigation stack (not custom-handled per screen) |

---

## Summary

### 1. Main app flow

1. **Launch:** Splash → (Onboarding → Auth on first run) → **Main** with 4 tabs.  
2. **Discovery:** HomeFeed browse → EventDetail → join/RSVP → RSVPConfirmation → optional ticket or home.  
3. **Map:** HomeFeed → ExploreMap → pin/card → EventDetail.  
4. **Tickets:** Tickets tab → TicketDetail → optional WalletPlaceholder; notifications route into tickets.  
5. **Host:** Profile → HostDashboard → GuestList / Scanner / Create; My Events and edit flows cross into CreateTab.  
6. **Auth:** Inline gates on Create and Profile tabs; modal for protected actions (save, join, tickets); logout returns to Auth modal.

### 2. Working actions

- Full root entry path (Splash, Onboarding, Auth modal, returning-user shortcut to Main)
- All four bottom tabs with re-tap stack reset
- Home stack: feed → detail → RSVP, map, notifications
- Cross-tab navigation for events, tickets, create/edit, invite
- AuthRequiredModal → Auth → intent resume (`AuthIntentProvider`)
- Guest empty states on Tickets and inline auth on Create/Profile tabs
- Host dashboard tools, guest list moderation (mock), subscription → billing navigation
- Native share on event, ticket, RSVP, and invite flows
- Stack back headers on virtually all pushed screens **after loading completes**

### 3. Placeholder actions

- Search icon alert on HomeFeed (inline search still works)
- City selector confirmation alert; map recenter alert
- Host profile, guest profile, report event, join waitlist
- Edit event save/delete, guest removal, revenue card, payment method, invoice rows
- Ticket scanner QR / manual entry alerts
- Invite copy-link alert (share works)
- Google/Apple auth when Supabase is configured (error alert)
- Wallet screen is an intentional placeholder with working back/continue paths

### 4. Broken / missing actions

| Issue | Screen | Impact |
|-------|--------|--------|
| No back header during loading | TicketDetailScreen | User cannot exit while ticket loads |
| No back header during initial load | ExploreMapScreen | ~350ms window with no exit |
| No back header during loading | SubscriptionScreen, BillingScreen | User cannot exit while plan/billing loads |
| No event type filter UI | ExploreMapScreen | Hook supports filter; control not rendered |
| Invite with no events | ProfileScreen shortcut | Alert only — no navigation target |

No completely dead navigation buttons were found on loaded screens. Placeholders intentionally use alerts instead of routes.

---

**Related docs:** `docs/current-navigation-action-schema.md` (tabular action registry), `docs/stage-1-4-full-audit.md`  
**Verification:** Based on source inspection of `src/navigation/*`, `src/screens/*`, and `src/components/AuthRequiredModal.tsx` — no app code changed.

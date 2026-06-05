# Ćao — Current Navigation Action Schema

> **Purpose:** Single registry of every interactive control, its navigation target, back behavior, and wiring status.  
> **Updated:** After full navigation action system implementation.  
> **Architecture:** Root (`Splash`, `Onboarding`, `Auth` modal, `Main`) → 4 tabs → nested stacks.

**Status legend**

| Status | Meaning |
|--------|---------|
| **working** | Navigates or updates state as specified |
| **placeholder** | Intentional Alert / mock / production-deferred behavior |
| **missing** | No handler (should be fixed) |
| **wrong** | Navigates to unexpected destination |

---

## Global controls

### Bottom tabs (`MainTabNavigator`)

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| All tabs | Home tab | tab | Focus Home stack | `HomeTab` → `HomeFeed` | Re-tap resets to `HomeFeed` | working | — |
| All tabs | Create tab | tab | Focus Create stack | `CreateTab` → `CreateEvent` (gate) | Re-tap resets to `CreateEvent` | working | — |
| All tabs | Tickets tab | tab | Focus Tickets stack | `TicketsTab` → `Tickets` | Re-tap resets to `Tickets` | working | — |
| All tabs | Profile tab | tab | Focus Profile stack | `ProfileTab` → `Profile` (gate) | Re-tap resets to `Profile` | working | — |

### Auth modal & gates

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| Global | AuthRequiredModal → Log In | modal trigger | Opens auth | Root `Auth` `{ mode: login }` | Modal dismiss | working | — |
| Global | AuthRequiredModal → Sign Up | modal trigger | Opens auth | Root `Auth` `{ mode: signup }` | Modal dismiss | working | — |
| Global | AuthRequiredModal → Continue browsing | button | Closes modal | In-place | — | working | — |
| Global | Post-login intent resume | auto | Intent navigation | Per `AuthIntentProvider` | — | working | — |

---

## SplashScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| SplashScreen | Get Started | button | First launch → onboarding; returning user → main | `Onboarding` or `Main` → `HomeFeed` | — | working | — |

---

## OnboardingScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| OnboardingScreen | Continue (mid slides) | button | Next slide | In-place scroll | — | working | — |
| OnboardingScreen | Continue / Get Started (last) | button | Complete onboarding | Root `Auth` (replace) | — | working | — |
| OnboardingScreen | Skip | button | Complete onboarding | Root `Auth` (replace) | — | working | — |
| OnboardingScreen | Back | button | Previous slide or splash | Slide index −1 or `Splash` | `goBack()` on first slide | working | — |
| OnboardingScreen | Slide swipe | gesture | Updates slide index | In-place | — | working | — |

---

## AuthScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| AuthScreen | Google / Apple / Email success | form | Auth via `AuthForm` | `goBack()` if modal; else `Main` → `HomeFeed` | Modal dismiss | working | — |
| AuthScreen | Continue browsing | button | Guest entry | `Main` → `HomeFeed` or modal dismiss | — | working | — |

---

## HomeFeedScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| HomeFeedScreen | EventCard | card | Open detail | `EventDetail` `{ eventId }` | Stack back | working | — |
| HomeFeedScreen | FeaturedEventCard | card | Open detail | `EventDetail` | Stack back | working | — |
| HomeFeedScreen | SmallEventCard / HorizontalEventRow | card | Open detail | `EventDetail` | Stack back | working | — |
| HomeFeedScreen | CategoryPill | button | Toggle filter | In-place filter state | — | working | — |
| HomeFeedScreen | Search icon (`FeedHeader`) | icon | Focus search input | In-place | — | working | — |
| HomeFeedScreen | Notification icon | icon | Open notifications | `Notifications` | `ScreenHeader` back | working | — |
| HomeFeedScreen | Explore on Map CTA | button | Open map | `ExploreMap` | `ScreenHeader` back | working | — |
| HomeFeedScreen | Save event icon | icon | Toggle saved / auth modal | In-place / auth modal | — | working | — |
| HomeFeedScreen | City selector pill | button | Cycle mock cities | In-place | — | working | — |
| HomeFeedScreen | Clear filters | button | Reset filters | In-place | — | working | — |

---

## EventDetailScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| EventDetailScreen | Back (`ScreenHeader`) | back action | Pop stack | Previous Home stack screen | `goBack()` | working | — |
| EventDetailScreen | Share | button | Native share sheet | In-place | — | working | — |
| EventDetailScreen | Favorite (`SaveEventButton`) | icon | Toggle saved / auth | In-place / auth modal | — | working | — |
| EventDetailScreen | Host card | card | Host profile stub | Alert placeholder | — | placeholder | Production host profile |
| EventDetailScreen | Join / Request / Buy CTA | button | Auth + RSVP flow | `RSVPConfirmation` `{ eventId }` | Stack back | working | — |
| EventDetailScreen | View Ticket CTA | button | Cross-tab ticket | `TicketsTab` → `TicketDetail` | Tab + stack back | working | — |
| EventDetailScreen | Join Waitlist CTA | button | Waitlist stub | Alert placeholder | — | placeholder | Production waitlist |
| EventDetailScreen | Open in Maps | button | Map discovery | `ExploreMap` | Stack back | working | — |
| EventDetailScreen | Report Event | button | Report stub | Alert placeholder | — | placeholder | Production reporting |

---

## ExploreMapScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| ExploreMapScreen | Back (`ScreenHeader`) | back action | Pop stack | `HomeFeed` | `goBack()` | working | — |
| ExploreMapScreen | Map pin | icon | Select event | In-place selection | — | working | — |
| ExploreMapScreen | Event preview card | card | Open detail | `EventDetail` | Stack back | working | — |
| ExploreMapScreen | View Event button | button | Open detail | `EventDetail` | Stack back | working | — |
| ExploreMapScreen | Category filter | button | Filter map list | In-place | — | working | — |
| ExploreMapScreen | Search bar | form | Filter events | In-place | — | working | — |
| ExploreMapScreen | Recenter | button | GPS stub | Alert placeholder | — | placeholder | Production GPS |
| ExploreMapScreen | Event type filter | — | Hook exists, no UI | — | — | missing | Optional filter UI |
| ExploreMapScreen | Clear filters | button | Reset filters | In-place | — | working | — |

---

## NotificationsScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| NotificationsScreen | Back (`ScreenHeader`) | back action | Pop stack | `HomeFeed` | `goBack()` | working | — |
| NotificationsScreen | Notification row | card | Mark read + open ticket | `TicketsTab` → `TicketDetail` `{ ticketId }` | Tab + stack back | working | — |
| NotificationsScreen | Empty state | — | Copy only | — | — | working | — |

---

## RSVPConfirmationScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| RSVPConfirmationScreen | Back (`ScreenHeader`) | back action | Pop stack | `EventDetail` | `goBack()` | working | — |
| RSVPConfirmationScreen | View Ticket | button | Ticket detail or list | `TicketsTab` → `TicketDetail` or `Tickets` | Tab + stack back | working | — |
| RSVPConfirmationScreen | Back to Home | button | Reset home stack | `HomeFeed` | — | working | — |
| RSVPConfirmationScreen | Share Invite | button | Native share | In-place | — | working | — |
| RSVPConfirmationScreen | Invite Friends | button | Invite screen | `ProfileTab` → `Invite` `{ eventId }` | Tab + stack back | working | — |

---

## CreateEventScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| CreateEventScreen | Cancel | button | Exit wizard | Pop Create stack | `goBack()` | working | — |
| CreateEventScreen | Next / Back steps | button | Wizard navigation | In-place step index | Step back | working | — |
| CreateEventScreen | Event type / category cards | card | Update form state | In-place | — | working | — |
| CreateEventScreen | Toggles (address, approval, re-entry) | form | Update form state | In-place | — | working | — |
| CreateEventScreen | Save Draft | button | Save + navigate | `ProfileTab` → `MyEvents` | Tab + stack back | working | — |
| CreateEventScreen | Publish Event | button | Create event + choose destination | `HomeTab` → `EventDetail` or `ProfileTab` → `MyEvents` | Cross-tab | working | — |
| CreateEventScreen | Guest gate | modal | Auth required screen | Inline gate / auth modal | — | working | — |

---

## EditEventScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| EditEventScreen | Back (`ScreenHeader`) | back action | Pop stack | Previous Create/Profile screen | `goBack()` | working | — |
| EditEventScreen | Save Changes | button | Placeholder save | Alert → `MyEvents` | Stack back | placeholder | Production edit API |
| EditEventScreen | Delete Event | button | Confirm placeholder | Alert → `MyEvents` | Stack back | placeholder | Production delete |
| EditEventScreen | Cancel | button | Pop stack | Previous screen | `goBack()` | working | — |

**Entry points:** Host Dashboard event cards, My Events edit button → `CreateTab` → `EditEvent` `{ eventId }`.

---

## TicketsScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| TicketsScreen | Ticket card | card | Open detail | `TicketDetail` `{ ticketId }` | `ScreenHeader` back | working | — |
| TicketsScreen | Unlock tickets (guest) | button | Auth modal | Auth flow | — | working | — |
| TicketsScreen | Explore Events empty CTA | button | Cross-tab home | `HomeTab` → `HomeFeed` | Tab switch | working | — |

---

## TicketDetailScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| TicketDetailScreen | Back (`ScreenHeader`) | back action | Pop stack | `Tickets` | `goBack()` | working | — |
| TicketDetailScreen | Add to Apple Wallet | button | Wallet placeholder | `WalletPlaceholder` `{ ticketId }` | Stack back | working | — |
| TicketDetailScreen | Add to Google Wallet | button | Wallet placeholder | `WalletPlaceholder` `{ ticketId }` | Stack back | working | — |
| TicketDetailScreen | Share Invite (share sheet) | button | Native share | In-place | — | working | — |
| TicketDetailScreen | Share Invite (screen) | button | Invite flow | `ProfileTab` → `Invite` `{ eventId }` | Cross-tab | working | — |
| TicketDetailScreen | Open in Maps | button | Maps service / alert | External maps or alert | — | working | — |
| TicketDetailScreen | Refresh QR | button | Refresh mock QR token | In-place + success alert | — | working | — |
| TicketDetailScreen | QR display | — | Visible when approved | In-place | — | working | — |

---

## WalletPlaceholderScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| WalletPlaceholderScreen | Back (`ScreenHeader`) | back action | Pop stack | `TicketDetail` | `goBack()` | working | — |
| WalletPlaceholderScreen | Back to Ticket | button | Pop stack | `TicketDetail` | `goBack()` | working | — |
| WalletPlaceholderScreen | Continue to Tickets | button | Tickets list | `Tickets` | Stack root | working | — |

---

## ProfileScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| ProfileScreen | Edit Profile | button | Placeholder | Alert | — | placeholder | Production edit screen |
| ProfileScreen | My Tickets shortcut | button | Cross-tab | `TicketsTab` → `Tickets` | Tab switch | working | — |
| ProfileScreen | Host Dashboard | button | Profile stack | `HostDashboard` | `ScreenHeader` back | working | — |
| ProfileScreen | My Events | button | Profile stack | `MyEvents` | `ScreenHeader` back | working | — |
| ProfileScreen | Subscription | button | Profile stack | `Subscription` | `ScreenHeader` back | working | — |
| ProfileScreen | Billing | button | Profile stack | `Billing` | `ScreenHeader` back | working | — |
| ProfileScreen | Invite Friends | button | Invite flow | `Invite` `{ eventId }` | Stack back | working | — |
| ProfileScreen | Event cards (sections) | card | Cross-tab detail | `HomeTab` → `EventDetail` | Cross-tab | working | — |
| ProfileScreen | Logout | button | Sign out + auth | Root `Auth` | — | working | — |

---

## HostDashboardScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| HostDashboardScreen | Back (`ScreenHeader`) | back action | Pop stack | `Profile` | `goBack()` | working | — |
| HostDashboardScreen | Guest List tool | button | Guest list or alert | `GuestList` `{ eventId }` | Stack back | working | — |
| HostDashboardScreen | Scan Ticket tool | button | Scanner or alert | `TicketScannerPlaceholder` or alert | Stack back | working | — |
| HostDashboardScreen | Create Event tool | button | Cross-tab create | `CreateTab` → `CreateEvent` | Tab switch | working | — |
| HostDashboardScreen | Active/draft event cards | card | Edit event | `CreateTab` → `EditEvent` | Cross-tab | working | — |
| HostDashboardScreen | Completed event cards | card | Event detail | `HomeTab` → `EventDetail` | Cross-tab | working | — |
| HostDashboardScreen | Pending approval rows | row | Guest list | `GuestList` `{ eventId }` | Stack back | working | — |
| HostDashboardScreen | Subscription banner | button | Subscription | `Subscription` | Stack back | working | — |
| HostDashboardScreen | Billing link | button | Billing | `Billing` | Stack back | working | — |
| HostDashboardScreen | Revenue card | card | Revenue stub | Alert placeholder | — | placeholder | Production analytics |

---

## GuestListScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| GuestListScreen | Back (`ScreenHeader`) | back action | Pop stack | `HostDashboard` | `goBack()` | working | — |
| GuestListScreen | Tab filters | button | Filter guest list | In-place | — | working | — |
| GuestListScreen | Approve / Reject | button | Mock state update | In-place + alert | — | working | — |
| GuestListScreen | Mark checked in | button | Mock check-in | In-place + alert | — | working | — |
| GuestListScreen | Remove guest | button | Placeholder | Alert | — | placeholder | Production removal |
| GuestListScreen | View ticket | button | Ticket detail | `TicketsTab` → `TicketDetail` | Cross-tab | working | — |
| GuestListScreen | Guest row press | card | Guest profile stub | Alert placeholder | — | placeholder | Guest profile screen |
| GuestListScreen | Report / Blacklist | button | Mock moderation | Alert + mock service | — | placeholder | Production moderation |

---

## TicketScannerPlaceholderScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| TicketScannerPlaceholderScreen | Back (`ScreenHeader`) | back action | Pop stack | `HostDashboard` | `goBack()` | working | — |
| TicketScannerPlaceholderScreen | Scan QR | button | Camera stub | Alert placeholder | — | placeholder | Production scanner |
| TicketScannerPlaceholderScreen | Manual code entry | button | Manual entry stub | Alert placeholder | — | placeholder | Production manual entry |

---

## MyEventsScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| MyEventsScreen | Back (`ScreenHeader`) | back action | Pop stack | `Profile` | `goBack()` | working | — |
| MyEventsScreen | Event cards | card | Event detail | `HomeTab` → `EventDetail` | Cross-tab | working | — |
| MyEventsScreen | Edit event (hosted) | button | Edit screen | `CreateTab` → `EditEvent` | Cross-tab | working | — |
| MyEventsScreen | Create new event | button | Create wizard | `CreateTab` → `CreateEvent` | Cross-tab | working | — |

---

## SubscriptionScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| SubscriptionScreen | Back (`ScreenHeader`) | back action | Pop stack | Previous Profile screen | `goBack()` | working | — |
| SubscriptionScreen | Choose plan card | card | Select + billing | `Billing` | Stack back | working | — |
| SubscriptionScreen | Upgrade | button | Billing flow | `Billing` | Stack back | working | — |
| SubscriptionScreen | Manage plan | button | Billing flow | `Billing` | Stack back | working | — |

---

## BillingScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| BillingScreen | Back (`ScreenHeader`) | back action | Pop stack | Previous Profile screen | `goBack()` | working | — |
| BillingScreen | Add payment method | card | Payment stub | Alert placeholder | — | placeholder | Production payments |
| BillingScreen | View invoice row | row | Invoice stub | Alert placeholder | — | placeholder | Invoice detail screen |

---

## InviteScreen

| Screen | Element | Type | Current behavior | Target | Back behavior | Status | Fix needed |
|--------|---------|------|------------------|--------|---------------|--------|------------|
| InviteScreen | Back (`ScreenHeader`) | back action | Pop stack | Previous screen | `goBack()` | working | — |
| InviteScreen | Copy invite link | button | Show link in alert | Alert (clipboard deferred) | — | placeholder | Native clipboard |
| InviteScreen | Share invite | button | Native share sheet | In-place | — | working | — |

**Entry points:** Profile Invite Friends, RSVP confirmation, Ticket Detail share invite.

---

## TypeScript navigation types

| File | Status |
|------|--------|
| `src/types/navigation.ts` | All param lists defined; global `ReactNavigation.RootParamList` augmentation added |
| Screen props | Exported per screen from `navigation.ts` |
| Nested navigation | Cross-tab via `navigation.getParent()?.navigate(...)` |

---

## Remaining placeholders (intentional)

Production-only features still using Alert / placeholder screens:

- Host profile, guest profile, report event, join waitlist
- Revenue analytics, invoice detail, payment methods, subscription payment processing
- QR camera scanner, manual code entry, live map GPS recenter
- Edit event persistence, guest removal, clipboard copy
- Explore map event type filter UI (hook ready)

---

## Files changed in this implementation

**New:** `src/components/ScreenHeader.tsx`, `docs/current-navigation-action-schema.md`

**Updated components:** `HostEventStatusCard`, `GuestListItem`, `BillingHistoryRow`, `RevenuePlaceholderCard`, `PaymentMethodPlaceholder`, `components/index.ts`

**Updated screens:** All stack screens listed above; onboarding/auth flow screens

**Updated types/copy:** `src/types/navigation.ts`, `src/constants/copy.ts`

**Verification:** `npm run typecheck` — **passed**

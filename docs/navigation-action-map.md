# Ćao Navigation Action Map

> **Purpose:** Every clickable control, tab, card, icon, CTA, and placeholder action with a defined destination or behavior.  
> **Source:** Code audit of current app (Expo SDK 54, mock/local data). Documentation only — no code changes.  
> **Checkpoint:** 12 — Final Polish (navigation control registry)  
> **Companion:** [`checkpoint-12.md`](./checkpoint-12.md) — polish deliverables + verification

---

## Checkpoint 12 — navigation control registry

This file is the **Navigation Action Map control** deliverable for Checkpoint 12. Use it as the single source of truth when wiring or reviewing navigation — not ad-hoc screen reads.

| Registry section | What it controls |
|------------------|------------------|
| Global behaviors | Tab bar, back gestures, `AuthRequiredModal`, post-login intents |
| Per-screen blocks | Each action in `Action / Type / Destination / Condition / State change / Notes` format |
| Missing / unwired | Controls that exist in UI but lack navigation or feedback |
| Implementation priority | What to wire next (MVP → polish → production placeholder) |
| Appendix | Typed route params + navigation source files |

**Format for each control**

```
Action: <label>
Type: button | tab | card | gesture | …
Destination: <route or in-place behavior>
Condition: <when it applies>
State change: <store/service updates>
Notes: wiring status, placeholders, gaps
```

---

## Navigation architecture

```
RootStack
├── Splash
├── Onboarding
├── Main → MainTabNavigator (4 tabs)
│   ├── HomeTab → HomeStack
│   ├── CreateTab → CreateStack
│   ├── TicketsTab → TicketsStack
│   └── ProfileTab → ProfileStack
└── Auth (modal)
```

**Global behaviors**

| Control | Type | Destination | Condition | State change | Notes |
|---------|------|-------------|-----------|--------------|-------|
| Bottom tab: Home | tab | `HomeTab` → `HomeFeed` | Always | Focus Home stack | Re-press tab resets Home stack to `HomeFeed` if nested |
| Bottom tab: Create | tab | `CreateTab` → `CreateEvent` (gate) | Always | Focus Create stack | Re-press resets to `CreateEvent` root |
| Bottom tab: Tickets | tab | `TicketsTab` → `Tickets` | Always | Focus Tickets stack | Re-press resets to `Tickets` root |
| Bottom tab: Profile | tab | `ProfileTab` → `Profile` (gate) | Always | Focus Profile stack | Guest sees `ProfileAuthScreen`; logged-in sees `ProfileScreen` |
| System back / swipe back | gesture | Previous screen in current stack | Stack depth > 1 | Pop stack | All stacks use `headerShown: false` — no in-app back header on most screens |
| `AuthRequiredModal` → Log In | button | Root `Auth` modal `{ mode: 'login' }` | Guest protected action | Closes modal; sets pending auth intent | Rendered globally from `RootNavigator` |
| `AuthRequiredModal` → Sign Up | button | Root `Auth` modal `{ mode: 'signup' }` | Guest protected action | Closes modal; sets pending auth intent | Same modal |
| `AuthRequiredModal` → Continue browsing | button | Close modal | Always | Clears pending auth action | Does not navigate |
| Post-login intent resume | auto | See `AuthIntentProvider` | User signs in with pending intent | Navigates per intent type | Resume callback takes priority over intent navigation |

**Auth intent destinations (after login, no resume callback)**

| Intent type | Destination |
|-------------|-------------|
| `view_ticket` / `view_qr` | `TicketsTab` → `TicketDetail` |
| `navigate_create` | `CreateTab` → `CreateEvent` |
| `navigate_tickets` | `TicketsTab` → `Tickets` |
| `navigate_profile` | `ProfileTab` → `Profile` |
| `join_event`, `buy_ticket`, `rsvp`, `unlock_address`, `chat_host`, `save_favorite` | `HomeTab` → `EventDetail` `{ eventId }` |

---

## SplashScreen

Screen: **SplashScreen**  
Route: Root `Splash`

---

**Action:** Get Started  
**Type:** button  
**Destination:** If onboarding completed → `Main` → `HomeTab` → `HomeFeed` (replace). Else → `Onboarding`.  
**Condition:** `hasCompletedOnboarding` from `onboardingStore`  
**State change:** None on Splash (onboarding flag set later on Onboarding finish/skip)  
**Notes:** No auto-advance; user must tap.

---

## OnboardingScreen

Screen: **OnboardingScreen**  
Route: Root `Onboarding`

---

**Action:** Continue (primary button)  
**Type:** button  
**Destination:** Next slide (scroll) OR if last slide → `Main` → `HomeTab` → `HomeFeed` (replace)  
**Condition:** `index < slides.length - 1` vs last slide  
**State change:** Last slide / skip calls `completeOnboarding()` → persists onboarding done  
**Notes:** Button label switches to “Get Started” on final slide.

---

**Action:** Back  
**Type:** button  
**Destination:** *Not implemented*  
**Condition:** —  
**State change:** —  
**Notes:** **MISSING** — no back control in UI; user can only swipe horizontally.

---

**Action:** Skip  
**Type:** button (header `TextButton`)  
**Destination:** `Main` → `HomeTab` → `HomeFeed` (replace)  
**Condition:** Any slide  
**State change:** `completeOnboarding()`  
**Notes:** Same end state as finishing all slides.

---

**Action:** Slide swipe  
**Type:** gesture  
**Destination:** Updates slide index in-place  
**Condition:** Horizontal paging `FlatList`  
**State change:** Local `index` state  
**Notes:** Does not navigate away until Continue/Skip.

---

## AuthScreen

Screen: **AuthScreen**  
Route: Root `Auth` (modal presentation)

Also used via: `AuthRequiredModal`, inline `AuthForm` on Profile/Create gates (not this route).

---

**Action:** Continue with Google  
**Type:** button (`SocialAuthButton` in `AuthForm`)  
**Destination:** On success → `navigation.goBack()` if can go back; else if no pending action → `Main` → `ProfileTab` → `Profile`. If pending action → `AuthIntentProvider` navigates after login.  
**Condition:** Mock auth always succeeds in dev  
**State change:** Mock user persisted (`SecureStore`); `authStore.user` set  
**Notes:** Also on ProfileAuthScreen / AuthRequiredScreen / Create gate via same `AuthForm`.

---

**Action:** Continue with Apple  
**Type:** button  
**Destination:** Same as Google  
**Condition:** Mock auth  
**State change:** Same as Google  
**Notes:** Creates distinct mock user email.

---

**Action:** Continue with Email (gate layout)  
**Type:** button  
**Destination:** Expands inline email/password/name fields on same screen (no route change)  
**Condition:** `AuthForm layout="gate"` and email form hidden  
**State change:** Local `showEmailForm = true`  
**Notes:** On ProfileAuthScreen / gates only until expanded.

---

**Action:** Email Login (`Log In` button)  
**Type:** form / button  
**Destination:** On success → same as Google (`onSuccess` / intent resume)  
**Condition:** Valid email + password (mock accepts any)  
**State change:** Mock user in store + SecureStore  
**Notes:** Full layout shows email form immediately on `AuthScreen`.

---

**Action:** Sign Up (`Sign Up` button)  
**Type:** form / button  
**Destination:** On success → same as login  
**Condition:** Valid email + password; optional name  
**State change:** New mock user id from email  
**Notes:** No separate signup screen — same form.

---

**Action:** Continue as Guest  
**Type:** button  
**Destination:** *Not labeled “Continue as Guest” in app* — see **Continue browsing** below  
**Condition:** —  
**Notes:** Product spec name; implementation uses `Continue browsing`.

---

**Action:** Continue browsing  
**Type:** button  
**Destination:** Clears pending action; `goBack()` if modal; else `Main` → `HomeTab` → `HomeFeed` (replace)  
**Condition:** Always  
**State change:** Clears `authIntentStore.pendingAction`  
**Notes:** Guest remains guest.

---

## ProfileAuthScreen (guest Profile tab)

Screen: **ProfileAuthScreen** (via `ProfileGate`, not a separate route)  
Route: `ProfileTab` → `Profile`

---

**Action:** Continue with Google / Apple / Email  
**Type:** button / form  
**Destination:** Same as AuthScreen; intent `{ type: 'navigate_profile' }`  
**Condition:** Guest on Profile tab  
**State change:** Login → `ProfileScreen`  
**Notes:** After login, `AuthIntentProvider` ensures Profile tab.

---

**Action:** Continue browsing  
**Type:** button  
**Destination:** `HomeTab` → `HomeFeed` (via parent tab navigator)  
**Condition:** Guest  
**State change:** None  
**Notes:** Stays guest; leaves Profile auth gate visible on return.

---

## HomeFeedScreen

Screen: **HomeFeedScreen**  
Route: `HomeTab` → `HomeFeed`

---

**Action:** Home tab  
**Type:** tab  
**Destination:** `HomeFeed` (or reset from nested Home screen)  
**Condition:** Always  
**State change:** Tab focus  
**Notes:** See global tab behavior.

---

**Action:** Create tab  
**Type:** tab  
**Destination:** `CreateTab` → `CreateEventGate`  
**Condition:** Always  
**Notes:** Guest sees Create auth gate.

---

**Action:** Tickets tab  
**Type:** tab  
**Destination:** `TicketsTab` → `Tickets`  
**Condition:** Always  
**Notes:** Guest sees tickets unlock empty state.

---

**Action:** Profile tab  
**Type:** tab  
**Destination:** `ProfileTab` → `ProfileGate`  
**Condition:** Always  
**Notes:** Guest → ProfileAuthScreen.

---

**Action:** Event card press (`EventCard`)  
**Type:** card  
**Destination:** `HomeTab` → `EventDetail` `{ eventId }`  
**Condition:** Card in category horizontal rows  
**State change:** None  
**Notes:** Only discoverable events shown (invite-only filtered).

---

**Action:** Featured event press (`FeaturedEventCard`)  
**Type:** card  
**Destination:** `HomeTab` → `EventDetail` `{ eventId }`  
**Condition:** Trending section  
**State change:** None  
**Notes:** —

---

**Action:** Category pill press (quick filters)  
**Type:** button  
**Destination:** In-place filter on feed (no navigation)  
**Condition:** `HOME_FEED_QUICK_FILTERS` — toggles `activeFilter`  
**State change:** Local filter state; may show feed empty state  
**Notes:** Not the same as event category sections (those are separate horizontal lists).

---

**Action:** Search icon (header)  
**Type:** icon  
**Destination:** Focuses inline `SearchBar` (no route change)  
**Condition:** Always  
**State change:** Keyboard focus  
**Notes:** Search filters feed in-place.

---

**Action:** Search text input  
**Type:** form  
**Destination:** In-place filter on feed  
**Condition:** Typing in `SearchBar`  
**State change:** `searchQuery` in `useHomeFeed`  
**Notes:** —

---

**Action:** Notification icon  
**Type:** icon  
**Destination:** `HomeTab` → `Notifications`  
**Condition:** Always  
**State change:** Push Home stack  
**Notes:** —

---

**Action:** Explore on Map CTA  
**Type:** button  
**Destination:** `HomeTab` → `ExploreMap`  
**Condition:** Always  
**State change:** Push Home stack  
**Notes:** Secondary button below quick filters.

---

**Action:** Save event icon (`SaveEventButton` on cards)  
**Type:** icon  
**Destination:** Guest → `AuthRequiredModal` (save favorite intent). Logged-in → toggle local saved list (no navigation).  
**Condition:** `useSavedEventsStore`  
**State change:** Guest: pending intent; logged-in: `savedEventIds` in Zustand  
**Notes:** On cards inside feed; also on `SmallEventCard` elsewhere.

---

**Action:** City selector pill  
**Type:** button  
**Destination:** Cycles city in-place (`HOME_FEED_CITIES` rotation)  
**Condition:** Always  
**State change:** `selectedCity` → refilters “Near You” section  
**Notes:** Not a picker modal — cycles on tap.

---

**Action:** Clear filters (empty state)  
**Type:** button  
**Destination:** In-place — clears search + quick filter  
**Condition:** `!hasVisibleEvents`  
**State change:** Resets filter state  
**Notes:** —

---

## EventDetailScreen

Screen: **EventDetailScreen**  
Route: `HomeTab` → `EventDetail` `{ eventId }`

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to previous Home stack screen (usually `HomeFeed`)  
**Condition:** Stack depth > 1  
**Notes:** Error state also has explicit **Go back** `TextButton`.

---

**Action:** Share  
**Type:** button (`DetailActionBar`)  
**Destination:** Native `Share.share` sheet (no in-app route)  
**Condition:** Event loaded  
**State change:** None  
**Notes:** Share message includes mock invite URL.

---

**Action:** Favorite (save)  
**Type:** icon (`SaveEventButton`)  
**Destination:** Guest → modal auth. Logged-in → toggle saved (no navigation).  
**Condition:** Same as feed save  
**Notes:** —

---

**Action:** Host card  
**Type:** card  
**Destination:** *None — not pressable*  
**Condition:** `HostCard` rendered without `onPress`  
**Notes:** **UNWIRED** — visual only; chevron hidden.

---

**Action:** Join Event / Request to Join / Request Access (sticky CTA)  
**Type:** button (`StickyEventCTA`)  
**Destination:** Guest → `AuthRequiredModal` then on success → mock RSVP → `HomeTab` → `RSVPConfirmation` `{ eventId }`. Logged-in → same RSVP flow without modal.  
**Condition:** CTA variant `request_to_join` or `join_event`; free / invite-only events  
**State change:** Mock guest RSVP created; navigates to confirmation  
**Notes:** Label varies by `eventCtaState`.

---

**Action:** Request to Join (invite-only label)  
**Type:** button  
**Destination:** Same as above with `requestAccessAuthConfig`  
**Condition:** `EventType.InviteOnly`  
**Notes:** —

---

**Action:** Buy Ticket (sticky CTA)  
**Type:** button  
**Destination:** Guest → modal (`buyTicketAuthConfig`) → same RSVP/join mock flow → `RSVPConfirmation`  
**Condition:** `EventType.Paid`  
**State change:** Mock request (not real payment)  
**Notes:** **Placeholder payment** — no checkout screen.

---

**Action:** Join Waitlist  
**Type:** button  
**Destination:** Guest → modal → mock join → `RSVPConfirmation`  
**Condition:** `goingCount >= capacity`  
**Notes:** Waitlist not distinct from join in mock service.

---

**Action:** View Ticket (sticky CTA)  
**Type:** button  
**Destination:** `TicketsTab` → `TicketDetail` `{ ticketId }`  
**Condition:** User has approved/checked-in ticket; variant `view_ticket`  
**State change:** Cross-tab navigation  
**Notes:** Guest path uses auth modal + resume callback.

---

**Action:** Pending approval / Request rejected (status banner)  
**Type:** label  
**Destination:** None — disabled banner, no button  
**Condition:** CTA variants `pending_approval`, `request_rejected`  
**Notes:** Sticky CTA hidden; status text shown instead.

---

**Action:** Open Map / Location  
**Type:** —  
**Destination:** *Not implemented on Event Detail*  
**Condition:** `LocationSection` is display-only  
**Notes:** **MISSING** — no maps deep link from event detail. Maps open exists on Ticket Detail via service but **no UI button** there either.

---

**Action:** Report Event  
**Type:** —  
**Destination:** *Not implemented*  
**Notes:** **MISSING** from EventDetailScreen.

---

**Action:** Guest avatars (`AvatarGroup`)  
**Type:** —  
**Destination:** *Not pressable*  
**Notes:** Display only.

---

## ExploreMapScreen

Screen: **ExploreMapScreen**  
Route: `HomeTab` → `ExploreMap`

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to `HomeFeed`  
**Notes:** No header back button.

---

**Action:** Event pin press (`MapPin`)  
**Type:** icon / button  
**Destination:** In-place — selects pin (`selectedEventId`); shows selected preview below map  
**Condition:** Filtered discoverable events (max 6 pins)  
**Notes:** Does not navigate until “View Event”.

---

**Action:** Event preview card press (`MapEventPreviewCard`)  
**Type:** card  
**Destination:** `HomeTab` → `EventDetail` `{ eventId }`  
**Condition:** Card in horizontal list or selected preview  
**Notes:** —

---

**Action:** View Event (selected preview button)  
**Type:** button  
**Destination:** `HomeTab` → `EventDetail` `{ eventId }`  
**Condition:** Pin selected  
**Notes:** —

---

**Action:** Category filter (`MapFilterBar` / `CategoryPill`)  
**Type:** button  
**Destination:** In-place filter on map events  
**Condition:** Category pills + “All”  
**State change:** `categoryFilter` in `useExploreMap`  
**Notes:** —

---

**Action:** Event type filter  
**Type:** button  
**Destination:** *Not exposed in UI* — hook supports `eventTypeFilter` but screen does not render control  
**Notes:** **MISSING / UNWIRED** in ExploreMapScreen.

---

**Action:** Search bar  
**Type:** form  
**Destination:** In-place filter  
**State change:** `searchQuery`  
**Notes:** —

---

**Action:** Recenter map  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING** — placeholder map only.

---

**Action:** Clear filters (empty state)  
**Type:** button  
**Destination:** In-place reset filters  
**Condition:** No map events  
**Notes:** —

---

## NotificationsScreen

Screen: **NotificationsScreen**  
Route: `HomeTab` → `Notifications`

---

**Action:** Notification item press  
**Type:** card  
**Destination:** *Not implemented* — no notification list items  
**Notes:** Screen shows `AnimationPlaceholder` only.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to previous Home screen  
**Notes:** —

---

## RSVPConfirmationScreen

Screen: **RSVPConfirmationScreen**  
Route: `HomeTab` → `RSVPConfirmation` `{ eventId }`

---

**Action:** View Ticket / My Tickets (primary button)  
**Type:** button  
**Destination:** `TicketsTab` → `Tickets` (not TicketDetail directly)  
**Condition:** After successful join request  
**Notes:** Label uses `copy.profile.shortcuts.tickets` (“My Tickets”).

---

**Action:** Back to Home  
**Type:** button  
**Destination:** *Not implemented as dedicated button*  
**Notes:** **MISSING** — user must use system back or tabs.

---

**Action:** Share Invite  
**Type:** button  
**Destination:** *Not implemented on this screen*  
**Notes:** **MISSING** — share exists on TicketDetail / EventDetail only.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop (typically to `EventDetail`)  
**Notes:** —

---

## CreateEventScreen (via CreateEventGate)

Screen: **CreateEventGate** → **CreateEventScreen** when authenticated  
Route: `CreateTab` → `CreateEvent`

Guest gate: **AuthRequiredScreen** with intent `navigate_create`.

---

**Action:** Next step  
**Type:** button (`FormStepNav`)  
**Destination:** In-place — advances wizard step 0→3  
**Condition:** Not on last step  
**State change:** Local step index; validates current step  
**Notes:** Scrolls to top on validation failure.

---

**Action:** Previous step / Back  
**Type:** button  
**Destination:** In-place — previous wizard step  
**Condition:** `step > 0`  
**Notes:** On last step, Back is in footer beside Publish.

---

**Action:** Select event type (Free / Paid / Invite Only)  
**Type:** card  
**Destination:** In-place — sets `form.eventType` step 0  
**State change:** May auto-adjust visibility/approval fields  
**Notes:** —

---

**Action:** Select category  
**Type:** card  
**Destination:** In-place — sets `form.category` step 1  
**Notes:** —

---

**Action:** Hide address until approval toggle  
**Type:** form (`ToggleField`)  
**Destination:** In-place — updates form step 3/4  
**Notes:** On schedule/rules steps depending on wizard.

---

**Action:** Approval required toggle  
**Type:** form  
**Destination:** In-place — updates form (disabled when Invite Only)  
**Notes:** —

---

**Action:** Re-entry allowed toggle  
**Type:** form  
**Destination:** In-place — updates form  
**Notes:** —

---

**Action:** Save Draft  
**Type:** button  
**Destination:** In-place — persists draft to local store + `Alert` confirmation  
**Condition:** Last step  
**State change:** `createEventStore` draft  
**Notes:** Does not navigate away.

---

**Action:** Publish Event  
**Type:** button  
**Destination:** On success → `Alert` with action → optional `ProfileTab` → `HostDashboard`  
**Condition:** Validation passes; mock publish  
**State change:** Mock event added to local events state  
**Notes:** User must tap alert button to go to Host Dashboard.

---

**Action:** Cancel  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING** — no cancel/discard flow.

---

**Action:** Continue browsing (Create gate)  
**Type:** button  
**Destination:** `HomeTab` → `HomeFeed`  
**Condition:** Guest on Create tab  
**Notes:** —

---

## EditEventScreen

Screen: **EditEventScreen**  
Route: `CreateTab` → `EditEvent` `{ eventId }`

---

**Action:** Save Changes  
**Type:** button  
**Destination:** *Not implemented* — placeholder screen only  
**Notes:** `AnimationPlaceholder` + copy.

---

**Action:** Delete Event  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING**.

---

**Action:** Cancel  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING**.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop Create stack  
**Notes:** No programmatic navigation to this screen from Host Dashboard yet.

---

## TicketsScreen

Screen: **TicketsScreen**  
Route: `TicketsTab` → `Tickets`

---

**Action:** Ticket card press (approved / pending / past)  
**Type:** card  
**Destination:** `TicketsTab` → `TicketDetail` `{ ticketId }`  
**Condition:** Logged-in with tickets  
**Notes:** Same handler for all sections.

---

**Action:** Pending ticket press  
**Type:** card  
**Destination:** Same as ticket card  
**Notes:** —

---

**Action:** Unlock tickets (guest empty state primary)  
**Type:** button  
**Destination:** Opens `AuthRequiredModal` (`unlockTicketsAuthConfig`)  
**Condition:** Guest  
**Notes:** Does not navigate until login.

---

**Action:** Explore Events CTA (guest secondary / logged-in empty)  
**Type:** button  
**Destination:** `HomeTab` → `HomeFeed`  
**Condition:** Guest or logged-in with no tickets  
**Notes:** —

---

## TicketDetailScreen

Screen: **TicketDetailScreen**  
Route: `TicketsTab` → `TicketDetail` `{ ticketId }`

---

**Action:** Add to Apple Wallet  
**Type:** button  
**Destination:** Mock wallet service call → `Alert` (production message) — **does not** navigate to `WalletPlaceholder`  
**Condition:** Ticket loaded  
**Notes:** Intentionally alert-only per Checkpoint 9.

---

**Action:** Add to Google Wallet  
**Type:** button  
**Destination:** Same as Apple  
**Notes:** —

---

**Action:** Share Invite  
**Type:** button  
**Destination:** Native share sheet  
**Notes:** —

---

**Action:** Open in Maps  
**Type:** button  
**Destination:** *Not in UI* — `useTicketDetail.openMaps` exists but no button wired  
**Notes:** **UNWIRED** service hook.

---

**Action:** Show QR  
**Type:** display  
**Destination:** In-place — `QRCodeDisplay` when ticket approved and QR visible  
**Condition:** `isQrVisible(ticket)`  
**Notes:** Not a separate screen.

---

**Action:** Refresh QR  
**Type:** button  
**Destination:** *Not implemented* — QR shows refresh interval text only; no refresh button  
**Notes:** **MISSING** interactive refresh (hook `refreshQr` exists but unused in UI).

---

**Action:** Back  
**Type:** gesture / system / Go back on error  
**Destination:** Pop to `Tickets`  
**Notes:** Error state has `TextButton` go back.

---

## WalletPlaceholderScreen

Screen: **WalletPlaceholderScreen**  
Route: `TicketsTab` → `WalletPlaceholder` `{ ticketId }`

---

**Action:** Back to Ticket  
**Type:** button  
**Destination:** `navigation.goBack()`  
**Notes:** Route exists in stack but **nothing navigates here** from TicketDetail (wallet uses Alert instead).

---

**Action:** Continue  
**Type:** button  
**Destination:** *Not implemented* — only Back button on screen  
**Notes:** **MISSING** per spec; screen is reachable only via direct navigation.

---

## ProfileScreen (logged-in)

Screen: **ProfileScreen** via `ProfileGate`  
Route: `ProfileTab` → `Profile`

---

**Action:** Edit Profile  
**Type:** button  
**Destination:** `Alert` placeholder (no navigation)  
**Notes:** Future profile edit screen TBD.

---

**Action:** Host Dashboard  
**Type:** button (shortcut row)  
**Destination:** `ProfileTab` → `HostDashboard`  
**Notes:** —

---

**Action:** My Events  
**Type:** button  
**Destination:** `ProfileTab` → `MyEvents`  
**Notes:** “See all” on upcoming section also navigates here.

---

**Action:** Subscription  
**Type:** button  
**Destination:** `ProfileTab` → `Subscription`  
**Notes:** —

---

**Action:** Billing  
**Type:** button  
**Destination:** `ProfileTab` → `Billing`  
**Notes:** —

---

**Action:** My Tickets (shortcut)  
**Type:** button  
**Destination:** `TicketsTab` → `Tickets`  
**Notes:** —

---

**Action:** Invite Friends  
**Type:** button  
**Destination:** *Not linked from Profile* — `Invite` screen exists at `ProfileTab` → `Invite` `{ eventId }` but no Profile shortcut  
**Notes:** **MISSING** navigation entry; route requires `eventId` param.

---

**Action:** Logout  
**Type:** button  
**Destination:** In-place — clears auth → `ProfileGate` shows `ProfileAuthScreen`  
**State change:** `authStore` cleared; SecureStore cleared  
**Notes:** —

---

**Action:** Upcoming / Past / Saved event cards  
**Type:** card  
**Destination:** `HomeTab` → `EventDetail` `{ eventId }`  
**Condition:** Event in section  
**Notes:** Cross-tab.

---

## HostDashboardScreen

Screen: **HostDashboardScreen**  
Route: `ProfileTab` → `HostDashboard`

---

**Action:** Guest List (host tool)  
**Type:** button  
**Destination:** `ProfileTab` → `GuestList` `{ eventId: primaryEvent.id }`  
**Condition:** `primaryEvent` exists (first active or first hosted)  
**Notes:** **Silent no-op** if no events — no user feedback.

---

**Action:** Scan Ticket (host tool)  
**Type:** button  
**Destination:** `ProfileTab` → `TicketScannerPlaceholder` `{ eventId }`  
**Condition:** `primaryEvent` exists  
**Notes:** Same silent no-op edge case.

---

**Action:** Create Event (host tool)  
**Type:** button  
**Destination:** `CreateTab` → `CreateEvent`  
**Notes:** —

---

**Action:** Edit Hosted Event (`HostEventStatusCard`)  
**Type:** card  
**Destination:** *Not pressable* — cards are display-only  
**Notes:** **UNWIRED** — should likely go to `EditEvent` `{ eventId }`.

---

**Action:** Subscription (upgrade banner)  
**Type:** button  
**Destination:** `ProfileTab` → `Subscription`  
**Notes:** `SubscriptionPlanBanner`.

---

**Action:** Billing  
**Type:** button  
**Destination:** *Not directly on dashboard* — only via Profile shortcuts  
**Notes:** **MISSING** from Host Dashboard per spec.

---

**Action:** Revenue placeholder (`RevenuePlaceholderCard`)  
**Type:** placeholder  
**Destination:** None — display only  
**Notes:** —

---

**Action:** Blacklist tools placeholder  
**Type:** placeholder  
**Destination:** *Not on dashboard* — blacklist exists per-guest on GuestList  
**Notes:** **MISSING** dashboard-level tools.

---

**Action:** Pending approval rows  
**Type:** row  
**Destination:** *Not pressable*  
**Notes:** **UNWIRED** — could navigate to GuestList Pending tab.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to `Profile`  
**Notes:** —

---

## GuestListScreen

Screen: **GuestListScreen**  
Route: `ProfileTab` → `GuestList` `{ eventId }`

---

**Action:** Tab — Pending / Approved / Rejected / Checked In  
**Type:** tab  
**Destination:** In-place filter via `useGuestList.activeTab`  
**Notes:** —

---

**Action:** Approve guest  
**Type:** button  
**Destination:** In-place mock update + confirmation `Alert`  
**Condition:** Pending tab  
**State change:** Mock RSVP → Approved; may create mock ticket  
**Notes:** —

---

**Action:** Reject guest  
**Type:** button  
**Destination:** In-place mock update + `Alert`  
**Condition:** Pending or Approved tab  
**Notes:** —

---

**Action:** Mark Checked In  
**Type:** button  
**Destination:** In-place mock check-in + `Alert`  
**Condition:** Approved tab  
**Notes:** —

---

**Action:** Remove guest (Approved tab)  
**Type:** button  
**Destination:** `Alert` placeholder only  
**Notes:** No mock state change.

---

**Action:** Restore (Rejected tab)  
**Type:** button  
**Destination:** In-place mock restore to Pending + `Alert`  
**Notes:** —

---

**Action:** View ticket (Checked In tab)  
**Type:** button  
**Destination:** `Alert` placeholder  
**Notes:** Should navigate to host ticket view TBD.

---

**Action:** Report guest  
**Type:** button  
**Destination:** Mock `reportUser` + `Alert`  
**Notes:** —

---

**Action:** Blacklist guest  
**Type:** button  
**Destination:** Mock `blacklistUser` + `Alert`  
**Notes:** —

---

**Action:** Guest profile press (`GuestListItem`)  
**Type:** card  
**Destination:** *Not pressable*  
**Notes:** **UNWIRED**.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to `HostDashboard`  
**Notes:** —

---

## TicketScannerPlaceholderScreen

Screen: **TicketScannerPlaceholderScreen**  
Route: `ProfileTab` → `TicketScannerPlaceholder` `{ eventId }`

---

**Action:** Scan QR placeholder  
**Type:** placeholder  
**Destination:** None — `AnimationPlaceholder` only  
**Notes:** No camera / scan button.

---

**Action:** Manual code entry placeholder  
**Type:** placeholder  
**Destination:** *Not implemented*  
**Notes:** **MISSING**.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to `HostDashboard`  
**Notes:** —

---

## MyEventsScreen

Screen: **MyEventsScreen**  
Route: `ProfileTab` → `MyEvents`

---

**Action:** Hosted / Joined / Pending / Past event cards  
**Type:** card  
**Destination:** `HomeTab` → `EventDetail` `{ eventId }`  
**Notes:** Cross-tab.

---

**Action:** Edit event  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING** — no edit affordance on cards.

---

**Action:** Create new event  
**Type:** button  
**Destination:** *Not implemented on this screen*  
**Notes:** **MISSING** — use Create tab or Host Dashboard tool instead.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to `Profile`  
**Notes:** —

---

## SubscriptionScreen

Screen: **SubscriptionScreen**  
Route: `ProfileTab` → `Subscription`

---

**Action:** Choose Monthly Unlimited  
**Type:** card (`SubscriptionPlanCard` select)  
**Destination:** In-place — sets `selectedPlanId` (visual selection only)  
**Notes:** Does not change subscription until Upgrade.

---

**Action:** Choose Yearly Unlimited  
**Type:** card  
**Destination:** In-place selection  
**Notes:** Default selection if no subscription.

---

**Action:** Upgrade  
**Type:** button  
**Destination:** `Alert` — “Payments will be connected in production.”  
**Notes:** Does not call `upgradeHostPlan` mock service.

---

**Action:** Manage plan  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING** — no manage/cancel UI.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop to previous Profile stack screen  
**Notes:** —

---

## BillingScreen

Screen: **BillingScreen**  
Route: `ProfileTab` → `Billing`

---

**Action:** Add payment method  
**Type:** placeholder (`PaymentMethodPlaceholder`)  
**Destination:** None — display only  
**Notes:** —

---

**Action:** View invoice (`BillingHistoryRow`)  
**Type:** row  
**Destination:** *Not pressable*  
**Notes:** **UNWIRED** — rows display mock history only.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop Profile stack  
**Notes:** —

---

## InviteScreen

Screen: **InviteScreen**  
Route: `ProfileTab` → `Invite` `{ eventId }` (param required; **no current navigators pass it**)

---

**Action:** Copy invite link  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING** — placeholder screen only.

---

**Action:** Share invite  
**Type:** button  
**Destination:** *Not implemented*  
**Notes:** **MISSING**.

---

**Action:** Back  
**Type:** gesture / system  
**Destination:** Pop Profile stack  
**Notes:** Screen unreachable from UI today.

---

# Missing / unwired actions

Audit of current codebase vs. expected product controls.

## Buttons that exist visually but do not navigate

| Location | Control | Expected | Actual |
|----------|---------|----------|--------|
| Host Dashboard | Guest List / Scan when no `primaryEvent` | Toast or empty state | Silent return (no feedback) |
| Subscription | Upgrade | Mock plan change or billing | Alert only |
| Guest List | Remove guest | Local state | Alert placeholder |
| Guest List | View ticket (Checked In) | Ticket detail | Alert placeholder |
| Profile | Edit Profile | Edit screen | Alert placeholder |
| Ticket Detail | Wallet buttons | Optional `WalletPlaceholder` | Alert only (by design) |
| Event Detail | Buy Ticket | Payment flow | Mock join → RSVP confirmation only |

## Cards that are not pressable (but look interactive)

| Location | Component | Notes |
|----------|-----------|-------|
| Event Detail | `HostCard` | No `onPress`; no chevron |
| Host Dashboard | `HostEventStatusCard` | Should open Edit Event or Event Detail |
| Host Dashboard | Pending approval rows | Could open Guest List |
| Guest List | `GuestListItem` | No guest profile route |
| Billing | `BillingHistoryRow` | Display only |
| Explore Map | Map grid | Placeholder only |

## Icons / controls without actions

| Location | Control | Notes |
|----------|---------|-------|
| Home Feed | Search icon | Works — focuses search (not a separate screen) |
| Event Detail | — | No report icon |
| Explore Map | Recenter | **Missing** |
| Ticket Detail | Open in Maps | Hook exists, **no button** |
| Ticket Detail | Refresh QR | Hook exists, **no button** |

## Placeholder-only screens (no primary workflow)

| Screen | Status |
|--------|--------|
| NotificationsScreen | Animation placeholder; no list |
| InviteScreen | Animation placeholder; **unreachable** from UI |
| EditEventScreen | Animation placeholder; **unreachable** from UI |
| WalletPlaceholderScreen | Implemented but **bypassed** by TicketDetail wallet Alert |
| TicketScannerPlaceholderScreen | Animation only |
| ExploreMapScreen | Mock map; footnote says production GPS pending |

## Missing screens (in spec / product, not in nav)

| Expected | Notes |
|----------|-------|
| Dedicated payment / checkout | Buy ticket + subscription upgrade |
| Guest profile | From guest list row |
| Host ticket view | From guest list checked-in |
| Report event | From event detail |
| Chat with host | Intent type exists (`chat_host`) but no chat screen |
| Real map provider screen | Explore map is placeholder grid |

## Wrong or fragile stack destinations

| Issue | Details |
|-------|---------|
| `Invite` route requires `{ eventId }` | No navigation supplies param — deep link would crash if used |
| RSVP → Tickets | Goes to Tickets list, not specific pending ticket |
| Cross-tab Event Detail | Correct pattern: `getParent()?.navigate(HomeTab, …)` — used consistently |
| Auth not in linear flow | Spec shows Splash → Onboarding → **Auth** → Main; app goes Onboarding → **Main** with Auth as modal + inline gates |
| `Continue as Guest` | Spec label; app uses **Continue browsing** (same behavior) |
| Onboarding **Back** | Spec listed; not in UI |

---

# Implementation priority

## 1. Critical for MVP

Navigation and auth flows required for core guest/host loop:

- Home feed → Event Detail → Join / Request → RSVP Confirmation → Tickets
- Guest auth gates: Profile, Create, Save favorite, Tickets unlock, Event CTAs (`AuthRequiredModal` + intent resume)
- Tab bar + stack reset behavior
- Tickets list → Ticket Detail → QR display (approved)
- Profile login/logout gate (`ProfileGate`)
- Create Event publish → Host Dashboard alert path
- Host Dashboard → Guest List (with eventId) → Approve/Reject mock actions
- Cross-tab navigation to Event Detail from Profile / My Events
- Splash → Onboarding → Main entry
- Explore Map → Event Detail (basic discovery path)
- Fix **silent no-op** when Host Dashboard tools clicked with no events (feedback required)

## 2. Important but can wait

Polish and host tooling that improves UX but mock app functions without them:

- Host event cards → Edit Event or Event Detail
- Guest List → guest profile stub
- Pending approval rows → Guest List (pre-filtered tab)
- Profile → Invite Friends (with valid `eventId` from hosted event)
- RSVP Confirmation → Back to Home + Share Invite buttons
- Ticket Detail → Open in Maps button (wire `openMaps`)
- Ticket Detail → Refresh QR button (wire `refreshQr`)
- Subscription Upgrade → mock `upgradeHostPlan` (local state) before real payments
- Onboarding Back button
- Event Detail → Host card → host profile or message
- My Events → Create event shortcut
- Billing invoice row → detail placeholder
- Notifications list (even mock rows → Ticket/Event deep links)
- Explore Map event type filter UI (hook already exists)
- Header back buttons on deep stacks (optional; gesture-only is fragile on Android)

## 3. Placeholder only (production backends)

Explicitly deferred; keep Alert / AnimationPlaceholder / copy:

- Real payments (Buy Ticket, Subscription Upgrade, Billing payment method)
- Apple / Google Wallet passes (Alert OK; `WalletPlaceholder` optional)
- QR camera scanner + manual code entry (`TicketScannerPlaceholder`)
- Live map GPS / recenter / pan
- Invite link copy/share (`InviteScreen`)
- Edit Event save/delete (`EditEventScreen`)
- Report event / report guest persistence beyond mock alerts
- Blacklist dashboard tools
- Profile edit screen
- Push notifications delivery
- Real auth (OAuth, email verification) replacing mock `authService`

---

## Appendix: Route param reference

| Route | Params |
|-------|--------|
| `EventDetail` | `{ eventId: string }` |
| `ExploreMap` | — |
| `Notifications` | — |
| `RSVPConfirmation` | `{ eventId: string }` |
| `CreateEvent` | — |
| `EditEvent` | `{ eventId: string }` |
| `Tickets` | — |
| `TicketDetail` | `{ ticketId: string }` |
| `WalletPlaceholder` | `{ ticketId: string }` |
| `Profile` | — |
| `HostDashboard` | — |
| `GuestList` | `{ eventId: string }` |
| `TicketScannerPlaceholder` | `{ eventId: string }` |
| `MyEvents` | — |
| `Subscription` | — |
| `Billing` | — |
| `Invite` | `{ eventId: string }` |
| `Auth` | `{ mode?: 'login' \| 'signup' }` |

---

## Appendix: Files referenced

- Navigation: `src/navigation/RootNavigator.tsx`, `MainTabNavigator.tsx`, `*StackNavigator.tsx`, `ProfileGate.tsx`, `CreateEventGate.tsx`
- Auth: `src/hooks/useAuth.ts`, `useAuthGuard.ts`, `AuthIntentProvider.tsx`, `AuthForm.tsx`, `AuthRequiredModal.tsx`
- Screens: `src/screens/**`
- CTA logic: `src/utils/eventCtaState.ts`, `src/hooks/useEventDetail.ts`

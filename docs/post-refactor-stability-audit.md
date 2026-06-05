# Post-Refactor Stability Audit

> **Date:** 2026-05-22  
> **Scope:** copy split, eventService split, CreateEventScreen, EventDetailScreen, TicketDetailScreen refactors  
> **Method:** Static code audit + `npm run typecheck` (no runtime/E2E device tests)  
> **Verdict:** **Stable** — no Priority A compile/blocker issues found; no fixes applied.

---

## Executive summary

| Area | Result |
|------|--------|
| TypeScript | **Pass** |
| Broken imports | **None found** |
| Missing exports | **None found** |
| Circular imports (events/) | **None found** |
| Navigation regressions | **None found** (navigators unchanged) |
| Priority A fixes applied | **None required** |

---

## 1. copy.ts split

### Structure

| File | Top-level keys |
|------|----------------|
| `src/constants/copy.ts` | Re-export shim → `./copy/index` |
| `copy/commonCopy.ts` | `brand`, `common`, `navigation`, `polish`, `tabs`, `splash`, `onboarding`, `auth`, `accessibility`, `helpers`, `errors`, `save`, `formatCopy()` |
| `copy/homeCopy.ts` | `homeFeed`, `categories`, `map` |
| `copy/eventCopy.ts` | `eventDetail`, `eventType`, `invite` |
| `copy/createEventCopy.ts` | `create`, `editEvent` |
| `copy/ticketCopy.ts` | `tickets` |
| `copy/profileCopy.ts` | Merged into `copy.profile` (base fields) |
| `copy/hostCopy.ts` | `host`, `eventStatus` + profile host sections |
| `copy/subscriptionCopy.ts` | Profile subscription/billing/plan/payment |
| `copy/emptyStateCopy.ts` | `emptyStates` |
| `copy/notificationCopy.ts` | `notifications` |
| `copy/index.ts` | Assembled `copy`, `Copy` type, feature re-exports |

### Checks

| Check | Status | Notes |
|-------|--------|-------|
| Old `@/constants/copy` imports | **Pass** | ~90 files unchanged; shim re-exports `copy`, `formatCopy`, `Copy` |
| Direct `@/constants/copy/*` imports | **Pass** | None in codebase — backward compat via shim only |
| Missing copy keys | **Pass** | `Copy` type is `typeof copy`; all consumer paths typecheck |
| Visible text changed | **Pass** | Strings moved verbatim into feature modules; no edits detected |
| `formatCopy()` | **Pass** | Exported from shim and `copy/index` |

---

## 2. eventService split

### Structure

| Module | Exports |
|--------|---------|
| `eventService.ts` | `export * from './events'` |
| `events/eventReadService.ts` | `getEvents`, `getEventById`, `getHostedEvents`, `getJoinedEvents`, `computeAddressUnlockTime` |
| `events/eventWriteService.ts` | `createEvent`, `updateEvent`, `deleteEvent` |
| `events/eventGuestService.ts` | `requestToJoinEvent`, `requestAccess`, `joinEvent`, `approveGuest`, `rejectGuest`, `checkInGuest`, `restoreGuest`, `getGuestList`, `createInviteLink` |
| `events/eventSaveService.ts` | `saveEvent`, `unsaveEvent`, `getSavedEvents` |
| `events/eventMockFallback.ts` | Mock state helpers |
| `events/eventMappers.ts` | `mapDbEventsWithHosts`, `buildEventInsertPayload` |
| `events/eventTypes.ts` | `EventFilters`, `InviteLinkResult` |

### Consumers (all via `@/services/eventService`)

| Consumer | Imports | Status |
|----------|---------|--------|
| `useHomeFeed`, `useExploreMap` | `getEvents` | OK |
| `useEventDetail` | `getEventById`, `requestToJoinEvent` | OK |
| `useTicketDetail` | `getEventById` | OK |
| `useCreateEvent` | `createEvent` | OK |
| `useEvents` | CRUD + `EventFilters` | OK |
| `useGuestList` | guest moderation fns | OK |
| `useProfile` | `getJoinedEvents`, `getSavedEvents` | OK |
| `savedEventsStore` | save/unsave/get saved | OK |
| `hostService` | `getEvents`, `getGuestList` | OK |
| `walletService` | `computeAddressUnlockTime` | OK |

### Checks

| Check | Status | Notes |
|-------|--------|-------|
| Old imports work | **Pass** | Shim re-exports full surface |
| Mock fallback | **Pass** | `isSupabaseConfigured()` branches preserved in mock helpers + services |
| Guest join duplicate RSVP | **Pass** | Mock path checks existing RSVP before create (same as pre-split) |
| Circular imports | **Pass** | DAG: read/write/save → mock/mappers/types; guest → read (no reverse) |
| Supabase create mapping | **Info** | Pre-existing: create returns raw row cast; read uses `mapDbEventsWithHosts` |

---

## 3. CreateEventScreen refactor

### Components

`src/screens/create-event/components/` — `CreateEventStepIndicator`, `EventTypeStep`, `CategoryStep`, `BasicInfoStep`, `DateLocationStep`, `RulesPublishStep`, `CreateEventFooter`, `createEventStepStyles.ts`

### Checks

| Check | Status | Notes |
|-------|--------|-------|
| All 5 steps render | **Pass** | `switch (step)` 0–4 maps to extracted components |
| Next/back navigation | **Pass** | `useCreateEvent` `nextStep`/`prevStep` unchanged; footer delegates |
| Validation | **Pass** | `validateCreateEventStep` in hook; alerts in screen handlers |
| Save draft | **Pass** | `handleSaveDraft` → `saveDraft()` + alert + MyEvents nav |
| Publish | **Pass** | `handlePublish` → `publish()` + alert + cross-tab nav |
| Layout/styles | **Pass** | Style values match pre-refactor (`createEventStepStyles` = former inline `StyleSheet`) |
| Logic in screen | **Pass** | Hook, navigation, alerts, scroll-to-top on validation fail |

---

## 4. EventDetailScreen refactor

### Components

`src/screens/event-detail/components/` — hero, info, host, guest preview, location, rules, sticky footer, loading/error states, `eventDetailStyles.ts`

### Checks

| Check | Status | Notes |
|-------|--------|-------|
| Cover layout | **Pass** | Cover `Image` full-bleed in `ScrollView`; padded `content` wrapper below |
| CTA logic | **Pass** | `handlePrimaryAction` + `handleJoin` remain in screen |
| Join/Request/View Ticket | **Pass** | Auth guards + cross-tab ticket nav unchanged |
| Share/favorite/report | **Pass** | Share in screen; favorite via `DetailActionBar`/`SaveEventButton`; host/report via props |
| Loading state | **Pass** | `EventDetailLoadingState` — header + spinner (same as before) |
| Error state | **Pass** | `EventDetailErrorState` — unavailable copy + go back |
| Section order | **Pass** | Hero → info → host → price/location/maps/report → rules → guests → sticky CTA |
| Styles | **Pass** | `eventDetailStyles` matches former inline values |

---

## 5. TicketDetailScreen refactor

### Components

`src/screens/ticket-detail/components/` — hero, QR, status, wallet/location actions, entry instructions, loading/error states, `ticketDetailStyles.ts`

### Checks

| Check | Status | Notes |
|-------|--------|-------|
| Cover layout | **Pass** | Cover outside padded `content`; `layout.detailCoverHeight` unchanged |
| QR display | **Pass** | QR state derived in screen; `TicketQrSection` renders same JSON + labels |
| Wallet buttons | **Pass** | Navigate to `WalletPlaceholder` with `ticketId` |
| Share invite | **Pass** | Native share + invite screen nav handlers in screen |
| Open maps | **Pass** | `openMaps()` + alert on failure |
| Refresh QR | **Pass** | `refreshQr()` + success/error alerts |
| Action button order | **Pass** | Wallet ×2 → share ×2 → maps → refresh (via `actions` wrapper) |
| Loading state | **Pass** | No back header (pre-existing behavior preserved) |
| Error state | **Pass** | Header + not found + go back |
| Styles | **Pass** | `ticketDetailStyles` matches former inline values |

**Note:** `TicketRefreshAction` is co-exported from `TicketWalletActions.tsx` to preserve button order without a separate file.

---

## 6. Global checks

| Check | Status | Notes |
|-------|--------|-------|
| Broken imports | **Pass** | No imports from removed paths |
| Missing exports | **Pass** | All consumer symbols resolve via shims |
| Duplicated styles | **Pass** | Each refactor uses one shared styles file; no screen-level duplicate `StyleSheet` |
| Navigation files | **Pass** | `HomeStackNavigator`, `TicketsStackNavigator`, `CreateEventGate` still register same screen components |
| Visual regressions (static) | **Pass** | Style token values unchanged; component tree order preserved |
| Runtime/E2E tests | **Not run** | Manual device verification recommended |

---

## Typecheck

```bash
npm run typecheck
# exit 0 — tsc --noEmit passed
```

---

## Fixed issues (Priority A)

**None.** No compile or import blockers were found; no code changes made during this audit.

---

## Remaining risks

| Risk | Severity | Detail |
|------|----------|--------|
| No device/runtime testing | Medium | Static audit only; tap-through flows not exercised on simulator |
| TicketDetail loading UX | Low | Pre-existing: no back header during load |
| Supabase create event mapping | Low | Pre-existing: write path may return unmapped DB row when configured |
| Folder naming split | Low | Presentational components under `create-event/`, `event-detail/`, `ticket-detail/` while screens stay in `*Screen/` folders |
| `TicketRefreshAction` export | Low | Extra export in `TicketWalletActions.tsx` — behavior correct, naming not in original spec |

---

## Recommendations (non-blocking)

1. Run manual smoke on Create wizard, Event detail CTAs, and Ticket QR/wallet on Expo Go.
2. Add a short Jest/RTL render test per refactored screen (optional).
3. Consider moving cover into `EventDetailHero` / `TicketDetailHero` with a two-part API if further extraction is desired.

---

## Audit checklist summary

| # | Area | Result |
|---|------|--------|
| 1 | copy.ts split | **Pass** |
| 2 | eventService split | **Pass** |
| 3 | CreateEventScreen | **Pass** |
| 4 | EventDetailScreen | **Pass** |
| 5 | TicketDetailScreen | **Pass** |
| 6 | Global | **Pass** |
| — | Typecheck | **Pass** |

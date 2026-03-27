# JH Group Mobile App Knowledge Transfer

## Project summary

This repository contains the JH Group Cleaning Services mobile application built with React Native. It is a business operations app used for login, dashboard reporting, scheduling, contacts, quotations, profit and loss visibility, stock ordering, document viewing, profile management, and job time tracking/review workflows.

The current JavaScript entry point is `App.js`, not `App.tsx`. The existing `README.md` is still the default React Native template, so this file is intended to be the practical handoff document for future developers.

## Tech stack

- React Native `0.81.5`
- React `19.1.0`
- Redux Toolkit for state management
- React Navigation drawer + stack navigation
- Axios for API calls
- AsyncStorage for lightweight persistence
- React Native Paper, Lottie, chart libraries, PDF viewer, contacts, image picker

## High-level architecture

### App bootstrap

`App.js` wraps the app with:

- Redux `Provider`
- `TimerProvider` from `src/ReusableComponent/TimerContext`
- `GestureHandlerRootView`
- `MainRoute`

### Navigation structure

`src/Route/MainRoute.js`

- Handles auth gating
- Shows login / forgot password / reset password when the user is not authenticated
- Loads the main app only when `state.Login.isLoggedin` and a local `isNavigated` flag are both true
- Stores `User` and `Token` into AsyncStorage after successful login
- Requests Android contacts permission after login

`src/Route/MainDrawerRoute.js`

- Hosts the main authenticated app
- Uses a custom drawer with two modes:
  - `List`: operational screens
  - `Add`: quick-create screens
- Registers most feature screens directly in one drawer navigator

Main drawer screens include:

- Dashboard
- Schedule
- Quotes
- P/L
- Contacts
- Tutorials
- Documents
- Stock Order
- Profile / EditProfile
- Change Password
- New Contact / Create Quote / New Expenses
- Start Store / Review
- Today / Tomorrow / Other schedule views
- Revenue / invoice and quote detail views
- Notification

### State management

`src/Redux/Store/Store.js` combines a large number of feature slices. The overall pattern is:

1. Create an async thunk in `src/Redux/API/`
2. Create the corresponding slice in `src/Redux/Slice/`
3. Register the reducer in `Store.js`
4. Dispatch the thunk from screens or hooks
5. Consume results with `useSelector`

Most slices follow the same loading/success/error shape, so new features should follow the same convention for consistency.

### API configuration

`src/Redux/NWConfig.js` contains the shared API base URL and endpoint constants.

Current base URLs:

- API: `https://demo.techsimba.in/JH-group-2/public/api/`
- Assets: `https://demo.techsimba.in/JH-group-2/public/`

Key backend domains covered by the app:

- Authentication
- User/profile management
- Customer management
- Expenses
- Quotes
- Tutorials
- Country/state lookup
- Stock ordering
- Scheduling
- Time tracking
- Job completion
- Invoices
- Trial balance / profit & loss
- Branding
- Documents
- Hazards / risk levels

## Important feature flows

### Login and session restore

Primary files:

- `src/Component/Login&registration/Login.js`
- `src/Route/MainRoute.js`
- `src/Redux/API/LoginApi.js`
- `src/Redux/Slice/LoginSlice.js`

How it works:

- User credentials are posted through `LoginApi`
- On success, the app stores:
  - `userLoginData`
  - `User`
  - `Token`
  - `showLoginSuccessPopup`
- On app launch, `Login.js` attempts auto-login using `userLoginData`
- `MainRoute.js` handles the success popup and then enters the authenticated drawer

### Dashboard preload

Primary file:

- `src/Component/Dashboard/components/hooks/useDashboardAPI.js`

This hook is the main startup data loader after authentication. It dispatches a large batch of requests to populate:

- P/L data
- notifications
- invoices
- schedules
- customer list
- sent Xero quotes
- items
- branding
- hazards
- country/state lists
- tutorials
- stock
- user details
- time tracking
- quotation list
- finished jobs
- accounts
- trial balance
- document lists
- franchise documents
- risk assessment documents

If the dashboard feels slow or too tightly coupled, this hook is the first place to review and potentially split into smaller domain-specific loaders.

### Time tracking and job completion

Primary files:

- `src/ReusableComponent/TimerContext.js`
- `src/Component/Dashboard/StartStore/StartStore.js`
- `src/Redux/API/TimeTrackingApi.js`
- `src/Redux/API/GetTimeTrackedApi.js`
- `src/Redux/API/JobFinishedApi.js`

How it works:

- `TimerContext` manages the in-app timer state
- `StartStore.js` starts a time-tracking record on the server
- The current active tracking id is persisted as `current_job`
- Per-job local timing uses keys like:
  - `job-<id>-startTime`
  - `job-<id>-elapsedTime`
- Finishing a job updates tracking, removes local timer keys, and can submit a review with images and an enjoyment scale

### Dashboard business areas

Feature folders are organized mostly by UI area:

- `src/Component/Dashboard/` for dashboard, revenue, expenses, schedules, start-store flow
- `src/Component/LeftSideBarComponent/` for list-style operational modules
- `src/Component/RightSideBarComponent/` for create/update workflows
- `src/Component/Profile/` for profile and edit profile
- `src/ReusableComponent/` for shared UI and context providers
- `src/FlatList/` for reusable list renderers
- `src/utils/Stylesheet/` for screen-level styling

## Storage keys currently in use

Common AsyncStorage keys found in the codebase:

- `userLoginData`
- `User`
- `Token`
- `showLoginSuccessPopup`
- `current_job`
- `job-<id>-startTime`
- `job-<id>-elapsedTime`
- `readNotifications`

When changing authentication or time-tracking behavior, update both the screen logic and any cleanup/logout flow that touches these keys.

## Development setup

### Requirements

- Node.js `>=20`
- Android Studio for Android builds
- Xcode + CocoaPods for iOS builds

### Useful commands

```sh
npm install
npm start
npm run android
npm run ios
npm test
npm run lint
```

### Native setup notes

Android:

- App id: `com.jhgroup`
- Main Android config: `android/app/build.gradle`
- Release build currently uses the debug signing config, which is acceptable for development but must be replaced before production release

iOS:

- Podfile: `ios/Podfile`
- App target: `JHGroup`

## Files new developers should read first

- `App.js`
- `src/Route/MainRoute.js`
- `src/Route/MainDrawerRoute.js`
- `src/Redux/Store/Store.js`
- `src/Redux/NWConfig.js`
- `src/Component/Dashboard/Dashboard.js`
- `src/Component/Dashboard/components/hooks/useDashboardAPI.js`
- `src/Component/Dashboard/StartStore/StartStore.js`
- `src/ReusableComponent/TimerContext.js`

## Current implementation patterns

### Good patterns already present

- Clear separation between async thunk files and slice files
- Feature folders are mostly grouped by business area
- Shared reusable UI components live in one place
- Timer logic is centralized in a provider instead of duplicated across screens

### Areas to watch

- Many API calls read the auth token directly from AsyncStorage instead of receiving it from a single shared API client
- The dashboard preload hook is very large and tightly coupled to many backend resources
- `README.md` has not been customized yet
- Navigation is centralized in one large drawer file, which makes it easy to find screens but harder to scale cleanly
- There are several naming inconsistencies and typos in file/folder names, for example `ForgetPassowrd`, `Tommorow`, `Custome`, and `GetUSerDetailsSlice`

## Risks / known gaps

- `android/app/src/main/AndroidManifest.xml` currently shows only the `INTERNET` permission, while the app requests contacts permissions at runtime. If contacts functionality is required on Android, confirm the corresponding manifest entries are present or add them.
- `android/app/build.gradle` release signing still points at the debug keystore.
- The repo appears to be mid-migration from the default template:
  - `App.tsx` is deleted
  - `App.js` is now the active entry file
- The worktree is already dirty, so future changes should be reviewed carefully to avoid overwriting unrelated local work.

## Recommended next improvements

1. Replace the boilerplate `README.md` with project-specific setup steps and a link to this KT file.
2. Introduce a shared Axios instance with auth/token injection and common error handling.
3. Split dashboard bootstrap loading into smaller domain hooks.
4. Add a navigation map or route constants file to reduce string-based navigation risk.
5. Audit Android permissions and production signing before any store release.
6. Add broader tests around login, schedule loading, and time-tracking flows.

## Quick handoff summary

If a new developer needs to become productive quickly, the best order is:

1. Read app bootstrap and navigation
2. Review Redux store and one API/slice pair
3. Understand `useDashboardAPI` because it drives most authenticated data loading
4. Review `StartStore.js` and `TimerContext.js` for the most stateful operational workflow
5. Check `NWConfig.js` before changing any backend integration


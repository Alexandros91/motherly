# Application Architecture

## Entry Point Files

- **index.html** - HTML entry, SEO meta tags, structured data.
- **main.jsx** - React entry point that renders the app (located independently inside the src folder).
- **App.jsx** - Renders all pages and navbar/sidebar, handles page routing and protected routing (located independently inside the src folder).

---

## src/assets

Contains logos and images for the project.

---

## src/components

### src/components/auth

- **GoogleCallback.jsx** - Handles Google sign-up and session creation when signing in with Google.
- **RoleProtectedRoute.jsx** - Handles roles and navigation to the user page if the user is connected.

### src/components/calendar

- **CalendarView.jsx** - Renders a formatted calendar component.
- **CalendarView.css** - Handles the styling for CalendarView.jsx.
- **EventDetailsModal.jsx** - Handles the fields inside the event modal.
- **EventModal.jsx** - Handles event creation in the calendar.
- **SymptomInfoModal.jsx** - Handles the symptom explanation pop-up in the calendar.

### src/components/common

- **CustomSelect.jsx** - A reusable custom dropdown select component with keyboard navigation support, used throughout forms in the app.

### src/components/layout

- **NavBar.jsx** - Handles the navigation bar and the sidebar depending on screen size and device type.

### src/components/notifications

- **NotificationBell.jsx** - Handles the display of notifications based on events created in the calendar.

### src/components/profile

- **ProfileEdit.jsx** - Handles the edit of profile data in the /profile page.
- **ProfileView.jsx** - Handles the display of the details the user has filled in the /profile page.

### src/components/user_page_components

- **Baby3DModel.jsx** - Renders the baby model in the /user-page inside the tab "Σύνοψη εβδομάδας" and handles display and functions such as rotation, lighting, etc.
- **BodyChanges.jsx** - Displays the changes of the mother's body in the /user-page inside the tab "Αλλαγές στο σώμα σου" using data from the weekData.js file.
- **ErrorMessage.jsx** - Handles the display of various error messages inside the app.
- **ProgressBar.jsx** - Creates the progress bar displayed in the /user-page inside the tab "Σύνοψη εβδομάδας".
- **TipsAndAdvice.jsx** - Displays a list of tips and advice in the /user-page inside the tab "Προτάσεις και Tips".
- **UserPageLayout.jsx** - Handles the layout of all children components inside the /user-page.
- **WeeklySummary.jsx** - Handles the display of the baby model and the baby development.

---

## src/config

- **supabaseClient.js** - Stores the Supabase credentials.

---

## src/context

- **AuthContext.jsx** - Creates the context for user authentication.
- **AuthProvider.jsx** - Creates the provider for authentication and all related functions (login, logout, etc.).

---

## src/data

Contains all the .json and .js files containing all the data used in the app.

---

## src/hooks

- **useAuth.jsx** - Exports the useAuth hook for authentication (consumes the AuthContext).

---

## src/pages

- **CalendarPage.jsx** - Renders the calendar page and handles the opening and closing of event modals.
- **ForgotPasswordPage.jsx** - The component of the /forgot-password page that sends password restoration.
- **LandingPage.jsx** - The component of the index page, where the user can redirect to /login or /register.
- **LoginPage.jsx** - The component of the /login page that handles sign-in using credentials or Google.
- **OnboardingPage.jsx** - The component of the /onboarding page, where the user is first asked to fill in the required details.
- **ProfilePage.jsx** - Renders either the ProfileView.jsx or the ProfileEdit.jsx component.
- **RegisterPage.jsx** - The component of the /register page that handles sign-up using credentials or Google.
- **ResetPasswordPage.jsx** - The page where the user enters their email address in order to receive an email to change their password.
- **UserPage.jsx** - The component of the /user-page that renders the UserPageLayout component, which in turn renders the ProgressBar, WeeklySummary, BodyChanges, and TipsAndAdvice components.

---

## src/services

- **authService.js** - A file that has a set of functions related to Supabase authentication.
- **calendarService.js** - A file that contains a set of functions related to CRUD event functions.
- **notificationService.js** - A file that contains a set of functions for notifications.
- **profileService.js** - A file that contains a set of functions to read and edit profile details.

---

## src/styles

- **App.css** - Global styling of the app.
- **index.css** - Additional global styles imported in main.jsx.
- **scrollbar.css** - Styling of the scrollbar used in the main.jsx file.

---

## File Focus Guide

When building or modifying features, focus on these file groups:

### Authentication Flow
- src/pages: LoginPage.jsx, RegisterPage.jsx, ForgotPasswordPage.jsx, ResetPasswordPage.jsx
- src/components/auth: GoogleCallback.jsx, RoleProtectedRoute.jsx
- src/context: AuthContext.jsx, AuthProvider.jsx
- src/hooks: useAuth.jsx
- src/services: authService.js

### User Onboarding & Profile
- src/pages: OnboardingPage.jsx, ProfilePage.jsx
- src/components/profile: ProfileEdit.jsx, ProfileView.jsx
- src/services: profileService.js

### Calendar & Events
- src/pages: CalendarPage.jsx
- src/components/calendar: CalendarView.jsx, EventModal.jsx, EventDetailsModal.jsx, SymptomInfoModal.jsx
- src/services: calendarService.js

### User Dashboard
- src/pages: UserPage.jsx
- src/components/user_page_components: UserPageLayout.jsx, WeeklySummary.jsx, Baby3DModel.jsx, BodyChanges.jsx, TipsAndAdvice.jsx, ProgressBar.jsx
- src/data: weekData.js and other data files

### Navigation & Layout
- App.jsx
- src/components/layout: NavBar.jsx
- src/components/notifications: NotificationBell.jsx
- src/services: notificationService.js

### Shared/Reusable Components
- src/components/common: CustomSelect.jsx
- src/components/user_page_components: ErrorMessage.jsx
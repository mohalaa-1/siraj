# Siraj MVP — delivery status

**Status: implemented local demonstration; offline browser smoke tests passed. Standard Vite build not verified.**

## Scope implemented
- Arabic RTL default, English LTR switch, official logo and all ten requested brand CSS variables.
- Homepage, navigation, search, category tiles, featured courses and teachers, how-it-works, benefits, statistics, clearly illustrative testimonials, FAQ and footer.
- 8 sample courses, 4 sample teachers, 5 categories, 24 initial text/activity lessons; search, category filters, sort, detail and profile routes.
- Student/teacher/admin demo accounts, local registration, logout, basic form validation and demo role guards.
- Enrollment, learning page, lesson completion, calculated progress, upcoming lesson, activity notifications and profile.
- Teacher course creation/edit/deletion, lesson editor and enrollment statistics. Admin course deletion, teacher profile removal (when no courses depend on it), user list, enrollment statistics.
- Local storage data service; no external credentials or real payments.
- Responsive layout, offline single-file snapshot and modular offline preview server.

## Verification
The environment cannot resolve npm registry DNS and Chromium policy blocks normal localhost/file navigation. The offline standalone HTML was therefore executed using Chromium's HTML test API with a localStorage-compatible in-memory test stand-in. This verified UI logic and storage writes, but not actual browser disk persistence after a full browser restart. See `TEST_RESULTS.json` for exact passed checks. The production Vite build and actual dependency resolution were not run successfully. The offline module compilation and standalone bundle generation did succeed. The preview is a compatibility implementation using React 16 and local router/icons; standard source declares React 18, React Router 6 and Lucide React.

## Intentional simplifications
- Shared demonstration password and client-only role checks; no production authentication or authorization.
- Course cards use original CSS/SVG illustrations; teacher cards use initials rather than real portraits. Offline typography uses available system fonts; online Vite source specifies Cairo/Inter. Supplied logo is cropped to remove excess surrounding whitespace.
- Illustrative EGP prices, sample profiles and ratings; no real checkout or claims of actual user activity. Testimonials are explicitly marked as samples. Lesson content is short text-based activities rather than full video courses. The 24/7 label describes self-paced access, not an uptime guarantee.
- Enrollment notifications are generated from local actions. Admin teacher removal is deliberately limited to profiles with no courses; admin cannot create itself via public registration.
- No backend/database, payment, real-time classrooms, email, production hosting or advanced enterprise features.

## Before presentation
Use the single-file demo or the no-dependency local server. Confirm launch and storage on the presenting computer. If using the Vite version, install dependencies and run the production build on an internet-connected machine first.

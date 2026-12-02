# NOMA — Project notes

This project is a bilingual university learning-resource portal UI prototype with PWA install support.

- Student area: dashboard, courses, course resources, library, announcements, profile.
- Admin preview: course-specific resource upload form and sample content-management overview.
- Languages: Persian (RTL) and English (LTR).
- Stack: React 19, TypeScript, Vite 7, Tailwind CSS, Lucide icons.
- PWA: web app manifest, install icons (including maskable), install prompt button, and a service worker that caches the app shell and same-origin static assets.

Authentication, university student verification, role permissions, persistent file storage, real downloads, and database operations are not implemented yet. See README.md for setup, PWA installation, offline limits, and the production checklist.

# Level startup readiness

## Product changes in this build

- First-use setup collects the same engineering route inputs as Profile and can be revisited there.
- Roadmap skill names are visible without expanding chapters.
- Exam planning accepts PDF, DOCX, TXT, Markdown, or pasted syllabus topics. Files are parsed locally; only topic titles and the generated plan are stored on the device. Scanned-image PDF OCR is not included.
- Learners set the subject, exam date, and daily study minutes. The planner distributes topics across the available days, adds recall and final review sessions, and lets learners check off tasks.
- 24 named accent palettes plus a custom color picker; photo wallpaper remains device-local.
- Responsive web app and Android package continue sharing the same local-first app.

## Startup work sequence

1. **Pick one learner group.** Start with engineering students preparing for exams who want a practical skill route. Interview 8–12 students and observe how they plan a real upcoming exam. Do not collect private study documents during interviews.
2. **Run an opt-in pilot.** Invite a small group to use the app for two weeks. Ask for feedback in a short form. Track only consented, aggregate measures such as plans created, tasks checked off, and week-two return; this build has no analytics, so collect feedback manually without asking for account credentials or private notes.
3. **Measure usefulness.** Look for learners who return several days each week, complete some planned sessions, and say the plan improved their preparation. Ask what they would replace the app with and what they would pay for before choosing pricing.
4. **Fix reliability and accessibility.** Check small phones, tablets, desktop, keyboard navigation, screen readers, color contrast, offline behavior, large notes, invalid files, backups/export, and local data recovery. Add OCR only if pilot users need scanned-note support.
5. **Decide the service model.** Before accounts or cloud sync, decide what data is necessary, retention/deletion, backups, security, and support. Add a real privacy policy and contact channel that accurately match the production build.
6. **Prepare public distribution.** The current Android workflow produces a debug APK for testing. A production Play release requires an adult publisher to own/verify the developer account, review agreements and age/identity requirements, protect signing credentials, complete store disclosures, and submit the release. iOS distribution needs an Apple developer account and a separately signed iOS build.

## Adult-owned release actions

Because this project owner is under 18, keep account ownership, contracts, payments, store developer verification, legal/privacy review, and production signing under a parent/guardian or other eligible adult. The teen can continue implementing features, gathering consented feedback, and preparing store artwork and documentation with that adult.

## Current limits

This is a local-first prototype, not yet a full commercial service: no accounts, sync, support backend, analytics, payments, or production signed app. The generated plan is a transparent heuristic from extracted headings/short lines, not AI tutoring or a guarantee of exam coverage. Review the generated topic list before relying on it.

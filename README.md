# Hybrid Protocol · v1.0 preview

A static, English-language training planner and private log for adults. All 27 files go together in the root of a GitHub Pages repository. Read GITHUB-GUIDE.md first. No accounts, npm, database server or third-party scripts. The source and any contact details in it will be public.

## Your first five-day block

Choose Aesthetics first, your current levels, five training days, 60 or 75 minutes, full gym and Hybrid 2–3. Start on a Monday and protect Wednesday and Sunday if those are your rest days. For three nonconsecutive compound sessions, an alternative is to protect Saturday and Sunday. At intermediate strength level with that second arrangement you should see Monday, Wednesday and Friday strength, with Tuesday and Thursday accessories. Enable easy runs on accessory days for two short conversational efforts within the time cap. Record each run separately. No pace alerts or wearable required. Use only a level you actually qualify for.

Use Plan → session to see work sets and recovery. Mark done records attendance only. Log session creates a detailed entry and marks that plan session complete. Always edit actual work performed before saving. For a hold, log one repetition and put seconds in Notes. Progress → History edits or deletes a log. The undo button applies to the most recent log change until reload. Back up before replacing plans. The current plan alone supplies adherence. Personal records use all logs. Estimated run equivalents assume a recent race effort. Estimated strength uses external load, so do not compare a weighted pull-up with barbell lifts.

## How it fits together

| Files | Role |
|---|---|
| index.html, style.css | Mobile shell and design |
| app.js | Routing, onboarding, localStorage, preferences, backup and updates |
| views.js | Dashboard, library views and navigation |
| manifest.webmanifest, sw.js | Install settings and offline cache |
| icon.svg, icon-192.png, icon-512.png, apple-touch-icon.png | Brand marks |
| data-strength.js, data-programs.js | Movement families, equipment and strength templates |
| data-run.js, data-hyrox.js | Running guides, race equivalence and station tools |
| data-flex.js | Skills and routines |
| data-hiit.js, timer.js | Circuit patterns and timers |
| data-nutrition.js, nutrition.js | Sources, nutrition education and adult calculator |
| builder.js | Scheduling, planned sessions and week edits |
| tracker.js, charts.js | Activity logs, progression hints and SVG charts |
| report.js, coach.html | Opt-in report generation and offline coach reader |
| README.md, GITHUB-GUIDE.md, TEST-CHECKLIST.md | User and maintenance guides |

## Backup and reports

Use Settings → Export backup regularly. Protect the file. Import replaces athlete data after confirmation and repeats screening. Browser storage can be lost when clearing data, running in private mode, changing domains or moving from browser to installed app. Export before moving. Use a dedicated origin when possible. Other pages hosted on the same origin can share browser storage. Never put reports, backups or personal notes in the repository.

Progress → Send report → enter an alias unique to the client → choose 4, 8 or 12 weeks and the sections to include. Only share after reviewing. Session names and notes may identify you. Copy, share or download. The checksum detects accidental damage. Report codes have no encryption or sender authentication. For an older coach device without decompression, send an uncompressed report by changing the compression condition in report.js to false and rebuilding the cache. Coach contact is blank by default. COACH_CONTACT near the top of report.js displays your preferred public destination. Sharing always requires the user to choose a destination.

Open coach.html, paste or load a TXT file, then review and explicitly save. Reuse an alias for one person only. Client reports are grouped by alias. Private notes stay with the client in IndexedDB and are included in private client exports. Print excludes coach notes. Client export is an archive, not an import format. Delete individual clients there. Athlete reset does not delete coach records. Use synthetic data for initial tests. Assess your privacy, consent, retention and security obligations before any real client rollout.

## Maintain

Keep all paths relative. New classic scripts use HA.register and HA_DATA. Add a strength family to the end of groups using the existing pipe-separated format, six unique comma-separated variants and an equipment prefix. Preserve group order and IDs. Update split slots in data-programs.js with zero-based group indexes. Update level and phase logic in builder.js and test every equipment setting. Skill and circuit families live in their respective data files. Update sources when evidence changes. If you change charts or report formats, also update the embedded copies in coach.html. Change the VERSION in sw.js with each release. Publish the entire set together, then reload online and accept the update when prompted.

## Known limits

This is a working preview. The application uses one planned block per day. Some maintenance sessions are trimmed or replaced on busy schedules. It does not schedule doubles, enforce exact clock-hour gaps, or prescribe a full-distance rehearsal beyond your time cap. The planner uses weekly estimates and returns to a normal training baseline after easier weeks. Running tracks share templates. Upper/lower and specialist splits are designed for Aesthetics first. Emphasis adds sets when time permits. Accessory days assume the same equipment pool as gym days. Movement options and substitutions are family-based, not individually assessed. Check the actual exercise, equipment and supervision before starting. Some mobility routines repeat short sequences. Timed HIIT formats are scaled adaptations. Adjacent moves alternate dominant regions, not every secondary joint. No direct Garmin sync, coaching server, medical clearance or automatic personal records from a wearable.

Nutrition is approximate. Session minutes estimate training demand, not actual energy expenditure. Carbohydrate shifting is guidance rather than separate day-specific calculations. Weight charts use kg and waist uses cm. English text is only partly centralised. Chart tables are provided. Browser support for speech, vibration, audio, downloads and wake lock varies. Keep timers in the foreground. Missing files require an online visit to recover. Watch for storage warnings.

## Next ideas

Fully translated UI, individually authored progression videos, clock-time scheduling, optional half-marathon and marathon tracks, coach-assigned plan codes and external device imports.

## Licence

© 2026 [owner name to be supplied]. All rights reserved. Confirm your preferred licence before public distribution. HYROX-style material is independent. Not affiliated with or endorsed by HYROX.

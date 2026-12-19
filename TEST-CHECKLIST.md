# Acceptance checklist

Automated development checks used Node and simulated browser elements. They cover syntax, route construction, readiness gating, sample calendars, hard-day spacing, session caps, pace predictions, record calculations and compressed and plain report-code round trips. They do not prove browser rendering, storage persistence, accessibility or real-world training suitability. Run these manual checks on a private test dataset before working with clients.

## Install and navigation

- [ ] Verify all 27 filenames and no 404s under the GitHub Pages subpath. Test the menu, back navigation and 5 tabs on Android Chrome and iPhone Safari.
- [ ] Check the 192, 512 and 180 pixel icons. Install on both platforms. Reopen online, then reload offline. Check coach.html offline too.
- [ ] Check 360 px portrait, landscape, large type, focus visibility, screen reader labels, keyboard navigation, reduced motion and chart tables. Check all accent colours.
- [ ] Test a private staging copy with data-strength.js missing. The application must open and the relevant panel should fall back. Restore the file, change VERSION and verify the update bar.

## Safety and training

- [ ] No adult confirmation or incomplete screening prevents continuation. Any selected concern shows the warning and requires acknowledgement. Check advanced confirmation. Repeat via Settings.
- [ ] Profile A · intermediate aesthetics, Monday start, 8 weeks, 5 days, 60 minutes, Hybrid 2–3, full gym, Saturday and Sunday rest. Expect three lifting and two accessory sessions. Check the combined run switch.
- [ ] Profile B · beginner Fitness running, Monday start, 8 weeks, 3 days, 30 min. Check walking intervals, no hard days together and easier weeks.
- [ ] Profile C · intermediate HYROX-style, 12 weeks, 4 days, 45 minutes, no sled, event in week 12. Check alternatives, rehearsal, taper and time caps.
- [ ] Skip, swap, reschedule and ease a week. Check rest-day and consecutive-hard-day rejection. Do not stack missed workouts.
- [ ] VDOT 50 should be near 19:57 and 41:21 within 20 seconds. Check imperial conversions and the eight-station total.
- [ ] Test skill locks, reset routine, circuits, pause, skip, wake lock, vibration, sound and timer completion with the phone in the foreground.
- [ ] Every nutrition exclusion blocks output. Test the lower limit, warnings, saved result and unit conversion. Weight tracking starts off.

## Data

- [ ] Log a 5 km run in 25 minutes and check pace 5:00/km. Log 100 kg × 5 and check external volume 500 kg, Epley 116.7 kg and Brzycki 112.5 kg. Edit, delete and undo.
- [ ] Log all activity types and check charts and weekly counts. Test local backup → reset → import → readiness. Reject malformed JSON and retain old data.
- [ ] Generate a report with all optional data off. Verify excluded metrics do not appear in coach.html. Repeat with all metrics on. Check alias, totals, notes, charts and history. Corrupt a character and confirm rejection.
- [ ] Save two reports under one alias, add a private note, print to PDF, verify the private note is absent, export the client archive and remove the test client.
- [ ] Verify that blocked or full browser storage shows a warning. Close and reopen once storage is restored.

# Task 4 - Bug Report (GOQii mobile app)

Device: iPhone <iphone17> | OS: iOS <27.2.1> | App version: <VERSION> | Date: 04-Dec-2026
Exploration: about 30 minutes, new account. Tabs covered: Home, Profile, Live Activity (Walk), Health permission flow, Arena (Stories / Clips).
All issues below were observed by me; evidence is from my own screenshots.

## Summary
| ID | Type | Title | Severity | Priority |
|---|---|---|---|---|
| BUG-01 | Functional | Social posting crashes the app | High | P1 |
| BUG-02 | Functional / Performance | Fully black screen and slow loading | High | P1 |
| BUG-03 | Functional | Nutrition goal shows a negative value (-630 kcal) | Medium | P2 |
| BUG-04 | UI | Live Activity: map label overlaps the Distance value | Medium | P2 |
| BUG-05 | UI | Live Activity: duplicate "Hold to Stop" and misaligned stop control | Low | P3 |
| BUG-06 | UI | Arena: green + button covers a clip's view count | Low | P3 |
| BUG-07 | UI | Home: text overlaps icons on Steps tile and Subscribe tile | Low | P3 |
| BUG-08 | UI | Arena: clip title truncated; black logo box over a clip thumbnail | Low | P4 |
| BUG-09 | Content | Health Access explanation has grammar errors | Low | P4 |

## BUG-01: Social posting crashes the app
- Steps to reproduce:
  1. Open the Arena tab.
  2. Tap the green + button (or the + in the bottom bar) to create a post. (confirm exact path)
  3. Try to create and publish a post.
- Expected result: The post composer opens and the post is published without errors.
- Actual result: The app crashes during social posting.
- Evidence: none captured (screen recording recommended).

## BUG-02: Fully black screen and slow loading
- Steps to reproduce:
  1. On Home, tap the Steps tile "Connect a step source". (confirm)
  2. In the iOS Health Access screens, choose topics and the data range, then tap Allow.
  3. Observe the screen after the permission flow, and the loading of other screens.
- Expected result: The app returns to the previous screen with a loading indicator, then shows the step data.
- Actual result: The screen turns completely black (no content, no loader, no navigation bar). Screens also load slowly.
- Evidence: black-screen screenshot at 1:21.

## BUG-03: Nutrition goal shows a negative value
- Steps to reproduce:
  1. Log in with a new account and open Home.
  2. Look at the Nutrition tile.
- Expected result: A valid positive calorie target, or a prompt to set a goal.
- Actual result: The tile shows "0 of -630 kcal". A negative target is not possible.
- Evidence: Home screenshots at 1:17 and 1:19.

## BUG-04: Live Activity map label overlaps the Distance value
- Steps to reproduce:
  1. Start a Walk activity.
  2. Look at the stats panel on the Live Activity screen.
- Expected result: Duration, Distance, Speed and Pace are readable on a clear background.
- Actual result: The panel is translucent, so the map label "The Sports F..." runs through the Distance value (0.00 km).
- Evidence: Live Activity screenshot at 1:18.

## BUG-05: Duplicate "Hold to Stop" and misaligned stop control
- Steps to reproduce: Start a Walk and look at the bottom of the Live Activity screen.
- Expected result: One clear "Hold to Stop" control, properly aligned.
- Actual result: "Hold to Stop" appears twice (inside the button and below the ring), and a dark circle sits off-centre to the right of the white button.
- Evidence: Live Activity screenshot at 1:18.

## BUG-06: Green + button covers a clip's view count
- Steps to reproduce: Open Arena, then Stories, and scroll to Clips.
- Expected result: Floating button does not hide card content.
- Actual result: The + button covers the view count on the "Methi ka paratha" card.
- Evidence: Arena screenshot at 1:21.

## BUG-07: Overlapping text and icons on Home
- Steps to reproduce: Open Home and look at the Steps tile and the Subscribe tile.
- Expected result: Labels and icons do not overlap.
- Actual result: "Connect a step source" is printed over the footprint icon. The "Subscribe" label sits on top of blurred Coach / Doctor avatars and small text, which is hard to read.
- Evidence: Home screenshots at 1:17 and 1:19.

## BUG-08: Clip title truncated and logo box over a thumbnail
- Steps to reproduce: Open Arena, then Stories, and view the Clips list.
- Expected result: Full title (or a two-line wrap), and clean thumbnails.
- Actual result: The title "GOQii Sanjeevini: India's..." is cut off. A black square with a logo sits over the first clip thumbnail. (confirm whether this is part of the video)
- Evidence: Arena screenshot at 1:21.

## BUG-09: Health Access explanation text has errors
- Steps to reproduce: Open the iOS Health Access screen for GOQii.
- Expected result: Correct, clear wording.
- Actual result: The app explanation says "users daily steps data" (should be "user's") and "Calories count" (wording is awkward).
- Evidence: Health Access screenshot at 1:20.

## UX improvements
- UX-01: The grey Steps tile looks disabled and has low contrast. Add a clear "Connect" button.
- UX-02: A new user sees an empty profile (0 steps, 0 friends, 0 karma) with a large blank area. Add an empty-state guide.
- UX-03: The Subscribe / Coach / Doctor tile is cluttered and competes with the profile card. Simplify the top of Home.
- UX-04: The permission screen says "Select All 17 Topics" while the explanation mentions only steps and calories. Request only the data the app needs.
- UX-05: Show a loading indicator and an error message instead of a blank screen (see BUG-02).

## Performance observations
- Black screen after the permission flow and slow screen loading (BUG-02).
- Not measured with tools; these are observations only.

## Accessibility observations
- Grey text on a grey Steps tile has low contrast, and secondary text is small.
- VoiceOver and Dynamic Type were not tested.

Screenshots of these issues are available on request.

# Testing

There is no automated test suite in the repository yet. Changes are checked by building, running
the page in a browser, and, for bigger changes, Playwright scripts against `cloud-test/index.html`
with Firebase replaced by local mocks.

## Before every deploy

1. `python quiz_bank.py` if the Kuiz bank changed. It must print `ok 200`.
2. `python build.py` and `python build_cloud.py`. Both must finish without an assertion.
3. Open `cloud-test/index.html` and check the browser console is free of errors.
4. Walk the area you changed in **all four themes** (Krim, Putih, Gelap, Hitam) and at **phone width (390 px)** and desktop width.

## What to check by area

| Area     | Check                                                                                  |
| -------- | -------------------------------------------------------------------------------------- |
| Kaji     | Dedah, Ingat, Belum ingat; day summary; Ulang belum ingat; target ribbon; streak        |
| Intro    | Logo, words and name in each theme; Arabic words whole and clear of the logo; ends by itself; tap skips; not after a quick reload |
| Glass bar| Four tabs; folds after Dedah and unfolds after a grade, in normal, qada' and focus rounds; round button; Dengar player above it; hidden behind sheets and login; 320 px in English |
| Kuiz     | 2 or 3 Arabic options; right and wrong answers; reveal; count in the mission bar      |
| Progres  | Gred tiles open their lists; Perlu fokus; markah list; chart; history                  |
| Pustaka  | Renungan harian (kata kunci shown; same ayat in BM and English, hidden while searching); one line of ayat per row; row opens the page; arrow opens and closes a long ayat, opens the page for a short one; Buka falsafah; grade ring; search by number, title and pronunciation; kumpulan; page: Mainkan bacaan, word by word, share |
| Sessions | Dengar tab: play, slider, 15 seconds, part 2 after part 1, place remembered after reopening, no internet; mini player and lock screen; a recitation stops a session and the other way round; link on the pages of the falsafah in `ids` only |
| Welcome  | Once for every student: after the doa, after the julat of a new account, after a log in on a new device, never over the log in screen; no way out the first time, and back at the next open if it was not finished; again from Tetapan, where it can be closed or skipped; Kemudian; every stop of the tour on screen with its button in reach (320 px, largest text); skip in the middle closes the page it opened; weekly list waits until the end; the doa after 30 minutes away ends the tour and the welcome comes back after it |
| Nota     | Subject-year groups; each topic opens; last topic remembered                           |
| Dengar   | Panel from Kaji (range, play, Selesai, mini player after); tab: recordings list (play, line of ayat, arrow, opens the page), Buka falsafah under the player, range, voice; mini player hidden here and shown on other tabs; play, skip, pause length, lock-screen controls, word by word while playing            |
| Fingers  | Pull the panel: follows 1:1, push back up keeps it open, quick flick closes, catch it while it moves, top bar when scrolled down, reopen while closing; player: short flick, resistance at the first and last falsafah; reduced motion |
| Sea      | Band under the header in all four themes: flows at rest, swells while scrolling and calms, stops off screen, under a sheet, after 30 s idle and with Reduce Motion; streak on, qada' and login states stay readable on it |
| Sea page | Falsafah 66 and 105 in all four themes: text readable at the top and when scrolled, no crest behind the ayat; tilt left, right and landscape (iPhone and Android count gravity in opposite directions); permission refused; Reduce Motion; other falsafah look normal afterwards |
| Tree page| Falsafah 106 in all four themes: title and ayat readable over leaves; branches lean with the tilt, roots stay still; shake and tap drop leaves; roots reach the end of the page with word by word on and off; Reduce Motion |
| Waves    | Tilt left and right moves the band at the top of the page and when scrolled; iPhone: switch in Tetapan, refused, allowed, first tap after reopening; not read when scrolled past, under a panel or with Reduce Motion |
| Tetapan  | Opens from the gear, closes with Selesai, a pull and Esc; account card online and offline (dot on the gear); every row opens its page; admin row and count for the admin only; the line colour changes one theme only and its glow follows, Set semula, sync; log out needs two taps; 320 px and the largest text |
| Admin    | Four tabs; badge drops after Terbit; quiet students leave out the admin; search and filters; a student's page and the four grade groups; Kembali returns to the same place; upload; Muat semula keeps the tab; 320 px and the largest text |
| Update   | New copy arrives during the doa (closes into it), after the doa untouched (moves once by itself, doa not repeated), after a tap or with the welcome open (asks with "Muat semula") |
| Accounts | Register, log in, Lupa PIN, two devices merging, log out clears the device             |
| Pandangan| Write from Kaji, a falsafah page, Nota and Tetapan; Nota > Pandangan pelajar: filter, Baca lagi, opens a falsafah, no internet, opened before sign-in ends; draft kept; no connection; required fields; 5 falsafah cap; delete; admin Terbit     |

## Playwright approach

- Route `**/firebasejs/**` to local mock modules and abort other `https://` requests, so tests
  never touch the real project.
- Seed localStorage in an init script (range, theme, progress) to reach a state quickly.
- Route `fonts.googleapis.com` to local Fontsource files so Arabic renders as students see it.

## Known gaps

- Installing to the home screen, the iPhone status bar and lock-screen audio need a real phone.

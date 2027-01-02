# Changelog

Notable changes to Falsafah 200, newest first. The live app is updated on every push to `main`.

## 2027-01-02

### Changed

- Share image: the app's teal waves and glowing line at the top and bottom, with the songket woven into the water in gold, in place
  of the songket bands on cream. Each falsafah's waves flow differently. Title, ayat, maksud and link stay as they were.
- The opened falsafah page no longer shows Gred and Markah. The grade stays in the Pustaka list, Kaji and Progres.

## 2027-01-01

### Added

- New Year welcome joined with Panduan aplikasi: "Selamat Tahun Baru" with the student's name, then one guide of 13 stops that opens
  each page (Kaji, streak, julat, Dengar, Sesi bersama pengarang, Pustaka, Tulis pandangan anda, Progres, Nota, Tetapan, themes;
  a theme can be tried on the way). Every student gets it once on each device, new students after they choose their julat. The first
  time it cannot be skipped, and it comes back if the app is closed before the last stop. "Panduan aplikasi" in Tetapan opens it
  again. It replaces the old guide and the list "Apa yang baharu".
- Nota has a second page, "Pandangan pelajar": the published reflections, a filter by falsafah, "Baca lagi" for long ones and
  a button to write one. A falsafah inside a reflection opens its page.
- Dengar has "Sesi bersama pengarang" at the top: long recordings with Dr. HALO-N, starting with the questions and answers on
  Falsafah 1 to 3 (2 parts, 21 minutes). Slider, 15 seconds back and forward, part 2 follows part 1, and the phone remembers where
  the student stopped. It keeps playing in the mini player on other tabs and on the lock screen.
- The pages of Falsafah 1, 2 and 3 have a small link to that session.
- The files are in a separate private repository with its own site (`falsafah200-audio.vercel.app`), not listed by search engines.

### Changed

- A new version that arrives after the doa is closed opens by itself when the student has not touched anything yet. Before, the old
  version stayed until "Muat semula" or the next open.
- The Senarai tab is now **Pustaka** (English: Library).
- After the Doa Muqaddimah comes "Sebelum membaca": Bismillah, Al Fatihah and the author's doa for the reader
  ("Allahumma zidnii ‘ilman..."), in rumi as printed in Jilid 9 p. lvii.
- Copy to clipboard includes the Arabic ayat above the maksud, with ordinary tanwin signs and bracketed ayat numbers, so that
  WhatsApp and other apps show the right baris in the phone's own font.
- Papan pentadbir has four tabs. Ringkasan shows what needs the admin (pandangan to check, students quiet for 7 days), who came
  in today and the falsafah most often forgotten. Pelajar has one line per student with search and filters, and a name opens
  that student's page: last visit, Kaji today, and every falsafah under Perlu fokus, Sederhana, Dah ingat or Belum dikaji.
  Pandangan and Audio have their own tabs. Explanations sit behind an "i".

## 2026-12-31

### Added

- Tetapan: the gear in the header opens one page with the account, Pandangan, Papan pentadbir (with the number of new
  pandangan), theme, line colours, text size, language, sound, help, install, share and Log keluar. It replaces the name
  button with its menu, and the "Aa" and light/dark buttons. A dot on the gear means offline. Log keluar needs two taps.
- The line at the top can be coloured in Tetapan: gold, royal blue, bright purple, emerald or red, and
  its glow takes the same colour. Each theme keeps its own choice, and "Set semula warna tema ini" brings back that theme's first colours. Synced.
- The waves at the top follow the tilt of the phone. iPhone needs permission, so there it is a switch in Tetapan
  ("Ombak ikut gerakan telefon"), and the first tap after reopening may ask again.
- Two new themes: Putih (cool grey page, white cards, black buttons) and Hitam (black
  page, grey cards, white buttons). All themes use the same fonts. The first two themes are named Krim and
  Gelap. The choice syncs with the account.
- Intro on opening: the round AFN logo over drifting words from Falsafah 1, 4 seconds on every device, then the doa. A tap
  skips it. The Arabic words of the ayat are always shown whole.

- Tab order: Kaji, Dengar, Senarai, Progres, Nota.
- Dengar tab: the player, Dr. HALO-N's recordings as Senarai rows (a line of the ayat, the arrow, the page) with a
  play button each, and listening by range. "Buka falsafah" under the player opens the falsafah being played. The
  Dengar button on Kaji stays and opens the range controls and player in a panel. New recordings uploaded in Papan pentadbir appear there by themselves.
- Renungan harian on Senarai: one falsafah a day, picked at random from all 200, the same for every student and in
  both languages. None repeats until all 200 have shown. The kata kunci stand below the maksud, bold and spaced.
- "Mainkan bacaan" on a falsafah's page plays that falsafah alone.

### Changed

- A falsafah's page wastes less space: Copy to clipboard is a round icon beside Share (a tick shows when copied), the divider
  above the ayat is gone, and the tilt hint on the sea and tree pages is a short message at the bottom.
- Senarai is one card with a line between rows. The ring around the number shows the grade. Each row shows
  one line of the ayat. Tapping a row opens its page, and the arrow shows the whole ayat in place. When the ayat
  already fits, the arrow points right and opens the page.
- A falsafah's page fills the screen, with its number and Selesai fixed at the top and the content in cards.
- The tabs moved from the top to a glass bar at the bottom, with an icon for each tab. After Dedah the
  tabs fold into one round Kaji button, and Belum ingat and Ingat take the space beside it. The round
  button brings the tabs back.
- Cards have softer corners and no outline. Maksud uses the main text colour.
- Ar-Rahman 1-2 has its own band at the top, whose lower edge is a sea (Falsafah 66 and 105, Lautan Jadi Dakwat): it
  flows slowly at rest. Scrolling draws the front sea down like ink while a second sea comes forward, then it fills again.
  It rests after 30 seconds without a touch, and stays still with Reduce Motion.
- The line on the water glows: gold in Krim and Gelap, royal blue in Putih and Hitam.
- Lautan Jadi Dakwat (Falsafah 66 and 105) opens as a sea: scrolling dives deeper, and tilting the phone moves the water.
  iPhone asks for permission first ("Gerakkan laut dengan telefon"). The motion readings are never saved.
- Kalimah Yang Baik Seperti Pokok Yang Baik (Falsafah 106) opens as a big old tree: a round crown with fruit, thick boughs,
  a wide trunk with bark behind the cards, and roots that divide in the earth at the end. Tilting leans the branches; shaking the phone, or tapping the tree, drops leaves.
- Footer: the author's name has its own line, the prototype line is gone, and the feedback line is plain and set apart.
- "Tulis pandangan anda" opens the full Pandangan page with that falsafah already added, ready to mix with up to four
  more. The small form is gone. The title is optional, and unsent writing is kept on the phone.
- Easier to read and tap: no label is smaller than 11 px on a phone, and buttons answer a touch area of about 44 px.
- The panel (falsafah page, Dengar on Kaji) stays under the finger when pulled, can be caught while it moves, and
  carries on at the finger's speed. Pushing back up keeps it open, and a quick flick closes it. The falsafah page shows
  its pull handle, and the top bar closes it even when the page is scrolled down.
- Every button presses in at once when touched.
- The player follows a short quick flick, and resists at the first and last falsafah.
- "Tulis pandangan" rises into place and leaves the same way. Popups no longer bounce.
- Nota: the coloured tags and number circles are darker (lighter in the dark themes), at 4.5:1 contrast or more.
- Belum ingat is amber in Krim and Putih. In Krim, red now belongs to the main button (and Gred D and G).
- The streak moved into the header, in place of the app title and greeting. Today's Kaji count shows only on the
  Kaji page, beside its heading.
- Changing tab always opens the new page at its top.
- The Senarai search bar pins to the top of the screen, since no tab row sits above it.

## 2026-12-30

### Added

- "Tulis pandangan anda" on the open Kaji card and the Senarai detail sheet: a teal and gold button that
  opens a short form over the card (text only; the falsafah's title is used). It replaces the grey
  "Kongsi pandangan" button. The admin still reads and publishes as before.
- Unsent writing is kept on the phone, and published reflections show under the form of their falsafah.

## 2026-12-27

### Added

- Text size: the "Aa" button in the header offers four sizes with a live preview. It grows the ayat,
  maksud, word by word and notes, and titles and small labels more gently. Synced with the account.
- "Apa yang baharu" items now carry a date; each student sees only the items newer than their last popup.

### Changed

- Ingat and Belum ingat stay at the bottom of the screen after Dedah, green and amber with a mark each.
- White words on orange, and orange text in the light theme, are darker (at least 4.5:1).
- The app opens from the copy saved on the phone and updates in the background (`cloud/sw.js`). A new
  version is used when the doa closes, or offered with a small "Versi baharu sedia" note.
- A student already signed in on the device studies at once; sign-in and sync run behind the app, and
  merged progress is taken in without a reload. The app also opens and records answers with no internet.

### Fixed

- Accounts with a stored language loaded the whole app twice on every open.
- Logging out with progress not yet in the cloud is refused, so it is not lost.

## 2026-12-10

### Added

- Doa Muqaddimah: the author's opening doa (Jilid 7, Muqaddimah p. xxviii) shows on the first open
  of each day, before anything else, with its meaning under each line. A small tick at the top
  closes it for the day; "Doa Muqaddimah" in the account menu opens it again. The Arabic was checked
  word by word against the book's rumi: "عَلَى" removed from line 1, the shadda on لِّ in line 4, and
  يَاسِيْنْ without tanwin in line 7. A Saturday weekly summary that would open under it waits until
  it is closed.
- Doa Muqaddimah: BM meanings now from Al-Fathun Nawa Jilid 6 p. xxviii and Jilid 9 p. 1062 (shown as
  the reference under the doa). Lines 5 and 6 read بَرَكَةُ (no tanwin), following the book's rumi
  "Wabaraktu". Line 4 keeps وَرَحْمَةٌ لِّلْعَالَمِيْنَ: the rumi "Warahmatullil" has a double l, the
  tanwin merging into the lam.
  Line 7 writes Yasin as in the mushaf (يسٓ, KFGQPC text of 36:1).
- Doa Muqaddimah now shows every time the app is opened (was once a day), and when it comes back
  after 30 minutes in the background. Not again on a reload within 2 minutes of closing it.

## 2026-12-08

### Fixed

- iPhone Safari: the status bar area stayed light after switching to dark mode (newer Safari ignores
  the theme-color tag after the page loads). A 2px strip in the page colour now sits at the top
  edge for Safari to follow, the body colour changes with the theme, and the theme-color tag is
  replaced on each change. The installed app keeps its teal status bar in light mode.

## 2026-12-01

### Changed

- Kuiz is switched off until the class's own questions are ready (some generated questions were
  odd). The Kuiz tab, the daily Kuiz target, its tile and the "Uji · Kuiz" buttons are hidden; the
  streak now needs only the daily Kaji target. The code and `quiz_bank.py` stay; `KUIZ_ON` in
  `template.html` brings it all back.
- "Apa yang baharu" popup, shown once to students who used the app before this update (Kaji history
  or a streak day before `NEWS_ID`): the Madinah Mushaf script, Kuiz closed, the shorter qada' and the
  pinned List search, each with its reason. New students see the tour instead. For the next update,
  change `NEWS_ID` and `NEWS` in `template.html`.

## 2026-11-30

### Changed

- Qada' streak is shorter and works like Kaji. Missed 1 day: 5 falsafah; missed 2 days: 7. Missed
  3 or more: no qada', the streak starts again. The falsafah come from the range the student was
  studying before the gap (saved with each day's history; for older days, worked out from what was
  studied). There is no pass mark: a Belum ingat card goes to the back and comes again until it is
  remembered, and when all are remembered the missed days are added back. Today's own targets are
  still needed for today. Only the first answer to each card changes markah.

## 2026-11-29

### Changed

- Qada' streak: up to 2 qada' in any 7 days (was 1). The banner shows how many are left, and when
  both are used, the date the next one opens.

## 2026-11-28

### Changed

- Senarai: the search bar stays pinned under the tab row (frosted, like the tabs) while the list
  scrolls, so a student can search from the bottom of the list. Searching from further down brings
  the first result up to just under the search bar.

- All Arabic now uses the Madinah Mushaf text and font Jilid 7 itself is printed in: the King Fahd
  Complex (KFGQPC) Hafs text and the KFGQPC HAFS Uthmanic Script font, embedded in the page. Sukun,
  open tanwin, hamza seats (for example وَٱلۡأٓصَالِ), the ۞ sign and the round ayat-number markers
  now look as they do in the book, in Kaji, Kuiz, Senarai, Dengar, the share card and the header.
- Word by word shows the book's own words, one per Quran.com word (Quran.com still gives the
  meanings and timings). Words already saved on a phone are fetched again once.
- The `arabic` of every falsafah is rebuilt from the KFGQPC text by `build_arabic.py`, cut to the
  words the book quotes. All 200 were checked against the book. 60 now follows the book's shorter
  quote (103:1-3 up to ٱلصَّٰلِحَٰتِ) and 94 no longer adds يُقَٰتِلُونَ after ٱلۡجَنَّةَۚ. The six
  falsafah the class extended to cover more meaning (31, 46, 53, 117, 168, 174) keep the longer
  ayat from the class notes.
- The Tanzil text and its scripts (`tanzil_quran/`, `rebuild_tanzil.py`, `trim_tanzil.py`) are removed.

### Fixed

- Word by word: a stray small mim appeared under some words (for example حَقٌّ in 51:19). Quran.com's
  word text marks a tanwin read with idgham or ikhfa with a small low meem (U+06ED) that only its own
  mushaf font draws correctly. The app now shows the open tanwin the printed mushaf uses (as the
  book text already does). Before a ba (iqlab) the small mim is real and stays.

## 2026-11-25

### Changed

- A julat must hold at least 10 Kaji cards (a Kaji group counts once), so a small range can no longer
  shrink the daily target. The picker widens a smaller range (for example 50–52 to 50–59) and asks
  the student to tap again; a saved smaller range (for example 1–11) is widened once on open, and the
  julat hint says so.
- Kaji prompt: "Cuba lafazkan ayat ini dan ingat maksudnya sebelum menekan Dedah." (was "Cuba ingat &
  lafazkan ayat ini serta maksudnya"): the ayat is recited, the maksud is recalled.

## 2026-11-24

### Changed

- Kaji groups: the 18 groups of falsafah with the same title and the same ayat (for example 1–3, 4–8,
  9–11) are now one Kaji card and one grade ("Falsafah 1–3"). After Dedah the card lists each
  member's Kata Kunci as F1, F2, F3 and each one's pages. Progress saved per falsafah folds into the
  group, keeping the member with the most Kaji answers. Kaji has 175 cards instead of 200; Senarai,
  Nota and Kuiz are unchanged.
- Admin panel: last active shows the date and time with AM/PM, and "x hari lalu" for older days.

- Kaji look-back: "← Sebelum" above the card steps back through every falsafah studied today, in
  order, each shown revealed (title, ayat, maksud, Kata Kunci) with its Ingat or Belum ingat. It is
  read only; "Kembali ke kaji" returns to the card you were on.
- Dengar mini player: a frosted rounded capsule that sits higher above the iPhone home bar, titled
  "F184: Amthal sumber furqan", with drawn play, next and close icons (no emoji) and a progress ring
  around the play button.

### Added

- Sound: a short chime when the Kaji or Kuiz target is reached, and a rising chime (with a buzz on
  Android) when the day's streak is made or a qada' passes. On by default; "Bunyi" in the account
  menu turns it off. Made in code, no audio file.

## 2026-11-16

### Changed

- The daily Kaji target counts only falsafah remembered (Ingat). A card marked Belum ingat comes back
  in the same session after 2 to 4 other cards, again until it is Ingat, and then counts. The Ulang
  button at the end is no longer needed. The counter reads "falsafah diingat hari ini".

## 2026-11-11

### Fixed

- Kaji order: falsafah never answered in Kaji now come right after the weak ones (gred C, D, G),
  before falsafah already studied. A right Kuiz answer used to give the same +1 as Ingat, so a
  falsafah met only in Kuiz waited at random among the studied ones and could take weeks to reach Kaji.

### Changed

- Markah and gred come from Kaji only. Kuiz is a simple test: it still counts toward the daily
  target and the streak, but no longer changes markah or gred. Old Kuiz answers in a falsafah's last
  10 are ignored, so grades move today for students who did a lot of Kuiz, and a falsafah met only in
  Kuiz shows as Baru.

### Added

- A hint bubble under the julat button on the Kaji tab, shown with the theme hint each time the app
  opens, to remind students they can change their range. Any tap hides both.

## 2026-11-10

### Added

- Qada' streak: a student who missed 1 to 4 days can join the streak up again with a Kaji test of
  10, 15, 20 or 25 falsafah they have studied before (gred below A first, in random order, then the
  rest, from anywhere in 1-200). At least 80% Ingat puts the missed days back. A failed test can be
  taken again with a new set; only the first attempt of the day changes markah, and the test does not
  count toward today's 10 Kaji. One qada' per 7 days, and only after 25 falsafah have been studied.
  While a qada' is open the streak tile and a banner on the Kaji tab glow as a reminder.

### Changed

- Daily target and streak back to Kaji 10 and Kuiz 3 (7 was too short for remembering).

## 2026-11-09

### Changed

- Daily target and streak: Kaji 7 (was 10) and Kuiz 3. Studying more than 7 still counts toward
  markah; the streak only needs 7 Kaji and 3 Kuiz.

## 2026-11-02

### Changed

- Share card: the header (AFN logo, "AL-FATHUN NAWA", "Falsafah 200 · Jilid 7") and the Rujukan
  line are removed. The bottom row reads "falsafah200.vercel.app · by Afiq". The songket bands are bigger, with more space
  between them and the text. The Arabic is set like a printed mushaf: full lines run edge
  to edge and the last line sits on the right (was centred).

## 2026-10-28

### Added

- English version at `/en/`, same site, same accounts and progress. New students choose
  Bahasa Melayu or English when signing up. Existing accounts stay in BM. Everyone can switch in
  the account menu ("English version" / "Versi Bahasa Melayu"); the choice is synced with the
  account, and the BM page opens `/en/` for students who chose English.
- English content from Al-Fathun Nawa Volume 7 (English edition): ayat translation, Keywords,
  Notes (Method of Ayat Introduction) and English page numbers. Book spelling errors are fixed.
  Titles are app translations of the BM titles. The three class-extended ayat (46, 53, 117) show
  Sahih International for the ayat the English book does not quote, labelled as not from the book.
- English Kuiz questions (same answers and distractors) and an English translation of Nota.

### Changed

- English titles follow the BM title wording, never the English ayat translation. Fixed nine
  titles that had drifted: 15 (Prosperity at Three Times), 34, 50, 51, 63, 65, 127, 128 and 165.
  "Sejahtera" is "Prosperity" / "Prosperous", as in the English book's Keywords.
- Kaji order: falsafah with the same markah come in a new order every day (weakest still first),
  so students no longer see the same starting sequence daily. The order stays the same within a day.
- Kuiz marks match Kaji: a right answer is +1 and a wrong answer −1 (was +½ / −½). Markah and
  gred are worked out again from each falsafah's last 10 answers, so past Kuiz answers count at the new value.

## 2026-10-27

### Added

- Pandangan: students write an opinion on a falsafah (title, 1 to 5 linked falsafah, opinion),
  from the account menu or "Kongsi pandangan" in Senarai. They see their own and the published
  ones. The admin reads all of them first and chooses Terbit or Simpan in the admin panel.

### Removed

- The voice check ("Baca dari ingatan" and "Cuba baca"). The phone's speech recogniser scored
  correct, fluent readings at only 60 to 65%, so it was not useful. See ADR 0003.

## 2026-10-25

### Fixed

- Dengar keeps playing ulangan and the next falsafah with the screen locked or another app in
  front (such as Google Maps). A silent track now fills every pause and load, so the phone never
  stops the page, and a pause caused by another app is resumed by itself.

## 2026-10-22

### Changed

- Nota is ordered Ta'wiilul Ma'ani, Syariat Khafiah, Khitab Hilaalul Washil, Al Ashlih Asbaabun
  Nuzul, under Subjek Tahun 1 and Subjek Tahun 2.
- Word by word is fetched before Dedah (this card and the next) and kept on the device, so it
  shows at once and works offline after the first time.
- The daily boxes show the real count past the target (for example 14/10, 5/3).

### Added

- Project documentation: README, PRODUCT, DESIGN, CHANGELOG, CLAUDE.md and `docs/`.

## 2026-10-18

### Added

- Kuiz Jilid 7: 200 critical-thinking questions written from the Jilid 7 notes, 2 or 3
  similar-theme ayat as answers, shown in Arabic only. The answer reveals the ayat, maksud,
  Jilid 7 explanation and page reference.
- Streak 🔥 in the mission bar when both daily targets are met.
- "Baca dari ingatan" before Dedah: the phone listens, scores the kalimah heard as a percentage,
  marks Ingat at 80% or more (with 3 s to cancel), and offers one retry below that.
- "Cuba baca" after Dedah as practice.

### Changed

- Daily targets: Kaji 10, Kuiz 3.
- Tabs: Kaji, Kuiz, Progres, Senarai, Nota.
- The past exam countdown box is replaced by the streak.

### Fixed

- The voice check can no longer freeze the page: watchdogs, a forced stop, one reading at a time
  on iPhone, and other audio paused first.

## 2026-10-14 to 2026-10-16

### Added

- Book page reference (Al-Fathun Nawa Jilid 7, ms.) for all 200 falsafah.
- Share for every falsafah: a light image card with songket bands, or text with the app link.
- Saturday popup with last week's Belum ingat and Ingat lists.

### Changed

- Kaji covers the whole julat every day, with plain Ingat and Belum ingat buttons.
- Word by word: the second line is labelled BM, in blue-grey.
- Falsafah 167 title: Bila susah, tunduk; bila senang, lupa.

## 2026-10-13

### Added

- Gred hafalan A+ to G from the last 10 answers, Perlu fokus (C, D, G), a markah list and gred
  badges.
- Day summary after every Kaji round, with Ulang belum ingat and a ribbon at the daily target.
- Range progress on the Kaji card.
- New address falsafah200.vercel.app; the old link shows a moved notice and carries progress over.
- Songket motif on wide screens and in the account menu; Kongsi Falsafah 200 in the menu.

### Changed

- Senarai opens faster on phones.
- iPhone: status bar follows the theme, and tapping search no longer zooms the page.

## 2026-10-11 to 2026-10-12

### Added

- Accounts with username and PIN, Firebase sync across devices, and an admin panel.
- Word by word for all 200 falsafah.
- Progres tab, focus sessions and daily history.
- Dengar: ayat player with murattal, word by word, chosen pause and lock-screen controls.
- Dr. HALO-N's recordings for signed-in students, uploaded by the admin.
- Install to the home screen, first-time tour, link preview image.

### Changed

- Dark theme: warm greys and one softer gold.

## 2026-09

- First version: Kaji, Senarai, Kuiz and Nota in one HTML file, progress in the browser.

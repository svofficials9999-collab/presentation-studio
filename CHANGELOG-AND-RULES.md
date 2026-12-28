# SV PRIME STUDIO - CHANGELOG AND RULES

Live: https://svofficials9999-collab.github.io/presentation-studio/
Owner: D. Srinivas. Built 28 Dec 2026 as course project 4.

## What it is
An AI Research and Presentation Studio. He enters a project's or builder's facts once and gets
three outputs: a client presentation deck, a one-page project report, and a channel-partner pitch deck.

## Files
- index.html - the whole app (no build step, no external services, no paid APIs)
- sw.js - offline cache + auto update
- manifest.webmanifest - install as an app
- logo.png - app icon
- fonts/ - self-hosted Manrope (Latin) and Noto Sans Telugu (Telugu + Latin)

## Rules this app follows (do not break these)
1. Never invent a figure, approval, price, developer fact or possession date.
 A field he has not filled prints NOT VERIFIED. A filled field with no source link prints
 "Source not given". A filled field with a link prints that link under it.
2. Never print "DTCP approved", "RERA approved" or any approval claim that is not in the record.
 Approval wording comes only from what he types in the Approval field.
3. Only the brand chosen for that deck prints. SV PRIME REALTY decks carry no other company's
 logo or number; client decks carry the client's brand, never SV PRIME REALTY's.
4. "Created by D. Srinivas" stays in every slide footer. The "Show my name & contact" switch
 hides his name and number for material that must go out unnamed (e.g. Supraja CP info pieces).
5. Mobile first: tested at 320/375/414/430 px. No sideways scroll. Tap targets 44 px or more.
6. Print: A4, one slide per page, nothing cut off. Report must fit one page.
7. Telugu and English on every screen and inside the deck. Technical terms (RERA, HMDA, DTCP,
 sq yd, plot sizes) stay in English.
8. Free stack only. No paid API, no paid hosting, no third-party script.
9. Nothing leaves the phone: projects live in localStorage; sharing is a link or a downloaded file.
10. Fonts are self-hosted and served from this repo. Do not swap them for a CDN or a system font:
 one Latin family (Manrope), one Telugu family (Noto Sans Telugu) with the full Telugu glyph set.
11. Dates are formatted by the app itself (own month-name table), not by the browser's locale data,
 so the Telugu date never depends on the phone. Telugu months are spelled out in full
 (జనవరి ... డిసెంబర్), and the cover line reads "తేదీ: 28 డిసెంబర్ 2026".

## Changelog
### v1.1.0 - 28 Dec 2026
Design pass. No feature removed, no project data changed.
- Typography: two self-hosted families only (Manrope for Latin, Noto Sans Telugu for Telugu, full
 glyph set), one fixed type scale, looser line height for Telugu. No system-font fallback anywhere,
 no tofu. Fonts load on demand and stay cached offline.
- Theme: flat navy replaced by a deep gradient with a faint grain texture and a soft gold glow
 behind the hero; three-step surface stack (page, card, raised card) with one shadow scale.
 Section headers on cards carry a thin gold hairline.
- Graphics: every emoji and text glyph replaced by a drawn SVG icon set (back, chevron, plus,
 close, link, download, upload, print, share, copy, image, wand, phone, globe). One radius scale,
 one spacing scale, shared chip and badge shapes, subtle tap and screen-change motion that
 respects reduced-motion.
- Colour: one brand navy, one gold accent used sparingly, warm neutrals for text.
- Phone first: re-checked at 320/375/414/430 px, no sideways scroll, nothing clipped; all tap
 targets at least 44 px (buttons, language toggle, deck tabs, source links, deck toolbar).
- Title is exactly "Presentation Studio · SV PRIME REALTY"; header shows "Presentation Studio"
 with "SV PRIME REALTY" under it. The old behaviour that overwrote the subtitle with the project
 tagline is gone.
- Telugu dates: the cover now reads "తేదీ: 28 డిసెంబర్ 2026". The browser's te-IN locale data was
 printing a misspelled "తేది" with stray commas, so dates are now built in the app from its own
 month-name table (long vowel తేదీ, full month names). This also fixes the same string on the
 home list and the one-page report.
- Service worker cache bumped to svps-v3 so phones pick up the new files on next open.
- Verified on the live URL: both fonts report loaded once their script is on screen, Telugu text
 measures differently from the fallback, no console errors, print still 9 slides / 1 report page /
 7 pitch slides, share link ~4.3 KB and deck file ~298 KB still build.

### v1.0.0 - 28 Dec 2026
- First build: project facts form, paste-and-extract helper, source link per figure,
 three deck types, brand switcher with client logo, Telugu/English, A4 print CSS,
 share link, deck file download, JSON backup and restore, PWA shell.
- Demo project: Supraja IRIS Resort Phase 3, built from the TG RERA record (P02100009249,
 93.27 acres, 890 units, Marpalle/Vikarabad, draft TLP only), brochure claims left out.
- Verified on the live URL at 320/375/414/430, deck 9 slides, report 1 page, pitch 7 slides,
 console clean, blank project shows NOT VERIFIED only.

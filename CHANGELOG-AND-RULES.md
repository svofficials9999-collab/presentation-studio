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

## Changelog
### v1.0.0 - 28 Dec 2026
- First build: project facts form, paste-and-extract helper, source link per figure,
  three deck types, brand switcher with client logo, Telugu/English, A4 print CSS,
  share link, deck file download, JSON backup and restore, PWA shell.
- Demo project: Supraja IRIS Resort Phase 3, built from the TG RERA record (P02100009249,
  93.27 acres, 890 units, Marpalle/Vikarabad, draft TLP only), brochure claims left out.
- Verified on the live URL at 320/375/414/430, deck 9 slides, report 1 page, pitch 7 slides,
  console clean, blank project shows NOT VERIFIED only.

import type { CaseStudy } from "./types";

const SRC = "/case-studies/payback";

// Every claim here was checked against demaceo/pbv2: its screens, its code, or the pull request
// named in the comment beside it. Keep it that way when editing. The role is design and
// engineering, not product, so don't credit product decisions here.
export const payback: CaseStudy = {
  slug: "payback",
  project: "Payback Own",
  title: "An AI portrait you can check",
  description:
    "Case study: how Payback Own lets people trace the figures in an AI-written portrait back to what the app read.",
  summary: [
    "Payback Own reads data your phone and the big platforms already hold, then has an AI describe you. I designed it so you can tap a figure and see where it came from.",
    "The hard part was showing what the evidence doesn't prove, too.",
  ],
  facts: [
    { label: "Role", value: "Design and engineering" },
    { label: "Built for", value: "iOS and Android" },
    { label: "Feature built", value: "September 2026" }, // pbv2 #349, #350
    { label: "Built with", value: "React Native, Express, PostgreSQL, Gemini" },
  ],
  // Nothing public to open: store builds are being retired (pbv2 #397).
  links: [],
  hero: {
    front: { id: "source", alt: "A sheet showing that 517 recurring commitments came from the calendar, with a small trend line" },
    back: { id: "portrait", alt: "An AI-written portrait with several figures underlined" },
  },
  accent: { from: "#a68bff", to: "#2aa9d6" },
  problem: {
    title: "The problem",
    body: [
      // backend/src/services/personaGrounding.ts, "THE INCIDENT (2026-09-03)".
      "In one real run, the AI told someone they had taken \"29 trips in the past year\". Their data held no such number. The AI had copied it from the example in its own instructions.",
      "A confident paragraph about yourself is easy to believe, including the invented parts. So I set out to make its figures something you can check.",
    ],
  },
  walkthrough: {
    title: "One portrait, from permission to proof",
    intro: "Follow one person from the first privacy screen to deleting everything. Select a number on the phone to see why it works that way.",
    chapters: [
      {
        title: "Choose what it reads",
        steps: [
          {
            title: "Say what is kept",
            body: "Setup starts with what the app stores and what it sends. It names the AI company, and it admits what server logs can contain.",
            screen: { id: "keep", alt: "Privacy cards titled We keep very little, Your vault lives on your phone, encrypted, and AI runs only when you ask" },
            hotspots: [
              { x: 88, y: 58.6, title: "The awkward part stays in", note: "Server logs can include a short excerpt of the AI's reply. It's an uncomfortable line, and leaving it out would make the rest untrue." },
            ],
          },
          {
            title: "Switch each source on or off",
            body: "Calendar, photos and contacts each say what is read and what stays on the phone. The AI is sent counts, not your event titles or names.",
            screen: { id: "sources", alt: "Switches for calendar, photos and contacts, each with a plain description. Contacts is off" },
            hotspots: [
              { x: 88, y: 71.5, title: "Off by default", note: "A contact list describes other people. It starts off, and only counts are taken if you turn it on." },
            ],
          },
        ],
      },
      {
        title: "Question the portrait",
        steps: [
          {
            title: "Read it like a paragraph",
            body: "The portrait is prose, not a dashboard. Color marks what matters, and an underline marks a figure you can open.",
            screen: { id: "portrait", alt: "A portrait titled Structured Life, Upcoming Travels. Six figures are underlined and one, 122 family and milestone events, is not" },
            hotspots: [
              { x: 94, y: 47.8, title: "No source, no underline", note: "\"122 family and milestone events\" is colored but not underlined. The app couldn't match it to one thing it read, so it doesn't pretend to." },
            ],
          },
          {
            title: "Tap a figure, see its source",
            body: "The sheet repeats the phrase, then shows the number, the source and the period it covers. If you've run it before, you see how it moved.",
            screen: { id: "source", alt: "517 recurring commitments, from your calendar, covering the past year and the next three months, up 86 since September" },
            hotspots: [
              { x: 88, y: 84, title: "The period is always there", note: "\"517\" alone invites a guess. The sheet never shows a number without the time or sample it covers." },
            ],
          },
          {
            title: "See what it doesn't prove",
            body: "Where a number is easy to over-read, a note says what was left out. Here, all-day and repeating events don't count toward \"2 days ahead\".",
            screen: { id: "caveat", alt: "2 days ahead, the median across 412 past events, with a note explaining which events are left out" },
            hotspots: [
              { x: 88, y: 79, title: "A limit, in plain words", note: "\"It describes those events, not the whole calendar.\" The note sits with the number, not in a help page." },
            ],
          },
          {
            title: "Or check the whole list",
            body: "One swipe away is a list of the facts the app gave the AI, including ones the portrait never mentions. Both use the same figures.",
            screen: { id: "read", alt: "What we read: seven calendar figures, each with the period it covers and any limits" },
          },
        ],
      },
      {
        title: "Keep it in proportion",
        steps: [
          {
            title: "Admit a thin signal",
            body: "Import a Google or Meta export and the portrait gets broader. A gauge shows how much of the full picture the evidence supports.",
            screen: { id: "density", alt: "Signal density 5 percent, described as a limited but real signal" },
            hotspots: [
              { x: 88, y: 49.3, title: "Measured against everything", note: "The gauge counts all 135 categories, not only the ones with results. That keeps a small export from looking complete." },
            ],
          },
          {
            title: "Scores come with reasons",
            body: "Each category shows its score, its grade and the evidence behind it. You can filter by strength to see the weak ones too.",
            screen: { id: "categories", alt: "A list of categories with grades, scores out of ten and a one-line reason for each" },
          },
        ],
      },
      {
        title: "Leave",
        steps: [
          {
            title: "Know what deleting does",
            body: "Before you confirm, the dialog lists what goes, what isn't touched and the one record that remains.",
            screen: { id: "leave", alt: "Delete account and data dialog listing what is removed and the anonymous opt-out record that is kept" },
            hotspots: [
              { x: 15, y: 72.6, title: "The server goes first", note: "Deleting needs a connection, because the server copy is erased before the phone's. Offline, nothing changes, so you're never told it's gone when it isn't." }, // pbv2 #394
            ],
          },
        ],
      },
    ],
  },
  decisions: {
    title: "Three decisions that shaped it",
    items: [
      {
        // src/analysis/highlightSources.ts; pbv2 #349.
        title: "An underline means evidence",
        body: "Only a figure the app can match to something it read gets one. When two sources fit equally well, it links neither.",
        easier: "Make every highlighted phrase tappable. It looks generous until a tap shows evidence for something else.",
        crop: { id: "portrait", alt: "Underlined figures beside 122 family and milestone events, which has no underline", focusY: 54 },
      },
      {
        // pbv2 #349: "a caveat running to 486 characters at its longest".
        title: "Room for the limits",
        body: "A source opens as a sheet from the bottom, with space for the period and the note about what the number leaves out.",
        easier: "Use a tooltip. The longest note is 486 characters, so a small bubble would cut off the part that keeps the number honest.",
        crop: { id: "caveat", alt: "The 2 days ahead sheet with its note about which events are left out", focusY: 100 },
      },
      {
        // src/components/report/sections/SignalStrengthMeter.tsx.
        title: "The headline follows the number",
        body: "The gauge and its headline come from one figure. At 5% it says \"A limited but real signal\".",
        easier: "Keep one encouraging line. An earlier version did, and put \"A clear, readable profile\" beside a gauge showing 23%.",
        crop: { id: "density", alt: "A gauge at 5 percent beside the words A limited but real signal", focusY: 62 },
      },
    ],
  },
  iteration: {
    // The claims removed and the reasons: pbv2 #393.
    title: "What I got wrong first",
    stat: { value: "100%", label: "\"private & local\" was the promise on the home screen. For imported files, it wasn't true" },
    body: [
      "Your calendar, photos and contacts are read on the phone. Text from files you import goes to Google Gemini, and parts of the app said otherwise.",
      "In October 2026 I audited the app's wording against its code and removed claims the code couldn't support.",
    ],
    changes: [
      "Changed the home screen line to \"Your vault stays on this phone\", which the code does back up.",
      "Dropped \"never sold\". Nothing in the code could prove it either way.",
      "Removed a \"Run in background\" offer that promised a notification it could never send.",
      "Extended a test that fails when retired claims, such as \"nothing leaves\", come back.",
    ],
    before: { src: `${SRC}/before-home.webp`, alt: "Before: the home screen with the line 100% private and local under its heading" },
    after: { src: `${SRC}/home-dark.webp`, alt: "After: the same screen, now saying Your vault stays on this phone" },
    caption: "The line to compare sits under the heading. Both are real builds, from before and after the change.",
  },
  engineering: {
    title: "Under the hood",
    items: [
      // backend/src/services/personaGrounding.ts and gemini.ts.
      { title: "Invented figures are caught", body: "For the portrait built from your phone, the server checks each figure against the evidence. If one isn't there, it asks the AI again, then cuts the sentence." },
      { title: "A match needs two proofs", body: "A figure links to a source only when a number and a word both agree. A number alone can match by chance." },
      { title: "Counts travel, contents don't", body: "Event titles, places, contact names and photos stay on the phone. The AI gets counts, percentages and labels I wrote." },
      { title: "Contrast is tested", body: "Colors are generated from contrast targets, and automated tests check the pairings in both themes." }, // pbv2 #339
    ],
  },
  outcome: {
    title: "Where it stands",
    body: [
      "Payback Own was released on the App Store. Store builds have ended while the app is rebuilt, so there is nothing public to download for now.",
    ],
    next: [
      // pbv2 #396.
      "Finish the rebuild, where one list decides which text may leave the phone.",
      "Bring tappable sources to portraits built from imported files. Today those lead to scored categories instead.",
      "Make the underlined figures easier to hit. A line is about 21 points tall, under the 44 that Apple recommends.", // pbv2 #349
    ],
  },
  provenance:
    "Screens are from a web preview of Payback Own, running its built-in sample data. The person and figures shown are fictional.",
};

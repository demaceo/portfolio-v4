import type { CaseStudy } from "./types";

const SRC = "/case-studies/yap-united";

// Every claim here was checked against demaceo/yap-united: its screens, its code, or the pull request
// named in the comment beside it. Keep it that way when editing. Don't claim that chats stay on the
// phone: signed-in users' messages are copied to the cloud (services/conversation-sync.ts).
export const yapUnited: CaseStudy = {
  slug: "yap-united",
  project: "The Yap App",
  title: "Two people, one phone",
  description:
    "Case study: how The Yap App lets two people who don't share a language take turns talking on one phone.",
  summary: [
    "The Yap App translates a conversation between two people who don't share a language. In person, they pass one phone back and forth.",
    "So the screen has to work for two readers, and only one of them set it up.",
  ],
  facts: [
    { label: "Role", value: "Product, design and engineering" },
    { label: "Built for", value: "iOS and Android, moving to web" },
    { label: "Redesign shown", value: "June 2026" }, // yap-united #99
    { label: "Built with", value: "React Native, Expo, Firebase, Gemini, Groq, ElevenLabs" },
  ],
  // Nothing public to open: store builds are being retired (yap-united #192).
  links: [],
  hero: {
    front: { id: "passed", alt: "A conversation screen after the phone is passed, with its turn bar and button in Spanish" },
    back: { id: "turn", alt: "The same conversation on the first person's turn, in English" },
  },
  accent: { from: "#5cbb93", to: "#e06b57" },
  problem: {
    title: "The problem",
    body: [
      "Two people meet, and neither speaks the other's language. One of them has the app. The phone has to make sense to both, often in the middle of a sentence.",
      // yap-united #99.
      "My earlier screen made that harder. It said whose turn it was more than once, stacked three rows at the top and put a set of controls on every message.",
    ],
  },
  walkthrough: {
    title: "One conversation, from hello to the bill",
    intro: "Follow a chat in a café, one turn at a time. Select a number on the phone to see why it works that way.",
    chapters: [
      {
        title: "Start talking",
        steps: [
          {
            title: "Find your conversations",
            body: "Each one shows who you're talking with, the two languages and the last thing said.",
            screen: { id: "home", alt: "A conversation list with one chat, with Lucía, English and Spanish" },
          },
          {
            title: "Choose how to talk",
            body: "Solo, in person or group. This page follows in person: two languages, one phone.",
            screen: { id: "new", alt: "A sheet titled Start something new, offering Solo, In person and Group" },
          },
          {
            title: "Pick their language",
            body: "Choosing a language opens the conversation. Their name and voice can be changed later.",
            screen: { id: "language", alt: "A searchable list of languages, each written in its own script" },
            hotspots: [
              { x: 52, y: 18, title: "One question, not a form", note: "Adding the other person used to be its own step. \"In person\" now sets up both sides." }, // yap-united #99
            ],
          },
        ],
      },
      {
        title: "Take turns",
        steps: [
          {
            title: "See whose turn it is",
            body: "A bar above the microphone names whose turn it is and the language. One button passes the turn.",
            screen: { id: "turn", alt: "A chat with translated messages, a bar reading Your turn, English, and a large microphone button" },
          },
          {
            title: "Say it",
            body: "Tap the microphone, talk, then tap again. The app writes down what you said and translates it.",
            screen: { id: "recording", alt: "The microphone button turned red, with a two second timer" },
          },
          {
            title: "Hand it over",
            body: "Tap the button and the bar, the hints and the buttons switch to the other person's language.",
            screen: { id: "passed", alt: "The turn bar and button now written in Spanish" },
            hotspots: [
              { x: 90, y: 66, title: "Their language, not yours", note: "The person now holding the phone may not read yours. So the button that hands it back is in theirs." }, // app/conversation/[id].tsx, uiLanguageForTurn
            ],
          },
          {
            title: "Or type it",
            body: "For a loud room, switch to the keyboard. If their language uses another script, you see the translation before it's sent.",
            screen: { id: "text", alt: "A text field reading Can we have the bill, please?" },
          },
        ],
      },
      {
        title: "Check what was said",
        steps: [
          {
            title: "Look at the original",
            body: "Each message keeps what was actually said. Open it under the translation when something sounds off.",
            screen: { id: "original", alt: "A translated message opened to show the original Spanish underneath" },
          },
          {
            title: "Find the rest in one menu",
            body: "Playback speed, the original recording, copy and report an error sit behind one button on each message.",
            screen: { id: "more", alt: "A menu with Playback speed, Play original recording, Copy text and Report a translation error" },
            hotspots: [
              { x: 80, y: 90, title: "Report it from the message", note: "A machine translation can be wrong. The report starts on the message that went wrong." },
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
        title: "The screen follows the holder",
        body: "When the turn passes, the interface changes language with it.",
        easier: "Keep it in the owner's language. The other person would then be holding a phone they can't read.",
        crop: { id: "passed", alt: "The turn bar in Spanish with a button to start the turn", focusY: 76 },
      },
      {
        // yap-united #99.
        title: "One question before hello",
        body: "An in-person chat asks for the other person's language, then opens.",
        easier: "Ask for a name, language and voice up front. That's three questions while someone stands waiting.",
        crop: { id: "language", alt: "The list of languages to pick from", focusY: 15 },
      },
      {
        // yap-united #99.
        title: "Extras wait in a menu",
        body: "A message shows the translation, a play button, the original and one menu.",
        easier: "Leave every control on every message. My earlier screen did, and the buttons competed with the words.",
        crop: { id: "more", alt: "The message menu with four actions", focusY: 100 },
      },
    ],
  },
  iteration: {
    // yap-united #99. The stat is counted on the two screens below.
    title: "What I got wrong first",
    stat: { value: "5 → 3", label: "controls on each translated message, counted on the same sample chat" },
    body: [
      "I had given every feature a place on the screen, so the screen showed every feature at once.",
      "In June 2026 I cut it back to what you need in the middle of a sentence.",
    ],
    changes: [
      "Shrunk the top of the screen from three stacked rows to one.",
      "Moved the second audio player and the speed control into a menu.",
      "Moved the error report into the same menu.",
      "Removed the separate step for adding the other person.",
    ],
    before: { src: `${SRC}/before-chat-dark.webp`, alt: "Before: a three row header, and messages with two audio players, a speed button and a report flag" },
    after: { src: `${SRC}/turn-dark.webp`, alt: "After: a one row header, and messages with one audio player and a menu" },
    caption: "Before is the build from June 19, 2026. After is the current build, so it also carries a later change of colors.",
  },
  engineering: {
    title: "Under the hood",
    items: [
      { title: "Language is tied to the turn", body: "The app picks its interface language from whose turn it is, so no one has to change a setting mid-chat." },
      // eslint-rules/no-hardcoded-text.js and constants/__tests__/ui-copy-locales.test.ts.
      { title: "No stray English", body: "A lint rule catches text typed straight into screens, and a test fails if one of 15 translations is missing." },
      // constants/__tests__/contrast-manifest.test.ts.
      { title: "Contrast is tested", body: "An automated test checks the dark theme's color pairs against accessibility targets." },
    ],
  },
  outcome: {
    title: "Where it stands",
    body: [
      "The Yap App was released on the app stores. I'm now moving it to the web, so there is nothing public to download right now.",
    ],
    next: [
      "Finish the web version and give it a public address.",
      "Have native speakers check the translated interface. The Spanish screen here is missing an \"ñ\" and uses a verb for \"Live\".",
    ],
  },
  provenance:
    "Screens are from a web preview of The Yap App running against a local test server. The chat is made-up sample text, not a live translation, so it says nothing about translation quality.",
};

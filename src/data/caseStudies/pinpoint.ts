import type { CaseStudy } from "./types";

const SRC = "/case-studies/pinpoint";

// Every claim here was checked against demaceo/pinpoint-app: its screens, its code, or the pull
// request named in the comment beside it. Keep it that way when editing.
export const pinpoint: CaseStudy = {
  slug: "pinpoint",
  project: "Pinpoint",
  title: "AI that suggests, never votes",
  description:
    "Case study: how Pinpoint uses AI to help people work through legislation while every vote stays their own.",
  summary: [
    "Pinpoint shows you how your elected officials voted, then asks how you would have. Few people have time to read every bill, so I added an AI that suggests an answer.",
    "The hard part was making sure it never answers for you.",
  ],
  facts: [
    { label: "Role", value: "Product, design and engineering (solo)" },
    { label: "Built for", value: "iOS, Android and web" },
    { label: "Feature shipped", value: "September 2026" }, // pinpoint-app #259
    { label: "Built with", value: "React Native, Express, PostgreSQL, Gemini" },
  ],
  links: [
    // Add the App Store link ({ kind: "appstore" }, id6759683874) once the listing is public: it
    // returned 404 on 2026-12-24.
    { label: "Try Pinpoint on the web", href: "https://pinpoint.demaceo.com", kind: "website" },
  ],
  hero: {
    front: { id: "review", alt: "Pinpoint's review screen: 8 AI suggestions, 0 votes ready to cast" },
    back: { id: "match-card", alt: "A bill card with No, Abstain and Yes buttons" },
  },
  accent: { from: "#22b8c4", to: "#a678f0" },
  problem: {
    title: "The problem",
    body: [
      "In Pinpoint a vote is final and counts in a public tally. That makes a wrong AI answer worse than no answer: it puts a political position in someone's name.",
      "So the brief was narrow: save people the reading, and keep the judgment theirs.",
    ],
  },
  walkthrough: {
    title: "One round, start to finish",
    intro: "Follow one person from their list of officials to four cast votes. Select a number on the phone to see why it works that way.",
    chapters: [
      {
        title: "Ask",
        steps: [
          {
            title: "Start from people, not bills",
            body: "The app opens on your officials. Matching their votes is the main action. AI is the quieter line beneath it.",
            screen: { id: "roster", alt: "A list of elected officials with a Go button to match their recent votes and a smaller link to let AI suggest answers" },
            hotspots: [
              { x: 74, y: 89.4, title: "Second, on purpose", note: "Answering yourself and asking the AI lead to the same result. The one that is fully yours gets the button." },
            ],
          },
          {
            title: "Answer a bill yourself",
            body: "One bill, a plain-English summary and three answers. Your officials' votes stay hidden until you give yours, so they can't sway you.",
            screen: { id: "match-card", alt: "A bill about community mental health services with No, Abstain and Yes buttons" },
            hotspots: [
              { x: 50, y: 80.5, title: "Abstain is a real answer", note: "Abstaining is recorded. Skipping is not. The two sit apart, and the screen says which one leaves no trace." },
            ],
          },
          {
            title: "Hand over the rest",
            body: "Ask for suggestions at any point. The sheet says what will happen, and what it costs, before you agree.",
            screen: { id: "handoff", alt: "A sheet titled Let AI suggest the other 11, with a button to suggest votes on 11 bills and another to keep swiping" },
            hotspots: [
              { x: 91, y: 68.4, title: "It can say no", note: "If a bill doesn't say enough, the AI hands it back instead of guessing. People hear that before they start." },
              { x: 77, y: 71.2, title: "The cost, up front", note: "Each account gets 50 AI reviews a day. The sheet shows how many this round will use." },
            ],
          },
        ],
      },
      {
        title: "Teach and agree",
        steps: [
          {
            title: "Your views come first",
            body: "The AI stays locked until you've answered two short surveys. It has no default politics to fall back on.",
            screen: { id: "survey", alt: "Survey question 1 of 10 about universal healthcare, with five answers from strongly disagree to strongly agree" },
          },
          {
            title: "Consent you can read",
            body: "Before anything is sent, one screen lists what the AI reads, what it never sees, who makes it, and what stays in your hands.",
            screen: { id: "consent", alt: "A consent screen listing what the AI reads, what is never shared, and what stays in your hands" },
            hotspots: [
              { x: 70, y: 63, title: "The limits are named", note: "Name, email, address, ZIP code and survey scores are never shared. Each is listed, because \"your data is safe\" tells people nothing." },
            ],
          },
        ],
      },
      {
        title: "Review",
        steps: [
          {
            title: "Eight suggestions, zero votes",
            body: "Suggestions arrive undecided. The bar reads \"0 ready to cast\", and its button stays off until you decide something.",
            screen: { id: "review", alt: "Review 10 bills: 8 AI suggestions listed, 0 ready to cast, and the Cast votes button disabled" },
            hotspots: [
              { x: 88, y: 73, title: "Three equal ways forward", note: "Approve it, ask why, or change it. All three sit together under the suggestion they belong to." },
              { x: 76, y: 86.2, title: "Nothing is preselected", note: "The count starts at zero, so doing nothing casts nothing." },
            ],
          },
          {
            title: "Every suggestion shows its reason",
            body: "\"Why?\" quotes the exact answer you gave. If the AI read you wrong, you can see where, and update that answer on the spot.",
            screen: { id: "why", alt: "An open explanation: the AI suggested Yes because you agreed that social safety nets are essential" },
            hotspots: [
              { x: 93, y: 45, title: "Your words, not a score", note: "A confidence percentage would look precise and explain nothing. A quote is something you can disagree with." },
            ],
          },
          {
            title: "What it can't judge comes back to you",
            body: "Bills the AI couldn't answer get their own list. Each one takes a single tap to answer yourself.",
            screen: { id: "yours", alt: "A section titled Yours to answer with two bills, each with Yes, No and Abstain buttons" },
            hotspots: [
              { x: 90, y: 67.8, title: "Failure stays local", note: "One bill failing doesn't stop the review. It explains itself, offers a retry, and can still be answered by hand." },
            ],
          },
          {
            title: "Or take them one at a time",
            body: "The same decisions, one bill per screen, with the reasoning already open.",
            screen: { id: "one", alt: "One bill at a time, with the AI's suggestion and the reason for it shown in full" },
          },
        ],
      },
      {
        title: "Decide",
        steps: [
          {
            title: "Check, then cast",
            body: "Decisions wait in a queue that marks which were the AI's idea and which were yours. Any of them can be reopened until you tap Cast.",
            screen: { id: "ready", alt: "Four votes ready to cast, three marked Approved AI suggestion and one marked Your vote" },
            hotspots: [
              { x: 58, y: 9.8, title: "Credit where it's due", note: "\"Approved AI suggestion\" or \"Your vote\". The difference is stored with the vote, not only shown here." },
            ],
          },
          {
            title: "Results that admit what they don't know",
            body: "You see who votes like you, and how many of your votes were AI suggestions kept unchanged. An official isn't ranked on fewer than three shared votes.",
            screen: { id: "results", alt: "Results: 4 votes cast, and one official not yet ranked because only 1 bill was compared" },
            hotspots: [
              { x: 90, y: 68, title: "No early verdicts", note: "One shared vote would read as 100% agreement. The app says there isn't enough to rank yet." },
            ],
          },
          {
            title: "Leave whenever you like",
            body: "Settings show what you agreed to and when. Turning the feature off can also delete the answers it reads.",
            screen: { id: "settings", alt: "AI Vote Assist settings: who writes the suggestions, the date of your agreement, notes for the AI, and turning it off" },
          },
        ],
      },
    ],
  },
  decisions: {
    title: "Three decisions that shaped it",
    items: [
      {
        title: "A suggestion is never a vote",
        body: "Every bill starts undecided. Only what you approve or change is cast, and only when you tap Cast.",
        easier: "Fill in the AI's answers and let people correct them. Fewer taps, but anyone who skims votes the AI's way.",
        crop: { id: "review", alt: "0 ready to cast, 10 to review, with the Cast votes button disabled", focusY: 100 },
      },
      {
        // The "never the full bill text" line and its correction: pinpoint-app #263.
        title: "Say exactly what the AI reads",
        body: "The app once promised the AI never read a bill's full text. When it began reading the opening of bills with no summary, I rewrote the consent screen to say so.",
        easier: "Keep the friendlier sentence. It was nearly true, which on a consent screen means false.",
        crop: { id: "consent", alt: "The consent screen's list of what the AI reads", focusY: 33 },
      },
      {
        title: "No \"Select all\"",
        body: "You can approve one suggestion at a time or change several together, but you can't approve the whole list at once.",
        easier: "Add the button people expect. Two taps would clear 25 bills, and the review would become a rubber stamp.",
        crop: { id: "why", alt: "Approve, Hide why and Change under a single suggestion", focusY: 19 },
      },
    ],
  },
  iteration: {
    // Figures and the list of changes: pinpoint-app #263.
    title: "What I got wrong first",
    stat: { value: "18 of 25", label: "bills came back with no suggestion in one real review" },
    body: [
      "I designed the list for suggestions and treated \"no suggestion\" as the exception. In that review it was most of the list, repeating the same two sentences.",
      "Declining to guess was the right behavior. The screen made it feel broken.",
    ],
    changes: [
      "Split the list in two: what the AI suggests, and what is yours to answer.",
      "Put Yes, No and Abstain on each bill, so answering takes one tap.",
      "Kept ceremonial resolutions away from the AI. Two of the 18 should never have been sent.",
      "Let it read a bill's subject terms and opening text when no summary exists.",
    ],
    before: { src: `${SRC}/before-review.webp`, alt: "Before: a bill with no suggestion mixed in with the others, and a misaligned Answer it yourself link" },
    after: { src: `${SRC}/yours-dark.webp`, alt: "After: a separate Yours to answer list with Yes, No and Abstain buttons on each bill" },
    caption: "The same bill, SB 214, in both versions. The app's visual style was also refreshed in between.",
  },
  engineering: {
    title: "Under the hood",
    items: [
      { title: "The app sends bill IDs, not bill text", body: "The server looks up each bill and your answers itself, so a tampered request can't change what the AI is told." },
      { title: "The review opens early", body: "Bills go to the AI in batches. You can start deciding on the first batch while the rest are still coming." },
      { title: "Stopping costs nothing", body: "An unfinished review is saved on your device for seven days. Coming back to it doesn't use the daily allowance." },
      { title: "Contrast is tested", body: "Automated tests hold body text to at least 5:1 contrast in both themes, above the 4.5:1 accessibility minimum." },
    ],
  },
  outcome: {
    title: "Where it stands",
    body: [
      "AI Vote Assist is live in Pinpoint, which anyone can open on the web. Nothing it suggests has a path to becoming a vote without a person choosing it.",
    ],
    next: [
      "Measure how often a review now comes back with no suggestion, to compare with that 18 of 25.",
      "Watch people use it, to see whether \"Why?\" changes minds or gets skipped.",
    ],
  },
  provenance:
    "Screens are from Pinpoint's web version, running its built-in sample data. The officials, bills and suggestions shown are fictional.",
};

import type { CaseStudy } from "./types";

const SRC = "/case-studies/feng-shui";

// Every claim here was checked against demaceo/fengshui: its screens, its code, or the commit named in
// the comment beside it. Keep it that way when editing. The suggested layouts screen is not
// shown: it was repaired in 020616e (pull request 36), but not yet checked on a phone or released.
export const fengShui: CaseStudy = {
  slug: "feng-shui",
  project: "Feng Shui",
  title: "Sketch to room",
  description:
    "Case study: how Feng Shui turns a rough finger drawing into a 3D room you can furnish and get advice on.",
  summary: [
    "Feng Shui gives advice on how a room is arranged. First it needs to know the room: its shape, its doors and windows, and where the furniture stands.",
    "So it starts with a finger drawing, and does the tidying up for you.",
  ],
  facts: [
    { label: "Role", value: "Product, design and engineering" },
    { label: "Built for", value: "iOS, tested through TestFlight" },
    { label: "Redesign shown", value: "February 2026" }, // fengshui 75f5047
    { label: "Built with", value: "React Native, Expo, Skia, Three.js, Firebase, Gemini" },
  ],
  // Nothing public to open: it was only ever offered to testers.
  links: [],
  hero: {
    front: { id: "furnished", alt: "An L-shaped bedroom in 3D with a bed, desk, chair, dresser, lamp and plant" },
    back: { id: "draw", alt: "The same room as a wobbly line drawn with a finger" },
  },
  accent: { from: "#4a7c4e", to: "#b8860b" },
  problem: {
    title: "The problem",
    body: [
      "Advice about a room is only as good as the description of it. Most people don't have a floor plan, and few want to measure every wall before they see anything useful.",
      "A finger on a phone is quick, but it's messy. Lines wobble, corners round off, and the end rarely meets the start.",
    ],
  },
  walkthrough: {
    title: "One bedroom, from a scribble to a plan",
    intro: "Follow an L-shaped bedroom through the app. Select a number on the phone to see why it works that way.",
    chapters: [
      {
        title: "Get the shape",
        steps: [
          {
            title: "Draw the room",
            body: "Trace the walls in one line. It doesn't need to be straight or to scale.",
            screen: { id: "draw", alt: "A wobbly L-shaped outline with the message Shape ready, tap Done to continue" },
          },
          {
            title: "Get clean walls back",
            body: "The app finds the corners, straightens the walls and labels each length. Drag any corner to correct it.",
            screen: { id: "corners", alt: "The same outline with six straight walls, their lengths, and the area" },
            hotspots: [
              { x: 82, y: 25, title: "Corners snap", note: "Walls settle on 45 degree steps, because most rooms do. A drawing that's nearly square becomes square." }, // services/geometry/angle-snapper.ts
              { x: 20, y: 76, title: "Know the real size?", note: "Tap the area or perimeter and type it in. The whole drawing scales to match, so one number fixes every wall." }, // app/room/refine.tsx
            ],
          },
          {
            title: "Say what it's made of",
            body: "Choose the walls and floor. Both choices are optional, and both show up in the 3D view.",
            screen: { id: "look", alt: "Room Appearance, with Hardwood chosen from a row of floor types" },
          },
        ],
      },
      {
        title: "Make it your room",
        steps: [
          {
            title: "Look inside",
            body: "The drawing stands up as a 3D room. Drag to turn it, pinch to zoom, and set the wall height.",
            screen: { id: "room3d", alt: "The empty L-shaped room in 3D, with a wall height of 2.8 meters" },
          },
          {
            title: "Add doors and windows",
            body: "Go wall by wall and tap where things are. A small map shows which wall you're facing.",
            screen: { id: "features", alt: "Wall 1 of 6 seen from the front, with a window and an outlet on it" },
            hotspots: [
              { x: 25, y: 40, title: "Face the wall", note: "You see the wall the way you'd see it standing in the room. That sets the height as well as the position." },
            ],
          },
          {
            title: "Place the furniture",
            body: "Pick from 72 items, each at a real size, and drag them where they stand.", // types/furniture.ts
            screen: { id: "furnish", alt: "The floor plan with seven items on it, above a searchable list of furniture" },
          },
          {
            title: "Check it in 3D",
            body: "The same room, now with everything in it. If something looks wrong here, it's easy to go back and move it.",
            screen: { id: "furnished", alt: "The furnished bedroom seen from above, at an angle" },
          },
        ],
      },
      {
        title: "Get advice",
        steps: [
          {
            title: "Start with the short version",
            body: "One score, one sentence, then what works and what doesn't.",
            screen: { id: "result", alt: "A score of 68, Fair, with three strengths and two issues" },
          },
          {
            title: "See what to do first",
            body: "Suggestions are sorted by how much they matter. Each one says why, and lists the steps.",
            screen: { id: "steps", alt: "Three recommendations, the first marked High: move the bed out of line with the door" },
            hotspots: [
              { x: 90, y: 32, title: "A reason with every step", note: "\"Move the bed\" is a lot of work. People should know why before they start lifting." },
            ],
          },
          {
            title: "Read the detail if you want it",
            body: "The traditional parts, the five elements and the nine zones, have their own tab.",
            screen: { id: "zones", alt: "Scores for five elements above a three by three grid of zones" },
          },
        ],
      },
    ],
  },
  decisions: {
    title: "Three decisions that shaped it",
    items: [
      {
        title: "Draw first, correct after",
        body: "You draw the room roughly, and the app cleans it up.",
        easier: "Ask for the length of every wall. It's exact, but it's a form, and people would need a tape measure to begin.",
        crop: { id: "corners", alt: "Straight walls with a length on each one", focusY: 40 },
      },
      {
        title: "Walls are seen face on",
        body: "Doors, windows and outlets go on a front view of each wall.",
        easier: "Put symbols on the floor plan. A plan can't show how high a window sits.",
        crop: { id: "features", alt: "A wall seen from the front with a window and an outlet", focusY: 45 },
      },
      {
        title: "Advice comes as a to-do list",
        body: "Each suggestion has a priority, a reason and steps.",
        easier: "Show the AI's answer as a page of text. People would have to find the useful part themselves.",
        crop: { id: "steps", alt: "A high priority suggestion with three steps", focusY: 42 },
      },
    ],
  },
  iteration: {
    // fengshui 75f5047. Counted in services/furniture-shapes/shape-registry-2d.ts at c37acb4; before
    // it, floor-plan-view.tsx drew every item as one <Rect>.
    title: "What I got wrong first",
    stat: { value: "1 → 48", label: "different shapes used to draw furniture on the floor plan, counted in the code" },
    body: [
      "At first every piece of furniture was a colored rectangle. A bed, a desk and a lamp differed only in size and color.",
      "You had to remember which block was which, and nothing showed which end of the bed was the head. For advice about where a bed points, that matters.",
    ],
    changes: [
      "Drew beds with pillows, desks with drawers, and lamps and plants as circles.",
      "Made the direction a piece faces visible on the plan.",
      "Built matching shapes for the 3D view, in place of plain boxes.",
    ],
    before: { src: `${SRC}/before-furnish-dark.webp`, alt: "Before: seven plain colored rectangles on the floor plan" },
    after: { src: `${SRC}/furnish-dark.webp`, alt: "After: the same seven items, now recognizable as a bed, desk, chair, dresser, nightstand, lamp and plant" },
    caption: "The same room and furniture in both. Before is the build from February 19, 2026, just ahead of the change. After is the current build.",
  },
  engineering: {
    title: "Under the hood",
    items: [
      // services/geometry/refine-input.ts.
      { title: "From scribble to corners", body: "The line is simplified, its corners are found, and its angles are straightened. Going back to a saved room keeps your corrections." },
      // functions/src/index.ts.
      { title: "The AI runs on the server", body: "The phone sends the room and waits for the result, so the AI key never ships inside the app." },
      // functions/src/rearrangement-solver.ts; app/analysis/rearrange.tsx disables Apply.
      { title: "Rules check the AI", body: "When the AI suggests a new layout, code checks that it stays inside the walls, off the door's path, and clear of other furniture. A layout that fails can't be applied." },
    ],
  },
  outcome: {
    title: "Where it stands",
    body: [
      "Feng Shui went to testers through TestFlight. It was never released on a store.",
      // demaceo/fengshui pull request 36. Checked in a web preview only.
      "The screen that previews suggested layouts used to crash when it opened. It is now repaired and works in a web preview.",
    ],
    next: [
      "Check the repaired layouts screen on a phone, then release the fix.",
      "Watch people draw their own rooms, and see which shapes the app misreads.",
    ],
  },
  provenance:
    "Screens are from a web preview of Feng Shui running against a local test server. The room is made up and was drawn by a script. The scores and advice are sample text, not real AI output, so they say nothing about its quality.",
};

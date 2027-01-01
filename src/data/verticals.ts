export interface Vertical {
  id: string;
  name: string;
  category: string;
  summary: string;
  url: string;
  status: "Now live" | "Waitlist";
}

export const VERTICALS: Vertical[] = [
  {
    id: "techtronix",
    name: "Quad Techtronix",
    category: "Semiconductors & Electronics",
    summary:
      "Semiconductor and electronics engineering, with guides and tools for India's Semicon 2.0 program.",
    url: "https://quadtechtronix.xyz",
    status: "Now live",
  },
  {
    id: "launchpad",
    name: "Apex Launchpad",
    category: "Interview Prep",
    summary:
      "An Android app for interview and resume practice, built for engineering students from tier 2, 3 and 4 colleges.",
    url: "https://apex-launchpad-alpha.vercel.app",
    status: "Waitlist",
  },
  {
    id: "placements",
    name: "Apex Placement Partners",
    category: "Careers",
    summary:
      "Career guidance, training, and placement support for students, from Class 10 to Master's.",
    url: "https://apex-placement-partners.vercel.app",
    status: "Waitlist",
  },
  {
    id: "flat-mates",
    name: "Flat Mates",
    category: "Shared Living",
    summary:
      "An Android app for shared flats: split expenses, track bills and chores, and plan meals together.",
    url: "https://flatmaates.vercel.app",
    status: "Waitlist",
  },
  {
    id: "itinerary-drop",
    name: "Itinerary Drop",
    category: "Travel",
    summary:
      "An Android app for planning group trips: day-by-day schedules, polls, budgets, and PDF export.",
    url: "https://itinerary-drop.vercel.app",
    status: "Waitlist",
  },
  {
    id: "ink-n-lens",
    name: "Ink n Lens",
    category: "Reading & Learning",
    summary:
      "Turns books, PDFs, and notes into narrated stories and quizzes, in 23 Indian languages.",
    url: "https://ink-n-lens.vercel.app",
    status: "Now live",
  },
];

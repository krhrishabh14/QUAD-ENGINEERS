import quadTechtronix from "../assets/logos/quad-techtronix.svg";
import apexLaunchpad from "../assets/logos/apex-launchpad.svg";
import apexPlacementPartners from "../assets/logos/apex-placement-partners.svg";
import flatMates from "../assets/logos/flat-mates.svg";
import itineraryDrop from "../assets/logos/itinerary-drop.svg";
import inkNLens from "../assets/logos/ink-n-lens.svg";

export interface Vertical {
  id: string;
  name: string;
  logo: string;
  category: string;
  summary: string;
  url: string;
  status: "Now live" | "Waitlist";
}

export const VERTICALS: Vertical[] = [
  {
    id: "techtronix",
    name: "Quad Techtronix",
    logo: quadTechtronix,
    category: "Semiconductors & Electronics",
    summary:
      "Semiconductor and electronics engineering, with guides and tools for India's Semicon 2.0 program.",
    url: "https://quadtechtronix.xyz",
    status: "Now live",
  },
  {
    id: "launchpad",
    name: "Apex Launchpad",
    logo: apexLaunchpad,
    category: "Interview Prep",
    summary:
      "An Android app for interview and resume practice, built for engineering students from tier 2, 3 and 4 colleges.",
    url: "https://apex-launchpad-alpha.vercel.app",
    status: "Waitlist",
  },
  {
    id: "placements",
    name: "Apex Placement Partners",
    logo: apexPlacementPartners,
    category: "Careers",
    summary:
      "Career guidance, training, and placement support for students, from Class 10 to Master's.",
    url: "https://apex-placement-partners.vercel.app",
    status: "Waitlist",
  },
  {
    id: "flat-mates",
    name: "Flat Mates",
    logo: flatMates,
    category: "Shared Living",
    summary:
      "An Android app for shared flats: split expenses, track bills and chores, and plan meals together.",
    url: "https://flatmaates.vercel.app",
    status: "Waitlist",
  },
  {
    id: "itinerary-drop",
    name: "Itinerary Drop",
    logo: itineraryDrop,
    category: "Travel",
    summary:
      "An Android app for planning group trips: day-by-day schedules, polls, budgets, and PDF export.",
    url: "https://itinerary-drop.vercel.app",
    status: "Waitlist",
  },
  {
    id: "ink-n-lens",
    name: "Ink n Lens",
    logo: inkNLens,
    category: "Reading & Learning",
    summary:
      "Turns books, PDFs, and notes into narrated stories and quizzes, in 23 Indian languages.",
    url: "https://ink-n-lens.vercel.app",
    status: "Now live",
  },
];

export interface Vertical {
  id: string;
  name: string;
  category: string;
  summary: string;
  status: "Launching 01/01/27" | "Waitlist";
}

export const VERTICALS: Vertical[] = [
  {
    id: "techtronix",
    name: "Quad Techtronix",
    category: "Hardware & Embedded",
    summary:
      "Electronics, hardware validation, and embedded engineering solutions built for rapid prototyping.",
    status: "Launching 01/01/27",
  },
  {
    id: "launchpad",
    name: "Apex Launchpad",
    category: "Ventures",
    summary:
      "Guided startup and product-launch support to take early ideas from concept to market.",
    status: "Launching 01/01/27",
  },
  {
    id: "placements",
    name: "Apex Placement Partners",
    category: "Talent",
    summary:
      "Career readiness, technical screening, and hiring connections for engineering talent.",
    status: "Waitlist",
  },
  {
    id: "flat-buddy",
    name: "Flat Buddy",
    category: "Shared Living",
    summary:
      "Roommate matching, verified rental discovery, and shared-living tools for students and professionals.",
    status: "Waitlist",
  },
  {
    id: "itinerary-drop",
    name: "Itinerary Drop",
    category: "Travel",
    summary:
      "Instant, shareable trip plans and transit schedules tailored for travelers.",
    status: "Waitlist",
  },
  {
    id: "ink-n-lens",
    name: "Ink N Lens",
    category: "Editorial & Media",
    summary:
      "Editorial storytelling, visual essays, and creative media coverage.",
    status: "Launching 01/01/27",
  },
];

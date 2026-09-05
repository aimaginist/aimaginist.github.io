/**
 * The six named grades. §12 calls this "the strongest raw material in the
 * brand", so it is the actual palette architecture here, not a caption.
 * The filter/tint pair is what the grade rail applies to a live plate.
 */
export type Grade = {
  id: string;
  name: string;
  swatch: string;
  /** CSS filter applied to the plate. */
  filter: string;
  /** Soft-light tint laid over the plate. */
  tint: string;
  note: string;
};

export const grades: Grade[] = [
  {
    id: "thottumkara-daylight",
    name: "Thottumkara Daylight",
    swatch: "#E8D9B4",
    filter: "saturate(1.04) contrast(1.07) brightness(1.05)",
    tint: "rgba(255,244,214,0.10)",
    note: "Neutral village daylight. The base state — every other grade is a departure from it.",
  },
  {
    id: "backwater-gold",
    name: "Backwater Gold",
    swatch: "#C79A3E",
    filter: "saturate(1.16) contrast(1.10) brightness(1.02)",
    tint: "rgba(0,116,124,0.20)",
    note: "Teal in the shadows, gold on the water. Late afternoon on the backwaters.",
  },
  {
    id: "golden-monsoon",
    name: "Golden Monsoon",
    swatch: "#A88B5C",
    filter: "saturate(0.84) contrast(0.95) brightness(1.07)",
    tint: "rgba(160,148,116,0.22)",
    note: "Flat overcast light with warmth still in it. Rain about to arrive.",
  },
  {
    id: "naadan-gold",
    name: "Naadan Gold",
    swatch: "#D89B33",
    filter: "saturate(1.30) contrast(1.12) brightness(1.02)",
    tint: "rgba(226,146,42,0.20)",
    note: "The series' signature. Saturated, warm, unembarrassed.",
  },
  {
    id: "thottumkara-dusk",
    name: "Thottumkara Dusk",
    swatch: "#7B5C7A",
    filter: "saturate(0.92) contrast(1.16) brightness(0.92)",
    tint: "rgba(126,72,148,0.26)",
    note: "The half hour after the light goes. Magenta creeping into blue.",
  },
  {
    id: "night-interior",
    name: "Night Interior",
    swatch: "#2E3E52",
    filter: "saturate(0.66) contrast(1.26) brightness(0.62)",
    tint: "rgba(28,62,116,0.34)",
    note: "Lamp-lit rooms. Crushed, cool, and still readable on a phone.",
  },
];

export const defaultGradeIndex = 3;
export const defaultGrade = grades[defaultGradeIndex];

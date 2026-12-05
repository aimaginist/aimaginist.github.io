/**
 * Vertical stories for the micro-drama section, and the breakdown reel.
 *
 * Each entry is a reel already published on Instagram. The site serves its own
 * copies from /media/micro/ (a 6-second silent preview for the card, the full
 * reel with sound when tapped), so nothing loads from Instagram until a
 * visitor chooses to go there.
 *
 * Two copies are trimmed for the site: "Before dawn" without its dated
 * "today · 29 Oct" end card, and the breakdown without the end card that
 * carries the old email address.
 */
export type Reel = {
  id: string;
  series: string;
  title: string;
  kind: string;
  line: string;
  duration: string;
  instagram: string;
};

export const microDramas: Reel[] = [
  {
    id: "planet-z-prince",
    series: "PLANET Z",
    title: "She came for the prince?",
    kind: "Tamil micro-drama",
    line: "They say their prince is very handsome. Ponni would not mind a look.",
    duration: "0:22",
    instagram: "https://www.instagram.com/reel/DfHpiZGE3QF/",
  },
  {
    id: "planet-z-dawn",
    series: "PLANET Z",
    title: "Before dawn",
    kind: "Tamil micro-drama",
    line: "Into the enemy's prison to bring Appa out, before the sun comes up.",
    duration: "0:15",
    instagram: "https://www.instagram.com/reel/DfEbMaEl2D0/",
  },
  {
    id: "kuttappan-jackfruit",
    series: "Kuttappan",
    title: "The jackfruit",
    kind: "Malayalam animated short",
    line: "The plan was perfect: Appooppan cuts, Kuttappan holds the rope. The jackfruit weighed more than Kuttappan.",
    duration: "0:28",
    instagram: "https://www.instagram.com/reel/DbYMJACtESY/",
  },
  {
    id: "kuttappan-wood",
    series: "Kuttappan",
    title: "Wood cutting",
    kind: "Malayalam animated short",
    line: "Kuttappan climbs up to help Appooppan, and cuts the very branch Appooppan is sitting on.",
    duration: "0:38",
    instagram: "https://www.instagram.com/reel/DdJM-HIk47a/",
  },
  {
    id: "the-last-can",
    series: "BRIGHTSIP",
    title: "The Last Can",
    kind: "Spec ad",
    line: "The last cold can in the fridge. Two cousins. Zero mercy.",
    duration: "0:27",
    instagram: "https://www.instagram.com/reel/DgICgsriR2X/",
  },
];

export const breakdown = {
  id: "breakdown",
  instagram: "https://www.instagram.com/reel/DgFcZKHj-E8/",
  stats: [
    { value: "22", label: "stills generated" },
    { value: "20", label: "video takes" },
    { value: "12", label: "takes rejected" },
  ],
};

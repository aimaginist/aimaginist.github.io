/**
 * The five films in the home-page reel, in the order they play.
 *
 * `start` and `end` are seconds into /media/hero-reel*.mp4. The desktop and
 * phone cuts share them exactly, so one table drives the chapter index for
 * both. They come from the reel build (chapters.json); if the reel is
 * re-cut, update them here in the same change.
 *
 * Everything said about a film here must be true of the published film.
 */
export type Film = {
  id: string;
  title: string;
  /** For the hero index, where a long title would be cut off. */
  short?: string;
  /** Format and language, as a buyer would search for it. */
  kind: string;
  year: string;
  /** The story in one line. */
  line: string;
  /** What a buyer should notice: the craft the film proves. */
  lookFor: string;
  still: string;
  stillAlt: string;
  /** The case study. */
  href: string;
  watch: { label: string; href: string };
  start: number;
  end: number;
};

export const films: Film[] = [
  {
    id: "mounam",
    title: "Mounam Kalaiyaatho",
    kind: "Tamil music video",
    year: "2026",
    line: "Two people who never say it, through a day and a night of rain at a riverside temple.",
    lookFor:
      "the frozen-time climax, and two leads who stay the same people from the first shot to the last.",
    still: "/media/home/film-mounam.jpg",
    stillAlt:
      "Mounam Kalaiyaatho: the two leads shelter under a stone arch while rain falls on the river.",
    href: "/work/tamil-pattu-music-videos",
    watch: { label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=FD2g9AO4w7A" },
    start: 0,
    end: 6,
  },
  {
    id: "kanave",
    title: "Kanave Varuvaayo",
    kind: "Tamil music video",
    year: "2026",
    line: "A love the sea keeps apart: one night and one dawn at Dhanushkodi.",
    lookFor: "three looks in one film, for the present, the memories and the dream.",
    still: "/media/home/film-kanave.jpg",
    stillAlt:
      "Kanave Varuvaayo: she smiles through tears as his hand rests on her cheek, the sea behind her.",
    href: "/work/tamil-pattu-music-videos",
    watch: { label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=UdhCp2UgwTo" },
    start: 6,
    end: 11.55,
  },
  {
    id: "andhi",
    title: "Andhi Vaanil",
    kind: "Tamil music video",
    year: "2026",
    line: "The last day of college, four years of unsaid love, and one moonlit night to say it.",
    lookFor: "a group dance above the clouds at sunrise, and a couple dancing against the moon.",
    still: "/media/home/film-andhi.jpg",
    stillAlt:
      "Andhi Vaanil: a couple dance in silhouette against a full moon on a rain-wet terrace.",
    href: "/work/tamil-pattu-music-videos",
    watch: { label: "Watch on YouTube", href: "https://www.youtube.com/watch?v=tNjsdAsQunU" },
    start: 11.55,
    end: 17.55,
  },
  {
    id: "planet-z",
    title: "PLANET Z",
    kind: "Tamil sci-fi series",
    year: "2026",
    line: "He promised his daughter he would come back from the war. Only his helmet came home.",
    lookFor: "a full battlefield, and the same faces from a family porch to a prison at night.",
    still: "/media/home/film-planetz.jpg",
    stillAlt:
      "PLANET Z: a warrior in a plumed bronze helmet raises his sword against a sunset sky.",
    href: "/work/planet-z",
    watch: { label: "Watch episode 1", href: "https://youtu.be/xH5MvrKpXb0" },
    start: 17.55,
    end: 23.05,
  },
  {
    id: "kuttappan",
    title: "Kuttappan — Brave Mission",
    short: "Kuttappan",
    kind: "Malayalam 3D animated series",
    year: "2025",
    line: "A boy, a village in Kerala, and one situation after another that he is nowhere near ready for.",
    lookFor: "forty-plus episodes on a live channel, and the same boy in every one of them.",
    still: "/media/home/film-kuttappan.jpg",
    stillAlt: "Kuttappan: the animated boy, jaw set, runs through a sunlit jungle.",
    href: "/work/kuttappan",
    watch: { label: "Watch on YouTube", href: "https://www.youtube.com/@kuttappan_ml" },
    start: 23.05,
    end: 29.25,
  },
];

/** Six frames of the same lead from one film — the consistency proof. */
export const sameFace = [
  { src: "/media/home/face-1.jpg", label: "Rain, under the arch" },
  { src: "/media/home/face-2.jpg", label: "Rain on the river" },
  { src: "/media/home/face-3.jpg", label: "Night, by the lamp" },
  { src: "/media/home/face-4.jpg", label: "Frozen time" },
  { src: "/media/home/face-5.jpg", label: "Dawn on the ghat" },
  { src: "/media/home/face-6.jpg", label: "Morning light" },
];

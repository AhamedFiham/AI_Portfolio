export const categories = [
  "Featured",
  "UGC",
  "Ads",
  "AI drama",
  "3D animation",
  "Clay and 2D",
] as const;

export type Category = (typeof categories)[number];

export type Work = {
  /** File name in public/media: <id>.mp4, <id>-loop.mp4 and <id>.jpg */
  id: string;
  title: string;
  category: Exclude<Category, "Featured">;
  length: string;
  featured?: boolean;
  wide?: boolean;
};

export const work: Work[] = [
  { id: "skin-stick", title: "Skin stick", category: "UGC", length: "0:13", featured: true },
  { id: "live-on-air-1", title: "Live on air, episode 1", category: "AI drama", length: "1:03", featured: true },
  { id: "invoice-pile", title: "The invoice pile", category: "Ads", length: "0:49", featured: true },
  { id: "first-coffee", title: "First coffee", category: "3D animation", length: "0:10", featured: true },
  { id: "ballroom-1", title: "The ballroom, episode 1", category: "AI drama", length: "0:58", featured: true },
  { id: "pumpkin-seeds", title: "Pumpkin seeds", category: "UGC", length: "0:27", featured: true },
  { id: "extra-coins", title: "The extra coins", category: "Clay and 2D", length: "0:30", featured: true, wide: true },
  { id: "laser-clinic", title: "Laser clinic", category: "Ads", length: "0:54", featured: true },

  { id: "street-talk", title: "Street talk", category: "UGC", length: "0:13" },
  { id: "store-line", title: "The store line", category: "UGC", length: "0:13" },
  { id: "dorm-check-in", title: "Dorm check-in", category: "UGC", length: "0:11" },
  { id: "hair-care", title: "Hair care", category: "UGC", length: "0:17", wide: true },

  { id: "vein-clinic", title: "Vein clinic", category: "Ads", length: "0:55" },
  { id: "invoice-match", title: "Invoices that match", category: "Ads", length: "0:39" },

  { id: "live-on-air-2", title: "Live on air, episode 2", category: "AI drama", length: "1:40" },
  { id: "ballroom-2", title: "The ballroom, episode 2", category: "AI drama", length: "1:16" },
  { id: "lunchbox", title: "The lunchbox", category: "AI drama", length: "1:19" },

  { id: "baby-king", title: "The baby king", category: "3D animation", length: "0:15" },
  { id: "night-shift", title: "Night shift", category: "3D animation", length: "0:31" },
  { id: "island-lunch", title: "Island lunch", category: "3D animation", length: "0:29", wide: true },

  { id: "desert-well", title: "The desert well", category: "Clay and 2D", length: "0:28", wide: true },
  { id: "three-in-a-cave", title: "Three in a cave", category: "Clay and 2D", length: "0:18", wide: true },
];

const pick = (ids: string[]) => ids.map((id) => work.find((w) => w.id === id)!);

/** The curved row under the headline. Needs at least nine to fill wide screens. */
export const heroReel = pick([
  "skin-stick", "ballroom-1", "first-coffee", "live-on-air-2", "vein-clinic",
  "invoice-match", "street-talk", "baby-king", "night-shift",
]);

/** The three widescreen tiles in the results section. */
export const widescreen = pick(["island-lunch", "desert-well", "hair-care"]);

// Everything you are likely to change lives in this file and in lib/work.ts.

export const site = {
  name: "FihamDev",
  // Used for link previews. On Vercel this is the live address, custom domain included.
  url: process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000",

  // Fill in at least one. The "Start a project" form sends briefs here.
  // While both are empty the form lets visitors copy their brief instead.
  email: "usafiham@gmail.com",
  whatsapp: "", // digits only with country code, e.g. "94771234567"

  // Usernames only, without the @. Leave empty to hide the link.
  x: "FihamDev",
  instagram: "",
};

export type Screenshot = { src: string; width: number; height: number; alt: string };

// Results from client accounts. Every number is copied from the screenshots in
// public/proof, so when you update a number, replace its screenshot too.
export const proof = {
  reel: {
    views: "1.9M",
    shot: { src: "/proof/reel-screenshot.webp", width: 566, height: 880, alt: "Reel with 1.9M views" },
  },
  account: {
    instagram: 1997866,
    facebook: 75790,
    viewers: 1307150,
    nonFollowers: "99.7%",
    shot: { src: "/proof/account-screenshot.webp", width: 862, height: 502, alt: "Account insights with 2,073,656 views" },
  },
  page: {
    period: "Nov 29 to Dec 26",
    views: "110K",
    viewsUp: "+328%",
    engagement: "952",
    engagementUp: "+186%",
    follows: "133",
    followsUp: "+66%",
    // Shape of the daily views line, traced from the screenshot. Heights are relative, not view counts.
    trend: [10, 13, 10, 6, 18, 25, 35, 13, 15, 17, 4, 116, 13, 6, 60, 48, 24, 37, 8, 44, 47, 13, 54, 13, 58, 6, 8, 36],
    shot: { src: "/proof/page-screenshot.webp", width: 856, height: 462, alt: "Facebook Page insights with 110K views" },
  },
};

// Real client quotes go here. As soon as there is one, the quotes replace the
// two "how we work" cards in the results section. Example:
// { quote: "What they said.", name: "Client name", role: "Company" }
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const promises = [
  {
    title: "The same face in every scene.",
    body: "We design a character sheet before the first shot, so faces, hair and outfits hold from scene to scene and episode to episode.",
  },
  {
    title: "Idea in, finished video out.",
    body: "You bring the product or the story. We take care of the script, visuals, voices, captions and edit.",
  },
];

export const faqs = [
  {
    q: "What kinds of video do you make?",
    a: "UGC-style clips, product and service ads, short drama series, and animation in 3D, clay and 2D. If you have a look in mind that isn't here, send a reference.",
  },
  {
    q: "What do you need from me?",
    a: "A short brief: what you're selling or the story you want told, who it's for, and where it will run. Product photos and a logo help if the video features your brand.",
  },
  {
    q: "Can my product appear in the video?",
    a: "Yes. Send clear photos from a few angles and we'll build the scenes around it.",
  },
  {
    q: "Can one character carry a whole series?",
    a: "Yes. We fix each character's face, hair and wardrobe on a reference sheet first, then use it for every episode.",
  },
  {
    q: "What does a video cost?",
    a: "It depends on the length, the style and how many versions you want. Send a brief and we'll reply with a quote.",
  },
];

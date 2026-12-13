export const site = {
  name: "LexiMind",
  tagline: "Build the vocabulary you can actually use",
  description:
    "LexiMind is a free spaced-repetition app that moves words from 'I recognize it' to 'I can say it and write it', with recall practice, word forms and your own sentences.",
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    "http://localhost:3000" ||
    "https://vocabulary-web.vercel.app",
  email: "hello@yourdomain.com", // TODO: a real inbox you monitor
  owner: "Your Name or Company", // TODO
  country: "Nigeria",
  updated: "December 12, 2026",
  //adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "", // ca-pub-...
};

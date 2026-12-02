export type Project = {
  slug: string;
  name: string;
  category: string;
  kind: string;
  summary: string;
  highlights: string[];
  stack: string[];
  screens: { src: string; alt: string }[];
  screensNote: string | null;
  link: { href: string; label: string } | null;
};

const screens = (slug: string, alts: string[]) =>
  alts.map((alt, i) => ({ src: `/images/${slug}-${i + 1}.webp`, alt }));

export const projects: Project[] = [
  {
    slug: "millpress",
    name: "Millpress",
    category: "Education",
    kind: "Client project",
    summary: "A mobile learning and assessment application built with Flutter.",
    highlights: [
      "Solved persistent local storage issues using Hive and SharedPreferences",
      "Restructured the app for better maintainability and lower complexity",
      "Integrated the back-end API, collaborating with back-end developers in Git",
    ],
    stack: ["Flutter", "Dart", "Hive", "SharedPreferences", "REST API"],
    screens: [],
    screensNote: null,
    link: { href: "https://play.google.com/store/apps/details?id=com.milpress.edu&hl=en", label: "View on Google Play" },
  },
  {
    slug: "vybe",
    name: "Vybe",
    category: "Social",
    kind: "Flutter app",
    summary: "A video-first social platform concept where entertainment leads to discovery and participation.",
    highlights: [
      "For You and Following video feeds",
      "Video Trails that connect related videos, responses and creators",
      "Interest-based Circles and community Missions",
    ],
    stack: ["Flutter", "Dart"],
    screens: screens("vybe", ["Vybe For You feed", "Vybe sign in", "Vybe interest selection"]),
    screensNote: "Design screens",
    link: null,
  },
  {
    slug: "mtindo",
    name: "Mtindo",
    category: "Fashion",
    kind: "Flutter app",
    summary: "Mtindo, Swahili for style, is designed for browsing real retail fashion items and voting on favourites.",
    highlights: [
      "Product feed from retail APIs through RapidAPI",
      "Community Top Voted leaderboard backed by Supabase",
      "Offline feed cache and queued votes using Hive",
    ],
    stack: ["Flutter", "Riverpod", "Supabase", "Hive", "MVVM"],
    screens: screens("mtindo", ["Mtindo fashion feed", "Mtindo item detail with vote button", "Mtindo login"]),
    screensNote: "Design screens",
    link: null,
  },
  {
    slug: "learnshelf",
    name: "LearnShelf",
    category: "Education",
    kind: "Personal project",
    summary: "A learning companion for discovering free books, articles, websites and educational resources, online or offline.",
    highlights: [
      "Five areas: Home, Discover, Bookmarks, Downloads and Profile",
      "Offline reading through downloads",
      "Clean Architecture with Bloc state management",
    ],
    stack: ["Flutter", "Bloc", "Clean Architecture", "REST API"],
    screens: screens("learnshelf", ["LearnShelf offline reading onboarding", "LearnShelf bookmarks", "LearnShelf resource details"]),
    screensNote: "Design screens",
    link: null,
  },
];

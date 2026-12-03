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
  cover?: { src: string; alt: string; width: number; height: number };
  link: { href: string; label: string } | null;
};

const screens = (slug: string, alts: string[]) =>
  alts.map((alt, i) => ({ src: `/images/${slug}-${i + 1}.webp`, alt }));

export const projects: Project[] = [
  {
    slug: "millpress",
    name: "Millpress - Learning & Assessment App",
    category: "Education",
    kind: "Client Project, 10/2025",
    summary: "Designed and developed a mobile learning and assessment application using Flutter.",
    highlights: ["Solved persistent local storage issues with Hive and SharedPreferences.", "Detects fresh app installations and automatically clears persistent data on first run.", "Provides a Clear All Data option in the profile menu, with a confirmation dialog.", "Reworked the application structure for a higher level of maintainability and lower complexity.", "Used a seamless back-end API and collaborated with back-end developers in Git."],
    stack: ["Flutter", "Dart", "Hive", "SharedPreferences", "Flutter Secure Storage", "REST API"],
    screens: screens("millpress", ["Millpress course preview screen", "Millpress letter formation screen"]),
    screensNote: "App screens",
    link: { href: "https://play.google.com/store/apps/details?id=com.milpress.edu&hl=en", label: "View on Google Play" },
  },
  {
    slug: "vybe",
    name: "Vybe",
    category: "Social",
    kind: "Under active development",
    summary: "VYBE is a video-first social platform built around entertainment, discovery and participation.",
    highlights: ["Discover: personalized recommendations and videos from followed creators", "Video Trails connect related videos, responses and creator perspectives", "Circles: interest-based communities where people connect around shared interests", "Missions: structured activities that encourage users to contribute their own content", "Feature-first, MVVM-style architecture with repository and service layers"],
    stack: ["Flutter", "Dart", "Riverpod", "GoRouter", "Supabase", "PostgreSQL", "Supabase Storage", "Mux (planned)"],
    screens: [],
    screensNote: null,
    cover: { src: "/images/vybe-cover.webp", alt: "Vybe design screens: For You feed, sign in and interest selection", width: 1494, height: 1052 },
    link: { href: "https://github.com/WalterLugalia/vybe", label: "View on GitHub" },
  },
  {
    slug: "mtindo",
    name: "Mtindo",
    category: "Fashion",
    kind: "Flutter app",
    summary: "Mtindo allows users to discover fashion products from external retail APIs, view product details, and vote for products they like.",
    highlights: ["Community votes create a Top Voted fashion leaderboard", "Pull-to-refresh with loading, empty, and error states", "Cached product feed for offline access", "Browsing needs no account; authentication is required when voting", "Email/password sign up and login, with session persistence"],
    stack: ["Flutter", "Riverpod", "Supabase", "Hive", "MVVM"],
    screens: screens("mtindo", ["Mtindo fashion feed", "Mtindo item detail with vote button", "Mtindo login"]),
    screensNote: "Design screens",
    link: { href: "https://github.com/WalterLugalia/mtindo", label: "View on GitHub" },
  },
  {
    slug: "learnshelf",
    name: "LearnShelf - Learning App",
    category: "Education",
    kind: "Personal Project",
    summary: "LearnShelf is a learning discovery application that helps users discover free books, articles, websites, documentation, and other educational resources from across the internet.",
    highlights: ["Search for books and educational content", "Bookmark resources and download them for offline access", "Continue reading from where you stopped, with reading progress tracking", "Offline-first experience using Hive, with cloud synchronization using Supabase", "Resources not yet in the database are requested from Open Library and synchronized into Supabase"],
    stack: ["Flutter", "Dart", "Supabase", "Hive", "BLoC", "Clean Architecture", "Open Library API", "GoRouter"],
    screens: screens("learnshelf", ["LearnShelf offline reading onboarding", "LearnShelf bookmarks", "LearnShelf resource details"]),
    screensNote: "Design screens",
    link: { href: "https://github.com/WalterLugalia/project_education", label: "View on GitHub" },
  },
];

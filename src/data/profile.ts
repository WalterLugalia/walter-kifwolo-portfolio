export const profile = {
  name: "Walter Lugalia",
  role: "Flutter Developer (Android & iOS)",
  location: "Nairobi, Kenya",
  summary:
    "Experienced Flutter Developer with over 3 years of hands-on experience developing cross-platform mobile applications for Android and iOS using Dart and Flutter.",
  professionalSummary:
    "Experienced Flutter Developer with over 3 years of hands-on experience developing cross-platform mobile applications for Android and iOS using Dart and Flutter. Proficient in building robust, scalable, and maintainable mobile solutions with expertise in state management using Riverpod, Provider, and Bloc. Skilled in translating UI/UX designs into responsive and user-friendly interfaces while integrating RESTful APIs and third-party services. Experienced in implementing Clean Architecture to improve application scalability, performance, and maintainability. Passionate about writing clean, efficient code and delivering high-quality mobile applications through collaboration, continuous learning, and Flutter best practices.",
  interest:
    "Interested in learning opportunities, team collaboration, and contributing to real-world mobile application projects.",
  languages: ["English (Native)", "Swahili (Native)"],
  email: "kifwolow@gmail.com",
  linkedin: "https://www.linkedin.com/in/walter-kifwolo-4a997426a",
  github: "https://github.com/WalterLugalia",
  // Put the official logo file in /public/images, then set e.g. "/images/flutter-logo.svg".
  flutterLogo: "/images/flutter-logo.png" as string | null,
  // Set to false to hide the availability badge.
  openToWork: false,
  // Put your CV (without phone number) in /public, then set e.g. "/walter-lugalia-cv.pdf".
  cvPath: null as string | null,
  // Put your photo or app screenshot in /public/images, then set the path here.
  heroImage: null as string | null,
  photo: "/images/walter-lugalia.jpg",
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "work", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const techStrip = ["Over 3 years", "Flutter", "Dart", "Android + iOS"];

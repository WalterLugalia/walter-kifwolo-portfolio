export const profile = {
  name: "Walter Kifwolo",
  role: "Software Developer",
  location: "Nairobi, Kenya",
  summary:
    "I'm Walter Kifwolo, a software developer in Nairobi with 3 years of experience, specialising in Flutter and Dart and building cross-platform apps for Android and iOS.",
  // Set to false to hide the availability badge.
  openToWork: true,
  // Put your CV (without phone number) in /public, then set e.g. "/walter-kifwolo-cv.pdf".
  cvPath: null as string | null,
  // Put your photo or app screenshot in /public/images, then set the path here.
  heroImage: null as string | null,
};

export const navigation = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
] as const;

export const techStrip = ["3 years experience", "Flutter", "Dart", "Android + iOS"];
export const interests = ["Web development", "Backend development", "Go"];

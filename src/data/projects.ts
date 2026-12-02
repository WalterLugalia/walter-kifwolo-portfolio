export type Project = {
  slug: string;
  name: string;
  summary: string;
  image: string | null; // e.g. "/images/vybe.png"
  link: string | null;
};

// Only facts you have confirmed. Add your role, screenshots and links as you get them.
export const projects: Project[] = [
  { slug: "millpress", name: "Millpress", summary: "Education-related mobile application.", image: null, link: null },
  { slug: "vybe", name: "Vybe", summary: "Flutter social media application.", image: null, link: null },
  { slug: "mtindo", name: "Mtindo", summary: "Flutter fashion voting application.", image: null, link: null },
];

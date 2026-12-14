import PLP from "../assets/PLP.png";
import PLPUP from "../assets/PLPUP.png";
import Beacon from "../assets/Beacon.png";
import DS from "../assets/DueSpace.png";
import NMA from "../assets/NMA.png";
import CodeReviewer from "../assets/CodeReviwer.png";

export interface ProjectItem {
  id: string;
  title: string;
  tags: string[];
  viewLink: string;
  codeLink: string;
  description: string;
  mobileDescription: string;
  topTag: string;
  image: string;
  featured?: boolean;
}

export const CATEGORIES = ["All", "React", "Next.js", "Django", "Full-Stack", "Mobile"] as const;

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "codereview-ai",
    title: "CodeReview AI",
    tags: ["React", "TypeScript", "Django", "Groq", "Python", "Tailwind"],
    viewLink: "https://code-review-ai-vert.vercel.app/",
    codeLink: "https://github.com/EbubechukwuOnwukwe/CodeReview-AI",
    description:
      "An AI-powered code review platform utilizing a multi-agent pipeline (Requirements, Reviewer, Verifier, and Summary agents) to audit code and GitHub repositories for security vulnerabilities, bugs, and performance issues with automated false-positive verification.",
    mobileDescription:
      "An AI-powered multi-agent code review system that audits repositories for security vulnerabilities, bugs, and performance issues.",
    topTag: "Full-Stack",
    image: CodeReviewer,
    featured: true,
  },
  {
    id: "voting-system",
    title: "Voting System",
    tags: ["React", "Bootstrap", "Django", "Django-REST-Framework", "PostgreSQL"],
    viewLink: "https://nma-voting-system.vercel.app/",
    codeLink: "https://github.com/EbubechukwuOnwukwe/Voting-System",
    description:
      "Developed a secure web-based voting platform, designed to streamline elections, voter management, candidate administration, and result processing through a centralized system. It includes an AI voting summarizer for easy analysis of votes.",
    mobileDescription:
      "A secure voting platform that handles elections, voter management, and results.",
    topTag: "Full-Stack",
    image: NMA,
    featured: true,
  },
  {
    id: "duespace",
    title: "DueSpace",
    tags: ["Next.js", "React", "Tailwind", "Framer-Motion"],
    viewLink: "https://duespace.com",
    codeLink: "",
    description:
      "Led the development team at DueSpace, overseeing the planning, development, and delivery of web projects. Coordinated technical implementation, guided development decisions, and ensured projects were completed to a professional standard across functionality, performance, and user experience.",
    mobileDescription:
      "Led the DueSpace dev team — overseeing planning, development, and delivery of multiple web projects.",
    topTag: "Next.js",
    image: DS,
    featured: true,
  },
  {
    id: "the-beacon-academy",
    title: "The Beacon Academy",
    tags: ["React", "Tailwind", "Framer-Motion", "Web3Forms"],
    viewLink: "https://beaconacademyservices.com/",
    codeLink: "",
    description:
      "Designed and developed the official website for The Beacon Academy under DueSpace, creating a modern, responsive platform that presents the academy's programs, mission, services, and information in a clear and engaging way.",
    mobileDescription:
      "Official website for The Beacon Academy — a modern, responsive platform showcasing programs and services.",
    topTag: "React",
    image: Beacon,
  },
  {
    id: "primestone-lp-updated",
    title: "PrimeStone LP Updated",
    tags: ["React", "Tailwind", "Django", "BrevoSend"],
    viewLink: "https://prime-stone-one.vercel.app",
    codeLink: "https://github.com/EbubechukwuOnwukwe/PrimeStone",
    description:
      "A refined client-facing platform featuring an intuitive, user-centric intake process that enables clients to precisely categorize their legal needs for more efficient consultation matching.",
    mobileDescription:
      "Refined legal platform with an intuitive intake process for categorizing and matching client legal needs.",
    topTag: "Full-Stack",
    image: PLPUP,
  },
  {
    id: "primestone-lp",
    title: "PrimeStone LP",
    tags: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "MySQL"],
    viewLink: "https://primestonelp.com",
    codeLink: "",
    description:
      "A professional digital presence for PrimeStone Legal Practitioners, providing a clear overview of the firm's practice areas, expertise, and standards to facilitate direct client engagement.",
    mobileDescription:
      "Professional website for PrimeStone Legal Practitioners — showcasing practice areas and expertise.",
    topTag: "Full-Stack",
    image: PLP,
  },
];

export const isSafeUrl = (url: string): boolean => {
  if (!url) return false;
  try {
    const parsed = new URL(url, window.location.origin);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
};


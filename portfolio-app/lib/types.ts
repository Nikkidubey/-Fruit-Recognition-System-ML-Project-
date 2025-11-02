export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  githubLink: string;
  liveLink?: string;
  image?: string;
}

export interface ContactInfo {
  linkedin?: string;
  github?: string;
  email?: string;
  resumeUrl?: string;
}

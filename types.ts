
export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string[];
}

export interface Project {
  title: string;
  category: string;
  tech: string[];
  description: string[];
  link?: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Award {
    title: string;
    issuer: string;
    date: string;
    description: string;
}

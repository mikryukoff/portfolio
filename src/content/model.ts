export interface Project {
  slug: string;
  title: string;
  kind: 'commercial' | 'personal' | 'test' | 'team';
  role: string;
  intro: string;
  highlight: string;
  problem: string;
  contribution: string;
  result: string;
  architecture: string;
  testing: string;
  tech: string[];
  repo?: string;
  docs?: string;
  demo?: string;
  video?: string;
  images?: { file: string; alt: string }[];
}

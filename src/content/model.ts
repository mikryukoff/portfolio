export interface Project {
  slug: string;
  period?: string;
  solution: string;
  sample?: {
    pdf: string;
    description: string;
    limits: string;
    images: { file: string; alt: string }[];
  };
  metrics?: [string, string][];
  title: string;
  kind: 'commercial' | 'personal' | 'test' | 'team' | 'practice';
  role: string;
  intro: string;
  highlight: string;
  problem: string;
  contribution: string[];
  result: string;
  architecture: string;
  testing: string;
  tech: string[];
  repo?: string;
  docs?: string;
  demo?: string;
  bot?: string;
  video?: string;
  images?: { file: string; alt: string }[];
}

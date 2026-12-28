export const categories = {
  commercial: 'Коммерческий проект',
  brief: 'Разработка по ТЗ',
  personal: 'Личный проект',
  practice: 'Проектная практика',
} as const;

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
  kind: keyof typeof categories;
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
  images?: { file: string; alt: string; cover?: boolean }[];
  credits?: { text: string; links: [string, string][] };
}

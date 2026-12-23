export const profile = {
  name: 'Денис Микрюков',
  role: 'Python Backend Developer / AI Developer',
  description: 'Разрабатываю веб-сервисы на Python, автоматизирую бизнес-процессы и внедряю ИИ. Веду проекты от сбора требований до запуска и сопровождения.',
  language: 'ru',
  location: 'Екатеринбург / удалённая работа',
  available: 'Открыт к предложениям',
  interests: 'Рассматриваю позиции Python Backend Developer, AI Developer и AI Product Builder.',
  resume: import.meta.env.BASE_URL + 'resume.pdf',
  github: 'https://github.com/mikryukoff',
  telegram: 'https://t.me/mikryukoff17',
  email: 'den20011709@gmail.com',
  about: [
    'Я пишу серверную часть приложений на Python. Помогаю компаниям сократить ручную работу, от переноса данных из чертежей до проверки ответов в учебном сервисе.',
    'Обсуждаю задачу с теми, кто будет пользоваться продуктом, проектирую систему, пишу код и сопровождаю её после запуска. В двух университетских проектах руководил командой разработки.',
  ],
  education: 'УрФУ, ИРИТ-РТФ. Прикладная информатика, бакалавриат. Планируемый выпуск в 2027 году.',
  english: 'Английский язык — B2.',
};

export const nav = { about: 'Обо мне', experience: 'Опыт', projects: 'Проекты', skills: 'Навыки', contacts: 'Контакты' };

export const stats = [
  { icon: 'code', value: '1,5+ года', label: 'опыта разработки на Python' },
  { icon: 'timer', value: 'в 60–120 раз', label: 'быстрее подготовка паспорта трубопровода' },
  { icon: 'docs', value: '2 410', label: 'трубопроводов обработано в DocPipeAI' },
] as const;

export const experience = [
  {
    date: 'Январь — август 2026', company: 'Генеральный подрядчик (NDA)',
    role: 'Backend-разработчик и руководитель проекта',
    projects: [
      { slug: 'docpipeai', name: 'DocPipeAI', text: 'Проектная работа. Согласовал требования с заказчиком, с нуля разработал систему подготовки паспортов трубопроводов и внедрил её на сервере заказчика. Инженеры получают документ за 30–60 секунд вместо часа.' },
    ],
  },
  {
    date: 'Январь 2025 — январь 2026', company: 'ООО НПЦ «РИЦ»',
    role: 'Python-разработчик',
    projects: [
      { slug: 'english-tutor', name: 'AI English Tutor', text: 'Разработал серверную часть онлайн-репетитора английского и подключил ИИ. Обеспечил стабильную работу сервиса для 100+ одновременных пользователей.' },
      { slug: 'internships', name: 'Агрегатор вакансий', text: 'Объединил предложения пяти площадок и привёл к единому формату более 10 000 вакансий. Реализовал поиск стажировок через Telegram.' },
    ],
  },
];

export const skills = {
  'Backend-разработка': 'Python, FastAPI, SQLAlchemy, Pydantic, asyncio, REST API, WebSocket, aiogram',
  'Искусственный интеллект': 'ИИ-агенты, LLM, LangChain, LangGraph, RAG, MCP, Ollama',
  'Базы и обработка данных': 'PostgreSQL, MySQL, Redis, Celery, RabbitMQ, Selenium',
  'Инфраструктура': 'Docker, Docker Compose, Linux, Nginx, CI/CD, GitLab CI, Git',
  'Архитектура и качество': 'Проектирование систем, автоматизация тестирования, Pytest, Alembic, Ruff, uv',
};

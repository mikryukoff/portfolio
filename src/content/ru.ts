export const profile = {
  name: 'Денис Микрюков',
  role: 'Python Backend Developer / AI Developer',
  description: 'Разрабатываю веб-сервисы, автоматизирую бизнес-процессы и интегрирую ИИ. Веду проекты от анализа требований до внедрения и сопровождения.',
  language: 'ru',
  available: 'Открыт к предложениям',
  interests: 'Рассматриваю позиции Python Backend Developer, AI Developer и AI Product Builder.',
  resume: '/resume.pdf',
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
    date: 'Январь — август 2026', company: 'Строительная компания · NDA',
    role: 'Backend-разработчик и руководитель проекта',
    project: 'DocPipeAI', slug: 'docpipeai',
    text: 'С нуля создал систему подготовки паспортов трубопроводов. Согласовал требования с заказчиком и внедрил сервис на его сервере. Четыре инженера получили возможность работать одновременно. Подготовка паспорта заняла 30–60 секунд вместо часа.',
  },
  {
    date: 'Сентябрь 2025 — январь 2026', company: 'ООО НПЦ «РИЦ»',
    role: 'Backend-разработчик', project: 'AI English Tutor', slug: 'english-tutor',
    text: 'Разработал серверную часть онлайн-репетитора и подключил ИИ для проверки ответов. Сервисом пользовались более 100 активных учеников.',
  },
  {
    date: 'Январь — март 2025', company: 'ООО НПЦ «РИЦ»',
    role: 'Python-разработчик', project: 'Агрегатор вакансий', slug: 'internships',
    text: 'Объединил вакансии и стажировки из пяти источников. Привёл более 10 000 предложений к единому формату и сделал поиск через Telegram.',
  },
];

export const skills = {
  'Backend-разработка': 'Python, FastAPI, SQLAlchemy, Pydantic, asyncio, REST API, WebSocket, aiogram',
  'Искусственный интеллект': 'ИИ-агенты, LLM, LangChain, LangGraph, RAG, MCP, Ollama',
  'Базы и обработка данных': 'PostgreSQL, MySQL, Redis, Celery, RabbitMQ, Selenium',
  'Инфраструктура': 'Docker, Docker Compose, Linux, Nginx, CI/CD, GitLab CI, Git',
  'Архитектура и качество': 'Проектирование систем, автоматизация тестирования, Pytest, Alembic, Ruff, uv',
};

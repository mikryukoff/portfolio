export const profile = {
  name: 'Денис Микрюков',
  role: 'Python Backend Developer',
  focus: 'AI Engineering / AI-assisted Development',
  description: 'Проектирую API и веб-сервисы на Python. Внедрил систему обработки инженерных документов и руководил командной разработкой.',
  language: 'ru',
  location: 'Екатеринбург / удалённая работа',
  available: 'Открыт к предложениям',
  interests: 'Ищу позицию Python Backend Developer в инженерной команде. Буду рад обсудить задачи, связанные с backend и AI Engineering.',
  resume: import.meta.env.BASE_URL + 'resume.pdf',
  filename: 'CV_Mikryukov_Denis_Python_Backend_Developer.pdf',
  github: 'https://github.com/mikryukoff',
  telegram: 'https://t.me/mikryukoff17',
  email: 'den20011709@gmail.com',
  about: [
    'Изучаю Python с 2023 года, с ноября 2024 года разрабатываю приложения. За плечами 1,5+ года проектной разработки, включая коммерческий сервис и командные проекты УрФУ.',
    'Веду проекты от обсуждения требований и архитектуры до запуска и сопровождения. Развиваюсь в AI Engineering и хочу расти в команде, где принято обсуждать решения и проводить code review.',
  ],
  education: 'Уральский федеральный университет',
  degree: 'Прикладная информатика, бакалавриат',
  dates: '2023 — настоящее время',
  english: 'Английский — B2',
};

export const nav = {
  about: 'Обо мне', experience: 'Опыт работы', projects: 'Проекты',
  skills: 'Навыки', education: 'Образование', contacts: 'Контакты',
};

export const experience = [
  {
    date: 'Сентябрь — декабрь 2026', company: 'УрФУ · Командная проектная практика',
    role: 'Python Backend Developer, тимлид',
    text: 'Проектировал архитектуру и разрабатывал backend. Координировал команду, согласовывал требования с руководителями проектов, участвовал в создании интерфейсов и настраивал правила работы с ИИ.',
    projects: ['class-fund','travel-planner'],
  },
  {
    date: 'Январь — август 2026', company: 'Генеральный подрядчик (NDA)',
    role: 'Python Backend Developer, руководитель проекта',
    text: 'С нуля разработал систему подготовки паспортов трубопроводов. Внедрил её на сервере заказчика и сопровождал в работе команды из четырёх инженеров.',
    projects: ['docpipeai'],
  },
  {
    date: 'Октябрь 2025 — январь 2026', company: 'УрФУ · Проектная практика для ООО НПЦ «РИЦ»',
    role: 'Python Backend Developer',
    text: 'Разработал серверную часть онлайн-репетитора английского языка. Подключил модели Hugging Face и координировал техническую работу команды из четырёх человек.',
    projects: ['english-tutor'],
  },
  {
    date: 'Апрель — июнь 2025', company: 'УрФУ · Проектная практика для ООО НПЦ «РИЦ»',
    role: 'Python Backend Developer',
    text: 'Разработал сбор вакансий с hh.ru и trudvsem.ru, фильтры, экспорт и Telegram-бота. Участвовал в проектировании архитектуры и согласовании технических решений.',
    projects: ['internships'],
  },
];

export const skills = {
  'Backend': 'Python, FastAPI, REST API, Pydantic, asyncio, WebSocket, aiogram',
  'Базы данных и очереди': 'PostgreSQL, MySQL, SQLite, SQLAlchemy, Alembic, Redis, RabbitMQ, Celery',
  'AI Engineering': 'LLM, LangChain, LangGraph, MCP, RAG, Ollama, Codex, Skills, AGENTS.md',
  'Инфраструктура': 'Docker, Docker Compose, Linux, Nginx, Git, CI/CD',
  'Качество кода': 'Pytest, Ruff, mypy',
};

export const certificates = [
  ['ООП', 'Июн — ноя 2023', '2225757'],
  ['Курс для профессионалов', 'Апр — июн 2023', '2115059'],
  ['Курс для продвинутых', 'Мар — апр 2023', '2036165'],
  ['Курс для начинающих', 'Фев — мар 2023', '1974040'],
];

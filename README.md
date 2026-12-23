# Денис Микрюков — портфолио

Русскоязычный статический сайт на Astro, TypeScript и CSS. Главная, девять кейсов и страница 404. Резюме, иллюстрации и шрифт размещаются вместе с сайтом. Для просмотра не нужны ключи, база данных или внешние API.

[Коммерческий кейс DocPipeAI](http://localhost:4321/portfolio/projects/docpipeai/) содержит пять экранов системы и [обезличенный пример паспорта](public/docpipeai-passport-demo.pdf). Оригиналы не распространяются.

## Локальный запуск

Используйте Node.js 22.13+ в линейке 22 и npm. Проверено с Node.js 22.19.0 и npm 11.6.3. Выполняйте команды в корне проекта.

```sh
npm ci
npm run dev
```

Откройте [локальный сайт](http://localhost:4321/portfolio/). Если порт занят, используйте адрес из вывода Astro. В PowerShell с запретом запуска npm.ps1 используйте npm.cmd.

```sh
npm test
npm run preview
```

Первая команда выполняет astro check, ESLint, production-сборку и проверку содержимого dist. Вторая отдаёт готовый сайт локально. Для отдельной сборки используйте npm run build. Публиковать нужно только dist.

## Сопровождение

- [Требования, источники и вопросы](SPECIFICATION.md) и [этапы](IMPLEMENTATION_PLAN.md)
- [Изменение контента и добавление проекта](docs/CONTENT.md)
- [Материалы и лучшие кадры](docs/ASSETS_REQUIRED.md)
- [Проверки и аудит](docs/AUDIT.md), [главный экран](docs/audit/home-1440.png), [мобильный экран](docs/audit/home-390.png)
- [Подготовка GitHub Pages](docs/PUBLISH.md)

[Сайт](https://mikryukoff.github.io/portfolio/) · [Репозиторий](https://github.com/mikryukoff/portfolio) · [Actions](https://github.com/mikryukoff/portfolio/actions/workflows/pages.yml). Публикация из main требует PAGES_ENABLED=true. Не загружайте исходные PDF и документы заказчика.

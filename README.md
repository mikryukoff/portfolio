# Денис Микрюков — портфолио

Русскоязычный статический сайт на Astro, TypeScript и CSS. Главная, десять кейсов и страница 404. Резюме, иллюстрации и шрифт размещаются вместе с сайтом. Для просмотра не нужны ключи, база данных или внешние API.

[Коммерческий кейс DocPipeAI](http://localhost:4321/portfolio/projects/docpipeai/) содержит пять экранов системы и [обезличенный пример паспорта](public/docpipeai-passport-demo.pdf). Оригиналы не распространяются.

## I10 · локальная версия для визуальной приёмки

Все десять карточек открывают реальные снимки. В кейсах 42 кадра интерфейсов и результатов работы, дополнительно пять страниц демонстрационного паспорта. [Проекты на десктопе](docs/audit/i10/projects-section.png) · [На смартфоне](docs/audit/i10/projects-390.png) · [Источники и недостающие материалы](docs/ASSETS_REQUIRED.md).

На первом экране — Python Backend Developer и AI Engineering / AI-assisted Development. Далее идут профиль, четыре периода работы и практики, десять проектов, навыки, образование с четырьмя сертификатами и контакты. Добавлены Common, два отдельных скринкаста и демо LENIVINS.AI. [Снимки до и после](docs/audit/README.md) · [Проверка по 12 пунктам](docs/AUDIT.md).

[Резюме](public/resume.pdf) совпадает с переданным владельцем CV_Mikryukov_Denis_Python_Backend_Developer.pdf. В тексте PDF сохранились адреса Class Fund и полного руководства DocPipeAI. До решения владельца по этим ссылкам, данным в скринкасте Class Fund и визуальной приёмки не отправлять I10 в main.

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

[Сайт](https://mikryukoff.github.io/portfolio/) · [Репозиторий](https://github.com/mikryukoff/portfolio) · [Actions](https://github.com/mikryukoff/portfolio/actions/workflows/pages.yml). Публикация из main требует PAGES_ENABLED=true. Не загружайте другие версии резюме и исходные документы заказчика.

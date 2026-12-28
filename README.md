# Денис Микрюков — портфолио

Статическое портфолио Python Backend Developer с направлением AI Engineering / AI-assisted Development. Astro, строгий TypeScript, CSS и локальный Manrope. В составе главная, 11 кейсов и 404. Для просмотра не нужны ключи или БД.

## I11 · локальная версия от 28.12.2026

[Открыть preview](http://127.0.0.1:4388/portfolio/) · [Сетка](docs/audit/i11/projects-section.png) · [Смартфон](docs/audit/i11/home-390-full.png) · [Проверки, репозитории и ограничения](docs/AUDIT.md).

Первым идёт коммерческий [DocPipeAI](http://127.0.0.1:4388/portfolio/projects/docpipeai/) с [демонстрационным паспортом](public/docpipeai-passport-demo.pdf). Далее десять обычных карточек. [QuizFactory](http://127.0.0.1:4388/portfolio/projects/quizfactory/) показывает путь от выбора темы до разбора игры. [Buyer Cabinet](http://127.0.0.1:4388/portfolio/projects/buyer-cabinet/) демонстрирует подбор товаров и учебный счёт. В галереях 56 изображений, включая пять страниц паспорта. Имена Marketplace Analytics и Sales Analytics изменены с сохранением адресов `expim` и `lenivins`.

[Публичное резюме](public/resume.pdf) сохранено без изменений. В нём осталось имя EXPIM Analytics. Перед выпуском нужна визуальная приёмка владельца и проверка допустимости данных в стороннем видео Class Fund. В I11 публикация не выполнялась.

## Локальный запуск

Используйте Node.js 22.13+ в линейке 22 и npm. Проверено с Node.js 22.19.0 и npm 11.6.3. Выполняйте команды в корне проекта.

```sh
npm ci
npm run dev
```

Откройте [локальный сайт](http://localhost:4321/portfolio/). Если порт занят, используйте адрес из вывода Astro. В PowerShell с запретом запуска npm.ps1 используйте npm.cmd.

```sh
npm test
npm run preview -- --host 127.0.0.1 --port 4388
```

Первая команда выполняет astro check, ESLint, production-сборку и проверку содержимого dist. Вторая отдаёт готовый сайт локально. Для отдельной сборки используйте npm run build. Публиковать нужно только dist.

## Сопровождение

- [Требования, источники и вопросы](SPECIFICATION.md) и [этапы](IMPLEMENTATION_PLAN.md)
- [Изменение контента и добавление проекта](docs/CONTENT.md)
- [Материалы и лучшие кадры](docs/ASSETS_REQUIRED.md)
- [Проверки и аудит](docs/AUDIT.md), [главный экран](docs/audit/i11/home-1440.png), [мобильный экран](docs/audit/i11/home-390.png)
- [Подготовка GitHub Pages](docs/PUBLISH.md)

[Сайт](https://mikryukoff.github.io/portfolio/) · [Репозиторий](https://github.com/mikryukoff/portfolio) · [Actions](https://github.com/mikryukoff/portfolio/actions/workflows/pages.yml). Публикация из main требует PAGES_ENABLED=true. Не загружайте другие версии резюме и исходные документы заказчика.

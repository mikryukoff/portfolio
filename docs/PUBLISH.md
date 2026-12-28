# Публикация портфолио

[Репозиторий](https://github.com/mikryukoff/portfolio) → [Portfolio](https://github.com/mikryukoff/portfolio/actions/workflows/pages.yml) → [Сайт](https://mikryukoff.github.io/portfolio/).

Astro собирает статический dist с site https://mikryukoff.github.io и base /portfolio. Для внутренних адресов используйте import.meta.env.BASE_URL. Карта сайта расположена в /portfolio/sitemap.xml. Файл /portfolio/robots.txt не заменяет robots.txt корневого домена.

Для I11 сначала требуется визуальная приёмка владельца и решение по замечаниям о CV и видео Class Fund, описанным в [аудите](AUDIT.md). До этого не отправляйте изменения в main.

1. Запустите npm ci и npm test. Для браузерной проверки запустите npm run preview -- --port 4388 и отдельно node scripts/browser.mjs по инструкции docs/AUDIT.md.
2. Проверьте git status и git diff --cached. В Git и dist допустимы только публичные resume.pdf и docpipeai-passport-demo.pdf. Не включайте private/, оригиналы и временные материалы.
3. В Settings → Pages → Build and deployment → Source выберите GitHub Actions. В Settings → Secrets and variables → Actions → Variables задайте переменную репозитория PAGES_ENABLED со значением true.
4. Отправьте проверенный коммит в main. Workflow pages.yml запускает npm test и передаёт dist в deploy. Для повтора выберите Actions → Portfolio → Run workflow → main. В pull request выполняется только проверка.
5. Проверьте build и deploy, откройте главную, одиннадцать кейсов и оба PDF. Для проверки через Chrome задайте PORTFOLIO_URL=https://mikryukoff.github.io/portfolio/ перед запуском scripts/browser.mjs. Скрипт сохраняет снимки в .cache/i11/audit/ или в заданный AUDIT_DIR с завершающим слешем.

Для остановки новых выпусков удалите переменную или установите false. Это не снимает уже опубликованный сайт. Для отката используйте git revert и повторную проверку.

# Выпуск на GitHub Pages

Целевой адрес — https://mikryukoff.github.io/. Сайт рассчитан на корень домена. Проектный префикс /Portfolio/ не настроен.

## До разрешения владельца

Можно запускать локальные проверки. Удалённый репозиторий, push, настройка Pages и изменение переменной публикации требуют подтверждения. В ходе подготовки ничего не отправлялось.

## После подтверждения

1. Под учётной записью владельца проверьте [целевой репозиторий](https://github.com/mikryukoff/mikryukoff.github.io), включая закрытые проекты, [главный адрес](https://mikryukoff.github.io/) и возможный редирект на другой домен. Проверяйте именно корень, отдельно от /LENIVINS-AI_test/. Ответ 403 или сетевая ошибка не подтверждают отсутствие сайта. Если сайт или репозиторий существует, остановитесь до согласования способа интеграции. Не применяйте force push.
2. Подтвердите содержание PDF и даты, ссылки и ограничения NDA по SPECIFICATION.md. Запустите `npm ci` и `npm test`. Просмотрите dist и все исходные файлы, включая скриншоты. Исходники публичного репозитория доступны даже при выключенной публикации.
3. Если адрес свободен и разрешение получено, создайте пустой публичный репозиторий mikryukoff/mikryukoff.github.io без шаблонов. В папке без Git и только для нового пустого репозитория выполните следующие команды.

```sh
git init -b main
git add .github .gitignore AGENTS.md README.md SPECIFICATION.md IMPLEMENTATION_PLAN.md docs public scripts src astro.config.mjs eslint.config.mjs package.json package-lock.json tsconfig.json
git diff --cached --stat
git status --short
```

Проверьте список файлов до коммита. В нём не должно быть .cache, node_modules, dist, оригиналов резюме и исходных данных коммерческих систем.

```sh
git commit -m "Build static portfolio and project cases"
git remote add origin https://github.com/mikryukoff/mikryukoff.github.io.git
git push -u origin main
```

4. В Settings → Pages → Build and deployment выберите GitHub Actions. Убедитесь, что задание build завершилось успешно. В Settings → Secrets and variables → Actions → Variables задайте переменную репозитория `PAGES_ENABLED` со значением `true` только при разрешении на выпуск.
5. В Actions → Portfolio → Run workflow выберите main. Проверьте build и deploy. В дальнейшем успешные push в main обновляют сайт автоматически. В pull request выполняются только проверки. Конфигурация .github/workflows/pages.yml передаёт только dist и выдаёт права pages и id-token только заданию deploy.
6. Проверьте корень сайта, /projects/docpipeai/, /projects/expim/, /resume.pdf, /robots.txt, /sitemap.xml и несуществующий путь. Повторите Lighthouse уже по HTTPS. Убедитесь, что другие проекты Pages остаются доступны.

Чтобы остановить новые публикации, удалите переменную или измените её значение на false. Это не снимает уже размещённый сайт. Для отката исправьте источник через git revert согласованного коммита и повторите проверки.

Схема workflow следует [документации GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

# EcoMarket

Витрина карточки товара на React, Vite и TypeScript.

## Онлайн-версия

После успешного [деплоя на GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site#publishing-with-a-custom-github-actions-workflow) сайт открывается по адресу:

**https://vsviderski.github.io/EcoMarket/**

> В настройках репозитория: **Settings → Pages** должен быть включён источник **GitHub Actions** (в проекте уже есть workflow `deploy-github-pages.yml`).

## Локальный запуск

Требуется [Node.js](https://nodejs.org/) 20+ (LTS) и npm.

```bash
# Установка зависимостей
npm install

# Режим разработки (http://localhost:5173)
npm run dev

# Сборка
npm run build

# Просмотр production-сборки
npm run preview
```

## Первый пуш в GitHub

Если репозиторий только что создан и ветка `main` ещё не привязана к `origin`:

```bash
git add .
git commit -m "Your message"
git push -u origin main
```

Дальше достаточно обычного `git push`.

## Скрипты

| Команда         | Назначение        |
| --------------- | ----------------- |
| `npm run dev`   | Dev-сервер Vite   |
| `npm run build` | Production build  |
| `npm run preview` | Локальный preview |
| `npm run lint`  | ESLint            |
| `npm run format` | Prettier         |

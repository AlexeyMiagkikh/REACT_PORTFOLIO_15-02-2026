# 🌐 Portfolio — Alexey Miagkikh

Современное одностраничное портфолио, построенное на **React + Vite**. Быстрая загрузка, чистый UI, поддержка тёмной/светлой темы и персонализированное приветствие с сохранением в localStorage.

**Демо (GitHub Pages):** *После публикации добавьте ссылку*

---

## ✨ Ключевые возможности

- **Адаптивная навигация** — sticky шапка с блюром и полупрозрачным фоном
- **Светлая/тёмная тема:**
  - Переключение по клику на кнопку ☀️/🌙
  - Сохранение выбора в localStorage
  - Плавные переходы между темами
- **Персональное приветствие:**
  - Ввод и сохранение имени пользователя
  - Автоматическая капитализация
  - Мгновенный предпросмотр
- **Hero-секция split-layout** — текст + фото с эффектами
- **Галерея проектов** — разделение на Frontend и Java/Backend
- **Форма контактов** — готовая разметка для интеграции с бэкендом
- **Статистика** — 8+ пет-проектов, технологический стек
- **Плавная прокрутка** — scroll-to-section по якорям

---

## 🧱 Технологии

- **React 18** — современный UI фреймворк
- **Vite** — быстрая сборка и HMR (Hot Module Replacement)
- **CSS3** — кастомные свойства (CSS Variables), responsive дизайн
- **JavaScript (ES6+)** — хуки useState, useEffect
- **localStorage** — сохранение темы и имени пользователя
- **Google Fonts** — шрифт Inter

---

## 🗂️ Структура проекта

```
REACT_PORTFOLIO_15-02-2026/
├── public/                # Статические файлы
├── src/
│   ├── assets/
│   │   └── me.jpg        # Фото для hero-секции
│   ├── App.jsx           # Главный компонент
│   ├── App.css           # Стили приложения
│   ├── main.jsx          # Точка входа React
│   └── index.css         # Глобальные стили
├── index.html            # HTML шаблон
├── vite.config.js        # Конфигурация Vite
├── package.json          # Зависимости проекта
└── README.md             # Этот файл
```

---

## 🚀 Быстрый старт

### Локальная разработка

1. **Склонируйте репозиторий:**
   ```bash
   git clone https://github.com/AlexeyMiagkikh/REACT_PORTFOLIO_15-02-2026.git
   cd REACT_PORTFOLIO_15-02-2026
   ```

2. **Установите зависимости:**
   ```bash
   npm install
   ```

3. **Запустите dev-сервер:**
   ```bash
   npm run dev
   ```
   Откройте http://localhost:5173 в браузере

4. **Соберите для продакшена:**
   ```bash
   npm run build
   ```
   Результат будет в папке `dist/`

---

## 📦 Публикация на GitHub Pages

### Способ 1: Автоматический деплой (рекомендуется)

1. Установите `gh-pages`:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Добавьте в `package.json`:
   ```json
   {
     "homepage": "https://AlexeyMiagkikh.github.io/REACT_PORTFOLIO_15-02-2026",
     "scripts": {
       "predeploy": "npm run build",
       "deploy": "gh-pages -d dist"
     }
   }
   ```

3. Разверните:
   ```bash
   npm run deploy
   ```

### Способ 2: Ручной деплой

1. Соберите проект:
   ```bash
   npm run build
   ```

2. Зайдите в **Settings → Pages** на GitHub

3. Выберите:
   - Source: **Deploy from a branch**
   - Branch: **gh-pages** / **(root)**

4. Сохраните — через минуту сайт будет доступен по адресу:
   `https://AlexeyMiagkikh.github.io/REACT_PORTFOLIO_15-02-2026/`

---

## ⚙️ Архитектура и компоненты

### Управление темой
- Тема хранится в `localStorage` с ключом `'theme'`
- Применяется через атрибут `data-theme` на `<html>`
- При первой загрузке по умолчанию: **dark**

### Персонализация
- Имя пользователя: `localStorage.getItem('username')`
- Автоматическая капитализация первой буквы
- Кнопки «Сохранить» и «Сброс» для управления

### Навигация
- Плавный скролл к секциям через якоря (`#about`, `#skills`, и т.д.)
- Клик на логотип «AM» возвращает на верх страницы

---

## 🎨 Кастомизация

### Изменить цветовую схему

Отредактируйте CSS-переменные в `App.css`:

```css
:root {
  --bg: #0f1117;
  --surface: #0c0e14;
  --card: #151923;
  --accent: #7c5cff;
  /* ... */
}

[data-theme="light"] {
  --bg: #f6f7fb;
  --card: #ffffff;
  --accent: #6d5cff;
  /* ... */
}
```

### Добавить новые проекты

В `App.jsx`, секция `#projects`:

```jsx
<a className="tile" href="https://github.com/your-repo">
  <span>Название проекта</span>
</a>
```

### Заменить фото

Положите новое изображение в `src/assets/` и обновите импорт:

```jsx
import myPhoto from './assets/new-photo.jpg';
```

---

## ✅ Чек-лист качества

- ✅ Адаптивный дизайн (320px+)
- ✅ Тёмная/светлая тема с сохранением
- ✅ Персонализация через localStorage
- ✅ Быстрая загрузка благодаря Vite
- ✅ Чистая структура компонентов
- ✅ Семантическая HTML-разметка
- ✅ Готово для деплоя на GitHub Pages

---

## 🗺️ Roadmap / Идеи на будущее

### Функционал
- [ ] Анимации появления секций при скролле (Intersection Observer)
- [ ] Фильтры проектов по технологиям (React state)
- [ ] Модальные окна с детальным описанием проектов
- [ ] Кнопка «Наверх» после прокрутки
- [ ] Подсветка активного раздела в навигации

### Контакты
- [ ] Интеграция формы с Formspree / EmailJS
- [ ] Валидация полей формы
- [ ] Toast-уведомления об отправке

### Производительность
- [ ] Ленивая загрузка изображений (`loading="lazy"`)
- [ ] Code splitting для оптимизации бандла
- [ ] PWA (Progressive Web App) с Service Worker

### SEO
- [ ] Open Graph мета-теги
- [ ] Sitemap.xml
- [ ] Structured Data (JSON-LD)

---

## 🧪 Команды для разработки

```bash
# Установка зависимостей
npm install

# Dev-сервер с hot reload
npm run dev

# Сборка для продакшена
npm run build

# Предпросмотр production-сборки
npm run preview

# Линтинг кода
npm run lint

# Деплой на GitHub Pages
npm run deploy
```

---

## 📄 Конфигурация Vite

Текущая конфигурация использует:
- **@vitejs/plugin-react** — Fast Refresh через Babel
- **ESLint** — базовые правила для React

Для продакшен-приложений рекомендуется:
- TypeScript + type-aware линтинг
- React Compiler (опционально)

---

## 📬 Контакты

- **Телефон:** [+996 555 35 35 25](tel:+996555353525)
- **Email:** [m.alex2018@mail.ru](mailto:m.alex2018@mail.ru)
- **GitHub:** [AlexeyMiagkikh](https://github.com/AlexeyMiagkikh)

---

## 📄 Лицензия

Все права защищены © 2026 Alexey Miagkikh

---

## 🙏 Благодарности

- [React](https://react.dev/) — UI библиотека
- [Vite](https://vitejs.dev/) — build tool
- [Google Fonts](https://fonts.google.com/) — шрифт Inter

---

**Сделано с ❤️ в Бишкеке**

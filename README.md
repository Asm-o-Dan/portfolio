# Персональный сайт-портфолио Даниила Гандапаса

Репозиторий персонального сайта и инженерной витрины проектов: [asm-o-dan.github.io/portfolio](https://asm-o-dan.github.io/portfolio)

[![GitHub Pages](https://img.shields.io/badge/GitHub_Pages-live-2563eb?style=flat&logo=github)](https://asm-o-dan.github.io/portfolio)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

---

## 🎯 Назначение

Сайт предназначен для презентации практического опыта, архитектурных решений и ключевых проектов работодателям и техническим специалистам.

Специализация: **C# / .NET Backend Developer (Junior / Intern)**.

---

## ✨ Ключевые разделы

- **О себе:** Гражданство РФ, готовность к удалённой работе, стек (.NET 8, ASP.NET Core, EF Core, PostgreSQL, MediatR, Kafka, OpenTelemetry).
- **Витрина проектов:**
  - **[DrugsEngine](https://github.com/Asm-o-Dan/DrugsEngine)** — каталог лекарств и цен в аптеках: фоновый сбор цен с сайтов двух аптечных сетей (BackgroundService), сведение одного товара из разных сетей в одну карточку, поиск с опечатками (pg_trgm), outbox в Kafka и поиск аналогов в Qdrant. Clean Architecture, CQRS, 134 теста.
  - **[Asia Capitals Quiz](https://github.com/Asm-o-Dan/Final_Work)** — интерактивная викторина и справочник 47 стран Азии на Vue.js 2 (SPA, Vue Router, SCSS).
  - **[ITSkills English Hub](https://github.com/Asm-o-Dan/itskills-english-hub)** — веб-сервис с интерактивными карточками терминов для студентов.
  - **[Lirix](https://github.com/Asm-o-Dan/lirix)** — open-source Android-приложение: синхронный текст и аккорды для трека из любого плеера (Kotlin, Jetpack Compose, Room), 13 версий.
- **Интерактивный инспектор архитектуры:** послойный разбор DrugsEngine (Domain / Application / Infrastructure / Kafka / Python-поиск / Docker) с фрагментами кода, закреплёнными за конкретным коммитом `main`.
- **Технологический стек:** структурированная матрица компетенций по языкам, базам данных, архитектурным паттернам и инструментам.
- **Опыт и образование:** коммерческая практика в DEX Technology (C# .NET, GitFlow, Code Review), преподавание в ITSkills Academy и профильное образование в ПГУ им. Т.Г. Шевченко (Программная инженерия, 3 курс).
- **Прямые контакты:** Telegram, Email, GitHub и ссылка на скачивание резюме в PDF.

---

## 🛠 Техническая реализация

- **Чистый стек:** Семантический HTML5, CSS3 (кастомные переменные для тёмной и светлой темы, строгая 4px-сетка без лишних фреймворков), нативный JavaScript ES6+.
- **Интерактивность:** Фильтрация проектов по категориям, интерактивный переключатель архитектурных слоёв, переключение тёмной/светлой темы с сохранением в `localStorage`, копирование контактов в буфер обмена.
- **Иконки:** [Lucide Icons](https://lucide.dev/).
- **Адаптивность:** Полная поддержка мобильных устройств, планшетов и десктопов.

---

## 🚀 Локальный запуск

Сайт полностью статичен и не требует сборки:

```bash
git clone https://github.com/Asm-o-Dan/portfolio.git
cd portfolio
# Запуск через любой локальный HTTP-сервер, например:
npx serve .
# или Python:
python -m http.server 8000
```

---

## 📬 Контакты

- **Даниил Гандапас**
- **Telegram:** [@Asm_o_Dan](https://t.me/Asm_o_Dan)
- **Email:** [dgandapas1@gmail.com](mailto:dgandapas1@gmail.com)
- **GitHub:** [github.com/Asm-o-Dan](https://github.com/Asm-o-Dan)

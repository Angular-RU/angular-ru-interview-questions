# Вопросы на собеседовании по Angular

Вопросы и практические задания для подготовки разработчиков к собеседованиям: инженерные основы, Frontend, Backend,
архитектура, инфраструктура, командная работа и карьера.

## AI Skills для подготовки к собеседованиям

Кроме справочника, в репозитории есть [каталог AI Skills](https://angular-ru.github.io/interview/skills/). Каждый раздел
вопросов доступен как отдельный скилл для AI-агентов: он проводит пробное интервью по теме, проверяет ответы, объясняет
ошибки и адаптирует сложность под Junior, Middle или Senior.

Установить все тематические скиллы:

```bash
npx skills@latest add https://github.com/Angular-RU/angular-ru-interview-questions/releases/download/skills-latest/all.zip
```

Или только Angular:

```bash
npx skills@latest add https://github.com/Angular-RU/angular-ru-interview-questions/releases/download/skills-latest/angular-ru-interview-angular.zip
```

Все имена скиллов начинаются с `angular-ru-interview-`, чтобы не конфликтовать с другими источниками.

Ранее установленные скиллы с короткими именами (`angular`, `react` и т. д.) нужно удалить и установить заново.

Переименование установленных скиллов не происходит автоматически. URL страниц справочника остаются прежними.

Генератор использует `src/pages/**/index.md` как единственный источник вопросов и ответов.

При сборке он создает `SKILL.md` и `references/part-XX.md` в папке `skills/angular-ru-interview-<тема>/`.

Сгенерированные файлы **не хранятся в Git**.

После каждого push в `main` GitHub Actions публикует ZIP-архивы в
[GitHub Release `skills-latest`](https://github.com/Angular-RU/angular-ru-interview-questions/releases/tag/skills-latest).

Каждую тему можно установить отдельно, а `all.zip` содержит все 26 тем.

После установки вопросы и ответы доступны без доступа к сайту. Генерация и проверка выполняются автоматически через
`npm run skills:check`.

## Форматирование Markdown

Для редактирования вопросов, ответов и документации используйте Prettier:

```bash
npm ci
npm run format:md
npm run format:md:check
```

Команды используют общую конфигурацию Prettier (Markdown: отступ 2 пробела, ширина строки 120 символов). Сгенерированные
AI Skills и другие игнорируемые файлы не форматируются. Общая проверка `npm run format:check` в GitHub Actions уже
включает исходные Markdown-файлы.

## Основы и инструменты

### Архитектура компьютера [<img src="public/logos/computer-science.svg" width="24" alt="Computer Science logo" />](public/logos/computer-science.svg)

- [Архитектура компьютера](src/pages/computer-science/index.md)

### Операционные системы [<img src="public/logos/microsoft-windows-icon.svg" width="24" alt="Windows logo" />](public/logos/microsoft-windows-icon.svg)

- [Операционные системы](src/pages/operating-systems/index.md)

### Linux [<img src="public/logos/linux.svg" width="24" alt="Linux logo" />](public/logos/linux.svg)

- [Linux / Unix](src/pages/linux/index.md)
- [Unix, Linux и shell basics](src/pages/linux/index.md#unix-linux-и-shell-basics)
- [Filesystem и навигация](src/pages/linux/index.md#filesystem-и-навигация)

### Git [<img src="public/logos/git.svg" width="24" alt="Git logo" />](public/logos/git.svg)

- [Git](src/pages/git/index.md)
- [Version control и командный workflow](src/pages/git/index.md#version-control-и-командный-workflow)
- [Git commands](src/pages/git/index.md#git-commands)

### Веб-протоколы и безопасность [<img src="public/logos/json-schema-icon.svg" width="24" alt="JSON Schema logo" />](public/logos/json-schema-icon.svg)

- [Веб-протоколы и безопасность](src/pages/web-protocols/index.md)

### AI [<img src="public/logos/claude-icon.svg" width="24" alt="AI logo" />](public/logos/claude-icon.svg)

- [AI](src/pages/ai/index.md)
- [AI-assisted development](src/pages/ai/index.md#ai-assisted-development)
- [Промптинг и декомпозиция](src/pages/ai/index.md#промптинг-и-декомпозиция)
- [Тестирование с AI](src/pages/ai/index.md#тестирование-с-ai)
- [Безопасность AI-разработки](src/pages/ai/index.md#безопасность-ai-разработки)
- [AI-агенты](src/pages/ai/index.md#ai-агенты)
- [MCP и Skills](src/pages/ai/index.md#mcp-и-skills)
- [Модели и провайдеры](src/pages/ai/index.md#модели-и-провайдеры)
- [AI-инструменты разработки](src/pages/ai/index.md#ai-инструменты-разработки)
- [Продукт и командные процессы](src/pages/ai/index.md#продукт-и-командные-процессы)
- [Обучение и карьера](src/pages/ai/index.md#обучение-и-карьера)

## Frontend

### HTML [<img src="public/logos/html5.svg" width="24" alt="HTML logo" />](public/logos/html5.svg)

- [HTML](src/pages/html/index.md)
- [Forms](src/pages/html/index.md#forms)
- [Accessibility](src/pages/html/index.md#accessibility)
- [SEO и metadata](src/pages/html/index.md#seo-и-metadata)

### CSS [<img src="public/logos/css.svg" width="24" alt="CSS logo" />](public/logos/css.svg)

- [CSS](src/pages/css/index.md)
- [CSS Layout](src/pages/css/index.md#css-layout)
- [CSS Flexbox](src/pages/css/index.md#css-flexbox)
- [CSS Grid](src/pages/css/index.md#css-grid)
- [CSS Architecture](src/pages/css/index.md#css-architecture)
- [CSS rendering pipeline](src/pages/css/index.md#css-rendering-pipeline)

### UI/UX [<img src="public/logos/figma.svg" width="24" alt="Figma logo" />](public/logos/figma.svg)

- [UI/UX](src/pages/ui-ux/index.md)
- [Основы UI и UX](src/pages/ui-ux/index.md#основы-ui-и-ux)
- [Состояния интерфейса](src/pages/ui-ux/index.md#состояния-интерфейса)
- [Формы и ввод данных](src/pages/ui-ux/index.md#формы-и-ввод-данных)
- [Accessibility как часть UX](src/pages/ui-ux/index.md#accessibility-как-часть-ux)
- [Microcopy и коммуникация интерфейса](src/pages/ui-ux/index.md#microcopy-и-коммуникация-интерфейса)
- [UX-метрики и проверка решений](src/pages/ui-ux/index.md#ux-метрики-и-проверка-решений)
- [Когнитивные искажения в UI/UX](src/pages/ui-ux/index.md#когнитивные-искажения-в-uiux)
- [Этичный UX и dark patterns](src/pages/ui-ux/index.md#этичный-ux-и-dark-patterns)
- [Работа с дизайнером и продуктом](src/pages/ui-ux/index.md#работа-с-дизайнером-и-продуктом)
- [Практические UI/UX-задачи для интервью](src/pages/ui-ux/index.md#практические-uiux-задачи-для-интервью)

### JavaScript [<img src="public/logos/javascript.svg" width="24" alt="JavaScript logo" />](public/logos/javascript.svg)

- [JavaScript](src/pages/javascript/index.md)
- [Promise и асинхронность](src/pages/javascript/index.md#promise-и-асинхронность)
- [Browser HTTP и fetch](src/pages/javascript/index.md#browser-http-и-fetch)
- [DOM, SSR и hydration](src/pages/javascript/index.md#dom-ssr-и-hydration)
- [Event Loop](src/pages/javascript/index.md#event-loop)
- [JavaScript performance](src/pages/javascript/index.md#javascript-performance)

### TypeScript [<img src="public/logos/typescript.svg" width="24" alt="TypeScript logo" />](public/logos/typescript.svg)

- [TypeScript](src/pages/typescript/index.md)
- [Frontend fundamentals](src/pages/typescript/index.md#frontend-fundamentals)
- [Алгоритмы и структуры данных для frontend](src/pages/typescript/index.md#алгоритмы-и-структуры-данных-для-frontend)
- [Продвинутый TypeScript](src/pages/typescript/index.md#продвинутый-typescript)
- [TypeScript и runtime-контракты](src/pages/typescript/index.md#typescript-и-runtime-контракты)

### Angular [<img src="public/logos/angular.svg" width="24" alt="Angular logo" />](public/logos/angular.svg)

Текущие Angular-ответы ориентированы на версии 19–22. Для нового кода используются standalone APIs, signals и functional
providers; поддерживаемые старые API помечены как legacy.

#### Основы Angular

- [Angular Core](src/pages/angular/index.md#angular-core)
- [Обзор Angular](src/pages/angular/index.md#основные-концепции)
- [Компоненты, директивы, сервисы и pipes](src/pages/angular/index.md#компоненты-директивы-сервисы-и-pipes)
- [Templates](src/pages/angular/index.md#templates)
- [Lifecycle и rendering](src/pages/angular/index.md#lifecycle-и-rendering)
- [Dependency Injection](src/pages/angular/index.md#dependency-injection)
- [Angular Change Detection](src/pages/angular/index.md#angular-change-detection)
- [Angular Signals](src/pages/angular/index.md#angular-signals)

#### Поток данных в Angular

- [RxJS](src/pages/angular/index.md#rxjs)
- [Angular Forms](src/pages/angular/index.md#angular-forms)
- [Angular HTTP](src/pages/angular/index.md#angular-http)
- [Angular Router](src/pages/angular/index.md#angular-router)
- [Управление состоянием (State Management) в Angular](src/pages/angular/index.md#управление-состоянием)

#### Продакшен в Angular

- [Безопасность (Security)](src/pages/angular/index.md#security)
- [Angular Auth, login/logout и router guards](src/pages/angular/index.md#login-logout-и-guards)
- [Производительность (Performance)](src/pages/angular/index.md#performance)
- [SSR, hydration и SEO](src/pages/angular/index.md#ssr-hydration-и-seo)
- [Angular PWA и Service Worker](src/pages/angular/index.md#angular-pwa-и-service-worker)
- [Testing](src/pages/angular/index.md#testing)

#### Архитектура и экосистема Angular

- [Архитектура Angular-приложений](src/pages/angular/index.md#архитектура-angular-приложений)
- [Angular libraries и design systems](src/pages/angular/index.md#angular-libraries-и-design-systems)
- [Dynamic components](src/pages/angular/index.md#компоненты-директивы-сервисы-и-pipes)
- [Micro Frontends](src/pages/angular/index.md#micro-frontends)
- [Tooling](src/pages/angular/index.md#tooling)

### React [<img src="public/logos/react.svg" width="24" alt="React logo" />](public/logos/react.svg)

- [React](src/pages/react/index.md)

#### Основы React

- [Зачем Angular-разработчику знать React](src/pages/react/index.md#зачем-angular-разработчику-знать-react)
- [Короткая карта Angular -> React](src/pages/react/index.md#короткая-карта-angular---react)
- [React Core](src/pages/react/index.md#react-core)
- [State и rendering](src/pages/react/index.md#state-и-rendering)
- [Hooks](src/pages/react/index.md#hooks)

#### Поток данных в React

- [Forms](src/pages/react/index.md#forms)
- [Data fetching](src/pages/react/index.md#data-fetching)
- [Routing](src/pages/react/index.md#routing)
- [Context и управление состоянием (State Management)](src/pages/react/index.md#context-и-state-management)

#### React vs Angular

- [Отличия React от Angular](src/pages/react/index.md#отличия-react-от-angular)
- [Что важно не перепутать на интервью](src/pages/react/index.md#что-важно-не-перепутать-на-интервью)

#### Экосистема React

- [Разные React-стеки](src/pages/react/index.md#разные-react-стеки)
- [Старт проекта](src/pages/react/index.md#старт-проекта)
- [Package manager и monorepo](src/pages/react/index.md#package-manager-и-monorepo)
- [Routing и fullstack frameworks](src/pages/react/index.md#routing-и-fullstack-frameworks)
- [Управление состоянием (State Management)](src/pages/react/index.md#state-management)
- [Data fetching в React-стеках](src/pages/react/index.md#data-fetching-1)
- [Forms в React-стеках](src/pages/react/index.md#forms-1)
- [Styling и UI libraries](src/pages/react/index.md#styling-и-ui-libraries)
- [Animation и charts](src/pages/react/index.md#animation-и-charts)
- [Testing](src/pages/react/index.md#testing)
- [Auth, backend и database](src/pages/react/index.md#auth-backend-и-database)
- [Hosting](src/pages/react/index.md#hosting)
- [i18n, rich text, upload и drag and drop](src/pages/react/index.md#i18n-rich-text-upload-и-drag-and-drop)
- [Mobile и desktop](src/pages/react/index.md#mobile-и-desktop)
- [Выбор стека на интервью](src/pages/react/index.md#выбор-стека-на-интервью)

#### Практика и интервью по React

- [Архитектурные вопросы](src/pages/react/index.md#архитектурные-вопросы)
- [Практические задачки](src/pages/react/index.md#практические-задачки)
- [Мини-проект Travel Planner](src/pages/react/index.md#мини-проект-travel-planner)
- [Рекомендуемый порядок изучения](src/pages/react/index.md#рекомендуемый-порядок-изучения)

### State Management [<img src="public/logos/redux.svg" width="24" alt="State Management logo" />](public/logos/redux.svg)

- [State Management](src/pages/state-management/index.md)
- [Client state vs server state](src/pages/state-management/index.md#типы-состояния)
- [Redux](src/pages/state-management/index.md#redux)
- [MobX](src/pages/state-management/index.md#mobx)
- [Связь с Angular и React](src/pages/state-management/index.md#связь-с-angular-и-react)

### Организация кода [<img src="public/logos/frontend-architecture.svg" width="24" alt="Code organization logo" />](public/logos/frontend-architecture.svg)

- [Организация кода](src/pages/frontend-architecture-patterns/index.md)
- [Границы и структура feature](src/pages/frontend-architecture-patterns/index.md#границы-и-структура-feature)
- [Паттерны UI-композиции](src/pages/frontend-architecture-patterns/index.md#паттерны-ui-композиции)
- [Слои и масштабирование](src/pages/frontend-architecture-patterns/index.md#слои-и-масштабирование)
- [Application Models](src/pages/frontend-architecture-patterns/index.md#application-models)
- [Rendering Strategies](src/pages/frontend-architecture-patterns/index.md#rendering-strategies)
- [Service Patterns](src/pages/frontend-architecture-patterns/index.md#service-patterns)
- [Performance Patterns](src/pages/frontend-architecture-patterns/index.md#performance-patterns)
- [Code Organization Strategies](src/pages/frontend-architecture-patterns/index.md#code-organization-strategies)
- [Testing Patterns](src/pages/frontend-architecture-patterns/index.md#testing-patterns)
- [Best Practices and Guidelines](src/pages/frontend-architecture-patterns/index.md#best-practices-and-guidelines)
- [Выбор паттерна](src/pages/frontend-architecture-patterns/index.md#выбор-паттерна)

### Проектирование UI [<img src="public/logos/web-platform.svg" width="24" alt="Web Platform logo" />](public/logos/web-platform.svg)

- [Проектирование UI](src/pages/system-design/index.md)
- [Задачи проектирования UI](src/pages/system-design/index.md#задачи-проектирования-ui)
- [Modal/dialog](src/pages/system-design/index.md#задачи-проектирования-ui)
- [Infinite scroll](src/pages/system-design/index.md#задачи-проектирования-ui)
- [CSR, SSR, SSG или ISR](src/pages/system-design/index.md#задачи-проектирования-ui)

## Backend

### Node.js [<img src="public/logos/nodejs.svg" width="24" alt="Node.js logo" />](public/logos/nodejs.svg)

- [Node.js](src/pages/nodejs/index.md)
- [npm и package scripts](src/pages/nodejs/index.md#npm-и-package-scripts)
- [Node.js для frontend tooling](src/pages/nodejs/index.md#nodejs-для-frontend-tooling)
- [Project tooling и рабочее окружение](src/pages/nodejs/index.md#project-tooling-и-рабочее-окружение)
- [Frontend tooling](src/pages/nodejs/index.md#frontend-tooling)

### Базы данных [<img src="public/logos/postgresql.svg" width="24" alt="PostgreSQL logo" />](public/logos/postgresql.svg)

- [Базы данных](src/pages/databases-sql/index.md)

### Интеграции [<img src="public/logos/kafka-icon.svg" width="24" alt="Kafka logo" />](public/logos/kafka-icon.svg)

- [Интеграции](src/pages/integrations/index.md)

### Распределенные системы [<img src="public/logos/aws-app-mesh.svg" width="24" alt="AWS App Mesh logo" />](public/logos/aws-app-mesh.svg)

- [Распределенные системы](src/pages/architecture/index.md)

## Архитектура

### Системный анализ [<img src="public/logos/web-platform.svg" width="24" alt="Web Platform logo" />](public/logos/web-platform.svg)

- [Системный анализ](src/pages/system-analysis/index.md)

## Инфраструктура

### Docker [<img src="public/logos/docker.svg" width="24" alt="Docker logo" />](public/logos/docker.svg)

- [Docker](src/pages/docker/index.md)
- [Docker basics](src/pages/docker/index.md#docker-basics)
- [Docker Compose](src/pages/docker/index.md#docker-compose)

### QA [<img src="public/logos/playwright.svg" width="24" alt="Playwright logo" />](public/logos/playwright.svg)

- [QA](src/pages/qa/index.md)
- [Quality mindset](src/pages/qa/index.md#quality-mindset)
- [Frontend QA](src/pages/qa/index.md#frontend-qa)
- [Node.js backend QA](src/pages/qa/index.md#nodejs-backend-qa)
- [Allure, reports and metrics](src/pages/qa/index.md#allure-reports-and-metrics)
- [CI/CD and quality gates](src/pages/qa/index.md#cicd-and-quality-gates)
- [Coverage and risk](src/pages/qa/index.md#coverage-and-risk)

### DevOps [<img src="public/logos/gitlab.svg" width="24" alt="DevOps logo" />](public/logos/gitlab.svg)

- [DevOps](src/pages/infrastructure/index.md)
- [CI/CD overview](src/pages/infrastructure/index.md#cicd-overview)
- [CI/CD](src/pages/infrastructure/index.md#cicd-для-frontend-delivery)
- [Frontend deployment](src/pages/infrastructure/index.md#frontend-deployment)
- [CDN/cache/rollback](src/pages/infrastructure/index.md#frontend-deployment)
- [Feature toggles](src/pages/infrastructure/index.md#feature-toggles)

## Карьера

### Процессы разработки [<img src="public/logos/soft-skills.svg" width="24" alt="Teamwork logo" />](public/logos/soft-skills.svg)

- [Процессы разработки](src/pages/development-process/index.md)

### Карьера в команде [<img src="public/logos/soft-skills.svg" width="24" alt="Teamwork logo" />](public/logos/soft-skills.svg)

- [Карьера в команде](src/pages/career-teamwork/index.md)
- [Поиск работы и стратегия интервью](src/pages/career-teamwork/index.md#поиск-работы-и-стратегия-интервью)
- [Самопрезентация](src/pages/career-teamwork/index.md#самопрезентация)
- [Team fit](src/pages/career-teamwork/index.md#знакомство-с-командой)
- [Agile, Scrum, Kanban, Waterfall](src/pages/career-teamwork/index.md#методологии-и-процессы)
- [Организационные модели и бирюзовые компании](src/pages/career-teamwork/index.md#организационные-модели-и-бирюзовые-компании)
- [Работа с задачами](src/pages/career-teamwork/index.md#работа-с-задачами-в-команде)
- [ADR и принятие технических решений](src/pages/career-teamwork/index.md#принятие-решений-список-вопросов)
- [Ownership и эскалация рисков](src/pages/career-teamwork/index.md#ownership-и-ответственность)
- [People management basics для senior/lead](src/pages/career-teamwork/index.md#people-management-basics)

## Демки

- [Задачи по Angular](src/pages/angular/index.md#angular-coding-questions)
- [Практика по Angular frontend tasks](src/pages/angular/index.md#практика-по-angular-frontend-tasks)
- [CSS examples](src/pages/css/index.md#практика-по-css)
- [CSS layout и component tasks](src/pages/css/index.md#css-layout-и-component-tasks)
- [CSS Flexbox](public/examples/css/flexbox/index.html)
- [CSS Grid](public/examples/css/grid/index.html)
- [Задачи по JavaScript](src/pages/javascript/index.md#практика-по-javascript)
- [Практика по JavaScript](src/pages/javascript/index.md#практика-по-javascript)
- [Задачи по TypeScript](src/pages/typescript/index.md#практические-задачи-по-алгоритмам-и-design-primitives)
- [React Hello](public/examples/react/example1/index.html)
- [React counter](public/examples/react/example2/index.html)
- [Практика по React](src/pages/react/index.md#практика-по-react)
- [React practice app](src/pages/react/index.md#мини-проект-travel-planner)
- [Memory leaks](public/examples/computer-science/index.html)
- [Задачи проектирования UI](src/pages/system-design/index.md#задачи-проектирования-ui)
- [Практические задачи по алгоритмам и design primitives](src/pages/typescript/index.md#практические-задачи-по-алгоритмам-и-design-primitives)
- [Мини-проекты для интервью](apps/angular/mfe/README.md)

---

## Дополнительные материалы

- [<mark>Angular Interview Questions by Google Developer Expert</mark>](https://github.com/Yonet/Angular-Interview-Questions)
- [<mark>Coding Interview University</mark>](https://github.com/jwasham/coding-interview-university)
- [<mark>Awesome Interviews</mark>](https://github.com/alex/what-happens-when)
- [<mark>Angular Interview Questions</mark>](https://github.com/sudheerj/angular-interview-questions)
- [<mark>Front-end Job Interview Questions</mark>](https://github.com/h5bp/Front-end-Developer-Interview-Questions)
- [<mark>Frontend Guidelines Questionnaire</mark>](https://github.com/bradfrost/frontend-guidelines-questionnaire)
- [<mark>Frontend-Master-Prep-Series</mark>](https://github.com/maurya-sachin/Frontend-Master-Prep-Series)

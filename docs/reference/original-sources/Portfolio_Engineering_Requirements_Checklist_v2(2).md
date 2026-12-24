# Portfolio Engineering Requirements Checklist

> Отмечай `[x]` то, что оставляем; меняй на `[ ]` то, что убираем. Это **выбор требований**, а не статус реализации.
>
> **Область:** `[ALL]` все четыре; `[WEB]` Angular/React; `[MOBILE]` React Native/Ionic; `[ONE]` достаточно одного проекта.
>
> **Принцип распределения:** `[ALL]` — общий минимальный набор, `[WEB]` — оба веб-приложения, `[MOBILE]` — оба мобильных; расширенные сценарии с `[ONE]` реализуем ровно в одном наиболее подходящем проекте, чтобы избежать дублирования. Camera — обязательна в обоих мобильных приложениях. Offline-доступ нужен в обоих мобильных приложениях, но полноценная offline-first синхронизация и разрешение конфликтов — только в одном.
>
> **Backend policy:** только сторонний BaaS (Firebase / Supabase / Appwrite). Собственный сервер, API и backend-инфраструктуру не разрабатываем. Конфигурация доступа и правил безопасности в BaaS допустима.

## 1. Core — функциональность
- [x] [ALL] Светлая и тёмная темы
- [ ] [ALL] Следовать системной теме
- [x] [ALL] Два языка и переключение без перезапуска
- [x] [ALL] Регистрация, вход и выход
- [ ] [ALL] Восстановление пароля
- [x] [ALL] Защищённые маршруты/экраны
- [x] [ALL] Dashboard с KPI
- [x] [ALL] CRUD элементов
- [x] [ALL] Графики (line/bar/donut по необходимости)
- [x] [ALL] Профиль пользователя
- [x] [ALL] Настройки приложения
- [x] [ALL] Поиск с debounce
- [x] [ALL] Фильтрация по нескольким полям
- [x] [ALL] Сортировка
- [x] [ALL] Пагинация или infinite scroll
- [x] [ALL] Формы и валидация
- [ ] [ONE] Загрузка файлов/аватаров/документов
- [x] [ALL] Toast/snackbar и уведомления в UI
- [x] [ALL] Подтверждение опасных действий
- [ ] [ONE] Массовые действия над элементами
- [ ] [ONE] Экспорт CSV/PDF
- [ ] [ONE] Импорт CSV
- [ ] [ONE] Realtime-обновления
- [ ] [ONE] Роли Admin/User
- [ ] [ONE] История действий / activity log

## 2. Core — архитектура
- [x] [ALL] TypeScript strict, минимум any
- [x] [ALL] Feature-based модульная структура
- [x] [ALL] Smart/Container и Dumb/Presentational компоненты
- [x] [ALL] Design System и переиспользуемые компоненты
- [x] [ALL] Клиентский state management
- [x] [ALL] Отделение server state от UI/client state
- [x] [ALL] Hooks/services для повторного использования логики
- [ ] [ONE] Dependency injection / замена реализаций через интерфейсы
- [x] [ALL] API/BaaS adapter layer
- [x] [ALL] Централизованная обработка ошибок
- [x] [ALL] Lazy loading там, где применимо
- [x] [ALL] Route guards / auth boundaries
- [x] [ALL] Конфигурация окружений и .env.example
- [x] [ALL] Shared utilities
- [ ] [ONE] Feature flags
- [ ] [ONE] Обоснование архитектурных решений (ADR)

## 3. Core — UI/UX
- [x] [ALL] Design tokens: цвет, типографика, spacing, radius
- [x] [ALL] Тема через design tokens
- [x] [ALL] Atomic Design или ясная иерархия UI-компонентов
- [x] [ALL] Reusable Button/Input/Select/Modal и др.
- [x] [ALL] Variants, sizes, disabled/focus/error states
- [x] [ALL] Loading/skeleton states
- [x] [ALL] Empty states
- [x] [ALL] Error/retry states
- [x] [ALL] Inline validation errors
- [x] [ALL] Базовая доступность (labels, focus, screen reader)
- [ ] [ALL] Анимации и microinteractions
- [ ] [ONE] Optimistic UI
- [x] [ALL] Storybook / каталог компонентов
- [ ] [ONE] Virtualized lists
- [x] [ONE] Drag & drop

## 4. Core — сторонний backend / данные
- [x] [ALL] Только managed BaaS; без собственного backend
- [x] [ALL] BaaS Authentication
- [x] [ALL] Облачная база данных
- [x] [ALL] Реальные CRUD-операции
- [x] [ALL] Правила доступа на стороне BaaS (RLS/security rules/permissions)
- [ ] [ONE] BaaS file storage
- [ ] [ONE] Realtime subscriptions
- [x] [ALL] Пагинация запросов там, где есть списки
- [x] [ALL] Обработка network/auth/permission ошибок
- [x] [ALL] Отмена/игнорирование устаревших запросов
- [ ] [ALL] Retry с ограничениями
- [ ] [ONE] Optimistic update + rollback
- [x] [ALL] Кеширование серверных данных
- [x] [MOBILE] Offline-доступ
- [x] [ALL] Валидация на клиенте и ограничения/проверки в BaaS
- [ ] [ONE] Версионирование/миграции локальных данных
- [x] [ALL] Demo-данные и безопасный способ попробовать приложение

## 5. Core — тестирование
- [x] [ALL] Unit tests: функции, hooks/services, stores
- [x] [ALL] Component tests
- [x] [ALL] Integration tests: формы + состояние + API mock
- [x] [ALL] E2E: вход → создание → редактирование → фильтр → удаление → выход
- [x] [ALL] Mocking BaaS/API (MSW или аналог)
- [ ] [WEB] Visual regression tests
- [ ] [ALL] Автоматические accessibility tests
- [ ] [ONE] Performance regression tests
- [x] [ALL] Coverage reports (без требования 100%)
- [x] [ALL] Тесты ошибок, пустых данных и валидации

## 6. Core — performance
- [x] [ALL] Lazy loading по необходимости
- [x] [WEB] Code splitting
- [ ] [ALL] Memoization после измерения
- [ ] [ONE] Виртуализация больших списков
- [x] [ALL] Оптимизация изображений
- [ ] [WEB] Bundle analysis
- [x] [ALL] Продуманное кеширование
- [x] [ALL] Debounce/throttle событий
- [x] [ALL] Избегать лишних рендеров/обновлений
- [ ] [ALL] Performance monitoring
- [ ] [ONE] Измерения до/после оптимизации в README

## 7. Web — Angular + React
- [x] [WEB] Responsive layout: mobile/tablet/desktop
- [x] [WEB] URL-driven filters/sort/page
- [x] [WEB] Сохранение состояния списка при возврате
- [x] [WEB] Защита от потери несохранённых изменений
- [x] [WEB] Клавиатурная навигация, focus management
- [x] [WEB] Обработка race conditions при поиске
- [x] [WEB] Error boundaries / локализация сбоев UI
- [ ] [WEB] Data table с server-side pagination
- [ ] [WEB] Экспорт/импорт данных
- [x] [WEB] Storybook и visual states
- [x] [WEB] Web Vitals / Lighthouse отчёт

## 8. Mobile — React Native + Ionic
- [x] [MOBILE] Native navigation
- [ ] [MOBILE] Deep linking
- [ ] [MOBILE] Push notifications
- [x] [MOBILE] Local notifications
- [x] [MOBILE] Camera integration в обоих мобильных приложениях
- [ ] [MOBILE] Photo library picker
- [x] [MOBILE] Secure storage для чувствительных данных
- [x] [MOBILE] Biometrics
- [x] [MOBILE] Локальное хранение данных
- [x] [MOBILE] Обработка потери/возврата сети
- [x] [MOBILE] App lifecycle / foreground/background
- [x] [MOBILE] Runtime permissions
- [x] [MOBILE] Keyboard handling
- [x] [MOBILE] Safe areas
- [x] [MOBILE] Haptic feedback
- [x] [MOBILE] Native share API
- [ ] [MOBILE] Universal links / app links
- [ ] [ONE] Background tasks
- [x] [ONE] Offline-first: локальная запись + очередь + синхронизация
- [x] [ONE] Разрешение конфликтов синхронизации
- [ ] [ONE] Геолокация и карта
- [x] [MOBILE] Доступность при увеличенном системном шрифте

## 9. Infrastructure — CI/CD и безопасность
- [x] [ALL] ESLint
- [x] [ALL] Prettier
- [x] [ALL] TypeScript strict
- [x] [ALL] GitHub Actions
- [x] [ALL] Lint + typecheck + tests на pull request
- [x] [ALL] Проверка сборки
- [ ] [ALL] Pre-commit hooks
- [ ] [ALL] Conventional Commits
- [ ] [ALL] Dependabot/Renovate
- [x] [WEB] Preview deployments
- [ ] [MOBILE] Автоматическая проверка Android/iOS сборки
- [ ] [ALL] Release workflow
- [x] [ALL] .env.example, без секретов в Git
- [x] [ALL] Sentry / error monitoring
- [x] [ALL] Analytics / PostHog / Firebase Analytics
- [x] [ALL] Безопасное хранение токенов/сессий
- [x] [ALL] Правила доступа на уровне BaaS
- [x] [WEB] Защита от XSS и безопасный вывод данных
- [x] [ALL] Корректная обработка недоверенного ввода

## 10. Documentation — GitHub и демо
- [x] [ALL] README: обзор продукта и задачи
- [x] [ALL] Скриншоты
- [x] [ALL] Tech stack
- [x] [ALL] Architecture overview / структура папок
- [x] [ALL] Список возможностей
- [x] [ALL] Getting started
- [x] [ALL] Как запускать тесты
- [x] [ALL] Описание CI/CD
- [x] [ALL] Ключевые технические решения и trade-offs
- [x] [ALL] Known limitations
- [x] [ALL] Безопасный demo account / demo mode
- [x] [WEB] Публичный live demo
- [ ] [MOBILE] Видео и инструкция по запуску/тестовая сборка
- [ ] [ALL] GitHub badges
- [x] [ALL] Краткий англоязычный case study для резюме и фриланса

## 11. Advanced — достаточно в одном проекте
- [x] [ONE] Роли Admin/User с реальными ограничениями доступа
- [ ] [ONE] Realtime-синхронизация между двумя клиентами
- [x] [ONE] Optimistic update + rollback
- [x] [ONE] Offline-first sync и конфликты
- [ ] [ONE] Большие списки + virtualization + замеры
- [ ] [ONE] Сложная динамическая форма / async validation
- [ ] [ONE] Импорт/экспорт CSV
- [ ] [ONE] История изменений
- [ ] [ONE] Feature flags
- [x] [ONE] Drag & drop
- [ ] [ONE] File upload с ограничениями размера/типа
- [ ] [ONE] Accessibility audit

## 12. Технологические акценты (пока варианты, не обязательства)
- [x] [Angular] Signals
- [x] [Angular] NgRx Signal Store / NgRx Store
- [x] [Angular] RxJS
- [x] [React] Zustand / Redux Toolkit
- [x] [React] TanStack Query
- [ ] [React] React Testing Library
- [x] [React Native] Expo + Expo Router
- [x] [React Native] Zustand / Redux Toolkit
- [x] [React Native] TanStack Query
- [x] [React Native] AsyncStorage + SecureStore
- [x] [Ionic] Angular + Capacitor
- [x] [Ionic] Signals + RxJS
- [ ] [Web] Vitest + Playwright
- [ ] [Mobile] Jest + React Native Testing Library + Maestro/Detox
- [ ] [Backend] Firebase Spark
- [ ] [Backend] Supabase Free
- [ ] [Backend] Appwrite Cloud Free

## 13. Рамки проекта
- [x] Четыре небольших законченных приложения, а не четыре огромных продукта
- [x] Два веб-проекта: Angular и React
- [x] Два мобильных: React Native и Ionic
- [x] Разные бизнес-сценарии, минимум дублирования
- [x] Backend только сторонний, без разработки сервера
- [x] Бесплатный или укладывающийся в бесплатные квоты backend
- [x] Демонстрация качества кода, а не максимального числа фич
- [x] Публичные GitHub-репозитории
- [x] Общий BaaS-проект для нескольких демо-приложений
- [ ] Отдельный BaaS-проект для каждого приложения

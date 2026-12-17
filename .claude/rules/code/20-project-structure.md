---
paths:
  - "apps/web/src/**"
---

# Структура `src/` — модифицированный FSD

Сайт — приложение `apps/web/` (pnpm workspace). Весь его код — под `apps/web/src/` (алиас `@/*` → `src/*`); пути
в этих правилах (`src/…`, `public/…`) — от `apps/web/`.

## Именование файлов и папок

| Что                                                             | Конвенция      | Примеры                                           |
| --------------------------------------------------------------- | -------------- | ------------------------------------------------- |
| Папки (домены, слайсы, сегменты)                                | **kebab-case** | `home-fleet/`, `layout-mobile-menu/`              |
| Файлы вне `ui/`                                                 | **kebab-case** | `use-element-position.ts`, `post-signup-lead.ts`  |
| React-компоненты в `entities/`, `features/`, `widgets/` → `ui/` | **PascalCase** | `HomeFleet.tsx`, `ReviewCard.tsx`                 |
| React-компоненты только в `shared/components/ui/`               | **kebab-case** | `button.tsx`, `radio-group.tsx`                   |

Имя файла компонента = имя named export (`HomeFleetCard.tsx` → `export const HomeFleetCard`).

## Экспорты

Везде под `src/`, кроме `src/app/`, — только **named exports** через `export const` (компоненты, хуки, утилиты, константы, типы).

```tsx
// ✅ вне app/
export const HomeFleetCard = ({car}: HomeFleetCardProps) => { ... }
export const useElementPosition = (target: string) => { ... }

// ✅ только src/app/ (требование Next.js для page/layout)
export default function HomePage() { ... }

// ❌ вне app/
export default function HomeFleetCard() { ... }
export function HomeFleetCard() { ... }
```

**Без `index.ts` barrel** — всегда импорт по полному пути к файлу.

## Префикс компонента = слайс

Имя компонента начинается с имени слайса в PascalCase: всё в `widgets/home/home-fleet/ui/` — `HomeFleet`,
`HomeFleetCard`, `HomeFleetDetails`, `HomeFleetPhoto`. Так по имени сразу видно, откуда компонент, и два `Card`
из разных слайсов не путаются при импорте. То же для констант (`HOME_FLEET_CARS`), типов (`THomeFleetCar`) и
утилит (`getHomeFleetBodyLabel`).

## Карта верхнего уровня

| Путь                         | Назначение                                                          |
| ---------------------------- | ------------------------------------------------------------------- |
| `app/`                       | App Router: маршруты, layout, API — собирают widgets и features     |
| `widgets/{domain}/{slice}/`  | Блоки страниц по домену — см. **Widgets**                           |
| `features/{domain}/{slice}/` | Интерактив по домену (форма заявки, мобильное меню)                 |
| `entities/{entity}/`         | Доменная модель: данные, типы, UI сущности (карточка отзыва)        |
| `shared/`                    | Примитивы UI, константы сайта, утилиты, хуки                        |
| `providers/`                 | React-провайдеры на всё приложение                                  |
| `types/`                     | Глобальные дополнения TS (`window.dataLayer`)                       |

## Импорты между слоями (только вниз)

```
app       → widgets, features, entities, shared, providers
widgets   → widgets, features, entities, shared
features  → entities, shared
entities  → только shared
shared    → только shared
```

Импорт «вверх» запрещён (например, `entities` не импортирует `features` или `widgets`).

## `entities/{entity}/`

Одна папка на доменную сущность — **единый источник фактов** (`service`, `master`, `salon`): цена, темы,
срок доступа, имена, реквизиты. Виджеты, метаданные, JSON-LD и картинка превью читают факты отсюда, литералом их не
повторяют. Сущность может держать свой узел schema.org (`get{Entity}JsonLd` в `utils.ts`); ссылки между сущностями —
по `@id`, граф страницы собирает `widgets/seo/seo-page`.

| Элемент        | Назначение                                                |
| -------------- | --------------------------------------------------------- |
| `ui/`          | UI сущности — **PascalCase** `.tsx` (`ReviewCard.tsx`)    |
| `constants.ts` | Данные и константы сущности (`REVIEW_LIST`)               |
| `types.ts`     | Типы и enum сущности (`TReview`)                          |
| `utils.ts`     | Чистые хелперы — **всегда `.ts`**                         |

Данные, которые нужны одному виджету (машины автопарка, инструкторы, вопросы FAQ), живут в `constants.ts`
этого виджета, а не в `entities/`. В `entities/` их переносят, когда их начинает показывать второй слайс.

## `features/{domain}/{slice}/`

Сначала **папка домена**, затем **слайс** на одно действие пользователя.

| Домен      | Слайс                   | Что это                                  |
| ---------- | ----------------------- | ---------------------------------------- |
| `payment`  | `payment-checkout`      | оплата: API `/api/v1/payments`, диалог на кнопке покупки (`PaymentCheckout`), экран результата |
| `layout`   | `layout-mobile-menu`    | мобильное меню шапки                     |

Сегменты слайса: `ui/`, `hooks/`, `api/` (запросы из браузера), `server.ts` (серверная часть: только
`import "server-only"`), `constants.ts`, `types.ts`, `utils.ts`.

## `widgets/{domain}/{slice}/`

Widgets **всегда с доменом на первом уровне** — папка на страницу или область, а не плоский список.

| Домен        | Слайсы                                                                                      |
| ------------ | ------------------------------------------------------------------------------------------- |
| `layout`     | `layout-header`, `layout-footer`, `layout-mobile-bar`, `layout-skip-link`                   |
| `home`       | `home-hero`, `home-included`, `home-program`, `home-how-it-works`, `home-gift`, `home-audience`, `home-offer`, `home-final-cta` |
| `legal`      | `legal-page`, `legal-document` (оферта и политика из `docs/copy/*.uk.md`)                   |
| `seo`        | `seo-page` (записи SEO страниц, сборка метаданных, графы JSON-LD)                           |
| `not-found`  | `not-found-hero` (экран страницы 404)                                                       |
| `playground` | `playground-reference`                                                                      |

Слайс = один блок страницы. Компонент в `ui/` — **PascalCase**, с префиксом слайса. Виджет — композиция: компоненты
дизайн-системы из `shared/components/ui` + факты из `entities` + свой текст из `constants.ts`; разметку, которая
повторяет примитив, по месту не собирают.

```ts
import {LayoutHeader} from "@/widgets/layout/layout-header/ui/LayoutHeader"
import {HomeGift} from "@/widgets/home/home-gift/ui/HomeGift"
```

## `shared/`

| Подпуть              | Содержимое                                                                   |
| -------------------- | ---------------------------------------------------------------------------- |
| `components/ui/`     | Примитивы дизайн-системы — **kebab-case** (`button.tsx`)                     |
| `components/`        | Общие не-примитивы — **kebab-case** (`json-ld.tsx`)                          |
| `constants/`         | Конфиг сайта (`site.ts`: URL, имя, язык, маршруты, контакты, переключатели), `json-ld.ts`, медиа, навигация. Фактов об услугах, мастере, салоне здесь нет — они в `entities/` |
| `types/`             | Общие типы (`json-ld.ts`, `navigation.ts`)                                   |
| `hooks/`             | Хуки без домена (`use-any-element-visible.ts`)                               |
| `utils/`             | `cn` (`common.ts`), базовые узлы JSON-LD (`json-ld.ts`), типографика, медиа, нумерация |

## `app/`

- Маршруты, `layout.tsx`, `route.ts` — тонкие: собирают widgets и features (`30-app-router.md`).
- Бизнес-логику и вёрстку сюда не класть.

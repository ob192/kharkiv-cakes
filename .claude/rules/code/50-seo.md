---
paths:
  - "apps/web/src/app/**"
  - "apps/web/src/entities/**"
  - "apps/web/src/widgets/seo/**"
  - "apps/web/src/shared/**/json-ld.ts"
  - "apps/web/src/shared/components/json-ld.tsx"
  - "apps/web/src/shared/constants/site.ts"
---

# Метаданные и JSON-LD

Сайт — кондитерская в Харькове с заказом тортов (ассортимент — в `docs/brief.md`). Разметка описывает бизнес (`Bakery`) и его ассортимент.

## Источник правды — `entities/*`

Факты об услугах, мастере и салоне (названия, цены, длительность, адрес, часы, имя, реквизиты ФОП) лежат в
`@/entities/{service,master,salon}/constants`. Их читают **и тексты сайта, и разметка**: цена или адрес,
записанные литералом в JSX, разойдутся с разметкой. `@/shared/constants/site` держит только конфиг сайта: URL, имя,
язык, маршруты, контакты, переключатели.

- Факт меняется только в своей сущности. Литералом в JSX или в разметке его не пишут.
- Тексты оферты и политики читаются как есть из `docs/copy/*.uk.md` (файлы copy-сессии); при смене реквизитов их
  правят там же.
- Сертификатов, наград и отзывов на сайте ровно столько, сколько их в `docs/brief.md` с источником. Ничего не додумывать.

## Метаданные (Next Metadata API)

| Где                               | Что                                                                          |
| --------------------------------- | ---------------------------------------------------------------------------- |
| `app/layout.tsx`                  | `metadataBase`, шаблон заголовка, описание и Open Graph по умолчанию, `robots` |
| `SEO_SHARE_IMAGE` (`@/widgets/seo/seo-page/constants`) | картинка превью ссылок 1200×630 — в метаданных каждой страницы, не файлом `opengraph-image`: `openGraph` страницы выкинул бы файловую картинку layout |
| `@/widgets/seo/seo-page/constants` | `SEO_PAGES`: путь, полный заголовок и описание каждой страницы              |
| `page.tsx`                        | `export const metadata = getSeoPageMetadata(SEO_PAGES.<страница>)`           |
| `app/sitemap.ts`, `app/robots.ts` | генерируются; статических файлов в `public/` нет                             |

- Заголовок — до ~60 символов, описание — до ~160. Заголовок пишется целиком и идёт как `title.absolute`.
- Next сливает метаданные **поверхностно**: `openGraph` страницы заменяет весь объект layout, поэтому
  `getSeoPageMetadata` повторяет `type`, `locale`, `siteName`.
- Новая индексируемая страница — запись в `SEO_PAGES`, `metadata` в `page.tsx` и строка в `app/sitemap.ts`.
- Служебная страница (`/playground`) — `robots: {index: false, follow: false}`.

## JSON-LD

- Выводит `<JsonLd data={…} />` из `@/shared/components/json-ld` прямо в `page.tsx` (рекомендация Next); `<`
  экранируется.
- Базовые узлы — `getJsonLd…` из `@/shared/utils/json-ld`, узлы фактов — `getServiceJsonLd` / `getMasterJsonLd` /
  `getSalonJsonLd` в сущностях; граф собирают `getSeoHomeJsonLd()` / `getSeoPageJsonLd(page)` из
  `@/widgets/seo/seo-page/utils`, один `@graph` на страницу. Постоянные `@id` — `JSON_LD_ID`:
  `#business` и `#website` одни на весь сайт, страница — `{url}#webpage`.
- Бизнес — `Bakery` (`#business`) с `address`, `geo`, `openingHoursSpecification`, `telephone` и
  `hasOfferCatalog` (каждый торт — `Offer` с `Product` и ценой в UAH); кондитер — `Person` (`#master`), если бриф его называет.
- Главная: `WebSite` + бизнес + `WebPage` + `FAQPage`. Остальные страницы: `WebSite` + бизнес + своя `WebPage`, чтобы
  каждый `@id`, на который ссылается страница, был в её же графе.
- Данные для разметки — из тех же констант, что рисуют секции: цены — `getHomePricesJsonLdOffers()`, FAQ —
  `getHomeFaqJsonLdEntries()`. Разметка не может разойтись со страницей.
- **Нельзя:** `aggregateRating` и `review` (Google не показывает звёзды за отзывы о себе на своём сайте, а отзывы
  из Google не наши), филиалы, факты, которых нет на странице.

## Проверка

После правки разметки или метаданных: `pnpm build`, затем на запущенной странице снять `<head>` и JSON-LD; типы и
свойства сверить со словарём schema.org; Rich Results Test (`search.google.com/test/rich-results`) и Schema Markup
Validator (`validator.schema.org`). После деплоя — URL Inspection в Search Console.

/**
 * Site config only (URL, name, language, contacts). Facts about the cakes live in `@/entities/*` once phase 1 adds
 * them. Every value comes from `docs/brief.md`; `[A<n>]` marks a working assumption from its «Working assumptions».
 */

/**
 * Domain placeholder (owner, 2026-12-18): there is no domain yet. Canonical, Open Graph, sitemap, robots and JSON-LD
 * all read this one constant; once the domain is bought, set `NEXT_PUBLIC_SITE_URL` in Vercel (or change it here).
 */
export const SITE_URL_PLACEHOLDER = "https://example.com"
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || SITE_URL_PLACEHOLDER
/** [A1] Printed on the cake boards in her photos. */
export const SITE_NAME = "victoriyacake"
export const SITE_LOCALE = "uk_UA"
export const SITE_LANGUAGE = "uk"
export const SITE_CITY = "Харків"
/** [A2] District only; the exact pickup address is given when the order is confirmed. */
export const SITE_DISTRICT = "Основʼянський район"
/** [A3] Client, TG 2026-12-17. */
export const SITE_PHONE = {display: "098 798 94 42", e164: "+380987989442"}
export const SITE_INSTAGRAM_HANDLE = "@victoriyacake_kharkiv"
/** The Instagram profile: the handle in the footer and the contact strip link here. */
export const SITE_INSTAGRAM_URL = "https://www.instagram.com/victoriyacake_kharkiv/"
/** [A18] Every «Замовити» opens her Instagram Direct until boostin-crm is wired (phase 4). */
export const SITE_ORDER_URL = "https://ig.me/m/victoriyacake_kharkiv"
export const SITE_PHONE_HREF = `tel:${SITE_PHONE.e164}`
/** The maker, named on the page (SEO review 2.6) and in the footer. */
export const SITE_MAKER_NAME = "Вікторія Шамова"

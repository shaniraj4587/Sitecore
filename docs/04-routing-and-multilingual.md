# 04. Routing & Multilingual (i18n)

> **Navigation:** [← 03. Components & Templates](./03-components-and-templates.md) | [Index](./README.md)

---

## How Routes Map to Files

In Disconnected Mode, folder paths under `/data/routes/` map directly to URLs:

| URL | Local Route File |
| :--- | :--- |
| `/` | `data/routes/en.yml` |
| `/models` | `data/routes/models/en.yml` |
| `/models/apex-ev1` | `data/routes/models/apex-ev1/en.yml` |
| `/models/apex-terra` | `data/routes/models/apex-terra/en.yml` |
| `/models/apex-gt` | `data/routes/models/apex-gt/en.yml` |
| `/compare` | `data/routes/compare/en.yml` |
| `/test-drive` | `data/routes/test-drive/en.yml` |
| `/da-DK` | `data/routes/da-DK.yml` |

In Connected Mode, these same URLs map to item paths under `/sitecore/content/<appName>/home/...` in the Sitecore Content Tree.

---

## How Multilingual (i18n) Works

1. **Supported Locales (`next.config.js`):**
   ```js
   i18n: {
     locales: ['en', 'da-DK'],
     defaultLocale: jssConfig.defaultLanguage, // 'en'
   }
   ```
2. **Page Content per Language:**
   Each route folder can have an `en.yml` and a `da-DK.yml` (for example, `data/routes/en.yml` and `data/routes/da-DK.yml`).
3. **Sitecore Dictionary (`data/dictionary/*.yml`):**
   Shared UI labels (such as navigation links) live in `data/dictionary/en.yml` and `data/dictionary/da-DK.yml` (`NavHome`, `NavModels`, `NavCompare`, `NavTestDrive`).
   In React (`src/Navigation.tsx`), `useI18n()` reads the active locale's dictionary:
   ```tsx
   const { t } = useI18n();
   <Link href="/models">{t('NavModels')}</Link>
   ```
4. **Language Switcher (`src/Navigation.tsx`):**
   Uses Next.js `useRouter()` (`asPath`, `locale`) to switch between `en` and `da-DK` on the current page.

---

**Navigation:** [← 03. Components & Templates](./03-components-and-templates.md) | [Index](./README.md)

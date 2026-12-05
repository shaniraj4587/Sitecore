# 01. Architecture & Data Flow

> **Navigation:** [Index](./README.md) | **01. Architecture & Data Flow** | [02. Disconnected vs. Connected →](./02-disconnected-vs-connected.md)

---

## The Core Idea: Content vs. Presentation

In **Sitecore Headless**, responsibilities are split into two independent layers:
1. **Sitecore (Content & Layout):** Decides *which* pages exist, *which* components are placed on each page, and *what* text/images/links they contain.
2. **Next.js (Frontend UI):** Fetches that layout JSON and renders React/TypeScript components.

---

## End-to-End Request Flow

When a visitor opens `http://localhost:3000/models/apex-ev1`:

```text
1. Browser requests GET /models/apex-ev1
        │
        ▼
2. Next.js Catch-All Page: src/pages/[[...path]].tsx
   Calls sitecorePagePropsFactory.create(context)
        │
        ▼
3. Page Props Factory: src/lib/page-props-factory/plugins/normal-mode.ts
   ├─ Calls layoutService.fetchLayoutData('/models/apex-ev1', 'en')
   └─ Calls dictionaryService.fetchDictionaryData('en')
        │
        ▼
4. Layout Service: src/lib/layout-service-factory.ts
   Sends HTTP GET to /sitecore/api/layout/render/jss?item=/models/apex-ev1
   (In Disconnected Mode, next.config.js rewrites this to localhost:3042)
        │
        ▼
5. Disconnected Proxy: scripts/disconnected-mode-proxy.ts (port 3042)
   Reads compiled manifest (sitecore/manifest/sitecore-import.json)
   built from /data/routes/models/apex-ev1/en.yml + /sitecore/definitions/
   Returns JSON: { sitecore: { route: { placeholders: { "jss-main": [...] } } } }
        │
        ▼
6. Layout & Placeholder: src/Layout.tsx
   Renders <Navigation />, then <Placeholder name="jss-main" rendering={route} />
        │
        ▼
7. Component Factory: src/temp/componentBuilder.ts (auto-generated)
   Matches componentName "VehicleDetail" ──► src/components/VehicleDetail.tsx
        │
        ▼
8. React renders HTML with JSS field helpers (<Text>, <RichText>, <Image>, <Link>)
```

---

## Key Files Involved in Every Request

| File | Role |
| :--- | :--- |
| `src/pages/[[...path]].tsx` | Single Next.js catch-all page that handles every Sitecore URL |
| `src/lib/page-props-factory/plugins/normal-mode.ts` | Fetches layout JSON + dictionary JSON for the requested path & locale |
| `src/lib/layout-service-factory.ts` | Chooses REST (`RestLayoutService`) or GraphQL (`GraphQLLayoutService`) based on `FETCH_WITH` in `.env` |
| `src/lib/next-config/plugins/disconnected.js` | Rewrites `/sitecore/api/*` and `/data/media/*` to `http://localhost:3042` when `JSS_MODE=disconnected` |
| `src/temp/componentBuilder.ts` | Auto-generated map linking Sitecore component names to React components in `src/components/` |
| `src/Layout.tsx` | Page shell containing `<Navigation />`, `<Placeholder name="jss-main" />`, and the footer |

---

## Why Use JSS Field Helpers (`<Text>`, `<RichText>`, `<Image>`, `<Link>`)?

Instead of rendering raw `<h1>{fields.title.value}</h1>`, components use helpers from `@sitecore-jss/sitecore-jss-nextjs`:

```tsx
<Text tag="h1" className="display-5 fw-bold mb-3" field={fields.title} />
```

* For normal visitors, this outputs clean HTML (`<h1 class="display-5 fw-bold mb-3">...</h1>`).
* When opened inside **Sitecore Experience Editor / Pages**, the same component automatically outputs inline-editing metadata so marketers can click and edit text directly on the page.

---

**Navigation:** [← Index](./README.md) | [02. Disconnected vs. Connected →](./02-disconnected-vs-connected.md)

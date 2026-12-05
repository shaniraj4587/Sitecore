# 02. Disconnected Mode vs. Connected Mode

> **Navigation:** [← 01. Architecture & Data Flow](./01-architecture-and-data-flow.md) | [Index](./README.md) | [03. Components & Templates →](./03-components-and-templates.md)

---

## Side-by-Side Comparison

| Aspect | Disconnected Mode (This Project) | Connected Mode (Live Sitecore CMS) |
| :--- | :--- | :--- |
| **Sitecore License Needed?** | No | Yes (Sitecore XP / XM / XM Cloud) |
| **Command to Run** | `npm run start` (`JSS_MODE=disconnected`) | `npm run start:connected` |
| **Where Page Data Lives** | Local YAML files in `/data/routes/` | Sitecore Content Tree (`/sitecore/content/...`) |
| **Where Shared Items Live** | Local YAML files in `/data/content/` | Sitecore Data / Content folders |
| **Where Schemas Live** | `/sitecore/definitions/*.sitecore.ts` | Sitecore Templates & JSON Renderings |
| **Where Media Lives** | `/data/media/` | Sitecore Media Library |
| **Where Dictionary Lives** | `/data/dictionary/*.yml` | Sitecore Dictionary Items |
| **Layout Service Host** | Local Express proxy (`http://localhost:3042`) | Live Sitecore CD / CM / Experience Edge URL |
| **API Key** | `'no-api-key-set'` (auto fallback) | Real Sitecore SSC API Key (`SITECORE_API_KEY`) |
| **Visual Page Editing** | Edit YAML files in your code editor | Sitecore Experience Editor / Pages (WYSIWYG) |

---

## How They Use the Exact Same Frontend Code

Your React components (`src/components/*.tsx`) **never know or care** whether data came from `/data/routes/en.yml` or from a production Sitecore server. Both return the exact same Layout Service JSON shape:

```json
{
  "sitecore": {
    "context": { "pageEditing": false, "language": "en" },
    "route": {
      "name": "home",
      "fields": { "pageTitle": { "value": "Apex Motors — Electric Performance" } },
      "placeholders": {
        "jss-main": [
          {
            "componentName": "HeroBanner",
            "params": { "theme": "dark" },
            "fields": {
              "title": { "value": "Drive the Future with Apex EV-1" }
            }
          }
        ]
      }
    }
  }
}
```

---

## How to Switch to Connected Mode Later

If you get access to a Sitecore instance later, you do **not** rewrite your Next.js app:

1. **Configure `.env`** (or run `jss setup`):
   ```env
   SITECORE_API_HOST=https://your-sitecore-instance.dev.local
   SITECORE_API_KEY={YOUR-GUID-API-KEY}
   SITECORE_SITE_NAME=sitecore-practice
   FETCH_WITH=REST
   ```
   *(Or set `FETCH_WITH=GRAPHQL` and `GRAPH_QL_ENDPOINT` if using Sitecore Experience Edge / XM Cloud.)*

2. **Push your Code-First definitions into Sitecore:**
   ```bash
   jss deploy app --includeContent --includeDictionary
   ```
   Sitecore reads `/sitecore/definitions/` and `/data/` and automatically creates the matching Templates, Renderings, Placeholders, Media items, and Pages inside the Sitecore Content Tree.

3. **Run in Connected Mode:**
   ```bash
   npm run start:connected
   ```

---

**Navigation:** [← 01. Architecture & Data Flow](./01-architecture-and-data-flow.md) | [Index](./README.md) | [03. Components & Templates →](./03-components-and-templates.md)

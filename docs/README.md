# Apex Motors — Sitecore JSS & Next.js Learning Guide

Welcome! This documentation explains how **Sitecore Headless (JSS + Next.js)** works in this project—from how data flows through the app to how **Disconnected Mode** (local YAML files) compares with **Connected Mode** (a live Sitecore CMS server).

---

## Documentation Index

| # | Guide | What You Will Learn |
| :--- | :--- | :--- |
| 01 | **[Architecture & Data Flow](./01-architecture-and-data-flow.md)** | Step-by-step request lifecycle from browser URL to rendered React component |
| 02 | **[Disconnected vs. Connected Mode](./02-disconnected-vs-connected.md)** | Side-by-side comparison of local mock files vs. a real Sitecore server |
| 03 | **[Components, Templates & Parameters](./03-components-and-templates.md)** | How `HeroBanner`, `FeaturedVehicles`, `VehicleComparison`, `TwoColumnSection`, `TestDriveForm`, and `404` work |
| 04 | **[Routing & Multilingual (i18n)](./04-routing-and-multilingual.md)** | Catch-all routing, nested `/models/*` pages, and English/Danish dictionary translation |

---

## Quick Start (Local Disconnected Mode)

```bash
npm run start
```

Open **`http://localhost:3000`** in your browser:
* **Home:** `http://localhost:3000/`
* **Models:** `http://localhost:3000/models`
* **Car Detail:** `http://localhost:3000/models/apex-ev1`
* **Compare:** `http://localhost:3000/compare`
* **Test Drive:** `http://localhost:3000/test-drive`
* **Danish (da-DK):** `http://localhost:3000/da-DK`

---

**Next:** [01. Architecture & Data Flow →](./01-architecture-and-data-flow.md)

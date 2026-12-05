# 03. Components, Templates & Parameters

> **Navigation:** [← 02. Disconnected vs. Connected](./02-disconnected-vs-connected.md) | [Index](./README.md) | [04. Routing & Multilingual →](./04-routing-and-multilingual.md)

---

## Anatomy of a Sitecore JSS Component

Every component in this project follows the same 3-file pattern:
1. **Manifest:** `sitecore/definitions/components/<Name>.sitecore.ts` (defines fields, params, and inner placeholders)
2. **React UI:** `src/components/<Name>.tsx` (renders `fields`, `params`, and `rendering`)
3. **Content:** `data/routes/.../*.yml` or `data/content/.../*.yml` (supplies actual values)

---

## Components Built in Apex Motors

### 1. `HeroBanner` (Fields + Rendering Parameters)
* **Files:** `sitecore/definitions/components/HeroBanner.sitecore.ts`, `src/components/HeroBanner.tsx`
* **Fields:** `title` (`SingleLineText`), `description` (`RichText`), `ctaLink` (`GeneralLink`), `heroImage` (`Image`)
* **Rendering Parameter (`params.theme`):** Supports `dark`, `light`, or `accent`.
  * `/` uses `theme: dark`
  * `/da-DK` uses `theme: accent`
  * In Sitecore, authors pick this from the component's **Rendering Parameters** dialog without touching code.

### 2. `Vehicle-Template` + `FeaturedVehicles` (Shared Content & `ContentList`)
* **Template:** `sitecore/definitions/templates/Vehicle-Template.sitecore.ts` defines the reusable schema for a car (`modelName`, `tagline`, `price`, `range`, `acceleration`, `drivetrain`, `vehicleImage`, `detailsLink`).
* **Shared Content Items:** Stored once in `data/content/Vehicles/Apex-EV1/en.yml`, `Apex-Terra/en.yml`, and `Apex-GT/en.yml`.
* **Component:** `FeaturedVehicles.tsx` receives `fields.vehicles` (`Item[]`) from a `ContentList` field and renders a 3-column card grid. Both `/` and `/models` reference the same 3 items by `id`.

### 3. `VehicleComparison` (Interactive Table on Shared Items)
* **Files:** `sitecore/definitions/components/VehicleComparison.sitecore.ts`, `src/components/VehicleComparison.tsx`
* **Route:** `/compare` (`data/routes/compare/en.yml`)
* **How it works:** Uses the same `Vehicle-Template` shared items via `ContentList`, plus React `useState` so visitors can toggle models on/off and compare specs side by side.

### 4. `VehicleDetail` (Dedicated Spec Pages)
* **Files:** `sitecore/definitions/components/VehicleDetail.sitecore.ts`, `src/components/VehicleDetail.tsx`
* **Routes:** `/models/apex-ev1`, `/models/apex-terra`, `/models/apex-gt`

### 5. `TwoColumnSection` (Nested Placeholders)
* **Files:** `sitecore/definitions/components/TwoColumnSection.sitecore.ts`, `src/components/TwoColumnSection.tsx`
* **How it works:** Declares `placeholders: ['jss-col-left', 'jss-col-right']` in its manifest and renders `<Placeholder name="jss-col-left" rendering={rendering} />` and `<Placeholder name="jss-col-right" rendering={rendering} />`. Any other Sitecore component (like `ContentBlock`) can be nested inside either column.

### 6. `TestDriveForm` (Sitecore Copy + React Form State)
* **Files:** `sitecore/definitions/components/TestDriveForm.sitecore.ts`, `src/components/TestDriveForm.tsx`
* **Route:** `/test-drive` (`data/routes/test-drive/en.yml`)
* **How it works:** Sitecore manages the `heading`, `subheading`, `submitButtonText`, and `successMessage`, while React handles form inputs and submission state.

### 7. Custom 404 Page
* **File:** `src/NotFound.tsx`
* **How it works:** When `NormalModePlugin` receives no matching route from the Layout Service, Next.js returns `notFound: true` and renders `src/NotFound.tsx` with HTTP status `404`.

---

**Navigation:** [← 02. Disconnected vs. Connected](./02-disconnected-vs-connected.md) | [Index](./README.md) | [04. Routing & Multilingual →](./04-routing-and-multilingual.md)

```markdown
# Design System Document: The Artisanal Interface

## 1. Overview & Creative North Star
**Creative North Star: "The Digital Showroom"**

This design system moves away from the rigid, sterile nature of traditional POS software. Instead, it treats the interface as a curated editorial experience. Much like a high-end furniture showroom, the UI prioritizes "breathing room," tactile layering, and a sophisticated interplay between deep architectural tones and warm, organic neutrals.

We break the "software template" look through **intentional asymmetry** and **tonal depth**. By removing harsh borders and traditional grids, we allow the products—the sofas, dining sets, and textures—to be the hero of the experience. The system communicates authority through high-contrast typography and a "layered paper" philosophy.

---

## 2. Colors & Surface Philosophy
The palette is a dialogue between the structural strength of Navy/Charcoal (`primary`) and the organic warmth of Wood/Beige (`secondary`).

### The "No-Line" Rule
**Explicit Instruction:** Do not use 1px solid borders to section content. Boundaries must be defined solely through background color shifts. For example, a `surface-container-low` section sitting on a `surface` background provides all the definition a premium interface needs.

### Surface Hierarchy & Nesting
Treat the UI as a series of physical layers. Use the `surface-container` tiers to create depth:
*   **Base:** `surface` (#fbf9f8) for the main canvas.
*   **Secondary Area:** `surface-container-low` (#f6f3f2) for sidebars or secondary navigation.
*   **Interactive Elements:** `surface-container-lowest` (#ffffff) for cards and active input modules to create a "lifted" feel.

### The "Glass & Gradient" Rule
To elevate the experience, use **Glassmorphism** for floating elements (like modals or dropdowns) using `surface-container` with a `backdrop-filter: blur(12px)`. Apply a subtle linear gradient from `primary` (#041627) to `primary-container` (#1a2b3c) for high-impact CTAs to provide "visual soul" that a flat hex code cannot achieve.

---

## 3. Typography: Editorial Sophistication
We pair the geometric precision of **Manrope** for display elements with the utilitarian clarity of **Inter** for data-heavy management tasks.

*   **Display & Headlines (Manrope):** Use `display-lg` and `headline-md` to create an editorial feel in dashboard headers and product titles. The wide aperture of Manrope reflects the openness of a well-designed living space.
*   **Body & Labels (Inter):** Use `body-md` for all table data and management notes. Inter's high x-height ensures readability during fast-paced POS transactions.
*   **Visual Hierarchy:** High contrast is key. Pair a `display-sm` (Primary color) title with a `label-md` (Secondary color) subtitle to immediately establish an authoritative hierarchy.

---

## 4. Elevation & Depth
In this system, depth is felt, not seen. We replace "structural lines" with **Tonal Layering**.

*   **The Layering Principle:** Stack `surface-container-lowest` cards on `surface-container-low` backgrounds. This creates a soft, natural lift mimicking fine paper.
*   **Ambient Shadows:** If a floating effect is required, shadows must be ultra-diffused. Use the `on-surface` color (#1b1c1c) at 4% opacity with a 20px–40px blur. This mimics natural ambient light rather than a digital "drop shadow."
*   **The "Ghost Border" Fallback:** If a border is required for accessibility, use the `outline-variant` token at **20% opacity**. 100% opaque borders are strictly forbidden.

---

## 5. Components

### Cards & Product Modules
*   **Rule:** Forbid divider lines. Use vertical white space (1.5rem to 2rem) to separate sections.
*   **Styling:** Products (sofas, beds) should be placed on `surface-container-highest` backgrounds within the card to create a "pedestal" effect. Use `rounded-lg` (0.5rem) for a softened, premium touch.

### Data Tables
*   **Headers:** Use `label-md` in `on-surface-variant` for column headers.
*   **Rows:** Instead of row lines, use a `surface-container-low` background on `:hover`.
*   **Emphasis:** Product prices should use `title-md` in `primary` to stand out against the metadata.

### Buttons & CTAs
*   **Primary:** A gradient of `primary` to `primary-container`. `rounded-md` (0.375rem).
*   **Secondary:** `surface-container-highest` with `on-surface` text. No border.
*   **Tertiary:** Text-only using `secondary` (#725a43) for a warm, sophisticated action.

### Input Fields
*   **Style:** Minimalist. Use a `surface-container-low` fill. 
*   **Focus:** Transition the background to `surface-container-lowest` and apply a "Ghost Border" of `primary` at 20% opacity.

### Navigation (The Sidebar)
*   Use `primary` (#041627) for the sidebar background.
*   Active states should use a `secondary` (#725a43) vertical indicator or a subtle `primary-container` wash.

---

## 6. Do's and Don'ts

### Do
*   **Do** use extreme whitespace. If a section feels "tight," double the padding.
*   **Do** use `secondary` tones (beiges/browns) for informational text to keep the UI warm.
*   **Do** ensure high-quality product photography is integrated with transparent backgrounds where possible.

### Don't
*   **Don't** use 1px solid black or grey borders to separate content.
*   **Don't** use vibrant "app-style" blues or greens. Use `primary` and `secondary` for all core actions.
*   **Don't** use sharp 0px corners. Furniture is tactile; the UI should be too. Stick to the `md` and `lg` roundedness scale.
*   **Don't** overcrowd dashboards. If a data table has more than 8 columns, move secondary data to a "Quick View" drawer.

---

## 7. Contextual Components for Furniture POS
*   **Fabric Swatch Picker:** Circular selection chips with `surface-variant` outlines to represent textures.
*   **Inventory Status Pills:** Use `on-tertiary-container` backgrounds with `tertiary` text for a subtle, high-end way to show stock levels without using "loud" traffic-light colors.
*   **The "Blueprint" Modal:** A large-scale modal using `surface-container-lowest` for room planning or custom bed configurations.```
---
name: Sanskriti Community
colors:
  surface: "#f9f9f9"
  surface-dim: "#dadada"
  surface-bright: "#f9f9f9"
  surface-container-lowest: "#ffffff"
  surface-container-low: "#f3f3f4"
  surface-container: "#eeeeee"
  surface-container-high: "#e8e8e8"
  surface-container-highest: "#e2e2e2"
  on-surface: "#1a1c1c"
  on-surface-variant: "#554336"
  inverse-surface: "#2f3131"
  inverse-on-surface: "#f0f1f1"
  outline: "#887364"
  outline-variant: "#dbc2b0"
  surface-tint: "#8f4e00"
  primary: "#8f4e00"
  on-primary: "#ffffff"
  primary-container: "#ff9933"
  on-primary-container: "#693800"
  inverse-primary: "#ffb77a"
  secondary: "#056e00"
  on-secondary: "#ffffff"
  secondary-container: "#8dfc75"
  on-secondary-container: "#067500"
  tertiary: "#4b53bc"
  on-tertiary: "#ffffff"
  tertiary-container: "#a5abff"
  on-tertiary-container: "#3036a0"
  error: "#ba1a1a"
  on-error: "#ffffff"
  error-container: "#ffdad6"
  on-error-container: "#93000a"
  primary-fixed: "#ffdcc2"
  primary-fixed-dim: "#ffb77a"
  on-primary-fixed: "#2e1500"
  on-primary-fixed-variant: "#6d3a00"
  secondary-fixed: "#8dfc75"
  secondary-fixed-dim: "#72de5c"
  on-secondary-fixed: "#012200"
  on-secondary-fixed-variant: "#035300"
  tertiary-fixed: "#e0e0ff"
  tertiary-fixed-dim: "#bfc2ff"
  on-tertiary-fixed: "#00006e"
  on-tertiary-fixed-variant: "#3239a3"
  background: "#f9f9f9"
  on-background: "#1a1c1c"
  surface-variant: "#e2e2e2"
typography:
  display-lg:
    fontFamily: Poppins
    fontSize: clamp(2rem, 6.25vw, 3rem)
    fontWeight: "700"
    lineHeight: "1.2"
  headline-md:
    fontFamily: Poppins
    fontSize: clamp(1.5rem, 4vw, 2rem)
    fontWeight: "600"
    lineHeight: "1.3"
  title-sm:
    fontFamily: Poppins
    fontSize: 20px
    fontWeight: "600"
    lineHeight: "1.4"
  body-lg:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: "400"
    lineHeight: "1.6"
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: "400"
    lineHeight: "1.6"
  label-caps:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: "600"
    lineHeight: "1.2"
    letterSpacing: 0.05em
rounded:
  DEFAULT: 0.25rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1200px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
  section-gap: 80px
---

## Brand & Style

The design system is rooted in the philosophy of global kinship, blending traditional Indian cultural signifiers with a modern, professional NGO framework. The style is **Corporate Modern with Ethnocentric Accents**, prioritizing clarity, trust, and a vibrant community spirit.

The aesthetic leverages a calm, near-white base to ensure the symbolic saffron, green, and indigo-blue accents feel intentional and energetic rather than overwhelming. The interface should feel transparent and accessible, utilizing generous whitespace to allow bilingual content to breathe. Visuals should prioritize authentic, high-resolution photography of real community impact, avoiding generic stock imagery in favor of "human-first" storytelling.

## Colors

These are the project's design tokens, not an automatic guarantee of WCAG compliance. Check the actual foreground/background combinations used for text, controls, borders, and focus indicators against the applicable contrast requirements.

- **Primary (Saffron):** Used for primary actions, highlights, and energy. It represents transformation and service.
- **Secondary (Deep Green):** Used for impact metrics, success states, and growth-related content.
- **Tertiary (Indigo Blue):** (#4b53bc) Used as a supporting accent for selected headings, links, and interface elements. Keep it distinct from the primary saffron and secondary green roles.
- **Background and surfaces:** The current implementation uses the near-white background/surface token (#f9f9f9) and white (#ffffff) for the lowest container surface. Use the existing tokens rather than assuming every page background must be pure white.

## Typography

The typography system is dual-purpose, optimized for both Latin and Devanagari scripts.

- **Bilingual Balance:** Devanagari script requires more vertical space than Latin; therefore, a minimum `line-height` of 1.6 is enforced for all body text to prevent vowel markers (matras) from clashing.
- **Poppins:** Used for headlines and "Donate" buttons for its friendly geometric curves and excellent Devanagari rendering.
- **Inter:** Used for functional UI elements and long-form body text due to its high legibility and neutral tone.
- **Hierarchy:** Use Indigo Blue (#4b53bc) for selected headlines to establish authority, and Saffron for sub-headings to maintain warmth.

## Layout & Spacing

The design system utilizes a **12-column fluid grid** for desktop and a **4-column grid** for mobile.

- **Pillar Layout:** Core NGO initiatives should be displayed in a 3-column "Pillar" configuration on desktop, stacking vertically on mobile.
- **Rhythm:** An 8px linear scale governs all padding and margins.
- **Sectioning:** Large vertical gaps (80px+) are used between major content blocks to ensure the bilingual text doesn't feel cluttered.
- **Safe Areas:** Maintain a minimum 16px margin on mobile devices to ensure readability on edge-to-edge screens.

## Elevation & Depth

This design system uses a **Tonal Layering** approach combined with subtle **Ambient Shadows**.

- **Surface:** Use the near-white background/surface token (#f9f9f9) for page backgrounds. Use the white surface-container-lowest token (#ffffff) for the lowest container surface; use the other surface-container tokens for additional tonal layers where needed.
- **Elevation 1 (Cards):** Used for impact stories and pillar cards. A very soft, diffused deep-navy tint shadow (`rgba(0, 0, 128, 0.05)`) with a 12px blur radius and 4px vertical offset.
- **Elevation 2 (Interactive):** Use a restrained elevation change for interactive emphasis where it improves feedback; do not make every control appear elevated.
- **Outlines:** Prefer subtle borders in a light neutral to define sections without adding visual weight.
- **Glassmorphism:** The glass-card utility exists for selective use. Apply it only when it improves layering and preserves text contrast; do not make glass effects the default for cards or content sections.

## Shapes

The shape language is **Rounded (0.5rem)**, striking a balance between the seriousness of an NGO and the approachability of a community-focused organization.

- **Buttons:** Use `rounded-lg` (.5rem or .75rem) for a friendly, modern feel.
- **Cards:** Use `rounded-lg` (.5rem or .75rem) with overflow-hidden to clip imagery cleanly.
- **Impact Counters:** Circular or highly rounded containers to draw the eye to statistics.

## Components

- **Donate Button (दान करें):** The high-visibility primary action. Use the saffron primary-container token (#FF9933) with the paired on-primary-container text token (#693800) for legibility. Keep the action prominent without making it visually compete with every other element.
- **Pillar Cards:** Three-column cards representing the NGO's core missions. Each card includes a top-weighted authentic image, a Title in Indigo Blue, and a short bilingual description.
- **Impact Counters:** Large-scale numbers in Deep Green (#056e00) to represent transparency and results. Accompanied by a label in Indigo Blue.
- **Bilingual Toggle:** A clean, pill-shaped switch in the navigation bar allowing users to jump between Hindi and English seamlessly.
- **Social Proof / Testimonials:** Use a "Quote Card" style with a small circular avatar of the community member, using the Deep Green as a left-border accent to denote growth and positivity.
- **Input Fields:** Minimalist design with a Tertiary (#4b53bc) bottom border that transitions to a Saffron focus state.

## Visual hierarchy and content density

- Make the purpose of each page and the primary next action clear near the start of the page.
- Give headings, body copy, supporting labels, and calls to action distinct but consistent roles.
- Use whitespace to separate ideas and sections. Avoid adding cards or bordered containers when spacing and typography are sufficient.
- Keep dashboards, forms, initiative pages, and editorial sections proportionate to their actual information needs. Do not force every page into the same card grid.
- Prefer concise, scannable content. Preserve important context and do not hide essential information behind decorative interactions.

## Responsive behaviour

- Treat the mobile layout as a first-class experience, not a compressed desktop layout.
- Use the existing Tailwind breakpoints and project spacing tokens unless there is a documented reason to extend them.
- Check intermediate widths as well as common mobile, tablet, and desktop sizes.
- Ensure navigation, forms, buttons, images, cards, and bilingual text reflow without overlap, clipping, or horizontal scrolling.
- Keep touch controls comfortably usable and preserve clear focus indicators for keyboard users.

## Interaction and accessibility

- Provide visible hover, focus-visible, active, and disabled states for interactive controls.
- For asynchronous or form interactions, provide appropriate loading, validation, success, empty, and error feedback.
- Use semantic elements for their intended purpose; do not use clickable non-interactive containers when a link or button is appropriate.
- Ensure controls have accessible names, form fields have labels, images have meaningful alternative text when informative, and keyboard users can complete essential tasks.
- Check contrast for the real text and control combinations used. Do not infer WCAG compliance from the palette alone.
- Respect prefers-reduced-motion; animation should communicate state or provide useful feedback, not decorate every interaction.

## Imagery, bilingual content, and trust

- Prefer authentic, relevant photography of the organisation's people and work when approved assets are available. Do not substitute generic stock or AI-generated imagery for real impact evidence.
- Preserve the organisation's identity and the meaning of its Hindi and English content. Avoid awkward truncation or layout assumptions that work only for Latin text.
- Allow Devanagari text sufficient line-height and vertical room for matras; verify actual Hindi content in the rendered layout.
- Use only verified organisational statistics, programme details, testimonials, endorsements, and donation/payment claims. Do not create plausible-looking placeholder claims.
- Optimise image dimensions and formats for their display size, provide useful alternative text, and avoid layout shifts while media loads.

## Design token maintenance

- Keep the design tokens documented here aligned with the active values in src/styles/global.css.
- When a token changes, update both the implementation and this document in the same change.
- Prefer the existing Poppins display and Inter interface/body type roles. Introduce another typeface only when there is a clear, documented need.
- Use the existing 8px spacing rhythm as the default, while allowing content-driven exceptions where a strict multiple would harm layout or readability.

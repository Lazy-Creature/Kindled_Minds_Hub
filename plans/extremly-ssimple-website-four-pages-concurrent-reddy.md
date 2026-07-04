# Plan: Kindled Minds Lab — Simple 4-Page Website

## Context
Build a clean, simple educational website for "Kindled Minds Lab" using React with plain CSS (no Tailwind). The user wants a minimal structure: four pages, no enrollment/inquiry sections, no buttons anywhere, and a simple footer with no hyperlinks.

## File Structure

```
src/
  app/
    App.tsx                          ← router state, renders Navbar + page + Footer
    pages/
      Home.tsx
      Home.css
      Fee.tsx
      Fee.css
      Contact.tsx
      Contact.css
      CourseDetail.tsx
      CourseDetail.css
    components/
      Navbar.tsx
      Navbar.css
      Footer.tsx
      Footer.css
```

## Routing
Use simple React `useState` for active page — no react-router needed for 4 pages. Navbar nav links set the active page string (`'home' | 'fee' | 'contact' | 'course'`). App.tsx conditionally renders the correct page component.

## Pages

### Home
- Hero section: tagline + short description about Kindled Minds Lab (learning/enrichment center)
- 2–3 highlights/feature cards (e.g., small class sizes, expert tutors, flexible schedules)
- Brief "About" paragraph
- Nav link to Course Detail via text link (anchor-style `<span>` or `<a>` with `onClick`)

### Fee
- Simple table or card list showing course fees/pricing tiers
- Notes about payment terms if relevant
- No buttons, no enrollment CTA

### Contact
- Contact info: address, phone, email displayed as plain text
- Simple contact form (name, email, message fields) — form only, no submit button per "no buttons" rule → use a plain `<input type="submit">` styled as a link, OR omit the submit and just show the info. Since user said no buttons, I'll just show contact details (address, phone, email, hours) without a form.

### Course Detail
- List of courses offered with name, description, duration, level
- Presented as cards or a simple list
- No enrollment link/button

## Components

### Navbar
- Logo/brand name "Kindled Minds Lab" on left
- Nav links on right: Home | Courses | Fee | Contact
- Active page highlighted with underline or color
- Sticky top, simple border-bottom
- No buttons

### Footer
- Single row: © 2024 Kindled Minds Lab. All rights reserved.
- Maybe one line of plain text address/tagline
- No hyperlinks, no columns

## Styling Approach
- Plain CSS files per component/page
- Color palette: warm amber/gold (#F5A623) as accent, deep navy (#1a2e4a) for headings, white/off-white backgrounds
- Google Fonts: "Nunito" for body, "Playfair Display" for headings (added to `src/styles/fonts.css`)
- Responsive with simple media queries
- No Tailwind utility classes used in JSX (existing `theme.css` token structure preserved but not used in new components)

## Critical Files to Modify
- `src/app/App.tsx` — full replacement with router state + layout
- `src/styles/fonts.css` — add Google Fonts import
- All new files listed in the structure above

## Verification
- All 4 nav links render correct page
- No `<button>` elements anywhere in JSX
- No Tailwind class names in new component JSX
- Footer has no `<a>` tags
- CSS files co-located with each page/component

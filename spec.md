# Fixentra Solutions

## Current State
New project. No existing pages or backend logic.

## Requested Changes (Diff)

### Add
- Single-page React website with smooth-scroll sections: Nav, Hero, Products, About, Why Choose Us, Contact, Footer
- Sticky navigation bar with logo, nav links, and "Get a Quote" CTA
- Hero section with animated text entrance and gradient industrial background
- Products section with 6 product cards (icon, name, description, hover effect) in a responsive grid
- About section with two-column layout, "We Serve" list, and company description
- Why Choose Us section with 6 feature cards in a grid
- Contact section with contact details, WhatsApp button, and enquiry form (Name, Company, Phone, Product Interest, Message)
- Footer with copyright, tagline, and nav links
- Contact form submissions stored in backend (Name, Company, Phone, Product Interest, Message, timestamp)
- Backend canister to store and retrieve contact/enquiry form submissions

### Modify
- None

### Remove
- None

## Implementation Plan
1. Generate Motoko backend with a `submitEnquiry` update call and `getEnquiries` query for storing contact form data
2. Build full single-page React frontend:
   - Sticky nav with scroll-based shadow/blur
   - Hero with CSS gradient background, bolt/gear SVG pattern overlay, animated entrance
   - Products grid (6 cards with SVG icons)
   - About two-column layout with stats and "We Serve" list
   - Why Choose Us grid (6 feature cards)
   - Contact section with info, WhatsApp link, and form wired to backend
   - Footer
3. Apply scroll-triggered fade-in/slide-up animations using IntersectionObserver
4. Ensure fully responsive layout (mobile, tablet, desktop)
5. Use only CSS gradients and inline SVGs — no external image dependencies

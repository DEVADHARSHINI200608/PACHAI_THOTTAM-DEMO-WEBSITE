# Pachai Thottam Nursery — Website Requirements Document

## 1. Project Overview
| Field | Detail |
|---|---|
| Project type | Advertising / brochure website (no e-commerce, no cart) |
| Business | Local plant nursery, Chennai |
| Primary goal | Drive phone calls, WhatsApp messages, and in-person visits |
| Tech stack | React (single component), custom CSS (no framework), Lucide icons |
| Out of scope | Payment gateway, cart, checkout, user accounts, order tracking |

## 2. Objectives
1. Present the nursery's plant categories and brand story clearly.
2. Make contacting the nursery effortless — phone, WhatsApp, email, and an enquiry form, all above the fold or one scroll away.
3. Build trust through process transparency ("how we care") and testimonials.
4. Give the page a distinct, memorable visual identity using restrained 3D interaction, not a generic template.

## 3. Target Audience
- Chennai residents furnishing a new home with indoor plants.
- Apartment / terrace gardeners looking for saplings and soil.
- Small businesses or housing associations needing landscaping quotes.

## 4. Functional Requirements
| # | Requirement | Priority |
|---|---|---|
| FR1 | Sticky navigation with anchor links to all sections | Must |
| FR2 | Hero section with headline, sub-copy, and two primary CTAs (Call, WhatsApp) | Must |
| FR3 | Plant category grid (Indoor, Flowering, Saplings, Landscaping) | Must |
| FR4 | Interactive rotating display of featured plants | Should |
| FR5 | "How We Care" 4-step process explainer | Should |
| FR6 | Customer testimonials | Should |
| FR7 | Contact section with address, phone, WhatsApp, email, hours, and an enquiry form | Must |
| FR8 | Enquiry form captures name, phone, message and shows a confirmation state (no backend wired yet) | Must |
| FR9 | Mobile navigation (hamburger menu) | Must |
| FR10 | No cart, no pricing/checkout flow anywhere on the page | Must |

## 5. Non-Functional Requirements
- **Responsive**: usable from 360px mobile widths up to desktop.
- **Accessibility**: visible focus states on inputs/buttons, `aria-label`s on icon-only buttons, `prefers-reduced-motion` respected for the 3D effects.
- **Performance**: pure CSS 3D transforms (no heavy 3D library), so the page stays lightweight.
- **Maintainability**: content (categories, testimonials, process steps, carousel items) lives in small data arrays at the top of the file for easy editing.

## 6. Information Architecture
```
Home (hero)
 ├─ Plants (category grid)
 ├─ Featured display rack
 ├─ How We Care (process)
 ├─ Reviews (testimonials)
 └─ Contact (info + enquiry form)
Footer (quick links, copyright)
```

## 7. Visual Direction
- **Palette**: moss green, fern green, terracotta clay, warm sand, sunlit gold — drawn from soil, pots, and foliage rather than a generic tech palette.
- **Type**: Fraunces (display, botanical-catalog character) paired with Manrope (body, clean and legible).
- **Signature interaction**: a 3D rotating "display rack" of plant pots — a direct nod to how customers browse a physical nursery — built with CSS `perspective` and `rotateY`/`translateZ`, controlled by arrow buttons.
- **Supporting 3D touches**: cursor-tilt product cards on the category grid, and a parallax layered pot illustration in the hero. Motion is deliberately limited to these two moments to avoid feeling busy.

## 8. Content Requirements
- Business name, tagline, and short story (years in business, location).
- Four plant categories with one-line descriptions.
- Four-step care process.
- Three customer testimonials (name + area + quote).
- Full contact block: address, phone, WhatsApp number, email, hours, delivery note, replacement guarantee.

## 9. Assumptions
- Real photography is not yet available — the delivered build uses icon-based illustration and CSS-drawn shapes instead of photos so the page renders reliably without external image hosting; swap in real plant photos when available.
- The enquiry form has no backend yet; it currently just confirms submission on the page. Wiring it to email/WhatsApp/CRM is a follow-up task.
- Phone numbers, address, and email in the build are placeholders and should be replaced with the real business details before launch.

## 10. Future Enhancements (not built now)
- Google Maps embed in the contact section.
- Real photo gallery / Instagram feed integration.
- Blog or plant-care tips section for SEO.
- Multi-language toggle (Tamil / English).

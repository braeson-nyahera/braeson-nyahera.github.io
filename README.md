# Braeson Nyahera — Data Systems Field Station

A static portfolio for a data engineer and scientist, with a visual language drawn
from vintage computing consoles, mission-control instruments, and pipeline graphs.


## Local preview

Run `npm start` (requires Python), then open http://localhost:8000.
No package installation or build step is required. The files can be served directly
by GitHub Pages or any static web host.

## Contents

- A working local pipeline demo: six sample orders pass through ingestion,
  validation, normalization/deduplication, and daily revenue aggregation.
- A project registry led by Kenya Retail Market Intelligence and Nairobi Air Quality
  Pipeline, followed by the SmartHealth and MindMate case studies.
- An introduction, tools linked to project evidence, Medium articles, and a contact form.
- Dark instrument and light paper themes, with the visitor's preference saved locally.
- Responsive navigation, keyboard focus, reduced-motion support, and a usable
  document when JavaScript is unavailable.

## Files

- `index.html`: portfolio content, metadata, and sample-pipeline interface.
- `styles.css`: shared visual tokens, layout, themes, and responsive behavior.
- `script.js`: navigation, theme switching, local pipeline, articles, and contact.
- `projects/*.html`: individual case studies.
- `projects/project-style.css`: case-study-specific layouts.
- `projects/screenshots/` and `my-image.jpg`: existing project images and portrait.

## Integrations

Google Fonts serves IBM Plex Sans and IBM Plex Mono, with local system fallbacks.
Medium articles load through RSS2JSON; if the feed is unavailable, visitors get a
link to the author's actual Medium profile. Feed markup is not inserted into the
page, and article links must use HTTPS on Medium.

The contact form retains the existing EmailJS public key, service, and template.
Delivery requires that service to remain configured and reachable. An email link
is always available. Browser verification uses stubbed delivery to avoid sending
real messages.

## Validation

`node --check script.js` checks JavaScript syntax. The redesign was also verified
in headless Chrome at 1440, 768, 375, and 320 pixels. The project registry and
case studies are checked for responsive layout, working local links, metadata,
keyboard navigation, and dark/paper theme support.

## Design review

The [editorial and design review](docs/design-review.md) records the articles
consulted, the patterns found in this portfolio, and the changes made. The site
uses direct project descriptions, source links, real screenshots, readable labels,
and technical notes instead of repeated marketing cards.

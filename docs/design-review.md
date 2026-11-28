# Portfolio editorial and design review

Reviewed 28 November 2026. Scope: the homepage and all four project pages.

## Research

- [SCALR: 20 Signs a Website Was Made by AI](https://scalr.sg/blog/20-signs-a-website-was-made-by-ai/)
  identifies repeated component patterns, vague copy, decorative badges, weak
  contrast, and indiscriminate animation. These are design criticisms, not a
  validated authorship test.
- [Oversight: How to Make AI-Generated Websites Look Less Generic](https://supply.madebyoversight.com/guides/ai-generated-websites-less-generic)
  recommends specific content, an intentional type hierarchy, meaningful imagery,
  and varying layout with the content's importance. Its recommendation to add
  texture conflicts with SCALR's criticism of generic grain: neither is a universal
  rule. This portfolio does not need a texture overlay.
- [Anthropic: Improving frontend design through Skills](https://claude.com/resources/articles/improving-frontend-design-through-skills)
  describes how unspecified design choices converge toward familiar defaults.
  Keep this portfolio's existing technical subject and restrained palette instead
  of swapping it for another fashionable template.
- [HTTP Archive: Web Almanac 2025, Generative AI](https://almanac.httparchive.org/en/2025/generative-ai#ai-colors)
  finds the popular purple-color claim is confounded by Tailwind adoption. Visual
  choices alone do not establish whether an individual website was made with AI.

## Findings and changes

| Observed in this portfolio | Revision |
| --- | --- |
| Repeated slogans about clarity, curiosity, intent, and systems | Describe the actual work, sources, and tools in ordinary language. |
| Operator ID, barcode, stamps, radar rings, and decorative unit labels | Keep the portrait and working pipeline; remove props that communicate no project information. |
| Dense grids of skills and equal-weight feature cards | Use capability rows linked to projects, technical notes, and a simple related-project list. |
| Long application case studies repeating features as modules and results | Consolidate duplicated claims; move real application screenshots near the top. |
| Very small secondary type, including pipeline labels | Increase label and body sizes, and allow the console and navigation to reflow earlier. |
| Hover treatments on noninteractive panels | Reserve interaction feedback for links, buttons, and controls. |
| Theatrical contact labels | Use familiar email and form language, including loading and success states. |
| Uniform headings that obscure project differences | Name the specific engineering issue in each data case study. |

## Constraints

Retain the dark/paper themes, project order, source links, existing contact
integration, honest article fallback, keyboard navigation, and reduced-motion
support. No invented results, endorsements, clients, experience, or backstory.
A useful pipeline diagram may contain boxes and arrows; they represent a process,
not interchangeable marketing features.

## Verification

All five pages were checked in headless Chrome at 320, 375, 768, and 1440 pixels
in both themes, with no horizontal overflow. Desktop and mobile screenshots were
reviewed. Keyboard menu behavior, the pipeline calculation and reduced-motion
replay, and contact-form success/error states passed; email delivery was mocked.
Local links and fragment targets, unique IDs, page landmarks, structured data,
JavaScript syntax, and whitespace checks passed. No uncaught JavaScript errors
were recorded.

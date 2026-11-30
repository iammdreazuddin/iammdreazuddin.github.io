# Portfolio design

- Brand: navy #0b1c2c and mint #90e6d1. Light canvas #f4f8f8, ink #142b3c and action teal #086653. Dark canvas #0d202e, ink #edf5f7 and action mint #90e6d1.
- Type: system UI sans-serif for display and copy, with weight and scale distinguishing the two. The headline ranges from 2.7 to 5.4 rem, section headings from 1.9 to 3.3 rem, and body copy starts at 1 rem.
- Layout: 72 rem content width, 1.25 rem minimum side gutters and 2.5–4.4 rem section padding. Case studies, skills and credentials reflow from one column to two at 44 rem.
- Components: bordered case cards with text-based workflow diagrams, pills for grouped skills and filters, a ruled career timeline, and solid or outlined buttons with 44 px minimum height.
- States: teal hover borders and a soft card shadow, boxed R monogram, underlined active nav, pressed filter styling, and a 3 px visible focus outline. Reduced motion suppresses transitions. The filter uses native buttons and a live result count, and all work remains visible without JavaScript.

Preview from the repository root with `python -m http.server 8000`, then open http://localhost:8000/. Deploy by merging the review branch into the current GitHub Pages publishing branch, `main`.

# Changelog

## [1] — 2026-04-20
**Request:** Complete Phase 0 of the AI concepts daily learning app (Daily Concept Card + Concept Library with browse/filter/search)
**Actions taken:**
- Created TypeScript types for Concept data model
- Created category taxonomy with 8 categories and color coding
- Authored 8 sample concepts (Transformer, Self-Attention, Tokenization, Pre-training, RLHF, Quantization, RAG, ReAct Agent) with full content
- Built utility functions for loading, filtering, and searching concepts
- Built daily-concept logic based on date math (no external dependencies)
- Created ConceptCard component with collapsible sections
- Created ConceptListItem for compact list display
- Created CategoryFilter horizontal chip bar
- Created SearchBar component
- Rewired tab navigation: Home → Today, Explore → Library
- Built Today screen showing daily concept card
- Built Library screen with search + category filter + FlatList
- Built concept detail screen at /concept/[id]
- Updated icon mappings for new tab icons
- Added `defaultOpen` prop to existing Collapsible component
- Removed unused starter code (hello-wave, explore tab)
**Files changed:**
- NEW: types/concept.ts — TypeScript interfaces
- NEW: constants/categories.ts — category metadata and colors
- NEW: data/concepts.json — 8 sample concepts
- NEW: utils/concepts.ts — data access utilities
- NEW: utils/daily.ts — day number calculation
- NEW: components/concept-card.tsx — full concept card
- NEW: components/concept-list-item.tsx — list row component
- NEW: components/category-filter.tsx — horizontal filter chips
- NEW: components/search-bar.tsx — search input
- NEW: hooks/use-daily-concept.ts — daily concept hook
- NEW: app/(tabs)/library.tsx — Library screen
- NEW: app/concept/[id].tsx — concept detail screen
- MODIFIED: app/(tabs)/_layout.tsx — renamed tabs, updated icons
- MODIFIED: app/(tabs)/index.tsx — rewritten as Today screen
- MODIFIED: app/_layout.tsx — registered concept/[id] route
- MODIFIED: components/ui/icon-symbol.tsx — added calendar, books, magnifyingglass icons
- MODIFIED: components/ui/collapsible.tsx — added defaultOpen prop
- DELETED: app/(tabs)/explore.tsx — replaced by library.tsx
- DELETED: components/hello-wave.tsx — unused
**Dependencies added:** None
**Result:** Success — TypeScript and ESLint pass clean
**Open issues:** None

## [2] — 2026-04-20
**Request:** Extend Phase 0 with much more detailed concept content — add math explanations, motivation, illustrating figures/tables per updated REQUIREMENTS.md
**Actions taken:**
- Added new fields to Concept type: motivation, math_explanation, figures (flow diagrams + tables)
- Created MathBlock component for rendering math notation in styled monospace text with Unicode symbols
- Created ConceptFigure component supporting two figure types: vertical flow diagrams and data tables
- Updated ConceptCard to include new sections: Motivation, Mathematical Details, Illustrations
- Added defaultOpen prop support (already existed) for Explanation section
- Rewrote all 8 concept entries with substantially expanded content:
  - Each concept now has ~3-5 paragraph plain-language explanations
  - Full mathematical formulations with step-by-step notation (Q/K/V attention, BPE algorithm, scaling laws, RLHF loss functions, quantization formulas, RAG retrieval math, ReAct formulation)
  - Motivation section explaining why the technique was developed and what it replaced
  - 1-2 illustrating figures per concept (flow diagrams and/or data tables)
  - Expanded interview questions (3-4 per concept)
  - Additional source references
- Fixed TypeScript type error with ExternalLink href prop (typed routes cast)
**Files changed:**
- MODIFIED: types/concept.ts — added motivation, math_explanation, figures fields and figure type definitions
- NEW: components/math-block.tsx — monospace math notation renderer
- NEW: components/concept-figure.tsx — flow diagram and table renderers
- MODIFIED: components/concept-card.tsx — added Motivation, Math, Illustrations sections + Href type fix
- MODIFIED: data/concepts.json — complete rewrite with detailed content for all 8 concepts
**Dependencies added:** None
**Result:** Success — TypeScript, ESLint, and web export all pass clean
**Open issues:** None

## [3] — 2026-04-21
**Request:** Fix two Phase 0 issues: (1) math expressions not rendering as proper LaTeX (subscripts, superscripts, fractions show as plain text), (2) illustrations should use actual figures from original papers instead of text-only diagrams
**Actions taken:**
- Installed `react-native-webview` for rendering KaTeX math in an offline WebView
- Installed `katex` as devDependency for extracting KaTeX build files
- Created `scripts/bundle-katex.js` to extract KaTeX JS, CSS, and fonts (inlined as base64) into a single TypeScript module
- Generated `assets/katex/katex-template.ts` (1.7MB) with fully offline KaTeX bundle (no CDN needed)
- Created `utils/katex-html.ts` — HTML template generator that wraps content with KaTeX auto-render, handles section headers (`=== ... ===` → `<h3>`), supports light/dark mode
- Rewrote `components/math-block.tsx` — replaced plain monospace text renderer with WebView-based KaTeX renderer with auto-sizing
- Created `scripts/convert-math.js` — converted all 8 concepts' `math_explanation` from pseudo-LaTeX (Unicode symbols, plain text) to proper LaTeX notation with `$...$` inline and `$$...$$` display delimiters
- Added `ConceptFigureImage` type to `types/concept.ts` for image-based figures
- Downloaded 5 paper figures from educational sources (Jay Alammar's Illustrated Transformer, HuggingFace RLHF blog, AWS RAG documentation)
- Created `constants/figure-registry.ts` with static `require()` mapping for bundled figure images
- Updated `components/concept-figure.tsx` — added `ImageFigure` branch using `expo-image` with `contentFit="contain"` and white card wrapper for dark mode
- Created `scripts/add-figure-images.js` — added image figures to 4 concepts (Transformer, Self-Attention, RLHF, RAG)
**Files changed:**
- NEW: scripts/bundle-katex.js — KaTeX offline bundle generator
- NEW: scripts/convert-math.js — math_explanation LaTeX converter
- NEW: scripts/add-figure-images.js — image figure inserter
- NEW: assets/katex/katex-template.ts — KaTeX CSS+JS+fonts bundle (auto-generated)
- NEW: utils/katex-html.ts — HTML template for WebView math rendering
- NEW: constants/figure-registry.ts — static image asset registry
- NEW: assets/figures/transformer-architecture.png — Encoder-decoder stack (Jay Alammar)
- NEW: assets/figures/attention-matrix.png — Self-attention matrix computation (Jay Alammar)
- NEW: assets/figures/attention-multihead.png — Multi-head attention overview (Jay Alammar)
- NEW: assets/figures/rlhf-pipeline.png — RLHF fine-tuning loop (HuggingFace)
- NEW: assets/figures/rag-pipeline.jpg — RAG architecture diagram (AWS)
- MODIFIED: components/math-block.tsx — rewritten from plain text to WebView+KaTeX
- MODIFIED: components/concept-figure.tsx — added image figure type with expo-image
- MODIFIED: types/concept.ts — added ConceptFigureImage interface
- MODIFIED: data/concepts.json — all 8 math_explanations converted to LaTeX; 4 concepts gained image figures
- MODIFIED: package.json — added react-native-webview, katex (devDep)
**Dependencies added:** react-native-webview (runtime), katex (devDependency)
**Result:** Success — TypeScript, ESLint, and web export all pass clean
**Open issues:** 
- Requires development build (not Expo Go) due to react-native-webview native module
- 4 concepts (Tokenization, Pre-training, Quantization, ReAct) retain text-based diagrams only — no suitable standalone paper figures found for these
- WebView math rendering needs visual testing on actual device/simulator

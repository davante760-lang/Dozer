# Beyond the Résumé

Dave Alexander’s professional microsite. Beyond the Résumé is the main website in this repository.

## Run locally

Serve this directory with any static HTTP server, then open `/`. No build step or package installation is required. Relative links support domain-root and repository-subpath hosting.

## Pages

- `/`: four short experience chapters, one featured project, and the Professional DNA and Personal DNA speaking cues, ending with a blank button for the spoken close.
- `/sales-plan/`: the original December 1 Brian interview presentation, restored with its original design, content, twelve company profiles, sales goals, and supporting tools.
- `/field-to-brand/`: messaging and positioning work with Marketing and Product.
- `/trial-to-decision/`: an anonymized construction evaluation and commercial decision.
- `/prospecting-workflow/`: an interactive five-stage AI-assisted prospecting methodology.
- `/beyond/intangibles/`: a single-screen executive-interview speaking reference with Professional DNA and Personal DNA cues.
- `/beyond/i-believe/`: a single-screen “I believe” title with the same champagne lettering and gold glitter as the opening.

## Content and assets

The live-project screenshot was captured from https://why.netradyne.com/. The Geist font and visual identity are shared with Dave’s personal portfolio. Customer identities are anonymized. Messaging comparisons are illustrative, the evaluation framework is retrospective, and the prospecting example is hypothetical. The $250,000 construction figure is reported deal value; it is not described as ARR or realized customer savings.

## Accessibility and validation

The site uses semantic navigation, visible keyboard focus, and responsive layouts. Workflow tabs support arrow keys, Home, End, and Space; all stages remain readable without JavaScript. Reduced-motion preferences disable workflow transitions and stop the DNA animation. All four routes were checked on desktop and mobile, including navigation, direct refreshes, asset loading, and keyboard interactions.

## Previous links

The former `/beyond/` URLs redirect to the corresponding root pages and retain query strings and fragments. The original Dozer sales presentation is preserved in Git history.

## Interactive convergence

The homepage centerpiece is a four-chapter optical presentation: Applied Systems, Samsara, Netradyne, and Convergence. Three identical platinum and silver glass rings, with subtle champagne highlights, fade in at full size in their final overlapping positions around Dozer’s authentic logo. Authentic monochrome company symbols sit on separate layers, keeping the brand marks distinct from the optical surfaces. Supporting case studies remain intact; the homepage now gives a concise introduction and links to the detail. The legacy `/beyond/` route continues to redirect to this homepage.

`index.html` holds the semantic content, independent HTML image layers, and SVG intersection geometry. `convergence.css` provides the responsive layout and normalizes the raster asset to the shared coordinate plane. `convergence.js` uses locally vendored GSAP 3.14.2 (`assets/vendor/gsap.min.js`, original license notice retained) to animate the finite timeline. Ring, symbol, overlap, pulse, atmosphere, copy, and destination-logo layers remain separate.

### Optical assets and geometry

The unbranded Higgsfield ring in `assets/optical/master.png` is reused three times. The company symbols are independent SVG assets, so all three rings retain the same material and diameter. Source records and modifications are documented in `assets/optical/provenance.json` and `assets/optical/symbol-provenance.json`; the unused branded originals are retained in the local production archive.

On the shared 800 × 720 coordinate plane, each settled circle has radius 200. Their centers form an equilateral triangle with side length 230: Applied Systems at the top, Samsara at the lower left, and Netradyne at the lower right. Dozer sits at the triangle’s center. The master image’s measured center and radius are recorded in `assets/optical/geometry.json` and used for the CSS normalization. Each SVG clip circle follows the same position and scale as its corresponding raster ring. Nested two-circle clips define the pairwise highlights; three nested clips restrict the central illumination to the actual common intersection.

### Navigation and accessibility

The presentation occupies one viewport (with a minimum height for compact screens). An opening “The Intangibles” wordmark uses softly glimmering gold glitter and remains until “Begin” is pressed. Four chapter buttons, previous/next, “Skip to convergence,” arrow keys, and direct chapter links control the diagram. Scrolling and resizing never advance the story. Replay returns to the opening title, while the normal top link preserves the current story state. After convergence, clicking a company symbol or its label explores the corresponding talking points while retaining the completed geometry; chapter buttons return to the chronological states. Manual changes are announced to assistive technology, and inactive panels are hidden and inert.

On mobile, the diagram remains above a scrollable chapter panel; all talking points and case-study links remain accessible. “Read all chapters” provides a continuous text layout. Reduced-motion preferences use immediate settled states with no travel, stagger, or circumference pulse. If JavaScript or GSAP is unavailable, the completed illustration and all chapters remain readable.

### Optional film and performance

The previous Higgsfield film is a secondary, user-opened dialog. It is not a scroll-driven scene. The MP4 source is attached only after opening; playback uses native controls, and closing pauses the video. Without scripts, the same link opens the film directly. The published film is under `assets/convergence/source/`, with provenance in `film-provenance.json`. Unused frame sequences and other production sources remain in the local production archive.

The ring and symbol image layers use GPU-friendly HTML transforms and opacity. SVG clips track their mathematical geometry, while the brief circumference pulses animate stroke offsets. Diagram layout is refitted on resize without changing the selected chapter. There is no scroll-driven timeline or scroll-position locking. The opening uses fine gold glitter that gently drifts outward from the wordmark. Independently staggered 36–64 second paths and soft 3–8 second glimmers create continuous movement without bursts or streaks. A slower outer layer carries the glitter farther across the page while retaining the original fleck size and central field. Small radial-gradient halos soften the individual flecks; the title is fully opaque and rendered above the glitter, with no sparkle overlay on the letters. It stops when hidden and respects reduced motion. The opening glitter uses CSS animations within a local SVG, with no JavaScript frame loop. The presentation has no idle video decoding, canvas frame caches, or remote CDN dependencies.

### Validation

Reviewed all four chapters in the real in-app browser on desktop and mobile. Tested manual controls, native scrolling, reverse navigation, completed-diagram inspection, keyboard controls, reading mode, optional-film opening/closing, responsive layouts, and local reduced-motion/no-script fixtures. Local file references and JavaScript syntax were checked. No framework build, lint, or typecheck task is configured. Physical-device and hardware-specific 60fps benchmarking are not represented by the local viewport tests.

This version contains the reviewed optical presentation and Intangibles opening.

## Simplified homepage copy

Each company chapter contains one headline, its original supporting sentence, three concise speaking cues, and an optional evidence link. The homepage continues with one featured project and the Professional DNA and Personal DNA reference. The personal introduction, contact invitation, homepage closing quote, and footer were removed. The optional film remains a discreet link. Supporting case studies are unchanged and remain linked from the chapters and project.

## Intangibles speaking reference

`/beyond/intangibles/` remains available as a dedicated speaking-reference page. Its twelve cues, two headings, and closing statement are intentionally unexpanded. A balanced editorial grid keeps all content within a desktop viewport at common screen-sharing dimensions; narrower screens stack the columns naturally. CSS-only entrance animations respect reduced motion, and all content remains available without JavaScript. The original vector symbols are local SVG assets.

## Homepage intangibles section

The same twelve speaking cues are embedded after the featured project, at `/#intangibles`. The header link scrolls to this section. The dedicated `/beyond/intangibles/` page retains its existing closing statement. Homepage entrance animation starts when the section enters view and respects reduced motion.

The homepage ends with a visually blank, keyboard-accessible button labeled “Open I believe” for assistive technology. It opens `/beyond/i-believe/`, which displays only the title and a small return control. The speech is delivered verbally and is not included on the page. The return link leads back to `/#intangibles`. The shared gold glitter and page entrance respect reduced-motion preferences.

## Button-driven opening

The title screen and Venn diagram share the same homepage frame. The hidden diagram is inert until entered; keyboard focus moves into the presentation after the reveal. Deep chapter links bypass the opening. Reduced motion disables the shimmer and reveal movement. Without GSAP or JavaScript, the original completed diagram and all chapter text remain available. The homepage speaking-reference section and supporting links are unchanged.

The circle reveals change opacity only: each circle and symbol uses its final position and scale from the outset. Later chapters retain the visible circles while adding the next. Reverse navigation fades circles out without changing their size.

## Original Brian presentation

The `Sales plan` link in the homepage menu opens `/sales-plan/`. This is the original presentation from commit `bd69e481f20a85ba3f16c39087df03f213d9f443`, before Beyond the Résumé replaced the repository homepage. Its forty files were restored without content or styling changes. Relative assets, module imports, data requests, and hash navigation work within the new directory. The original standalone `preview.html` is also retained at `/sales-plan/preview.html`.

The restored presentation is self-contained and uses its own styles. Its historical plan date, assumptions, and research remain as originally presented. The current homepage and supporting portfolio pages continue at their existing routes.

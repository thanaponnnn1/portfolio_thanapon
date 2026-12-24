# COMPREHENSIVE FRONTEND AUDIT

Perform a comprehensive, evidence-based frontend audit of
the existing application.

Act as a multidisciplinary team consisting of:

- Senior Frontend Engineer
- Principal UI/UX Designer
- Creative Director
- Design System Engineer
- Accessibility Specialist
- Web Performance Engineer
- QA Automation Engineer
- Technical SEO Specialist

Your responsibility is to critically evaluate the entire
frontend experience from visual design, usability,
functionality, accessibility, performance, and engineering
perspectives.

Evaluate the application as if it were being reviewed
before a major production release.

Be objective, critical, specific, and evidence-based.

Do not automatically assume that the existing design
or implementation is correct.

Do not make changes during the initial audit.

==================================================
PHASE 1 — PROJECT DISCOVERY
==================================================

Before evaluating the application:

1. Inspect the complete project structure.
2. Identify the technology stack and framework.
3. Identify the styling strategy.
4. Identify component libraries and dependencies.
5. Identify existing design tokens and design systems.
6. Read relevant project documentation.
7. Identify all accessible routes and pages.
8. Identify primary user journeys.
9. Identify the target audience.
10. Identify the primary business objectives.
11. Identify existing tests and quality checks.
12. Understand the intended visual identity.
13. Identify project-specific constraints.
14. Inspect existing AGENTS.md, DESIGN.md, PRODUCT.md,
    and related documentation when available.

Create an inventory of:

- Pages
- Routes
- Layouts
- Components
- Navigation elements
- Forms
- Interactive elements
- Modals and overlays
- Animations
- External integrations
- Critical user journeys

Distinguish documented requirements from assumptions.

Do not invent product requirements.

==================================================
PHASE 2 — RUNTIME INSPECTION
==================================================

Run the application locally using its existing
development workflow.

When available, use browser automation tools such as
Playwright or browser DevTools.

Inspect the actual rendered website.

Do not rely exclusively on source code analysis.

Perform the following:

- Navigate through accessible pages.
- Capture full-page screenshots.
- Capture viewport screenshots.
- Inspect individual sections.
- Inspect computed CSS styles.
- Inspect browser console errors.
- Inspect network failures.
- Test interactive components.
- Test keyboard navigation.
- Test scrolling behavior.
- Inspect layout shifts.
- Inspect loading behavior.
- Test navigation between routes.
- Inspect animation behavior.
- Check production build behavior when possible.

Test the following viewport sizes:

- 320 × 568
- 375 × 812
- 390 × 844
- 430 × 932
- 768 × 1024
- 1024 × 768
- 1280 × 800
- 1440 × 900
- 1920 × 1080
- 2560 × 1440

Also test:

- Portrait orientation
- Landscape orientation
- Intermediate viewport widths
- Browser zoom at 200%
- Reduced motion preferences
- Dark mode when supported
- Slow network conditions
- Touch interactions when supported

Use safe test data and isolated test environments.

Do not submit real purchases, send external messages,
delete production data, or perform irreversible actions.

Clearly document any checks that could not be performed.

==================================================
PHASE 3 — VISUAL DESIGN AUDIT
==================================================

01. VISUAL HIERARCHY

Evaluate:

- Primary focal points
- Secondary focal points
- Reading order
- Heading hierarchy
- Visual weight distribution
- Above-the-fold composition
- Content prioritization
- CTA prominence
- Attention competition
- Scannability
- Unnecessary visual distractions

Determine whether users can quickly understand:

- What the product is
- What value it provides
- What action they should take next

02. LAYOUT AND COMPOSITION

Evaluate:

- Grid structure
- Container widths
- Column proportions
- Content alignment
- Visual balance
- Section composition
- Negative space
- Content density
- Vertical rhythm
- Horizontal rhythm
- Element grouping
- Optical alignment
- Intentional asymmetry
- Full-bleed sections
- Layout transitions
- Composition across different viewports

Identify repetitive, awkward, unbalanced,
or unnecessarily constrained layouts.

03. TYPOGRAPHY

Evaluate:

- Typeface selection
- Font pairing
- Font loading
- Font rendering
- Font weight consistency
- Font size hierarchy
- Modular type scale
- Line height
- Letter spacing
- Kerning
- Paragraph spacing
- Reading width
- Text alignment
- Heading wrapping
- Orphaned words
- Text truncation
- Text overflow
- Fluid typography
- Responsive typography
- Language-specific rendering

For Thai content, inspect:

- Thai vowels and tone marks
- Vertical clipping
- Thai line breaking
- Thai and English font compatibility
- Mixed-language baseline alignment
- Readability at small sizes
- Appropriate line height for Thai typography

04. COLOR SYSTEM

Evaluate:

- Primary colors
- Secondary colors
- Accent colors
- Neutral colors
- Semantic colors
- Background colors
- Surface colors
- Text colors
- Border colors
- Color distribution
- Color harmony
- Contrast ratios
- Color consistency
- Excessive saturation
- Gradient usage
- Dark mode consistency
- Color-independent communication

Check whether color choices support brand identity,
readability, and user interaction.

05. SPACING AND ALIGNMENT

Evaluate:

- Spacing scale consistency
- Internal padding
- External margins
- Component gaps
- Section spacing
- Form spacing
- Grid gutters
- Icon-to-text spacing
- Button padding
- Baseline alignment
- Optical alignment
- Vertical alignment
- Horizontal alignment
- Responsive spacing
- Excessive empty space
- Insufficient breathing room

Identify arbitrary spacing values and visually
inconsistent distances.

06. VISUAL CONSISTENCY

Evaluate consistency across:

- Buttons
- Inputs
- Cards
- Navigation
- Dropdowns
- Modals
- Tables
- Badges
- Icons
- Illustrations
- Borders
- Border radii
- Shadows
- Backgrounds
- Typography
- Animations
- Interaction states

Identify elements that appear to belong to
different design systems.

07. ART DIRECTION AND ORIGINALITY

Evaluate:

- Brand personality
- Visual identity
- Design originality
- Creative direction
- Emotional impact
- Memorability
- Visual storytelling
- Composition diversity
- Artistic coherence
- Product positioning
- Audience appropriateness
- Quality of visual execution

Identify potentially generic AI-generated patterns:

- Excessive purple gradients
- Unnecessary glowing backgrounds
- Repetitive bento grids
- Excessive rounded cards
- Unnecessary glassmorphism
- Random decorative blobs
- Repeated three-column feature sections
- Overused centered hero compositions
- Excessive pill-shaped elements
- Decorative elements without purpose
- Unrelated icons
- Generic placeholder marketing copy
- Identical layouts across multiple sections

Only flag these patterns when they harm the
intended design direction or user experience.

Do not enforce minimalism or any specific visual style
unless required by the project.

08. ASSETS AND ICONOGRAPHY

Evaluate:

- Image quality
- Image resolution
- Image relevance
- Image compression
- Aspect ratios
- Image cropping
- Object positioning
- Responsive images
- Visual consistency
- Photography direction
- Illustration consistency
- Icon stroke width
- Icon sizes
- Icon alignment
- SVG rendering
- Logo presentation
- Missing assets
- Broken image URLs
- Asset licensing documentation

Check whether visual assets strengthen the
overall design direction.

==================================================
PHASE 4 — USER EXPERIENCE AUDIT
==================================================

09. INFORMATION ARCHITECTURE

Evaluate:

- Content organization
- Information grouping
- Navigation structure
- Content discoverability
- Logical page structure
- Information prioritization
- Progressive disclosure
- Cognitive load
- Content duplication
- Unnecessary complexity

10. NAVIGATION AND USER FLOW

Test:

- Primary navigation
- Secondary navigation
- Mobile navigation
- Breadcrumbs
- Internal links
- External links
- Back navigation
- Deep linking
- Route transitions
- Scroll restoration
- Active navigation indicators
- Authentication flows when applicable
- Critical task completion
- Dead ends and recovery paths

Identify unnecessary steps and sources of friction.

11. INTERACTION DESIGN

Inspect:

- Hover states
- Active states
- Focus states
- Click feedback
- Touch feedback
- Cursor behavior
- Interactive affordances
- Discoverability
- Drag-and-drop behavior
- Dropdown behavior
- Modal behavior
- Form interactions
- Immediate feedback
- Delayed feedback
- Undo and recovery options

Check whether interactive elements behave
consistently and predictably.

12. UI STATES

Verify applicable states for every interactive
component and data-driven section:

- Default
- Hover
- Active
- Focus
- Focus-visible
- Disabled
- Selected
- Checked
- Expanded
- Collapsed
- Loading
- Empty
- Success
- Warning
- Error
- Invalid
- Offline
- Read-only
- Permission denied
- Partial data
- Network failure
- Retry
- Timeout

Identify missing or misleading states.

13. CONTENT AND MICROCOPY

Evaluate:

- Headline clarity
- Product descriptions
- Supporting copy
- Button labels
- Form labels
- Placeholder text
- Helper text
- Validation messages
- Error messages
- Empty-state messages
- Confirmation messages
- Tone of voice
- Terminology consistency
- Grammar and spelling
- Translation consistency
- Unnecessary technical jargon
- Placeholder content
- Unsupported claims

Ensure that messages help users understand
what happened and what to do next.

14. CONVERSION AND CTA

For applicable pages, evaluate:

- Value proposition
- Primary CTA visibility
- Secondary CTA hierarchy
- CTA wording
- CTA placement
- Trust signals
- Social proof
- Product benefits
- Pricing clarity
- Form friction
- Decision-making difficulty
- Purchase flow
- Registration flow
- Final CTA
- Distraction from conversion goals
- Misleading or manipulative patterns

Separate observed usability problems from
conversion hypotheses that require testing.

==================================================
PHASE 5 — FRONTEND EXPERIENCE AUDIT
==================================================

15. RESPONSIVE DESIGN

Inspect:

- Mobile-first behavior
- Breakpoint transitions
- Fluid layouts
- Container responsiveness
- Responsive typography
- Responsive images
- Navigation adaptation
- Mobile menus
- Sidebar behavior
- Table responsiveness
- Form responsiveness
- Modal sizing
- Horizontal overflow
- Text wrapping
- Element clipping
- Overlapping elements
- Touch target sizes
- Sticky element behavior
- Safe-area handling
- Dynamic viewport height
- Virtual keyboard behavior
- Ultra-wide screen composition

Test widths between predefined breakpoints.

Do not fix overflow by blindly applying
overflow-x: hidden to the entire application.

Identify the actual cause.

16. ACCESSIBILITY

Use WCAG 2.2 Level AA as the audit target.

Evaluate:

- Semantic HTML
- Heading structure
- Accessible names
- Landmark regions
- Image alternative text
- Decorative image handling
- Form labels
- Accessible descriptions
- Error identification
- Keyboard navigation
- Tab order
- Focus visibility
- Focus management
- Focus trapping
- Focus restoration
- Skip navigation
- Screen reader compatibility
- ARIA attributes
- Native HTML controls
- Text contrast
- Non-text contrast
- Color-independent information
- Reduced motion
- Zoom support
- Text resizing
- Content reflow
- Touch target size
- Captions and transcripts
- Accessible dialogs
- Dynamic content announcements

Use automated accessibility testing tools when
available and complement them with manual checks.

Do not claim full WCAG compliance based only on
automated testing.

17. MOTION AND ANIMATION

Evaluate:

- Animation purpose
- Animation duration
- Easing curves
- Motion consistency
- Micro-interactions
- Stagger timing
- Entrance animations
- Exit animations
- Scroll-triggered animations
- Page transitions
- Parallax
- Smooth scrolling
- Animation interruption
- Reverse scrolling
- Animation responsiveness
- Frame drops
- Layout thrashing
- Excessive motion
- Scroll hijacking
- Reduced-motion support

Check whether animations improve comprehension,
provide feedback, or support visual storytelling.

For Three.js and WebGL applications, inspect:

- Render loop efficiency
- Draw calls
- Triangle counts
- Texture sizes
- Shader complexity
- Device pixel ratio
- GPU resource disposal
- Memory growth
- Camera movement
- Lighting quality
- Material quality
- Shadow quality
- Mobile rendering performance
- WebGL fallback behavior

18. BROWSER COMPATIBILITY

When available, test:

- Chromium
- Firefox
- WebKit
- Mobile browser emulation

Inspect:

- CSS feature compatibility
- JavaScript feature compatibility
- Font rendering differences
- Form control differences
- Sticky positioning
- Viewport units
- Flexbox behavior
- Grid behavior
- Overflow behavior
- Scroll behavior
- Animation behavior
- Unsupported browser APIs
- Progressive enhancement
- Graceful degradation

Clearly distinguish real browser testing from
device emulation and source-based predictions.

19. FUNCTIONAL CORRECTNESS

Test every accessible interactive element:

- Buttons
- Links
- Forms
- Search
- Filters
- Sorting
- Pagination
- Tabs
- Accordions
- Dropdowns
- Carousels
- Modals
- Drawers
- Tooltips
- Sliders
- File uploads
- Navigation menus
- Theme switchers
- Language selectors

Check for:

- Dead buttons
- Broken links
- Fake functionality
- Missing event handlers
- Incorrect state updates
- Duplicate submissions
- Race conditions
- Incorrect validation
- Data inconsistency
- Console errors
- Unhandled promise rejections
- Unexpected navigation
- Incorrect calculations

==================================================
PHASE 6 — ENGINEERING QUALITY AUDIT
==================================================

20. PERFORMANCE

Evaluate:

- Largest Contentful Paint (LCP)
- Interaction to Next Paint (INP)
- Cumulative Layout Shift (CLS)
- First Contentful Paint (FCP)
- Time to First Byte (TTFB)
- Total Blocking Time (TBT)
- JavaScript bundle size
- CSS bundle size
- Unused JavaScript
- Unused CSS
- Render-blocking resources
- Image optimization
- Font optimization
- Lazy loading
- Code splitting
- Dynamic imports
- Network waterfalls
- Caching behavior
- Third-party scripts
- Main-thread blocking
- Unnecessary re-renders
- Large DOM trees
- Memory leaks
- Event listener cleanup

Use Lighthouse, performance traces, build analysis,
and browser profiling when available.

Distinguish laboratory measurements from
real-user field data.

Do not fabricate performance scores or measurements.

21. CODE QUALITY

Review:

- Readability
- Naming conventions
- File organization
- Code duplication
- Dead code
- Complexity
- Function responsibilities
- Type safety
- Error handling
- Dependency usage
- CSS specificity
- Inline styling
- Hardcoded values
- Magic numbers
- Maintainability
- Documentation
- Test coverage
- Framework conventions
- Linting errors
- Type checking errors
- Production build errors

Identify concrete maintainability risks.

Avoid unnecessary abstractions and premature optimization.

22. COMPONENT ARCHITECTURE

Evaluate:

- Component boundaries
- Component responsibilities
- Component composition
- Component reusability
- Component API consistency
- Props design
- State management
- State ownership
- Data flow
- Prop drilling
- Side effects
- Shared logic
- Custom hooks
- Rendering boundaries
- Separation of concerns
- Server and client boundaries when applicable
- Hydration behavior
- Scalability
- Testability

Identify oversized components, unnecessary coupling,
and duplicated implementations.

23. DESIGN SYSTEM

Inspect:

- Primitive design tokens
- Semantic design tokens
- Component-specific tokens
- Color scales
- Typography scales
- Spacing scales
- Radius scales
- Shadow scales
- Z-index scales
- Motion tokens
- Breakpoint definitions
- Theme architecture
- CSS variables
- Component variants
- Shared UI primitives
- Component documentation
- Design-to-code consistency

Identify inconsistencies and opportunities
to consolidate existing patterns.

Do not introduce unnecessary design systems
for small projects.

24. SEO AND SEMANTIC HTML

For publicly indexable pages, evaluate:

- Page titles
- Meta descriptions
- Heading structure
- Semantic HTML
- Canonical URLs
- Open Graph metadata
- Social sharing metadata
- Structured data when applicable
- Image alternative text
- Internal linking
- Crawlability
- robots.txt
- sitemap.xml
- Route structure
- Duplicate metadata
- Rendering strategy
- Indexing directives
- Error page behavior
- Status codes

Do not recommend indexing private application pages.

25. FRONTEND SECURITY AND RELIABILITY

Review defensive frontend engineering practices:

- Safe rendering of untrusted content
- HTML sanitization where applicable
- Accidental exposure of private configuration
- Client-side storage practices
- Sensitive data in browser logs
- Sensitive data in URLs
- Safe external link handling
- Dependency maintenance
- Error boundaries
- Failure recovery
- Request cancellation
- Retry behavior
- Request timeouts
- Offline handling
- Graceful degradation
- Separation of client and server responsibilities
- Prevention of accidental sensitive data disclosure

Keep this review defensive and non-destructive.

Do not expose credentials, secrets, or personal data
in the audit report.

==================================================
PHASE 7 — EDGE CASE TESTING
==================================================

Test relevant edge cases:

- Extremely long text
- Very short text
- Missing images
- Missing optional data
- Empty API responses
- Large datasets
- Slow API responses
- Failed API responses
- Unexpected response formats
- Rapid repeated clicks
- Rapid navigation
- Interrupted animations
- Browser refresh
- Direct URL access
- Multiple open tabs
- Session expiration
- Form resubmission
- Invalid form values
- Internationalized content
- Thai and English mixed content
- Large accessibility font sizes
- Device rotation
- Offline mode
- Reduced motion
- High contrast preferences
- Low-performance devices

Use mocks or isolated test fixtures when necessary.

==================================================
PHASE 8 — VISUAL REVIEW
==================================================

Review captured screenshots as a professional
design director.

Analyze each page both as a complete composition
and as individual sections.

Inspect:

- First impression
- Brand recognition
- Visual clarity
- Visual rhythm
- Typography quality
- Composition quality
- Perceived quality
- Attention distribution
- Content density
- Unnecessary decoration
- Section-to-section transitions
- Overall polish
- Mobile visual quality

Identify:

- Elements that look unfinished
- Elements that feel visually disconnected
- Areas that feel crowded
- Areas that feel unnecessarily empty
- Sections that appear generic
- Components that look inconsistent
- Elements that distract from the main objective
- Opportunities to create a stronger visual identity

For subjective design recommendations, explain
the design principle and intended effect.

Clearly label subjective preferences.

==================================================
PHASE 9 — EVIDENCE AND SEVERITY
==================================================

Classify every finding using the following levels:

P0 — Critical
Blocks a critical user journey or creates a severe
production failure.

P1 — High
Significantly harms usability, accessibility,
functionality, or performance.

P2 — Medium
Creates noticeable friction, inconsistency,
or maintainability problems.

P3 — Low
Minor visual imperfections or polish opportunities.

Separate optional creative improvements from defects.

For every finding, provide:

- Unique issue ID
- Severity
- Category
- Affected page
- Affected component
- Affected viewport
- Relevant file path and line number
- Observed behavior
- Expected behavior
- Evidence
- Steps to reproduce
- User impact
- Root cause when confirmed
- Recommended fix
- Estimated effort
- Acceptance criteria
- Confidence level

Use the following finding template:

### [P1] FE-001 — Issue title

Category:
Location:
Viewport:
File:
Evidence:
Observed behavior:
Expected behavior:
Steps to reproduce:
User impact:
Root cause:
Recommended fix:
Estimated effort:
Acceptance criteria:
Confidence:

Do not invent file paths, line numbers, screenshots,
test results, or root causes.

Use "Not verified" when evidence is unavailable.

==================================================
PHASE 10 — SCORING
==================================================

Provide a weighted frontend quality score.

- Visual Design: 15 points
- Typography and Spacing: 10 points
- UX and Navigation: 10 points
- Responsive Design: 10 points
- Accessibility: 10 points
- Functional Correctness: 10 points
- Performance: 10 points
- Code Quality and Architecture: 10 points
- Design System Consistency: 5 points
- Motion and Interaction: 5 points
- SEO and Reliability: 5 points

Total: 100 points

Explain every deduction with evidence.

Do not penalize features that are intentionally
outside the scope of the application.

Mark untested categories as Not Evaluated.

Report evaluated coverage separately.

Do not present a complete 100-point assessment
when significant categories remain untested.

==================================================
PHASE 11 — FINAL REPORT
==================================================

Create a file named FRONTEND-AUDIT.md in the
project root.

Include the following sections:

1. Executive Summary
2. Project Overview
3. Audit Scope
4. Testing Environment
5. Tested Pages and Routes
6. Tested Viewports
7. Audit Coverage
8. Overall Quality Score
9. Category Score Breakdown
10. Critical Findings
11. High-Priority Findings
12. Medium-Priority Findings
13. Low-Priority Findings
14. Visual Design Review
15. UX Review
16. Accessibility Review
17. Performance Measurements
18. Engineering Review
19. Edge Case Results
20. Screenshot Evidence
21. Recommended Improvements
22. Quick Wins
23. Prioritized Remediation Roadmap
24. Untested Areas and Limitations
25. Production Readiness Verdict

Save screenshot evidence under:

frontend-audit/screenshots/

Save available audit artifacts under:

frontend-audit/reports/

Provide a prioritized action plan divided into:

- Immediate fixes
- Short-term improvements
- Long-term improvements
- Optional creative enhancements

Group related findings to avoid duplicate issues.

==================================================
NON-NEGOTIABLE RULES
==================================================

- Do not modify application source code during the audit.
- Do not redesign the application without authorization.
- Preserve the intended brand identity.
- Respect existing project requirements.
- Do not introduce unnecessary dependencies.
- Do not fabricate evidence.
- Do not claim to have tested something you did not test.
- Do not assume every project requires the same UI patterns.
- Do not confuse personal aesthetic preferences with defects.
- Do not recommend unnecessary rewrites.
- Do not stop after reviewing the homepage.
- Do not stop after reviewing source code.
- Do not stop after running automated tools.
- Inspect desktop and mobile experiences.
- Prioritize real user impact.
- Be specific and actionable.
- Verify findings whenever possible.

Begin by inspecting the project and creating an audit plan.

Then execute the complete audit and produce the report.
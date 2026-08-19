
# DECISIONS

## 1. Why this approach over the obvious alternative?

I chose to build the project as a responsive React + TypeScript + Vite home page rather than using a purely static HTML/CSS implementation. The goal was to create a premium spacecraft product experience that feels like a shipped product rather than a basic landing-page template.

The design is centered around a strong hero section with the spacecraft positioned on the right, while the left side provides clear value-focused messaging and calls to action. I also structured the interface into reusable components so that the navigation, hero, product presentation, statistics, and other sections could be developed and adjusted independently.

I considered a simpler static implementation, but the component-based approach made it easier to handle responsive layouts, reusable UI elements, and the required interaction/motion while keeping the code organized.

## 2. One trade-off made under the time limit

I prioritized visual quality and the core user experience over adding a large number of sections or animations. The main focus was the first impression: a strong spacecraft visual, clear typography, CTA hierarchy, realistic space background, blue engine glow, product-focused content, and restrained motion.

I deliberately avoided excessive animations, fabricated testimonials, fake customer numbers, and unnecessary logos. This keeps the page credible and aligned with the assessment's emphasis on honest product presentation.

With a full week, I would further test more screen sizes, improve accessibility and keyboard navigation, optimize image/media loading, refine animation performance, and perform a deeper cross-browser and performance review.

## 3. Where AI tools were used and what I personally verified

AI tools, including Google AI Studio, were used to accelerate the initial UI implementation, explore the visual direction, generate/refine parts of the React/CSS structure, and iterate on the spacecraft hero experience.

I personally reviewed and modified the generated implementation rather than submitting it without understanding it. I verified the project structure, adjusted the layout and visual styling, checked the spacecraft positioning and hero composition, reviewed the responsive behavior, and handled the GitHub and deployment setup.

I also verified that the final page follows the challenge requirements: it has a clear hero value proposition and CTA, shows the product through the spacecraft-focused visual design, uses restrained interaction/motion, and avoids fabricated testimonials, user counts, and logos.

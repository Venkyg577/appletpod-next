# Backlog (ordered by expected booked calls per hour of work)
1. Brand query (2026-12-05: bare "AppletPod" now returns appletpod.com first in the web search proxy; Google still not verified). Earlier: a web search for "AppletPod interactive applets" on 2026-11-21 returned no appletpod.com result. Check in Search Console whether the homepage ranks for "appletpod"; if not, request indexing for /, /applets, /flipbooks, /work. Needs Venky (Search Console access).
2. Organization schema: email says hello@appletpod.com, site says venkatesh@appletpod.com; sameAs links (twitter.com/appletpod, linkedin.com/company/appletpod) unverified. Needs Venky's answer.
3. Em dashes in site body copy (rule 3). Done 2026-11-28: /work, /work/[slug], /free-applet. Done 2026-12-05: applets sections. Done 2026-12-12: flipbooks sections. Left: privacy, terms, refund-policy, and the submit-free-applet email subject and footer. Next area: submit-free-applet email copy.
4. Applet titles and descriptions with dashes (fix in appletpod-gallery, not here). Titles: chocolate-fractions, coordinates-floor-plan, coordinates-distance-formula, orbital-practice, plus unpublished cbse-digital-book, cbse-surface-area, modifiers-digital-book. Descriptions (seen 2026-11-28): comparing-decimals, parallel-series-circuits, biology-lab, equivalent-fractions, comparing-fractions, chocolate-fractions, modifiers, misplaced-modifiers, coordinates-floor-plan, coordinates-quadrants, animal-cell. These now also feed the LearningResource schema.
5. Done 2026-11-28: LearningResource and BreadcrumbList JSON-LD on /work/[slug].
6. Comparison page: "AppletPod vs H5P" (custom build vs self-serve authoring). Needs Venky's view on where H5P is better.
7. llms.txt "Core Expertise" lists 48+ applets, Indonesian and Filipino content, WCAG 2.1 AA. Not verified against any source; Venky to confirm or cut.
8. GA config has `debug_mode: true` in production (src/app/layout.tsx). Not SEO; flag only.
9. Keyword map: needs Search Console to fill positions; volumes need a keyword tool.
10. Third-party profiles show the old pitch (seen 2026-12-05): LinkedIn company page, theorg.com/org/appletpod, Tracxn (which also names the company "Apple TPod"). They rank right under the homepage for the brand name. Needs Venky: update the LinkedIn company description to the studio line; claim or correct the other two.
11. Done 2026-12-05: FAQPage JSON-LD on /applets. Google shows FAQ rich results only for a few site types, so expect cleaner parsing by crawlers and AI assistants, not a richer snippet.
12. before-after.tsx line 125 has 2 unescaped-quote lint errors that were already on main. Not SEO; flag only.
13. Done 2026-12-12: FAQPage JSON-LD on /flipbooks.
14. "Flipbook" collides with PDF page-turn tools (Flipsnack, FlippingBook, Paperturn own the results, seen 2026-12-12). /flipbooks title and H1 should lean on "interactive textbook" / "make a textbook interactive" wording (Q22). Needs Venky's yes: the Flipbooks name and pitch are approved copy.
15. Directory candidate: theexpertroster.com/use-cases/agents lists Bengaluru AI agent studios. Venky to decide and submit (the run does not submit listings).

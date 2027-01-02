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
16. Done 2026-12-19: /blog server HTML lists every post; "AI Agents for Founders" filter tab added.
17. Agent build price is nowhere on the site (seen 2026-12-19). Cost queries are answered only by pages that state a range. Needs Venky: a price or range he is willing to publish for a first agent build, then a short section on the homepage or a /pricing page. Do not invent one.
18. Em dashes in blog bodies (rule 3): 51 left across 4 older posts, counted 2027-01-02 (lti 23, branching-scenario 11, beats-video 10, react-framework 7). Done 2026-12-26: decimals, why-interactive-content-fails. Done 2027-01-02: circuits, lab-safety. Two posts a week from here. The Hermes pipeline's newer posts are clean.
19. Long blog titles: 8 older titles still run past 65 characters after the suffix cut (longest: decimals-place-value 100). Shortening them changes the H1 too, so it needs Venky's wording.
20. Blog filter: 5 posts sit in clusters with no tab (Math Concepts 2, Science Concepts 1, Science Skills 1, Interactive Content Design 1). Either re-file them under the 4 tabs or leave them under All.
21. Free tool (Monthly step 4), not built: kept out to hold the PR to a 10 minute review. Proposal: "Applet brief builder" on /free-applet's pattern, no signup: pick grade, subject and the misconception, get a one-page brief. Needs Venky's yes before a build.
22. Comparison pages (Monthly step 3): still blocked on item 6.
23. Hermes blog skill: applet links must be /work/<slug>, not /<slug>/ (four posts have shipped with a 404: two fixed 2026-12-26, two more fixed 2027-01-02). The skill lives on the VPS, so Venky or a Hermes session has to change it.
24. Done 2027-01-02: the caption under each AppletEmbed (5 posts) links to the applet's /work/[slug] page.
25. /blog/decimals-place-value-misconception says "teachers report fewer errors" with no source. Needs Venky: a source, or cut the line.
26. Tender monitoring query (seen 2026-12-26): results are ready-made platforms, no custom builder. Possible use-case page, without naming the client. Needs Venky's yes.
27. /blog/why-interactive-content-beats-video-corporate-training-roi (seen 2027-01-02): names BYJUS as the buyer of applets and mentions "the ex-BYJUS team" and "their new EdTech venture", which may break rule 1. Also states "34% less time" and "under $500 per applet" with no source. Needs Venky: confirm, source or cut.
28. /blog/branching-scenario-authoring-tools cites "Schmidt & Ford" for 17% higher retention with no link (seen 2027-01-02). Needs a source, or cut the line.

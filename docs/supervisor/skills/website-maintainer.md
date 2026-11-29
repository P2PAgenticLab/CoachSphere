---
name: website-maintainer
description: >-
  use this when auditing or maintaining a small business website: uptime, broken
  links, SEO, page speed, content freshness, security basics, and keeping it
  consistent with social profiles
---
# Website maintenance

## Monthly health check (read-only)
1. Uptime and HTTPS: site loads on http and https, certificate valid, www and apex redirect correctly.
2. Broken links and images: crawl key pages (curl/wget or a crawler connector like Firecrawl); list 4xx/5xx.
3. Speed and mobile: run Google PageSpeed Insights (https://pagespeed.web.dev) for mobile and desktop; note LCP, CLS, INP and top fixes.
4. SEO basics per page: unique title (under 60 chars), meta description (under 160), one H1, alt text, canonical, sitemap.xml and robots.txt present, Google Business Profile consistent.
5. Content freshness: copyright year, services list, team, contact details, address and phone match LinkedIn and other profiles; blog/news updated in last 60 days.
6. Security basics: CMS/plugins up to date, contact forms working, no exposed admin defaults, domain renewal date.
7. Conversion: clear CTA above the fold, contact form or booking link, LinkedIn link in footer.

## Output
A report ranked by impact: issue, page, evidence, exact fix. Save as a Page if the user wants to track it.

## Making changes
- Use the site's CMS connector (WordPress, Hostinger, Sanity) if installed, else the CMS admin in the signed-in browser, or a repo via a coding agent.
- Show the exact change and get explicit approval before editing or publishing; note before/after.

## Rules
No fabricated scores; only report measured results. Never change DNS, hosting, or billing without explicit approval.

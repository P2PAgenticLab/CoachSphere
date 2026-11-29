# ADR 0012: Announce a certificate when the public page loads

Status: accepted.

## Context

The public verify page fetches a certificate and then paints the title, the name, and the score. A screen reader that was already on the page can miss that change. The PDF link says only "Download the PDF", and the LinkedIn control does not say that it opens a new tab.

## Options

1. Leave the page as a visual update.
2. Put the loaded result in a polite live region, name the PDF link with the certificate title, and name the LinkedIn control as opening a new tab.

## Decision

Option 2. The live text is the title, the learner, and the percent. A missing id uses the existing missing sentence. While the request is in flight, the existing lookup sentence stays in that region.

This is status messages, success criterion 4.1.3 in Web Content Accessibility Guidelines (WCAG) 2.2 (W3C, 2023, https://www.w3.org/TR/WCAG22/#status-messages). The page does not add a learning method.

## API and data

No new route and no migration. The public certificate read is unchanged. No new service. Min instances stay 0.

## Security

The page stays public. It still shows only the name, the title, and the score.

## Rollout

Ship on `/verify/[id]`. English, Telugu, and Hindi catalogs gain the PDF and LinkedIn strings.

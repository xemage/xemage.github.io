---
title: Turning vendor documentation into an LLM knowledge base
summary: Three kinds of documentation site, three ways to get clean Markdown out of them, and how to know that nothing is missing.
date: 2026-12-17
topic: ai
---

An assistant that answers from the manual is far more useful than one that answers from memory. The manual, though, usually lives in a web portal without an export button.

## Three sources, three techniques

| Source | What gets in the way | What worked |
| --- | --- | --- |
| Online manuals | Thousands of topic pages behind a script-driven table of contents | Read the topic list from the table-of-contents files, load pages with six parallel workers, convert the main content to Markdown |
| Wiki space | The start page links to only a fraction of the pages | List the pages through the REST API, convert HTML to Markdown with YAML front matter |
| Article library | Content in nested shadow DOM, result list that only renders what is visible | Search recursively through every shadow root, collect the list under two sort orders, spot-check the result |

The manuals came to more than 5,000 pages. They end up as one Markdown file per manual plus an index, which suits both retrieval and a human with a search box.

## What I learned

- **Never judge completeness by the start page.** Compare against the API or the table of contents.
- **Sample before you scale.** Thirty articles show whether the scope is right.
- **Know when an index is enough.** Above roughly 10,000 requests I stop collecting full text. Titles and links are enough to fetch the right article when it is needed.

Check the terms of use before you start, and keep the result internal. It is still the vendor's documentation.

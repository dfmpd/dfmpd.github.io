<!-- SPDX-FileCopyrightText: 2026 dot-1245 -->
<!-- SPDX-License-Identifier: CC-BY-SA-4.0 -->

# Documentation design and writing

Decide what the reader wants to achieve and what they already know before
choosing a page structure. Repository and feature lists are not a learning path.
Use [Diátaxis](https://diataxis.fr/) for information design and
[MDN technical writing](https://developer.mozilla.org/en-US/blog/technical-writing/) for prose review.

## Choose a document type

| Reader need | Type | Content |
| --- | --- | --- |
| Experience a first success | Tutorial | One constrained path with a clear outcome, not design choices |
| Complete a task | How-to | Prerequisites, steps, verification and recovery |
| Look up precise facts | Reference | Types, arguments, defaults, limits, errors and compatibility |
| Understand reasons | Explanation | Introduced terminology, relationships and design consequences |

Users/Dev are audience entry points, not replacements for these forms.
For Agents indexes the same contracts and checks rather than replacing human explanations.

## Write a connected explanation

State the goal and prerequisites first. Introduce terms before relying on them.
Give each paragraph one topic and connect it to the preceding explanation.
Explain a command before showing it and what to verify afterwards.
Remove announcements, repeated restatements and unsupported promotional claims.

Use numbered steps for a real sequence, and tables for comparison/reference.
Keep future plans out of current operating instructions.

## Evidence and maintenance

Link implemented claims to contracts, code or tests. Correct current prose when
behavior changes instead of appending a contradictory update. Record contract
gaps in the [audit](audit); incidental code behavior must not become a new guarantee.

The site owns user guides and explanations. SDK/code repositories retain exact
wire contracts and types, plus TODOs and validation records. This pass restructures
the site first and does not delete originals. Link remaining detail instead of
creating complete duplicate specifications.

Keep Japanese and English relative paths aligned and validate both navigation trees.
Documentation uses CC BY-SA 4.0 and implementation code AGPL SPDX notices.
Diagrams need `accTitle`, `accDescr` and accompanying prose; they must not be the
only source of a contract.

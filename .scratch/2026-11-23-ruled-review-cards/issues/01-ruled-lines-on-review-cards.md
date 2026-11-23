# 01: Review cards get notebook ruling under each line of text

**What to build:** On `/feedbacks/`, the review text sits on faint horizontal rules, one per line, like a notebook page. The gold bar already on the left of each text reads as the page margin.

It is a CSS-only change to `.feedback-text` in `src/app/feedbacks/feedbacks.component.css:278`. The text has a fixed `line-height` (1.75, 1.7 on narrow screens) and `white-space: pre-line`, so a repeating background with one rule per line box lines up with every line, including the breaks inside a review:

- `background-image: linear-gradient(...)` drawing a 1px rule, with `background-size: 100% 1lh` so its period equals the line height;
- `background-position-y` shifted so the rule sits just under the baseline, not at the bottom of the line box, where it would cut the descenders of the next line.

The `lh` unit is supported since Chrome 109, Safari 16.4 and Firefox 120.

**Decision to make before building:** the rules stop under the last line of text, or they run to the bottom of the card. In the two-column grid a short review's card stretches to the height of its neighbour (Світлана Єфімова next to Ольга), leaving an empty white area; ruling down to the bottom turns that area into an empty notebook page. On a phone the cards stack in one column and the two options look the same.

Also to settle: whether the home page's review section (`src/app/main/sections/feedback-section/`, the latest five reviews) gets the same ruling, and the rule colour (a pale tint of the brand gold `#c9a55c` is the starting point).

Touches the same component as the planned paging of the reviews page; whichever lands second rebases on the first.

**Blocked by:** None (can start immediately)

**Status:** needs-triage

- [ ] At 390 and 1280 px every line of every review sits on its own rule; no rule crosses the letters of a line, including after a line break inside a review.
- [ ] The chosen extent holds: rules end under the last line, or fill the card to its bottom edge.
- [ ] The card looks the same otherwise: avatar, name, stars, quote mark and gold bar are unchanged.
- [ ] `npm run build:ssg` prints no `ERROR` lines, and the three checks in CLAUDE.md "Build Behavior" pass.

## Comments

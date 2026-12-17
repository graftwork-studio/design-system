---
"@graftwork/tokens": minor
"@graftwork/ui": minor
---

Type now matches Figma. `Typography` headings use the type scale: h1 to h4 are `text-3xl`, `text-2xl`, `text-xl` and `text-lg` (30, 24, 20 and 18px), the same as the Figma heading styles. They were sized in em, so on 14px body text they came out at 26.25, 21, 17.5 and 15.75px. New line-height tokens `font.line-height.tight`, `snug` and `relaxed` bring back `leading-tight`, `leading-snug` and `leading-relaxed`, which the token theme had removed. Field labels, Item titles, Questionnaire, Attachment, Bubble, Code Block and Trace already used them, so their line heights change slightly. Storybook has a new Foundations → Typography page.

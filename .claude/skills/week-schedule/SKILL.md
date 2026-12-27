---
name: week-schedule
description: Generate the plain-text weekly tournament calendar ("КАЛЕНДАР ТУРНІРІВ КИЄВА") from schedule.md. Takes one argument, the week - e.g. "current" or "next". Use when the user asks for the weekly calendar/schedule post.
---

# Weekly tournament calendar

Argument: the week to generate. `current` / `this` = the Mon-Sun week containing today;
`next` = the following Mon-Sun week. Anything else (e.g. a date) = the Mon-Sun week containing that date.
If omitted, ask. Take today's date from the environment; never guess it.

Source: `schedule.md` (Ukrainian) in the repo root. Read it fresh every time; it may have changed.

## Transformation (grep-like, no rewording beyond what is listed)

1. Compute the week's Monday and Sunday. Title: `КАЛЕНДАР ТУРНІРІВ КИЄВА DD.MM - DD.MM` (Mon - Sun).
2. Drop events "Ігрова група" and "Гра на столи".
3. Drop events cancelled (❌) for a date inside the chosen week (a sub-bullet like `  * 27 грудня: ❌`).
4. Drop events dated outside the chosen week. Dated events: `10:00, 27 грудня. ...` or a sub-bullet `  * 24 грудня: ...`.
   Undated events are weekly and always stay.
5. Weekday headings: replace `<h3 id="monday">Понеділок</h3>` with plain `Понеділок`.
6. Remove dates:
   - `10:00, 27 грудня. "X"...` -> `10:00. "X"...`
   - Event with a dated sub-bullet: merge it into the line, capitalising the first letter:
     `* 19:00. "Club 17". Турнір.` + `  * 27 грудня: новорічний турнір.` -> `* 19:00. "Club 17". Новорічний турнір.`
     (the sub-bullet text replaces the generic text after the club name).
   - Exception: if the sub-bullet is only a rank range (e.g. `  * 27 грудня: 0-25`), it clarifies the line instead of
     replacing it: `* 10:00. "Ракетка". Рейтинговий турнір.` + that sub-bullet -> `* 10:00. "Ракетка". Рейтинговий турнір 0-25.`
     (insert the range before the final period of the generic text).
7. Links: keep the text, drop the URL: `[text](url)` -> `text`. Remove registration links completely
   (`[Реєстрація](...)`), together with their sentence. Other link-only sentences like `[Подробиці](...)` are removed too.
8. Keep the original order of lines within each day. Keep every other word as is (including `Обовʼязкова попередня реєстрація.`).
9. A weekday with no events stays, with a line ` -` (space, dash) under it.
10. After the last day: a blank line, then `Джерело: www.tabletennis.kyiv.ua`.

## Output format

- Use `*` as the bullet character (never `-`), one blank line between days,
  but no blank line between a weekday heading and its first item (the source has one; drop it).
- Print the result inside a single fenced code block, so the terminal does not turn ` -` under a heading into a
  setext heading or `*` into rendered bullets. No extra commentary inside the block.
- Also copy the exact same text (without the code fence) to the clipboard via Bash: `pbcopy <<'EOF' ... EOF`.
  Say that it was copied.
- After the block, say only that it was copied. Add a note only for a real problem (e.g. genuinely out-of-order times
  in the source, i.e. a later time listed before an earlier one); otherwise no notes, and never explain what was dropped.
  Do not edit `schedule.md`.

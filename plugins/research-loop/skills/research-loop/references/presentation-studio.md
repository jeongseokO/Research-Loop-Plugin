# Presentation studio and editable PowerPoint

Use **페이지 도구 → 발표 제작 · PPTX** on a saved research page. Converting an ordinary page produces an unsaved, independent deck; Save creates a note in `미팅 발표`. Saved decks reopen for editing; Save uses their captured page revision and the existing human permission/review flow. Web and the full plugin workspace use the same editor. The legacy compact panel does not contain the studio.

## Before writing

Read `get_guide(topic:writing, section:presentation)`, `get_presentation_references` and the relevant evidence. Use `describe_tools(group:records)` to check arguments, `call_tool_read` for reads and `call_tool_write` for changes. Treat examples as reference material. Text extracted from a PPTX cannot establish how it looks.

## Choose the layout from the evidence

Honor the lab's template and the user's choice. Otherwise pick a `preset` from `get_presentation_references` → `deck_result.presets` by audience and evidence. Without one a new deck takes its purpose's: `ledger`, or `proof` for a paper reading. A deck saved again keeps its design unless you name another. Use a template's order as a starting point. Show a finding as its figure, large, with its number in bold in the first point beside it. Set one number large (`big-number`) only when the person asks. Omit unsupported slides. Keep covers to the title, optional subtitle and byline. Never add decorative shapes or invent logos. Retain units, denominators, uncertainty and the baseline beside the evidence. Check the rendered result for overlapping text.

Keep Korean slide titles short and nominal. For example, use `측정 간격별 표본 수` or `4k 간격에서 정답률 6%p 하락`. Put the explanation or question in the body or notes. Respect a title the user supplied. With a preset and a custom background use the same `preset` and `preset_paper` (six hex digits, no #) on both saves. The theme sets text colours.

When a slide cites a specific paper, put a verified short credit on a separate `Paper: author (year)` line in `slide.source`. Include a figure or section when relevant. On the very next line give the verified HTTPS paper URL, DOI (DOI:10.…), or arXiv identifier (arXiv:…). Keep this pair together when revising existing slides. If you cannot verify the address, leave the credit as text. Never guess a URL. Keep record titles and links on their own lines for speaker notes. Never label an internal note as a paper. Retain figure attribution and license details.

## Read the layout checks

Read `layout_metrics` and `advice` after creation. For each flag read `get_slide` at the current revision. The numbers estimate layout on a 1280 × 720 canvas. `slots_xywh_px` gives position and size. `body_fill_pct` gives the span across the slide and the fraction of usable body height. Text uses its column width, pictures and equations can use their frames. Check these against a rendered view when available.

For a centred diagram, compare `margins_px` left, top, right, bottom around the drawing **with** its list. Check `gap_px` to the steps, `number_gap_px` to the words and `steps_pt`. Keep the step labels short. Move full explanations to notes. Recompose a crowded branch using `replace_slide`, then compare the new measurements. Preserve the revision guard, actual values, citations, qualifications and intended asymmetry. Never fill empty space with made-up content.

## Choose the smallest write

- **New deck from chat.** Use `create_presentation`. Send `result` in `research-loop/presentation-output@2` format from the guide without `taskId`, the purpose and optional top-level `preset` (omit `look` and `accent` when set and keep the same preset on subsequent writes), the project revision in `expected_revision` and an `idempotency_key`. The app places typed blocks in layout slots. Never author coordinates or edit the manifest. For uploaded figures, create the note with empty figure slots, [upload under that note](media.md), reread it, then send the completed result with `object_id` and the note's current revision. Preserve intervening edits. Keep private storage paths and temporary links out of other pages.
- **Detailed notes.** Send the slides and their `notes` together. Direct creation and resaving allow 512 KiB of UTF-8 JSON in `result`. The saved document must also fit 512 KiB, 80 slides and 250 blocks. Each slide allows 12,000 characters of notes. Notes, sources and layout metadata share a 100,000-character manifest. If only the transfer is too large, save the deck first, then use the single-slide procedure below for notes. If the stored deck would overflow, preserve the detail in a linked page or split the deck with the researcher’s agreement.
- **Assigned deck.** Follow the task's result contract, including its task ID. Submit for human review when required. Do not also create a second deck.
- **One slide.** Use `get_presentation_outline` only if necessary to find it. Read `get_slide` with `slide_id` or the one-based `slide` number. For wording, call `revise_slide` with `slide_id`, `slide_version` and only the changed title, complete replacement notes or block words keyed by `block_id`. For a new layout or an attached sketch on a deck with a look, use `replace_slide` with `replace_version`, a complete slide, its source and fresh block IDs. This clears the sketch. Preserve every part outside the requested change. Older coordinate decks allow wording changes.
- **Verify.** Include `project_id`, `object_id`, `expected_revision` and a distinct `idempotency_key` for each slide change. On conflict, reread before merging. Check the returned slide, advice and saved revision. Report a pending review separately from an applied change.

## Evidence and delivery

Test the argument at thumbnail size. Compare alternatives on the same input, label the one operation that changes, and put shared conditions once next to the data. A single run alongside an average needs a visible distinction. Show a trade-off against its actual threshold. A useful close says which observation would change the decision.

Native charts space categories evenly. For bar and line charts, keep reported symmetric errors as mean ± error in each cell and name the interval in the caption. Use a research plot for numeric distances, log scales or asymmetric intervals. Keep units and source data. Inspect the rendered slides and the exported file where available. Report exactly which checks ran. Text, shapes, tables and native charts can be edited in PPTX. Imported figures remain pictures. Equations use SVG with a PNG fallback and TeX in notes. Font substitution and chart layout can differ in PowerPoint.

For ChatGPT collaboration, save first and choose **ChatGPT와 다듬기**. This opens the explicit request composer for that saved page; the person still chooses what to send. Do not imply that opening the composer runs AI work or saves its result.

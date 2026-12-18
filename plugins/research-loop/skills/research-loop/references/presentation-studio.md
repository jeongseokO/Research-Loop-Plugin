# Presentation studio and editable PowerPoint

Use **페이지 도구 → 발표 제작 · PPTX** on a saved research page. Converting an ordinary page produces an unsaved, independent deck; Save creates a note in `미팅 발표`. Saved decks reopen for editing; Save uses their captured page revision and the existing human permission/review flow. Web and the full plugin workspace use the same editor. The legacy compact panel does not contain the studio.

## Before writing

Read `get_guide(topic:writing, section:presentation)`, `get_presentation_references` and the relevant evidence. Use `describe_tools(group:records)` to check arguments, `call_tool_read` for reads and `call_tool_write` for changes. Treat examples as reference material. Text extracted from a PPTX cannot establish how it looks.

## Choose the smallest write

- **New deck from chat.** Use `create_presentation`. Send `result` in `research-loop/presentation-output@2` format from the guide without `taskId`, the purpose and look, the project revision in `expected_revision` and an `idempotency_key`. The app places typed blocks in layout slots. Never author coordinates or edit the manifest. For uploaded figures, create the note with empty figure slots, [upload under that note](media.md), reread it, then send the completed result with `object_id` and the note's current revision. Preserve intervening edits. Keep private storage paths and temporary links out of other pages.
- **Assigned deck.** Follow the task's result contract, including its task ID. Submit for human review when required. Do not also create a second deck.
- **One slide.** Use `get_presentation_outline` only if necessary to find it. Read `get_slide` with `slide_id` or the one-based `slide` number. For wording, call `revise_slide` with `slide_id`, `slide_version` and only the changed title, complete replacement notes or block words keyed by `block_id`. For a new layout or an attached sketch on a deck with a look, use `replace_slide` with `replace_version`, a complete slide, its source and fresh block IDs. This clears the sketch. Preserve every part outside the requested change. Older coordinate decks allow wording changes.
- **Verify.** Include `project_id`, `object_id`, `expected_revision` and a distinct `idempotency_key` for each slide change. On conflict, reread before merging. Check the returned slide, advice and saved revision. Report a pending review separately from an applied change.

## Evidence and delivery

Test the argument at thumbnail size. Compare alternatives on the same input, label the one operation that changes, and put shared conditions once next to the data. A single run alongside an average needs a visible distinction. Show a trade-off against its actual threshold. A useful close says which observation would change the decision.

Native charts space categories evenly. For bar and line charts, keep reported symmetric errors as mean ± error in each cell and name the interval in the caption. Use a research plot for numeric distances, log scales or asymmetric intervals. Keep units and source data. Inspect the rendered slides and the exported file where available. Report exactly which checks ran. Text, shapes, tables and native charts can be edited in PPTX. Imported figures remain pictures. Equations use SVG with a PNG fallback and TeX in notes. Font substitution and chart layout can differ in PowerPoint.

For ChatGPT collaboration, save first and choose **ChatGPT와 다듬기**. This opens the explicit request composer for that saved page; the person still chooses what to send. Do not imply that opening the composer runs AI work or saves its result.

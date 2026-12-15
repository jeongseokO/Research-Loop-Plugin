---
name: method-figure
description: Create or revise a static methodology figure (architecture or algorithm diagram) as an image with editable source, for a paper, slides or an explicit image request. Use native paper-style architecture figures in Research Loop chat, pages or slides; not for statistical plots or page editing.
---

# Method figure

In chat, pages or presentation diagram slots, put [architecture JSON](references/architecture.md) in a `research-loop-architecture` code block for a paper SVG with optional path exploration. Add grounded notes to layers or experts; use an explainer for a scripted sequence. For other static figures, **default to code-authored vectors** using the renderer below. [Explain](../research-loop/references/visual-explanations.md) the figure in its caption. Rendering grants no write access.

## Choose the content

For new/revised visuals, follow [visual quality](../research-loop/references/visual-quality.md). For static slide images use `--profile presentation`; inspect final-size labels and split crowded figures.

- Read the actual method/code and the requested destination. Identify inputs, transformations, state, branches and outputs; do not invent missing mechanisms. Separate training/inference or overall/detail panels only when useful.
- For Research Loop, use the [Research Loop skill](../research-loop/SKILL.md) for identity and narrow source reads, then `get_guide(topic:visualization, section:method-overview)`. Reuse guides already read. Do not fetch unrelated project histories or rewrite the method merely to illustrate it.
- Match forms to data, space, relations and physical parts. Show actual transformations, interactions or observations. Trace one complete path. Align comparable stages.
- Bracket a vector symbol with its known shape. Use a contiguous strip for positions, uniform fills unless values are verified.
- Use stacking, alignment and grouping only for real repetition, hierarchy, parallelism, storage or sharing. Connect overview and magnified detail when useful; never invent internals. Emphasize the proposed intervention and its neighbors. Main flow is left→right or bottom→top; arrow types identify data, control, physical action or time. Make branches, merges and bypass junctions unambiguous.
- White background, whitespace, thin crisp lines and pale fills. Blue/teal baseline components, orange intervention; extra colors only for distinct meanings. Keep meanings stable across figures and add labels/symbols/line styles. Use size, placement and contrast for hierarchy; shallow depth only for meaningful overlap/internals, not decorative perspective, shadows or gradients.
- Inside: component names, operations, variables, essential formulas, units/dimensions. Match document language and consistent technical symbols. Represent repeats with selected instances, ellipsis and verified counts; distinguish schematic size/color/cell counts from measurements. Prose, limitations and omissions go outside. A diagram is not performance evidence.

## Render and inspect

1. Read [the input contract](references/input.md) and adapt the [synthetic example](examples/token-selection.json) only if needed. Preserve the method specification as JSON in the user's working directory, outside the installed plugin. Do not publish the example as real research.
2. Run [the renderer](scripts/render-method-figure.py): `python3 <skill-directory>/scripts/render-method-figure.py INPUT.json --output-dir OUTPUT --formats png svg pdf`. For papers, set `--width-mm` to the column width. Inspect at print size. Use Python with Matplotlib. If missing, follow [local setup](references/setup.md). Do not install globally or send private research to external services as a fallback.
3. Keep PNG, editable SVG/vector PDF and regenerable source together; request the vector formats explicitly (the bare CLI defaults to PNG/source JSON). Check exported text/formulas remain editable where required; this renderer's labels are literal, so use a suitable vector tool for actual typeset formulas. It runs one guarded worker with a 60-second wall timeout and single-thread settings. These are not OS CPU/memory quotas. Reuse source for revisions; do not load code or image base64 into context when a file path suffices.
4. Open the actual PNG with the client's image-viewing tool. Check the mechanism, arrows, missing paths, overlap and page-width readability. Every text item must identify a component, operation, quantity or panel—not explain a finding. Move commentary to the external caption, including text disguised as a short title/label. Fix and inspect again, at most two additional renders. On size/time limits, simplify or report the limit; do not bypass it, launch parallel alternatives, or repeatedly raise the timeout. Successful rendering is not verification; report if image inspection is unavailable.

Reuse style, not previous content. If this grammar cannot express the verified mechanism, use another local vector tool with the same source and inspection requirements. Image generation is a last resort only when vector options cannot meet the need: explain why, obtain authorization before sending private sources, and verify every generated component/connection against evidence. Missing source details stay unresolved, never hallucinated; do not claim a generated raster is an editable vector.

## Attach when requested

Use [the existing attachment workflow](../research-loop/references/media.md): prepare the PNG upload using the manifest, upload binary bytes, complete, reread the destination and attach the returned permanent media. Preserve unrelated blocks, caption/alt text and current page revision. SVG/PDF/source files are local deliverables; the image API does not accept them.

After a direct save, reread the page and confirm the attachment. A proposal is **awaiting review**, not saved. Do not bypass permissions, delete prior assets, or count an empty image block, generated code or an unattached upload as done.

Return the figure/page and unresolved issues briefly; do not repeatedly upload around a blocker.

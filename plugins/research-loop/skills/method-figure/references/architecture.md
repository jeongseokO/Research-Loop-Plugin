# Architecture figures

A chat reply can carry a `code` block in `answer_request.document.blocks`. Set `language` to `research-loop-architecture` and `text` to the serialized JSON. A research page accepts the same block. It also works as a fenced Markdown language. No upload or shell is required to display it. The SVG download includes all panels and selectable labels.

Start with [residual stack and gated projection](../examples/residual-stack.json) or [expert routing for one token](../examples/expert-routing.json). Both are synthetic illustrations. Replace their labels, counts and paths with the verified architecture. Unreported depths or internal stages can be omitted.

- The source has integer `version: 1`, a short `title`, and 1–6 `panels`. Each panel names its `title`, `input` and `output`.
- A `stack` panel lists 1–12 `layers` in input-to-output order. Each has a unique lowercase `id`, `label` and optional `kind` of `module`, `norm` or `add`. A `skips` entry joins `from` (a layer ID or `input`) to a later add layer in `to`. A `repeat` wraps layers from `from` through `to` inclusive and labels their verified `count`. A `detail` names a source module by `of`. Its `title` and bottom-up `rows` describe the expanded operations. One cell branches to several, several merge into one, and equal-sized rows connect pairwise.
- A `routing` panel names an optional `router` and 2–8 `experts`. Each expert has a `label` and a `role` of `active` (routed for this token), `inactive` or `shared` (always active). The value of k counts the routed selections. Shared experts bypass the router. An explicit sum combines active outputs. Put versions in adjacent panels and preserve identities across comparisons.
- In chat, describe the source and what distinguishes the panels in the accompanying answer. When the source does not identify a token's routed experts, label the example as illustrative. Supply exact probabilities or an alternative aggregation in accompanying text if they matter.

Run `node scripts/render-architecture.mjs examples/residual-stack.json figure.svg` from this skill to regenerate the standalone vector. Choose a new output filename. Place the SVG in the paper, or export it as PNG and attach the PNG to a presentation using the usual media workflow. The same renderer produces the app figure and the standalone SVG.

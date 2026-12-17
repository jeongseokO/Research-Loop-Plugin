# Visual explanations: help the reader connect the picture to the research

Pair each visual with prose that answers the same research question, in chat, on a page or in a figure file.

- State the question, how to read axes, colours, arrows or controls, what changed, what it means for the method or decision, and what is unverified. Fit the prose to the question; avoid retelling each label.
- Put that reading beside the visual, in page text or the external caption, and give it again briefly in the final chat reply: a file, widget, link, tooltip or alt text alone is not the explanation. Image files carry labels and data, not explanatory paragraphs.
- For research-loop-architecture in chat, pages or slides read get_guide(topic:visualization, section:method-overview). Align variants on a shared path and enlarge only the changed part. Show the actual split, merge or selection. For dependent stages label what crosses between them in one explainer.
- If one sentence suffices, use it. Skip boxes for verdicts, lists and before/after labels. Ask what a click reveals. Trace a branch, inspect state or vary an input. Omit interaction that merely repeats the caption. Steps are authored, never simulated. Page scripts do not run.
- Keep scales, identities, positions and colours fixed across states. When a query changes, hold the reference samples still so the reader can see which scores and selections changed.
- Expose only the controls the question needs, each with its name, range and current value. Computed values (scores, selections, outputs) come from the same current inputs and update together; authored or schematic states say so. Never pass off motion or fixed outcomes as live computation.
- Label each piece as a toy example, a measurement or an unrun proposal, with its source and scope. A schematic explains a mechanism but does not show it helps: explained variance is not task performance, and fewer FLOPs are not a measured speedup. Keep adverse and inconclusive evidence; a missing measurement stays unknown.
- Bring a picture from the web only when the reader needs the original (a paper's own figure, a real apparatus or photograph), with import_research_image; prefer CC or public domain (Wikimedia Commons). Keep source on the block, and say in the caption whose picture it is: never evidence for our results, never decoration.
- When you make a visual, look at the rendered result at its real size; for interaction, try the default, a meaningful change and the edges, and check that labels, values and outputs agree. Say which checks you did not do.

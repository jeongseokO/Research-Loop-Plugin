# Visual explanations: help the reader connect the picture to the research

Pair each visual with prose that answers the same research question, in chat, on a page or in a figure file.

- State the question, how to read axes, colours, arrows or controls, what changed, what it means for the method or decision, and what is unverified. Fit the prose to the question; avoid retelling each label.
- Put that reading beside the visual, in page text or the external caption, and give it again briefly in the final chat reply: a file, widget, link, tooltip or alt text alone is not the explanation. Image files carry labels and data, not explanatory paragraphs.
- For paper architectures in chat or pages use code language research-loop-architecture. See get_guide(topic:visualization, section:method-overview) for the grammar and examples.
- Use interaction only when changing a condition, following a mechanism or stepping through a calculation shows the relation better than a static figure, table or sentence. An explainer's steps are authored, not simulated, and chat HTML or scripts do not run on a page; in chat, follow the host's own visual tool if it has one.
- Across states keep unchanged objects where they were, and scales, identities and colours fixed. Move something only when its position is the change: a new query direction leaves the reference samples in place, so the reader sees which scores and selections change.
- Expose only the controls the question needs, each with its name, range and current value. Computed values (scores, selections, outputs) come from the same current inputs and update together; authored or schematic states say so. Never pass off motion or fixed outcomes as live computation.
- Label each piece as a toy example, a measurement or an unrun proposal, with its source and scope. A schematic explains a mechanism but does not show it helps: explained variance is not task performance, and fewer FLOPs are not a measured speedup. Keep adverse and inconclusive evidence; a missing measurement stays unknown.
- Bring a picture from the web only when the reader needs the original (a paper's own figure, a real apparatus or photograph), with import_research_image; prefer CC or public domain (Wikimedia Commons). Keep source on the block, and say in the caption whose picture it is: never evidence for our results, never decoration.
- When you make a visual, look at the rendered result at its real size; for interaction, try the default, a meaningful change and the edges, and check that labels, values and outputs agree. Say which checks you did not do.

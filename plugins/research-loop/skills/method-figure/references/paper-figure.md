# Paper figures

Draw a paper figure: research-loop-architecture JSON with flow panels. It is the default for every method, structure, pipeline, algorithm, system and experiment design, on a page, in chat and on a slide, also when no style is named. Asked to redraw a figure: read its block and the text around it, keep its facts and names (its caption and details become caption and note), replace the block under its id, and put right the sentences that cite its steps. Explainers stay for relation maps, trees and timelines, and when someone asks to step through.

Choose by what the reader asks. How it computes: up, from the input tokens at the bottom through the modules, the new one opened. What an algorithm does to its data: the same strip, matrix or text after each step. What differs: one panel for each variant. What changes over time: panels t = 1, 2, 3. A system: stores, documents and modules in a frame for each phase (offline and online, write and read). An experiment: groups as rows, a grid of group × time, what is measured at the end.

## What to draw

- Name the one thing the reader must see: the new part, the difference, the choice. Open it and draw its inside. Keep the rest small and closed.
- Carry one small real input through: its words as tokens or a text, the vector or matrix they become, the operation, what comes out. Take it from the page, or make it up and say so. A row of named boxes is a list, not a figure.
- Words in the picture: box a name of 1–4 words, sub a symbol, size or setting, name (outside the shape) what the data is with its symbol in $…$, an arrow what passes. Formulas stand at their module. Texts are quoted data, never explanations.
- Words under the picture: steps, up to 5 numbered sentences (what a sentence speaks of, a part, frame or link, carries its number; several may share one), and caption: what was made up, abbreviations, what to look at.
- A frame is a phase, a condition or the inside of a module. repeat says how often it runs, or a dashed link back with the condition as its label. links join parts that are not neighbours (shared memory, feedback, gradient), few and short, also into a frame. Solid is data, dashed is control or optional.
- Compare with the same parts in the same places and only the changed part in colour. The app letters the panels and draws bars of the same names to one scale.
- Colour by role: two or three tones, the rest gray or white, idle for what this input does not use. A colour means one thing in the whole figure, as a state (1) or a tone (blue), and legend names it.
- 1–4 panels: about 5–14 parts in the main one; a single strip or matrix is a fine panel. At most six parts in a row, a longer path goes up, col or into frames. The app lays each out for page, pane and phone.
- Draw only what the source says. Labels in the page's language.

## The JSON

- {"version":1,"title":"…","caption"?:"…","legend"?:{"1":"Kept","-":"Dropped","blue":"Trained"},"steps"?:["…"],"panels":[{"kind":"flow","title"?:"…","row"|"up"|"col":[entries],"links"?:[{"from":id,"to":id,"label"?,"dash"?:true,"tone"?,"step"?}]}]}
- A list runs left to right (row), from the input at the bottom to the output on top (up) or down (col). Its entries:
- "→ words" joins the part before it to the part after it, written → in every direction (words optional; ⇢ dashed, ⇒ thick, ↔, —, ←). Parts without an arrow between them, across the arrow's way, are parallel: an arrow into or out of their list joins every one that is not idle. To reach one alone use a link. In the arrow's own way they count as one. "…" is left-out parts. Any other text or $formula$ stands bare.
- {"box":"Name","sub"?,"dash"?,"repeat"?} a module. {"box":"Title" or "","row"|"up"|"col":[…]} a frame. {"row"|"up"|"col":[…]} a group without one.
- {"tokens":["The","cat"],"states"?:"12"}. {"cells":"1120-","vertical"?} a vector or slots. {"grid":["110","011"],"rows"?:[names],"cols"?} a matrix or mask; with words or numbers in it {"grid":[["A","B"],["B","A"]],"states"?:["12","21"]}. One state per cell: 0 plain, 1 blue, 2 orange, 3 green, 4 purple, 5 red, - dashed for dropped.
- {"text":"…","title"?,"mark"?:tone of its **bold**,"mono"?} an example text. {"bars":[["yes",0.8],["no",0.2]]}. {"store":"Index"}. {"docs":"Corpus"}. {"icon":"person|model|search|image|frozen|trained|tool|check|cross"}.
- {"op":"+"|"×"|"⊙"|"$\ell_2$","skip"?:n} an operation. skip draws the residual round the n parts before it; an arrow must enter the first of them.
- Any part or frame also takes id, name, sub, tone (blue green yellow orange red purple gray white), idle, step, note (≤240, shown on a press). $…$ works in all words, also in caption, steps and legend, with words in it as \text{…}. To point a link at one cell, make that cell a part of its own.

## Where it goes

On a page or in `answer_request.document`: a block `{id, type:"code", language:"research-loop-architecture", text:JSON.stringify(spec)}`. In a chat reply: a fenced `research-loop-architecture` block. Send one of them, never both. For an SVG file run `node scripts/render-architecture.mjs INPUT.json OUTPUT.svg` from the skill, with `--width-mm 85` for one column.

## Examples

- [Attention over a cached segment](../examples/cached-attention.json)
- [Voting over answers](../examples/answer-voting.json)
- [Answering from an index](../examples/indexed-answers.json)

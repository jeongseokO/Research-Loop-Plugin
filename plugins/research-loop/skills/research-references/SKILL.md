---
name: research-references
description: Find papers for a claim, a topic, a baseline or a gap in related work. Asked as "find references for this", "who did this before", "레퍼런스 찾아줘", "관련 연구 찾아줘". Not for reading one paper closely (get_guide topic reading) or writing the review page (get_guide topic literature).
---

# Find references

- A skill is a way to judge, not a form: skip a step that does not apply and say which.
- Work from the records and files you read, and name them; keep observed, inferred and suggested apart.
- Never invent a paper, number or result. A reference counts as found only after a lookup returned it.
- A skill proposes; the person decides. It never authorizes running experiments, spending compute or changing direction.
- Answer in this order: the verdict in one sentence, the table, what the skill lists after it, and last the one next action, the smallest, with the result that would change the verdict.
- For each conclusion give the wording the evidence allows, and name the stronger wording it does not.
- Keep an outcome in Research Loop only when asked or when the request is to record; otherwise answer and name where it would go.
- Last, your own view when the records show one nobody asked for (focus, method, missing analysis): skill partner.

With Research Loop connected, start from the project (the [research-loop skill](../research-loop/SKILL.md): `who_am_i`, `get_project_instructions`, then narrow reads). With no connection, work from the files and text at hand and answer in the conversation.

## Read first

The sentence or question that needs support, and the project's literature records first, so nothing already there is added twice.

## Steps

1. Say what each reference is for: background, the origin of a method, a baseline to compare, supporting evidence or contrary evidence. Search for contrary evidence on purpose.
2. Plan three to six queries: the field's own terms, synonyms, the method's name, and the papers an anchor paper cites and is cited by.
3. Search with the tools at hand (a scholarly search or the web). With none, say so and stop at the query plan: never list papers from memory as found. One you remember is a query to look up.
4. Verify each candidate: it exists (DOI, arXiv id or publisher page), its title, authors and year match, and its abstract or the cited passage says what the sentence needs. Mark each verified, mismatch, not found (with the queries tried) or unchecked: a page that would not open is unchecked, not missing.
5. Keep the few that matter: the original source over a later mention, the reviewed version over a preprint when both exist. Say when a result is contested.
6. Give each kept paper one line: what it shows and how it relates to this work.

## Answer

Table: paper (authors, year) | role | what it shows | identifier | status. Then the gaps where nothing was found, with the queries tried.

Example row (invented): (authors and year as the lookup returned them) | a baseline to compare | reports 81.2 on the same split | its DOI or arXiv id | verified.

## In Research Loop

create_research_object of type literature for each paper the project lacks, its identifier in the properties and BibTeX when available, linked to the claim or page it supports. The review page follows get_guide(topic:literature).

## Limits

A citation supports a sentence only when the paper says it. Never fill in missing authors, years or venues by guessing. A search has terms and a date: report both, and that nothing found in a search is not nothing in the literature.

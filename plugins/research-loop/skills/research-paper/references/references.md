# Find references

Find papers for a claim, a topic, a baseline or a gap in related work. Asked as "find references for this", "who did this before", "레퍼런스 찾아줘", "관련 연구 찾아줘".

Not for reading one paper closely (get_guide topic reading) or writing the review page (get_guide topic literature).

## Read first

The sentence or question that needs support, and the project's literature records first, so nothing already there is added twice.

## Steps

1. Say what each reference is for: background, the origin of a method, a baseline to compare, supporting evidence or contrary evidence. Search for contrary evidence on purpose.
2. Plan three to six queries: the field's own terms, synonyms, the method's name, and the papers an anchor paper cites and is cited by.
3. Search with the tools at hand (a scholarly search or the web). With none, say so and stop at the query plan: never list papers from memory as found. One you remember is a query to look up.
4. Verify each candidate: it exists (DOI, arXiv id or publisher page), its title, authors and year match, and its abstract or the cited passage says what the sentence needs. Mark each verified, mismatch, not found (with the queries tried) or unchecked: a page that would not open is unchecked, not missing.
5. Keep the few that matter: the original source over a later mention, the reviewed version over a preprint when both exist. Say when a result is contested.
6. Give each kept paper one line: what it shows and how it differs from this work. The nearest paper needs its difference most.

## Answer

Table: paper (authors, year) | what it shows | difference from this work | identifier | status. Then where you searched, the queries, and what was not found.

Example row (invented): (authors and year as the lookup returned them) | 81.2 on the same split | tunes on the test domain; we do not | its DOI or arXiv id | verified.

## In Research Loop

create_research_object of type literature for each paper the project lacks, its identifier in the properties and BibTeX when available, linked to the claim or page it supports. The review page follows get_guide(topic:literature).

## Limits

A citation supports a sentence only when the paper says it. Never fill in missing authors, years or venues by guessing. A search has terms and a date: report both, and that nothing found in a search is not nothing in the literature.

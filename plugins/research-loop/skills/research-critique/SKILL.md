---
name: research-critique
description: Attack a claim, a result page or a draft before a reviewer does. Asked as "find the weaknesses", "what would reviewers say", "비판적으로 봐줘", "반박해줘". Not for grading how strong one result is (evaluate), proofreading, or answering a review that already exists (a rebuttal record).
---

# Critique a claim or a draft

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

The claim or draft, and each piece of evidence it cites as recorded (runs, settings, tables), not its summary alone.

## Steps

1. State each claim in one sentence in its strongest form: criticism of a weaker claim is wasted.
2. For each claim list the evidence actually shown, and grade the step from evidence to claim: shown, suggested or asserted.
3. For each main claim write the rival explanations that would produce the same evidence, two where they exist (a confound, a baseline tuned less, leakage, chosen seeds or examples, a metric that rewards something else), each with the observation that would tell it from the claim. A claim the evidence contradicts needs none: say it is refuted.
4. Look for what is absent: a baseline, an ablation, a control, spread over seeds, a failure case, a statement of scope.
5. Rank the issues: fatal (the claim does not follow), major (a reviewer would ask), minor (clarity), and say apart from that how sure you are of each. Give each the cheapest check or rewording that settles it.
6. Say what survives: the version of the claim the present evidence supports.

## Answer

Table: claim | evidence shown | weakest step | rival explanation | check that settles it. Then the ranked issues and the claim that survives.

Example row (invented): "A cuts error by 12%" | one seed, one dataset | the size of the gain is asserted | the baseline had no tuning budget | tune both with the same budget over 3 seeds.

## In Research Loop

A draft's critique is a review memo (the request's answer). On a claim page, rival explanations and counter-evidence go under 반박하는 근거 and open checks under 남은 검증. An issue the person accepts becomes a to-do or, for a real review, a rebuttal record.

## Limits

Criticize the argument, never the author. Tie each issue to a line, or to the claim that needs what is missing: one tied to neither is cut. An issue with no check or rewording is unfinished. Judging your own draft is self-review: say so. Do not soften a fatal issue or manufacture issues to fill a list: "none found at this level" is an answer.

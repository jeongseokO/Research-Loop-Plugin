---
name: research-theory
description: Check a proof, a derivation or a bound, or build one for a claim. Asked as "check this proof", "derive this", "is this bound right", "증명 확인해줘", "수식 유도해줘", "이론적 분석". Not for judging measurements (evaluate, analyze-results), cleaning notation, or finding where a theorem comes from (references).
---

# Check or build a theoretical argument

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

The exact statement with its definitions and assumptions, every step of the argument as written, each cited result in its source, and the setting the experiments run in.

## Steps

1. Write the claim out: each object with its type and domain, each assumption, the quantifiers in order, what each constant may depend on, and the cases left out. If it cannot be written this way, say so before checking anything.
2. Split the argument into numbered steps and name what each rests on: an earlier step, a cited result, a computation, a convention, or an assumption nobody stated. Look for a circle. To build a proof, write it in this form, the smallest case first.
3. Check each step alone by writing its derivation from what it rests on. A step you cannot derive is open, not wrong: call it flawed only with a witness (a counterexample, a condition that fails), and look again before reporting it.
4. Compare each cited result's exact conditions with this setting, in its source and not from memory: unread, the step is conditional. Then the usual breaks: quantifiers swapped, a constant that depends on what it must not, a limit, sum or expectation exchanged, a division by zero, an inequality turned by a sign.
5. Test the whole: the smallest and the degenerate cases by hand, each formula on numbers, a known counterexample to a stronger claim, whether every assumption is used, and whether the same argument would prove something false.
6. A verdict per statement: proved as written, correct after a stated restriction, conditional on a named input, checked on numbers only in a stated range, incomplete at a named step, or refuted by a counterexample. Then the strongest statement that is safe, and whether its assumptions hold where the experiments run.

## Answer

Table: step | rests on | status | issue or witness. Then the strongest safe statement and the cheapest next check.

Example row (invented): Lemma 2, line 3 | Jensen's inequality | flawed | used in the wrong direction for a concave f; f = log on {1, 3} gives the reverse.

## In Research Loop

The statement, its assumptions and the proof as numbered steps on the method or claim page, in the page's math. An open step goes under 남은 검증. A cited theorem is a literature record that holds the exact statement used.

## Limits

Numbers and a few cases are evidence, not proof. Never mend a failed step by quietly changing the statement, a definition or a sign: propose the restriction or the weaker bound. Checking your own derivation is self-review: say so. A long argument is not a stronger one.

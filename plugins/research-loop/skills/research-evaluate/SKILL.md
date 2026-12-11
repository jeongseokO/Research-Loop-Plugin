---
name: research-evaluate
description: Give a verdict on a result or a body of evidence. Asked as "is this result real", "how strong is this", "can I claim this", "이 결과 믿을 만해?", "평가해줘". Not for reading what a whole set of runs says and why (analyze-results), attacking an argument (critique) or planning the next run (experiment-design).
---

# Evaluate evidence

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

The experiment page's run inventory and settings, the result table with its spread, the prediction written before the run, and the baseline's own source.

## Steps

1. Restate what was measured, on what data, against which baseline, and what was predicted. With no prediction written before the run, say so: a result cannot confirm one afterwards.
2. Size: the difference in absolute and relative terms beside the spread over seeds or splits, with the runs that failed or were left out counted. Rows that share a seed or a subject are not separate runs. A difference inside the spread is noise until more runs say otherwise.
3. Fairness: the same data, budget, tuning effort and evaluation code on both sides, and the baseline at its published or best-known strength.
4. Validity: leakage between train and test, a test set reused over many tries, a metric that does not measure the claim, chosen examples, numbers reported for a subset.
5. Generality: how many datasets, models, scales and seeds, and where it fails.
6. Verdict per claim: supported, suggestive (beyond the spread, a threat still open), not shown or contradicted, with the one measurement that would move it a level.

## Answer

Table: claim | measurement | size against spread | threat | verdict. Then the missing measurements, most information per cost first.

Example row (invented): "B beats A on recall" | recall@10, 3 seeds each | +2.3 points, spread 1.4 | the test set was reused over many tries | suggestive: a fresh test split would settle it.

## In Research Loop

record_result_meaning for the question the result answers. On the analysis page the verdict goes under 알게 된 것 and the threats under 남은 의문. A claim's status changes only when the person decides.

## Limits

A missing result is not a negative result, and a difference that is not significant is not shown to be zero. Compute significance only from per-run values you were given: with means alone, ask for the runs. Report unfavourable cases with the same weight as favourable ones.

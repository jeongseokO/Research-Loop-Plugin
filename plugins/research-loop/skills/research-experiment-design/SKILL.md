---
name: research-experiment-design
description: Plan an experiment, or check a plan before compute is spent. Asked as "design an experiment for this", "what should we run", "실험 설계해줘", "이 계획 점검해줘". Not for reading results that are already in (analyze-results, evaluate) or recording a finished run (the experiment record's own template).
---

# Design an experiment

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

The question the experiment serves, its hypothesis, earlier experiments and their settings, the dataset pages, and the budget and deadline in the plan.

## Steps

1. Decision first: what will be done differently for each outcome. When every outcome leads to the same next step, the experiment is not needed.
2. Write the hypothesis and the prediction before running: the expected direction and rough size, and the result that would count against it. With none given, propose one from the numbers at hand, mark it as yours and ask.
3. Variables: what is changed (one thing per comparison), what is measured (the metric and why it measures the claim, with time and memory beside quality), and what is held fixed (data, budget, tuning effort, evaluation code, seeds).
4. Comparisons: the strongest fair baseline and a simple one, one ablation for each component that is credited, and a control that should show no effect, to catch a broken pipeline.
5. Enough runs to see the predicted size over the spread, with seeds and splits fixed in advance, not chosen afterwards. With no spread known, ask for the runs' values or measure it in the pilot.
6. Order by cost: a pilot that can fail in minutes, then the smallest run that can decide, then the full grid only if still needed. State the stop rule and the compute estimate.

## Answer

Table: condition | what changes | what is fixed | metric | predicted. Then the run order with costs, the stop rule, and what each outcome leads to.

Example row (invented): control without rescoring | rescoring off | data, budget, seeds 0 to 4 | recall@10 | drops 3 to 5 points; no drop means rescoring is not the cause.

## In Research Loop

An experiment record per get_guide(topic:record, type:experiment), with the prediction in fields.prediction before any run, linked to its question and method. Running it is a separate decision by the person.

## Limits

A design is not permission to run. Do not add a condition that cannot change the decision. When the metric, split or seeds change after results are seen, say so on the page.

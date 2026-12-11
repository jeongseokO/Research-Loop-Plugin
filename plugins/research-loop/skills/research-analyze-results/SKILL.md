---
name: research-analyze-results
description: Read a finished set of runs and say what happened, why, and what it changes. Asked as "analyze these results", "what do these numbers say", "실험 결과 분석해줘", "결과 해석해줘". Not for a verdict on one claim (evaluate), attacking an argument (critique) or drawing the figure.
---

# Analyse experimental results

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

The experiment pages with their run inventory and settings, the numbers per run and per task and not a summary alone, the prediction written before the run, and the logs of the runs that failed.

## Steps

1. Inventory first: for each condition the runs planned, finished, failed and left out, and the metric with its direction and unit. With no numbers per run, describe only: nothing here says one condition beats another.
2. Trust the numbers before explaining them: a known baseline reproduces its reported value, a control shows no effect, train and test do not overlap, and both sides share data, metric, budget and evaluation code. Suspect an odd number of a bug, then a difference in setup, then too few runs, and only then a real effect. A failed check opens the answer, and what it touches is worded as unconfirmed.
3. Table every condition, per task as well as overall: the value, the change in the metric's own unit (points for a rate) and in relative terms, the spread or interval, and the cost (time, memory, compute). The losses stay in.
4. Observations, apart from explanations: what holds across tasks, scales and seeds, where a trend bends or reverses, the outliers, and where the prediction failed. With few runs show each run or an interval, not a mean alone; say how many comparisons were looked at.
5. For each observation worth explaining write two or more mechanisms and what each predicts that the others do not. Mark each: shown by a result here, suggested, or speculation.
6. Rank the follow-ups by information per cost: the ablation, control or error analysis that separates the explanations left standing, each with its hypothesis, the one change, and what each outcome would mean.

## Answer

Table: condition | value and spread | change | cost | note. Then the observations, the explanations with their status, what is supported and what is open, and the ranked follow-ups.

Example row (invented): cache 4k | 86.0, spread 0.7 over 3 seeds | -6.0 points (-6.5%) | 0.89x decoding time | past the 5-point limit set before the run.

## In Research Loop

The table and observations on the analysis page under 알게 된 것, open explanations under 남은 의문, record_result_meaning for the question it answers. A follow-up becomes an experiment record with its prediction once the person chooses it.

## Limits

Do not say the table again as prose: say what it means. An explanation with no result behind it is a hypothesis. More runs of the same kind are worth it only to test a named alternative. A cell with no measurement reads "not measured", never an estimate.

# Design an experiment

Plan an experiment, or check a plan before compute is spent. Asked as "design an experiment for this", "what should we run", "실험 설계해줘", "이 계획 점검해줘".

Not for reading results that are already in (analyze-results, evaluate) or recording a finished run (the experiment record's own template).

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

An experiment record per get_guide(topic:record, type:experiment), with the prediction in fields.prediction before any run and the model it starts from in fields.startModel, linked to its question and method. Running it is a separate decision by the person.

## Limits

A design is not permission to run. Do not add a condition that cannot change the decision. When the metric, split or seeds change after results are seen, say so on the page.

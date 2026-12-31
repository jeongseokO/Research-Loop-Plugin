# Design, review and revise an experiment

Design or audit a protocol, including retrospective reviews. Asked as "design an experiment", "review the plan", "실험 설계해줘", "이 실험 설계를 점검해 주세요", "다시 설계해줘".

Not for choosing a direction (direction) or judging measured effects (analyze-results, evaluate).

## Read first

Use the actual draft or get_research_page for a saved plan. If unavailable, request it. Identify its version and outcomes seen. Check the question, prior runs, settings, data, units, budget and deadline.

## Steps

1. Decision. Define the target population, primary outcome, contrast, units and smallest meaningful difference, with reasons. State the hypothesis, a plausible rival, their different predictions and what would refute each. Quantify if supported. If no outcome changes a decision, recommend stopping.
2. Comparison. Specify each arm and what stays fixed. Use a strong fair baseline, a simple control and targeted ablations where informative. Cross factors to test interactions. In ML match starting model, exposure, tuning budget and scoring unless varied by design. Separate selection from testing and check group or time leakage. Compare latency and memory alongside quality for efficiency claims.
3. Replication. Identify assignment, observation and analysis units and which are independent. Randomize within relevant blocks, pair or blind where feasible. Explain residual confounding. Account for clustering and repeated measures. Items from one run cannot establish training stability.
4. Feasibility. Justify coverage or independent sample size by precision, power or budget sensitivity. Check access, consent and approvals as needed. Show assumptions and arithmetic, including attrition, time and compute. If unknown variability prevents planning, propose a capped pilot with a decision rule. Defer confirmation.
5. Analysis. Prespecify the estimator and uncertainty at the right unit, exclusions, missing or failed runs, multiple comparisons and stopping. Map favorable, contrary and inconclusive outcomes to different actions. A nonsignificant result alone cannot establish equivalence.
6. Audit the plan as written, including your own draft. For each check cite a passage or gap, explain its impact and mark pass, revise or blocked. Justify exceptions. Missing critical input blocks readiness. Otherwise any defect requires revision. All five must pass for the stated scope to be ready. For design or redesign, fix what you can, then reread and recheck all five. Never weaken criteria to pass. Stop when ready or stuck. Show open issues and ask only for decisive inputs. For review alone, offer fixes only.

## Answer

Table: check | plan evidence | verdict | risk | smallest fix. Give the verdict per version, changes, residual limits and, when designing, the revised protocol by arm. Label self-review.

Example row (invented): comparison | B trains twice as long | revise | extra training explains gain | match tokens.

## In Research Loop

Save only when asked. Use get_guide(topic:record, type:experiment). Link question and method. Put protocol under 실험 설계, model in fields.startModel if relevant and prior forecast in fields.prediction. Verify the saved revision.

## Limits

A design is not permission to run. Never backfill predictions or invent thresholds. Preserve the original after outcomes. Label post hoc changes exploratory and confirm on fresh evidence.

See the [worked review and sources](../examples/experiment-design.md) for a redesign with paired runs.

# Design, review and revise an experiment

Plans and retrospective audits. "design an experiment", "review the plan", "실험 설계해줘", "이 실험 설계를 점검해 주세요", "다시 설계해줘".

Not for judging outcomes alone (evaluate).

## Read first

Read any draft (get_research_page if saved), version, outcomes seen, logs and limits. On surprise check noise and artifacts first. Which assumption is in doubt? State a revised hypothesis explaining both the pattern and exception. From assumptions derive a bound, prediction or counterexample before runs. Label and cap exploration.

## Steps

1. Decision. What would tuning leave unanswered? For research, propose a deeper question and say who benefits and how. Keep the goal. Define population, primary outcome, contrast, units and smallest worthwhile effect with reasons. Weigh learning per cost from success and failure against reanalysis, other questions and stopping. Compare target gap, recent gains, paired uncertainty and complexity. Tiny gains can matter. Without value or a credible path to target, propose no runs, even for ranking. Then suggest a pivot or pause and what would reopen it.
2. Comparison. What rival could produce the ideal result? State divergent predictions and the cheapest test separating them. Seek counterexamples in logs. For mechanisms, where feasible pair removal with restoration or an independent intervention, each with matched controls. Explain what mixed results would still support. Specify arms, strong baseline and constants. Cross interacting factors. Match ML initialization, exposure, tuning and scoring unless intentionally varied. Separate selection from testing. Check group/time leakage. For efficiency give quality, latency and memory.
3. Replication. Identify assignment, observation, analysis and independent units. Block, randomize, pair or blind as feasible. Address confounds, clustering and repeats. Items within one run cannot show training stability.
4. Feasibility. Justify sample size and repeats by precision, power or sensitivity. Spare budget alone cannot justify repeats. Check access, consent and approvals. Show attrition, time and compute arithmetic. If needed, cost a capped pilot with a decision rule.
5. Analysis. Prespecify estimator, uncertainty by unit, exclusions, failures, missingness, multiplicity, stopping and actions for positive, negative and unclear results. Nonsignificance cannot establish equivalence. For discovery predict a new case from a rule before looking. Specify what would narrow or refute it.
6. Audit all drafts including yours. Cite evidence or gaps and impact. Mark pass, revise or blocked. Justify exceptions. Missing essentials block readiness. All five must pass. Review only suggests fixes. Otherwise revisit the question, fix and recheck until ready or stuck. Never relax criteria.

## Answer

Table: check | plan evidence | verdict | risk | smallest fix. Label self-review. Give each verdict, changes and limits. Show revised arms or next analysis. Lead with any revised hypothesis.

Example row (invented): comparison | twice the tokens | revise | exposure | match tokens.

## In Research Loop

Save on request via get_guide(topic:record, type:experiment). Link question and method. Use 실험 설계, model in fields.startModel, prior forecast in fields.prediction. Verify revision.

## Limits

A design is not permission to run. Never invent cutoffs or backfill forecasts. Preserve the original. Label post hoc changes exploratory and confirm on fresh evidence.

See the [worked review and sources](../examples/experiment-design.md) for a paired redesign and a surprise that changes the question.

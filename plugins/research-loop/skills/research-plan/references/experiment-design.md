# Design, review and revise an experiment

Plans and retrospective audits. "design an experiment", "review the plan", "실험 설계해줘", "이 실험 설계를 점검해 주세요", "다시 설계해줘".

Not for judging outcomes alone (evaluate).

## Read first

Read draft, question, agreed settings and decisions (get_research_page), human replies (get_project_discussion), your prior report (get_implementation_report), version, outcomes, logs and limits. Unsent changes are proposals. Surprise? Check noise and artifacts. Revise assumptions to explain pattern and exception. Derive a bound, prediction or counterexample before runs. Label and cap exploration.

## Steps

1. Decision. What deeper question would tuning miss? Keep the goal. Who benefits and how? Justify population, primary outcome, contrast, units and smallest worthwhile effect. Compare learning per cost on success and failure to reanalysis, alternatives and stopping. Weigh target gap, recent gains, paired uncertainty and complexity. Tiny gains can matter. No value or credible path to target? Even for ranking, propose no runs. Propose a pivot or pause and when to reopen.
2. Comparison. Name a rival explaining success, divergent predictions and cheapest separating test. Seek counterexamples in logs. For mechanisms pair removal with restoration or independent intervention where feasible, with matched controls. Interpret mixed results. Specify arms, strong baseline and constants. Cross interacting factors. Match ML initialization, exposure, tuning and scoring unless deliberately varied. Separate selection and test. Check group/time leakage. For efficiency give quality, latency and memory.
3. Replication. Identify assignment, observation, analysis and independent units. Block, randomize, pair or blind as feasible. Address confounds, clustering and repeats. Items within one run cannot show training stability.
4. Feasibility. Justify sample size and repeats by precision, power or sensitivity, never spare budget alone. Check access, consent and approvals. Calculate attrition, time and compute. Cost capped pilots with decision rules.
5. Analysis. Prespecify estimator, uncertainty by unit, exclusions, failures, missingness, multiplicity, stopping and actions for positive, negative and unclear results. Nonsignificance cannot establish equivalence. For discovery predict a new case from a rule before looking. Specify what would narrow or refute it.
6. Audit all drafts including yours. Cite evidence or gaps and impact. Mark pass, revise or blocked. Justify exceptions. Essentials missing? Block. All five must pass. For review only, suggest fixes. Else revisit, fix and recheck until ready or stuck. Never relax criteria.

## Answer

Table: check | plan evidence | verdict | risk | smallest fix. Label self-review. Give verdicts, edits, limits and revised arms or next analysis. Lead with any revised hypothesis.

Example row (invented): comparison | twice the tokens | revise | exposure | match tokens.

## In Research Loop

On request use get_guide(topic:record, type:experiment). Link question and method. Use 실험 설계, model in fields.startModel, prior forecast in fields.prediction. Verify revision.

## Limits

A design is not permission to run. Ask before locking open choices affecting claims or cost. Explain why now. Link evidence. Compare impact and known costs per option. Recommend and explain. Never invent cutoffs or backfill forecasts. Preserve the original. Label post hoc changes exploratory and confirm on fresh evidence.

See the [worked review and sources](../examples/experiment-design.md) for a paired redesign and a surprise that changes the question.

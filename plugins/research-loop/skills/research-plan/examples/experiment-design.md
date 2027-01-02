# Can a new loss earn its extra complexity?

A synthetic review. All inputs below are invented for this example. No experiments were run. Derive the relevant effect, replication and budget anew for each project.

## What the team actually needs

For a fixed benchmark, the team would switch losses only for a gain above one accuracy point, the value it assigns to the extra maintenance. The question concerns repeat training on this benchmark. A claim about unseen domains would need a different design.

**Draft A.** Train the current loss on 10M tokens once. Give the new loss 20M tokens, pick its best seed on the test set and stop as soon as the gain is significant. Count the 2,000 test questions as replications.

## What would justify another fit?

Extra exposure could explain any advantage in Draft A. At equal exposure the loss hypothesis predicts a useful gain and the exposure-only explanation predicts none. Look for comparable checkpoints and paired predictions on development data first. If they exist, count gains and losses on the same questions. Divide the net number of corrections (corrections minus regressions) by the question count to get the accuracy gain. Even perfect correction can recover at most the baseline error rate on those items. This bound does not transfer to unseen items or new training seeds.

If the records already settle the switch under the agreed conditions, stop. If they show a gain only with longer training, ask whether to investigate exposure instead. Reopen the loss comparison if a specific failure pattern suggests it could clear the target at equal exposure. Tuning the new loss further at 20M tokens still leaves exposure confounded.

## Draft A lacks evidence for a decision

| Check | Evidence | Verdict | Risk | Smallest fix |
| --- | --- | --- | --- | --- |
| Decision | Switch above +1 point, fixed test | Pass | Limited scope | Keep it explicit |
| Comparison | 10M vs 20M, test selects seed | Revise | Exposure or selection explains gain | Match tokens, lock fresh test |
| Replication | 2,000 questions, one baseline fit | Revise | No training variance | Pair independent training restarts |
| Feasibility | No variance estimate or cost cap | Blocked | Unknown attainable precision | Obtain pilot differences and budget |
| Analysis | Stop on significance | Revise | Biased stopping | Fix run count and interval rule |

If the decision remains open and the target plausible, check for paired pilot differences and costs. Only consider a bounded development pilot if its estimate could change whether confirmation is feasible.

## Draft B uses the new pilot estimates

Assume the team supplies a separate development pilot with paired SD 1.2 percentage points, an untouched test snapshot, an estimate of two GPU-hours per fit including scoring and a 60 GPU-hour cap. It accepts a planned interval half-width of 0.5 points. These are assumptions for this example only.

- **Decision.** A useful loss effect predicts a gain above one point even at equal exposure. Extra training alone predicts no systematic gap then. A small gain need not decide between mechanisms.
- **Comparison.** Compare the current tuned loss with the same training recipe changing only the loss. Both start from the same checkpoint and use the same 10M tokens, fixed development settings, scorer and hardware. No further tuning. Check document overlap across training, development and fresh test. Seal the test until both arms and all fits are fixed. To ask whether the effect depends on exposure, cross both losses with both token counts and estimate the difference of differences. That extra question exceeds the present budget.
- **Replication.** Draw independent seeds before training and log them. Each seed defines a pair sharing data order and initialization. Randomize arm order within pair. Score both with the same fixed questions. Average the within-pair accuracy differences, new minus current. Each pair contributes once.
- **Feasibility.** Assuming roughly normal independent paired differences, 25 pairs would give a planned 95% t interval half-width of about 2.064 × 1.2 / √25 = 0.50 points. They cost 25 × 2 × 2 = 100 GPU-hours. Only 15 pairs fit, with a projected half-width of 2.145 × 1.2 / √15 ≈ 0.66 points and no retry margin. Precision is estimated, never guaranteed. Double the SD and both widths double.
- **Analysis.** Use one primary contrast with a two-sided paired t interval. Report every attempt. No early looks, seed substitutions or silent exclusions. A failed pair or budget overrun halts confirmation for review. Switch only if the lower bound exceeds +1. If the upper bound is at or below +1, retain the current loss. If the interval straddles +1, defer the decision. Reconsider only if better precision could change the choice at a justifiable cost. A wide interval cannot establish equality.

## Draft B still exceeds the budget

Decision, comparison, replication and analysis now have explicit rules in the four corresponding sections above. Feasibility still fails. The 60-hour limit cannot support the agreed precision under the pilot assumptions. Keep the current loss for now. Allocate no further fits. A narrower question about which errors differ can use the existing pilot logs if available, but cannot settle repeatability. Do not change the threshold or count more questions as training runs.

**Question for the researcher.** “The agreed precision in Draft B needs about 100 GPU-hours against a cap of 60. Should we pause, or compare error patterns in our existing logs? I recommend comparing the logs because they may explain the difference without new training. Neither option establishes the loss effect.” Attach the actual budget decision and pilot record when available. Keep the agreed threshold. A suggestion or an unsent reply does not authorize a run.

**Draft C, conditional on a real change.** If the team confirms less expensive hardware at one GPU-hour per fit under the same protocol and a timing check supports it, keep 25 pairs on that hardware, with 50 hours planned and a hard cap of 60. Recheck the decision, exposure, pairing, precision and analysis, including any hardware effect on repeatability. Only then could this pass for the fixed benchmark. Until verified, the lower cost is an open dependency.

## If the research question changes

The switch decision can end here. A separate scientific question is whether the loss helps when classes are scarce. If that rule worked, teams could choose a loss for a new dataset before training both. Only pursue this extension if the team wants it.

Suppose the new loss upweights rare classes. Imagine overall development accuracy rises but the very rarest classes get worse. Verify counts, labels, weights actually applied and variation across paired runs. If the reversal persists, question the assumption that every rare class benefits. A revised hypothesis is that weighting helps scarce classes with reliable labels but amplifies errors where labels are noisy. A rival is that scarcity alone sets the limit.

Even a gain on clean rare examples could come from larger updates. Look for clean classes that still lose. Where feasible, remove the extra weights and separately restore them on identified classes, comparing with the same weights assigned to equally sized, difficulty-matched groups at fixed total weight and exposure. If removal hurts but restoration fails, the effect may depend on other classes. That weakens a claim that local weighting alone suffices.

Before opening new data, predict a larger weighting benefit for clean than noisy labels at matched frequency. Use an independently audited label set and a common clean scorer. Prespecify the difference of the two effects. A precise reversal challenges the explanation. An imprecise contrast leaves it unresolved. Keep these post hoc ideas separate from the original forecast. Recheck cost and power before proposing any fits.

## Which judgment each source informs

- [Richard Hamming, You and Your Research (1986)](https://www.cs.virginia.edu/~robins/YouAndYourResearch.html). Ask which important question the work could answer and why that matters.
- [John R. Platt, Strong Inference (1964)](https://bio.research.ucsc.edu/~barrylab/classes/bio183w/PlattSci1964_Strong_Inference.pdf) and [George E. P. Box, Science and Statistics (1976)](https://doi.org/10.1080/01621459.1976.10480949). Choose an observation on which plausible rivals diverge. Let a surprise motivate a new test.
- [Fisher and Wishart (1930), section A](https://digital.library.adelaide.edu.au/items/83fbb59b-8bdf-43fc-a89b-6d13a2f065e2), NIST on [blocking](https://www.itl.nist.gov/div898/handbook/pri/section3/pri332.htm) and [factorial designs](https://www.itl.nist.gov/div898/handbook/pri/section3/pri333.htm). Block known nuisance variation and randomize within blocks. Cross factors when their interaction matters.
- [Penn State, STAT 502, lesson 7](https://online.stat.psu.edu/stat502/Lesson07). Count the independent assignments. In a school-randomized study, pupils share a school assignment. Plan and analyze at the corresponding level.
- [Daniël Lakens, Sample Size Justification (2022)](https://doi.org/10.1525/collabra.33267) and [Gelman and Carlin, Beyond Power Calculations (2014)](https://sites.stat.columbia.edu/gelman/research/published/retropower20.pdf). Compare attainable precision to the decision. Vary plausible effects and noise to check sign and exaggeration risk.
- [Nosek et al., The preregistration revolution (2018)](https://pubmed.ncbi.nlm.nih.gov/29531091/), [Center for Open Science, Registered Reports](https://www.cos.io/initiatives/registered-reports) and the [ASA statement on p-values](https://www.amstat.org/Asa/Files/pdfs/p-valuestatement.pdf). Plan contingencies before looking. Disclose deviations. Evaluate magnitude and uncertainty together.
- [Bouthillier et al. (2021)](https://arxiv.org/abs/2103.03098), [Dodge et al. (2019)](https://aclanthology.org/D19-1224/) and [NeurIPS Paper Checklist, items 5–8](https://neurips.cc/public/guides/PaperChecklist). Budget for the sources of variation the claim covers. Preserve splits, tuning trials, code versions, hardware and cost per condition.
- [Kapoor and Narayanan (2023)](https://pubmed.ncbi.nlm.nih.gov/37720327/). Check how test information could reach fitting or selection, including through preprocessing and related examples across splits.

The five checks and verdicts are Research Loop’s synthesis. The sources do not prescribe these labels or the numerical choices above.

# Report results: experiment → observation → cause → conclusion

The answer first, every number within reach, and a conclusion a colleague can act on. Rigor shows in how causes were tested and how sure you are, not in hedges.

- Analyze results in four steps. Always reach the last: experiment, observation, cause, conclusion (Korean 실험, 현상, 원인 규명, 결론). On a two-layer page each claim holds them, the first three in its record (section:layers). Answer first. Aim for five screens of prose. Lead with one key chart (table.chart, chart.baseline for differences), its deciding comparison and one limit. Keep full tables, other useful figures and raw examples in ## 부록 or linked pages.
- Experiment: name the question, arms, prediction and any decision threshold. State what changed together and what was matched (model, data, budget, tuning). Brief: settings, data and protocol stay on the experiment page, linked.
- Observation: pair each arm with its value, unit, direction, baseline, denominator and variation. Show the absolute and relative change when defined. Label spread or interval and each seed when few. Put a one-run ablation in its own claim with its matched baseline, apart from replicated means. Keep failures and missing cells explicit. Give each condition its own column (method, task, output length, batch), never joined in a row's name. Write numbers as the text does (1,024; −0.3), usually three significant digits, with raw values available. Examples only to show a claim: two or three, each with why it was chosen; link the rest.
- Cause: replication tests stability. It cannot separate changes made together. Which control could distinguish the explanations (unequal tuning, leakage, measurement error, noise)? Report the ablation, dose-response or error analysis with its own sample size. A bundled gain can replicate while its cause remains a hypothesis. If the test is missing, specify what to hold fixed, what to vary and which outcomes would separate the explanations.
- Conclusion: answer the question where it was tested. Apply each decision threshold separately. State what could overturn the decision and the next action. Weak evidence still concludes: "not established, because …; this check would settle it". Keep the deciding limit beside the answer, no hedge without a reason. Inconclusive (판단 보류) only when the run could not test the prediction (missing data, broken or too few by the prior rule). A missed effect challenges it.
- Runs you started: node, GPU, paths, IDs, commands, commits, environment, durations and errors go in the 구현 확인 report's runs (section:implementation). Put others under ## 재현 정보. Keep relevant costs, divergence, exclusions and bugs with the result. Your process (what you checked or not, the user's instructions, queue states) goes in your reply, never on the page.

## Example

Illustration only. Localize it.

Weak: "Caching improved accuracy and latency."

Strong:
- Experiment: does prefix reuse speed up inference without hurting accuracy? The reuse build also fixed input truncation. We matched the model, data and three seeds.
- Observation: mean accuracy rose from 69.7% to 71.8%. It rose on all three seeds. Latency fell 38%.
- Cause: with reuse off, the fix alone recovered most of the gain on one seed. We have no timing for that run. We cannot isolate the effect of reuse yet.
- Conclusion: keep the faster build for this workload. Before crediting reuse, compare both builds with truncation fixed across the same seeds. If the accuracy gap closes, credit the fix for the gain under these conditions.

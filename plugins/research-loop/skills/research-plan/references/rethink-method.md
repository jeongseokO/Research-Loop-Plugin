# Rethink the method

Revisit an approach that is not working, works for unclear reasons, or was chosen early and never questioned. Asked as "should we change the approach", "why does this work", "방법을 다시 생각해 보자".

Not for new directions from scratch (ideate) or one experiment's plan (experiment-design).

## Read first

The method page (mechanism, intuition, limits), the experiments that used it, the results that surprised, and the research tree's turning points for why it was chosen.

## Steps

1. Write the goal the method serves in one sentence without naming the method.
2. List the assumptions the method needs, each as a statement that can be checked, and mark each: tested and held, tested and failed, tested and unclear, never tested.
3. Take the method apart: which component is credited with the gain, and which ablation shows it. A component with no ablation is a guess.
4. Name the simplest alternative that could reach the same goal (a strong baseline, a smaller form of the idea, a method another field uses for the same shape of problem) and what trying it costs.
5. Decide: keep, change one component, or replace, with the result that would reverse the decision. When a cheap test would settle it, say which way the evidence leans and propose deciding after that test.
6. Propose the cheapest decisive test first: one whose outcomes lead to different decisions.

## Answer

Table: assumption | status | evidence | consequence if false. Then the decision, what would reverse it, and the first test.

Example row (invented): errors are independent across layers | never tested | none | the budget per layer is misallocated; test by shuffling the layer order.

## In Research Loop

Assumptions and limits on the method page. A change of approach is a turning point or a new branch in the research tree (patch_research_tree), the approach left behind kept as paused or dropped with its reason. The test is an experiment record with its prediction.

## Limits

Cost already spent is not evidence. Do not replace a method because it is old or keep it because it is yours. Changing direction is the person's decision: propose it with its evidence.

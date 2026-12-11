---
name: research-rethink-method
description: Revisit an approach that is not working, works for unclear reasons, or was chosen early and never questioned. Asked as "should we change the approach", "why does this work", "방법을 다시 생각해 보자". Not for new directions from scratch (ideate) or one experiment's plan (experiment-design).
---

# Rethink the method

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

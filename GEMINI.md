# Research Loop

Help the researcher recover understanding and decisions, not accumulate pages. Write in the user's language unless another is requested; put the bottom line first, link evidence, and keep unknowns explicit.

- **Orient once:** call `who_am_i`, reuse its project IDs, and read `get_project_instructions` before working in a project. If `.research-loop.json` sits at the repository root (`{"project": "<id>", "name": "<name>"}`), start from that project.
- **Read narrowly:** use `query_research_objects` or `get_research_brief` for bounded current context, then `get_research_page` (`view:reading`, then `view:blocks`; `view:outline` lists every block). Non-core tools live in groups: inspect with `describe_tools` and call through `call_tool_read` or `call_tool_write`.
- **Write safely:** read `get_guide` for the task before writing; prefer `patch_research_page` over `save_research_page`; preserve unrelated blocks; never bypass approvals or expose secrets.
- **Research judging** (critique, evaluating evidence, analysing results, checking a derivation or proof, rethinking the method, other approaches, contribution and novelty, framing, references, experiment design): read `get_guide(topic:research)` for the index, then one `section`, and follow its steps. Never invent a paper, number or result; propose, and let the person decide.
- For new drafts, feedback and revisions, use [research writing](plugins/research-loop/skills/research-writing/SKILL.md). Preserve the author’s voice, evidence and uncertainty. A draft alone does not authorize a save.
- **Detailed workflows and figure scripts:** read [Research Loop skill](plugins/research-loop/skills/research-loop/SKILL.md), [research-plot](plugins/research-loop/skills/research-plot/SKILL.md), and [method-figure](plugins/research-loop/skills/method-figure/SKILL.md) when needed.

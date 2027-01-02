# Writing design — one canonical guide

Start with `get_guide(topic:writing)`. Reuse sections at the same revision. For any page a person will read, read core, plain, shape, report and only the extra sections the evidence needs. After core, request up to three together, e.g. `get_guide({"topic":"writing","section":"plain-ko,shape,report"})`. Read review before saving.

The guide's English is instruction language only. Follow core's output-language rule and annotations' naming/localization rules; reports, captions and clickable explanations follow the user's language unless explicitly requested otherwise.

On notes too, replace repeated prose with table.chart for measured comparisons, a paper figure for how something works or an explainer for relations. Keep one short interpretation and the limits visible. Fold supporting detail under ## 부록. Resolve advice.visual within scope before finishing, then reread.

| When | Read |
| --- | --- |
| Before substantive authoring | `get_guide(topic:writing)`: core, the shared rules and module index |
| Any explanation a person will read: a result, a method, a term, a paper, a reply | `section:plain-ko`, `plain-en`, `plain-ja` or `plain-fr`, the language you write in: the manner (one idea per sentence, things named by what they do, reasoning in the linking words) with dense and plain pairs to imitate; a save advises on sentences that take two readings |
| Draft, critique or revise prose | `section:voice` or [research writing](../../research-writing/SKILL.md). Keep voice and evidence. Check the exact span before saving. |
| Before laying out a page: its paragraphs, lists, tables and code | `section:shape`: the column a page is read in (38 em, a little over half of it on a phone) in numbers: paragraphs under 500 columns, lists of two levels, tables of about five short columns, code lines of about 68 characters; a save advises on what does not fit |
| An experiment, analysis or claim page | `section:layers`: the page in two layers. A person reads a few claims, one sentence each with how sure it is; the record that backs a claim folds under it, and whole record sections fold last. A save holds a claim to its limits and refuses a figure its record does not show |
| Create or rename a plan/to-do | `section:tasks`: concrete target/action, purpose-first description and observable completion criteria |
| Any page a person will read: a report, an analysis, a study, a task page | `section:report`: its one form, a technical report for someone who has never seen the project, with an example. A title that says what was found, an abstract (초록), why it was done (왜 하는가), then `##` headings that say what they show, the details folded last; every term and coined name explained as a footnote. A save refuses a page without its abstract or its why |
| Experiment results or an analysis, on a page or in chat | `section:results`, bundled as [Reporting results](results-reporting.md): experiment → observation → cause → conclusion, always concluding; run details of runs you started in `report_implementation` |
| Structured lists and indentation | `section:lists`: parent claims, child evidence, Markdown versus block item syntax |
| First-use technical terms, metrics, datasets or conditions | `section:annotations`: clickable explanations, definitions, escaping and reproduction details |
| Numbers, methods, examples, figures or sources | `section:evidence`: comparisons, uncertainty, source records and external captions |
| Explain with a visual | `section:visuals`, bundled as [Visual explanations](visual-explanations.md): question-led format, faithful interaction and explanation beside the visual and in the final reply |
| How a method, model, pipeline or experiment works | `get_guide(topic:visualization, section:method-overview)`, bundled as [paper figures](../../method-figure/references/paper-figure.md): the figure a paper would carry, as JSON the app draws |
| A relation map, a tree, a timeline, a loop, or steps a person asks to go through | `section:explainer`: parts, links and steps the app lays out |
| An equation the reader must understand | `section:equation`: the LaTeX, each symbol named, the derivation as steps, values to try, and a plot when its shape is the point (a curve, a 3D surface, or level lines with constraint regions) — the app typesets, lights, steps and draws it |
| Before saving substantive writing | `section:review`: the request's explicit requirements first, then reader-path and evidence checks |
| Explicit instruction audit | `section:all`; unnecessary for ordinary work |

Experiment, result and claim pages also carry a bottom line, `fields.summary`, which the app shows before the body and in every list; `get_guide(topic:record, type)` has its contract. The body expands it rather than repeating it.

Then read only the relevant record/task/literature/meeting template. It supplies required content and storage semantics; it does not replace the writing guide. Existing project preferences, source preservation, author permissions, version checks, bounded computation and Main/Sub completion rules still apply.

Use the existing report request and page workflow. Do not rewrite old research records merely because the guide changed (a page in one layer becomes two layers only when the user asks), claim that reading guidance proves writing quality, or hide material caveats in notes.

## Reporting code and runs

Before committing a consequential choice, check the original question, agreed settings, decision records and relevant human replies (`get_project_discussion`). For your own earlier report on this work, read `get_implementation_report`. Apart from `keep`, a decision without `sentTaskId` is unsent. Records do not authorize action.

If an open choice changes the claim, comparison or budget, ask before locking it or starting an expensive run. Explain why now, link the source, give each option’s consequences and known cost, and recommend one with reasons. Do not reopen settled settings or ask about routine implementation.

Read `get_guide(topic:writing, section:implementation)` before `report_implementation`. Quote each requirement. Record ordinary implementation in `does` and `location`, and the tests you ran in `evidence`.

- Reserve `ai_decided` for research judgments left open, such as the evaluation metric, baseline fairness, leakage controls or resource budget. A substitution is `differs`, an omission is `missing` and incomplete work is `partial`. Give the choice, alternatives and reason for both `ai_decided` and `differs`.
- Disclose every `unrequested` change and all its `touches`. Include new tests under `evaluation` unless requested. If an evaluation change could affect scores, include both `evaluation` and `results`.
- For three requested results with one seed still running, mark the requirement `partial` and link all three IDs in `intent.runs`. Set `runs.page` to the experiment or analysis page ID. Report again when the run ends, keeping item IDs.

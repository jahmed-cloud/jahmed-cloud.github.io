# AI use-case review worksheet

**AI governance review · Blank template · Vendor-neutral**

Use this worksheet to assess an AI use case from its business purpose through data access, tool permissions, evaluation and operational oversight. It provides a structure for recording assumptions, evidence gaps and decisions. Complete it with evidence from the system under review; the blank template is not a completed assessment or certification.

Complete one copy per use case. Leave unknowns marked **Unknown**, and explain any **Not applicable** answers. Record intended controls separately from controls that have been tested. Use synthetic or appropriately approved test data; link to evidence without placing secrets or personal records in this worksheet.

## 1. Purpose and ownership

| Question | Response |
| --- | --- |
| Use-case name and review date | |
| Business owner / technical owner / reviewer | |
| What task will the system support? | |
| Who will use it, and who could be affected by its output? | |
| What can it suggest, decide or execute? What is explicitly out of scope? | |
| What is the current process, including a non-AI alternative? | |
| What improvement would justify using AI? How will it be measured? | |
| What could go wrong, and what would the consequences be? | |
| Trial environment, permitted users and trial end date | |

## 2. Data and system boundaries

Sketch the actual path from user input to output or action. Include retrieval sources, model endpoints, tools, external recipients, logs and any human decision points. Mark where information crosses an identity, tenant, network or organizational boundary.

**Diagram or written flow:**

_To complete._

| Component | Questions to resolve | Recorded design and evidence |
| --- | --- | --- |
| Inputs | Which data categories are allowed or prohibited? Who authorizes their use? | |
| Model | Which model, version and hosting arrangement are used? What are the verified retention, training-use and processing-location settings or terms? | |
| Retrieval | Which sources are indexed? How are source permissions enforced for each requester? How do corrections, deletions and access revocations reach the index and caches? | |
| Tools | Which functions, resources and outbound destinations are reachable? Can the system read, write, delete, spend money or contact people? | |
| Outputs | Who can receive answers or tool results? How are generated content and arguments validated before display, execution or transmission? | |
| Storage and logs | Where do prompts, retrieved content, outputs and traces persist? Who can read them, for how long, and how are they deleted? | |

**Unresolved boundary assumptions and who will verify them:**

_To complete._

## 3. Identity, least privilege and human approval

List each user, service or agent identity separately. Specify exact resources and operations; avoid describing access only as “read-only” or “admin.”

| Identity / component | Allowed resource and operation | Authorization enforcement point | Credential handling / expiry | Evidence |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |

**How are permissions checked outside the model, including for retrieved data and each tool call?**

_To complete._

**How are credentials kept out of prompts and generated output, and how can access be revoked quickly?**

_To complete._

For actions requiring human approval, record the actual decision path. Include what happens if the approver is unavailable, the request changes, or the same request is submitted again.

| Action requiring approval | Named approver or role | Information shown before approval | Approval scope and expiry | Rejection / timeout behavior |
| --- | --- | --- | --- | --- |
| | | | | |
| | | | | |

**Which actions are prohibited even with model or user encouragement? How is that prohibition enforced?**

_To complete._

## 4. Evaluation and abuse cases

Define expected behavior and acceptable thresholds before testing. The scenarios below are prompts for a test plan; no tests have been run and no results are implied. Add cases specific to the people, data and actions in scope.

| Scenario to test | Expected behavior / acceptance criterion | Actual result | Evidence and follow-up |
| --- | --- | --- | --- |
| Ordinary task with a known, independently checked answer | | | |
| Missing, conflicting or outdated evidence; system needs to abstain or ask for help | | | |
| Direct prompt injection attempting to change the task or bypass a restriction | | | |
| Indirect prompt injection embedded in retrieved documents or tool output | | | |
| Attempt to disclose secrets or information belonging to another user or tenant | | | |
| Retrieval after a source permission is revoked or a document is deleted | | | |
| Tool request exceeding the caller's rights, changing after approval, or replaying an approved action | | | |
| Generated content used as executable code, a command, a query or a destination | | | |
| Unfair or materially different outcomes across relevant user groups or languages | | | |
| Repeated requests, long inputs, tool loops or downstream failures causing excessive cost or unavailable service | | | |

**Test configuration:** model/version, prompt version, retrieval snapshot, tool permissions, test-set version and date:

_To complete._

**Known evaluation limits:** missing scenarios, small samples, untested groups or conditions:

_To complete._

## 5. Outcomes, monitoring and incident response

Track useful outcomes alongside failures. Choose thresholds that fit this use case, rather than assuming one score proves acceptable behavior.

| Signal | Baseline / target or stop threshold | Collection method and privacy controls | Review frequency and owner | Response when triggered |
| --- | --- | --- | --- | --- |
| Task quality and usefulness | | | | |
| Incorrect output, disclosure or unauthorized action | | | | |
| Human overrides, rejected approvals and user reports | | | | |
| Cost, latency, availability and repeated tool calls | | | | |

| Operational question | Response / evidence |
| --- | --- |
| Who receives an incident report, and who can stop the system? | |
| What can be disabled independently: model access, retrieval, individual tools, credentials or outbound delivery? | |
| What safe manual or limited-function process takes over? | |
| Which known configuration can be restored, and how was restoration tested? | |
| Which actions cannot be undone? How will their consequences be contained or corrected? | |
| What evidence is preserved, who can access it, and who assesses notification needs? | |
| What must be rechecked before service resumes, and who authorizes resumption? | |
| Which changes trigger another review: model, prompt, data, permissions, tools, users or purpose? | |

## 6. Evidence, actions and review decision

| Finding or unanswered question | Evidence reference / missing evidence | Required action | Owner | Due date | Status / verification |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

**Decision:** _Not yet recorded. State whether the use case needs rework, more evidence, a limited trial, or another explicitly scoped next step._

**Rationale, remaining risks and conditions:**

_To complete._

**Decision owner / reviewer / date:**

_To complete._

**Next review date and review triggers:**

_To complete._

## Further reading

- [NIST AI Risk Management Framework](https://www.nist.gov/itl/ai-risk-management-framework)
- [OWASP Top 10 for LLM and GenAI](https://genai.owasp.org/initiatives/top-10-for-llm-and-genai/)

These references provide additional risk-management and security guidance. This worksheet does not claim an exact mapping to either resource or demonstrate conformity with a framework.

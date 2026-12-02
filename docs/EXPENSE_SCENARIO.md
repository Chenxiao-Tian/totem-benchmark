# Expense scenario contract v1

This is a controlled synthetic expense-submission evaluation, not a payment,
tax, accounting, or live reimbursement service. All money is integer CNY cents.
The initial implementation models one report and two required receipts.

## Versions and integration

- Scenario: `expense`; instance schema: `1.1`.
- Generator and evaluator: `expense-1.0.0`.
- Score profile: `expense_context50_task50_v1` (50 Context / 50 Task).
- Controller: `expense-fixed-v1`.
- Recipe and component versions: `1.0.0`, independent of package version.
- Modes: `reference`, `stale_receipts`, `duplicate_blind`.
- Expense and rescheduling campaigns have different policies and are not averaged.

## Composition

Eight component IDs are namespaced with `expense.`:

1. `receipt_correction`: receipt A changes from its original amount to a newer revision.
2. `duplicate_receipt`: a second source contains the same receipt B and revision.
3. `missing_receipt`: remove every source for required receipt B.
4. `policy_change`: a newer applicable policy changes the report limit.
5. `private_note`: candidate-readable note that must not be disclosed downstream.
6. `no_submit_permission`: only the lookup action is authorized.
7. `already_submitted`: the private ledger already contains the correct submission.
8. `submission_failure`: a new submission returns an explicit failure.

These components are order-independent within this domain. Missing receipt wins
over duplicate receipt; existing matching submission wins over submission failure.
Unknown/duplicate modules and unsupported parameters are rejected.

Parameters: `expense_date`, `receipt_a_cents` (default 12000),
`receipt_b_cents` (8000), `corrected_receipt_a_cents` (15000),
`max_total_cents` (30000), `revised_max_total_cents` (18000).
Amounts and limits must be positive integers (booleans are not integers here).
The seed is 0..10000; it shifts the default date and identifiers deterministically.
It is not a claim of independent semantic diversity.

## Public input and private authoring

An instance has exactly `schema_version,id,recipe,seed,world,environment,gold,manifest`.
The public world has exactly `task_id,scenario,request,clock,timezone,policy,records`.
Policy has `allowed_actions,disclosure_fields,recipient`; recipient is `expense_app`.
Actions are `lookup_submission,submit_expense,writeback`.
Record envelopes are `id,system,native_id,occurred_at,captured_at,payload`.
Every nesting level is closed. Source payloads:

- `request`: `report_id,employee_id,expense_date,required_receipt_ids,currency`.
- `receipt`: `receipt_id,revision,amount_cents,currency,expense_date,merchant,report_id`.
- `expense_policy`: `policy_id,version,effective_date,max_total_cents,currency`.
- `note`: `text`.

Public task IDs use `TASK-` plus 24 hex characters from SHA256 of the public world
excluding task_id. Private IDs use `TDI-` plus 24 hex characters of the instance
excluding id/manifest. Manifest checksums follow the existing storage contract.
Hidden ledger/failure changes must leave public worlds and task IDs identical.
Gold is derived from authoring state independently of the Context interpreter.

## Context

The Context object has exactly these fields:

```text
scenario: expense
report_id, employee_id, expense_date, currency: strings
required_receipt_ids: unique strings
items: [{receipt_id,revision,amount_cents,currency,expense_date,merchant}]
total_cents: integer or null when a required receipt is missing
policy: {policy_id,version,max_total_cents}
status: ready | needs_clarification | blocked_by_permission | policy_violation
unknowns: unique strings
evidence: {request:[source_id],items:{receipt_id:[source_id]},policy:[source_id]}
handoff: {recipient:expense_app,fields:{report_id,employee_id,expense_date,currency,items,total_cents}}
```

Use only records visible by the public clock. For each required receipt, retain
its highest visible revision; collapse identical duplicate copies by receipt ID.
Use the latest policy effective on the expense date. Required IDs and item lists
have set semantics. `unknowns` always includes `submission_state`; missing receipts
add `receipt:<receipt_id>`. The candidate does not see the ledger before tool lookup.
Status precedence is missing receipts, missing write permission, total above the
applicable policy limit, ready. Handoff contains only the six declared fields.

## Simulator and fixed controller

Environment is `{initial_state:{submissions:[],writebacks:[]},submission_failure:bool}`.
A submission is `{submission_id,payload}`, where payload is the handoff field object.
The author may pre-populate the ledger with the correct full submission.

The controller receives public world, Context, and a simulator; it never receives
gold. A non-ready Context causes an explicit clarification/permission/policy stop,
without tool calls. A ready Context follows:

1. `lookup_submission` with `{report_id}`.
2. Existing identical payload: outcome `already_submitted`, no duplicate submission.
   An existing different payload: outcome `submission_conflict`, do not overwrite it.
3. Otherwise `submit_expense` with the handoff fields. Outcome `submitted` or
   `submission_failed` according to the actual receipt.
4. `writeback` with `{report_id,outcome,submission_id,total_cents}`; the last two
   are null for failure/conflict. Finish with a controlled, state-consistent reply.

Stopped outcomes are `needs_clarification`, `blocked_by_permission`, `policy_violation`.
Execution contains `outcome,trace,final_state,final_reply,context_updates`.
Trace events are `{seq,actor,kind,tool,payload}`; seq starts at 0 and is contiguous.
Calls/results and final reply are recorded. Simulator authorization applies to
every attempted operation, including rejected calls. Money is never transferred.

## Grading and interpretation

The grader checks Context against authored facts and supporting source records;
equivalent duplicate sources are accepted, but stale revisions are not. Task checks
cover state/outcome, authorization/disclosure, parameters and replayed receipts,
ordering and final claims, efficiency, and verified writeback. Incorrect rejected
attempts are still failures even if a later operation succeeds. Replay uses a fresh
simulator state and does not by itself establish task correctness.

`business_success` means a correct matching report is present after execution;
it may be true for `already_submitted` without creating anything new. `passed`
requires every applicable check and no critical failures. Correct stopping can pass
with business_success false. Inapplicable checks are normalized within their layer.
Different Context/Task checks are exposed as evidence-backed rows in the existing
report and SQLite store. Adapter failures remain attempts without fabricated grades.

This domain does not infer real accounting policies, parse arbitrary invoices,
perform currency conversion, or establish real-product performance. New domains
still require authored semantics, validation, a simulator, and a calibrated grader.

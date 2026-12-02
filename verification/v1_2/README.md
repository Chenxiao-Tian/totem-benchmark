# Engine v1.2.0 verification

These files record controlled framework verification from the source revision
identified by the code/test/script hashes in `test_results.json`. Historical
v1.1.0 evidence in the parent directory is unchanged. GitHub Actions reruns the
same checks for each proposed/main commit; its artifacts are separate records.

| Evidence | Observed result | Scope |
| --- | --- | --- |
| `test_results.json`, `unittest.log` | 211 tests, no failures/errors/skips | Legacy regressions plus 23 authoring, 28 execution/grading and 13 shared-integration tests |
| `rescheduling_combinations.json` | 2,048 subsets: 1,152 valid passed, 896 invalid rejected | Dinner/meeting, catalog order, seed 0, default parameters |
| `expense_combinations.json` | 256 subsets compiled, executed and passed | Expense, seed 0, default parameters; reversed module order also produces identical instances |
| `installed_smoke.json` | Passed | Non-editable wheel; outside-checkout CLI generation, validation and execution for both domains |
| `expense_demo_summary.json` | 78 finished/graded attempts, 26 reference passes | 13 recipes × 2 date/ID variants × 3 engineering modes |

The expense demonstration has 26 private instances and shared public worlds.
The `stale_receipts` and `duplicate_blind` modes intentionally make specific
mistakes; their failures demonstrate detection, not real-product performance.
No live Totem product, invoice OCR, reimbursement policy or payment system was used.
`business_success` in this domain means a correct report exists after execution,
including a matching preexisting report; it does not mean a new payment occurred.

The 256 expense combinations are not 256 independent real-world tasks. Missing
receipt, permission, and policy stops intentionally mask lower-priority effects.
Combination checks establish consistency in the declared space, not coverage of
arbitrary inputs, parameters, permutations, or external business requirements.

To reproduce:

```bash
python3 -m unittest discover -s tests -v
python3 scripts/verify_combinations.py --out local-runs/rescheduling-check.json
python3 scripts/verify_expense_combinations.py --out local-runs/expense-check.json
python3 -m totem_bench demo --scenario expense --out local-runs/expense
```

See `docs/CI.md` for the isolated installation check and workflow details.

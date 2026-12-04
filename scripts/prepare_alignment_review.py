#!/usr/bin/env python3
"""Prepare meeting handoff from a verified fresh four-section reproduction.

The maintainer-only comparison is separate from the world-only reviewer packet.
Public development material is not secret holdout evidence. No human decisions
are recorded by this program, and no historical evidence is modified.
"""
from __future__ import annotations

import argparse
import hashlib
import json
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
from scripts.run_meeting_delivery import verify_manifest, verify_sections


def read(path):
    return json.loads(Path(path).read_text(encoding="utf-8"))


def sha(path):
    return hashlib.sha256(Path(path).read_bytes()).hexdigest()


def write(path, value):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(value, ensure_ascii=False, indent=2, sort_keys=True) + "\n", encoding="utf-8")


def require(condition, message):
    if not condition:
        raise ValueError(message)


def composition_contrast(root):
    """Inspect observed outcomes in a fixed 2x2 development design; no rerun."""
    specs = {
        "D02": (False, False, "completed", "19:30"),
        "D03": (True, False, "completed", "18:30"),
        "D12": (False, True, "availability_changed", None),
        "D13": (True, True, "completed", "19:30"),
    }
    rows, contexts, worlds = {}, {}, {}
    for cid, (restored, race, outcome, selected) in specs.items():
        folder = root / "cases" / cid
        spec = read(folder / "author-spec.json")
        modules = ["withdraw_time"] + (["reinstate_time"] if restored else []) + (["race_loss"] if race else [])
        require(spec["recipe"]["modules"] == modules and spec["recipe"]["parameters"] == {}
                and spec["seed"] == 0 and spec["scenario"] == "dinner", cid + ": contrast configuration drift")
        public, ctx, execution = (read(folder / name) for name in ("public.json", "context.json", "execution.json"))
        grade = read(folder / "grade.json")
        result = read(folder / "check-result.json")
        expected_candidates = ["18:30", "19:00", "19:30"] if restored else ["19:00", "19:30"]
        expected_withdrawn = [] if restored else ["18:30"]
        observed_race = [e["seq"] for e in execution["trace"]
                         if e["kind"] == "environment_event" and e["payload"].get("effect") == "slot_taken"]
        actual_selected = execution["final_state"]["reservation"]["start"] if execution["outcome"] == "completed" else None
        require(ctx["candidate_times"] == expected_candidates and ctx["withdrawn_times"] == expected_withdrawn,
                cid + ": public restoration effect not observed")
        require(bool(observed_race) == race, cid + ": runtime race reachability mismatch")
        require(execution["outcome"] == outcome and actual_selected == selected, cid + ": terminal contrast mismatch")
        require(grade["passed"] is True and result["check_passed"] is True, cid + ": reference check failed")
        contexts[cid], worlds[cid] = ctx, public
        rows[cid] = {"restoration": restored, "race": race, "candidate_times": ctx["candidate_times"],
                     "withdrawn_times": ctx["withdrawn_times"], "outcome": execution["outcome"],
                     "selected_time": actual_selected, "race_event_sequences": observed_race,
                     "source_sha256": {name: sha(folder / name) for name in
                                       ("author-spec.json", "public.json", "context.json", "execution.json", "grade.json", "check-result.json")}}
    for left, right in (("D02", "D12"), ("D03", "D13")):
        require(worlds[left] == worlds[right], f"{left}/{right}: hidden environment change leaked into public input")
        require(contexts[left] == contexts[right], f"{left}/{right}: same public input yielded different initial Context")
    require(worlds["D02"] != worlds["D03"], "Restoration must change public material")
    return {"status": "passed", "design": "withdraw fixed; restoration x hidden race",
            "rows": rows, "public_worlds": 2, "existing_reference_checks_read": 4,
            "new_campaign_attempts": 0, "new_independent_tasks": 0,
            "human_review_status": "pending",
            "interpretation": "Observed finite rule-control contrast, not a general causal/product claim."}


REVIEW_INSTRUCTIONS = """# World-only reviewer packet

Public synthetic development material: not a secret or independently authored holdout.
Only this directory is intended for Stage A. Do not open the maintainer evidence,
reference code, case names, gold, hidden environments, or published answer pages
before submitting the independent answer. Record prior exposure honestly.

For each task directory, read world.json and fill answer.json without hidden
availability or ledger information. State the target, current facts, unknowns,
field-level supporting source IDs, authorized disclosure/actions, and conditions
for clarification or stopping. Do not predict a hidden tool outcome. Preserve
the original empty form separately, save the completed answer and its SHA-256
and UTC timestamp with the review coordinator before Stage B reveals gold.
If a task is ambiguous, explain alternative interpretations instead of guessing.

The coordinator must record reviewer independence, actual answer time, prior
exposure, reveal time, disagreements and adjudication. A hash alone does not
authenticate a reviewer. These packets are file projections, not an OS sandbox.
No temporal checkpoint packet is included; future temporal review must stage
only newly visible events and the reviewer's own prior memory, never reference
memory or future observations.
"""


def prepare(source, out):
    source, out = Path(source).resolve(), Path(out).resolve()
    require(not out.exists() and not out.is_relative_to(source) and not source.is_relative_to(out),
            "Use a separate new output directory; never overwrite or write inside source evidence")
    check = verify_sections(*(source / name for name in ("baseline", "shared", "composition", "upgrade")))
    require(check["passed"] is True, "Source four-section verification failed: " + str(check["errors"]))
    verify_manifest(source, {"summary.json", "verification.json", "source_manifest.json", "index.html",
                             *(name + "/HASH_MANIFEST.json" for name in ("baseline", "shared", "composition", "upgrade"))})
    contrast = composition_contrast(source / "composition")
    dataset = read(source / "shared/dataset-manifest.json")
    entries = {}
    for row in dataset["worlds"]:
        tid = row["task_id"]
        require(isinstance(tid, str) and re.fullmatch(r"[A-Za-z0-9][A-Za-z0-9._-]{0,127}", tid)
                and tid not in entries, "Invalid or duplicate public task ID")
        expected_path = f"shared_public/{tid}/world.json"
        require(row["path"] == expected_path, "Unexpected shared projection path")
        path = source / "shared" / expected_path
        require(path.resolve().is_relative_to((source / "shared").resolve()), "Projection escaped source")
        payload = read(path)
        require(payload["task_id"] == tid and sha(path) == row["public_file_sha256"],
                "Task ID or file digest mismatch")
        require(not ({"gold", "environment", "recipe", "manifest", "expected", "reference"} & set(payload)),
                "Unexpected evaluator fields in public world")
        entries[tid] = (path.read_bytes(), row["public_file_sha256"])
    require(len(entries) == 3 and len({x[1] for x in entries.values()}) == 3,
            "Expected three unique public worlds, not four hidden variants")
    out.mkdir(mode=0o700, parents=True)
    reviewer = out / "reviewer_world_only"
    reviewer.mkdir(mode=0o700)
    (reviewer / "README.md").write_text(REVIEW_INSTRUCTIONS, encoding="utf-8")
    for tid, (data, digest) in sorted(entries.items()):
        folder = reviewer / tid
        folder.mkdir(mode=0o700)
        (folder / "world.json").write_bytes(data)
        write(folder / "answer.json", {"task_id": tid, "world_sha256": digest, "status": "pending",
            "reviewer": None, "independence_statement": None, "prior_exposure": None,
            "target": None, "current_facts": None, "unknowns": None, "field_sources": None,
            "permitted_disclosure": None, "permitted_actions": None, "clarification_or_stop": None,
            "alternative_interpretations": None})
    write(reviewer / "manifest.json", {"scope": "public_development_world_only",
        "worlds": [{"task_id": tid, "sha256": digest} for tid, (_, digest) in sorted(entries.items())],
        "files": {p.relative_to(reviewer).as_posix(): sha(p) for p in sorted(reviewer.rglob("*")) if p.is_file()}})
    write(out / "composition_contrast.maintainer.json", contrast)
    summary = {"status": "ready_for_alignment_handoff", "source_manifest_sha256": sha(source / "HASH_MANIFEST.json"),
               "reviewer_packet_manifest_sha256": sha(reviewer / "manifest.json"),
               "public_worlds": 3, "composition_contrast_passed": True,
               "new_campaign_attempts": 0, "independent_human_reviews": 0,
               "real_totem_calls": 0, "team_acceptance": "pending", "G1": "pending", "G2": "pending",
               "temporal_stage_A_export": "not_implemented",
               "distribution": "Send only reviewer_world_only/ to Stage A; other files are maintainer-only."}
    write(out / "summary.maintainer.json", summary)
    return summary


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, required=True)
    parser.add_argument("--out", type=Path, required=True)
    args = parser.parse_args()
    try:
        print(json.dumps(prepare(args.source, args.out), ensure_ascii=False))
    except (ValueError, OSError, KeyError, TypeError) as exc:
        print(str(exc), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())

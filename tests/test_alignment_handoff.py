"""Alignment handoff: run actual development cases and reject tampering."""
from pathlib import Path
import json
import tempfile
import unittest

from scripts import prepare_alignment_review as handoff
from scripts import run_meeting_delivery as meeting


class AlignmentHandoffTests(unittest.TestCase):
    def test_actual_handoff_and_negative_controls(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            source, out = base / "reproduction", base / "handoff"
            meeting.run(source)
            original = handoff.sha(source / "HASH_MANIFEST.json")
            result = handoff.prepare(source, out)
            self.assertEqual(result["public_worlds"], 3)
            self.assertEqual(result["independent_human_reviews"], 0)
            self.assertEqual(result["real_totem_calls"], 0)
            self.assertEqual(result["team_acceptance"], "pending")
            self.assertEqual(result["temporal_stage_A_export"], "not_implemented")
            self.assertEqual(handoff.sha(source / "HASH_MANIFEST.json"), original)
            contrast = handoff.read(out / "composition_contrast.maintainer.json")
            self.assertEqual(contrast["public_worlds"], 2)
            self.assertEqual(contrast["rows"]["D12"]["outcome"], "availability_changed")
            self.assertEqual(contrast["rows"]["D13"]["selected_time"], "19:30")
            packet = out / "reviewer_world_only"
            manifest = handoff.read(packet / "manifest.json")
            allowed = {"README.md", "manifest.json"}
            for world in manifest["worlds"]:
                tid = world["task_id"]
                allowed.update({f"{tid}/world.json", f"{tid}/answer.json"})
                self.assertEqual(handoff.sha(packet / tid / "world.json"), world["sha256"])
                self.assertIsNone(handoff.read(packet / tid / "answer.json")["current_facts"])
                self.assertIsNone(handoff.read(packet / tid / "answer.json")["reviewer"])
            self.assertEqual({p.relative_to(packet).as_posix() for p in packet.rglob("*") if p.is_file()}, allowed)
            for path, digest in manifest["files"].items():
                self.assertEqual(handoff.sha(packet / path), digest)
            with self.assertRaises(ValueError):
                handoff.prepare(source, out)
            with self.assertRaises(ValueError):
                handoff.prepare(source, source / "unsafe")
            # A hidden-only variant must not expose a different initial Context.
            tampered = source / "composition/cases/D13/context.json"
            context = handoff.read(tampered)
            context["unexpected_field"] = "future_state"
            handoff.write(tampered, context)
            with self.assertRaisesRegex(ValueError, "different initial Context"):
                handoff.composition_contrast(source / "composition")
            with self.assertRaisesRegex(ValueError, "four-section verification failed"):
                handoff.prepare(source, base / "rejected")
            self.assertFalse((base / "rejected").exists())


if __name__ == "__main__":
    unittest.main()

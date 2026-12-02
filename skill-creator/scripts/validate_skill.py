#!/usr/bin/env python3
"""Validate agent skill directories against skill-creator structural rules."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

NAME_RE = re.compile(r"^[a-z0-9-]+$")
LINK_RE = re.compile(r"\[[^\]]*\]\(([^)#\s]+)")
MAX_LINES = 500
MAX_NAME_LEN = 64


def parse_frontmatter(text: str) -> tuple[dict[str, str], str]:
    lines = text.splitlines()
    if not lines or lines[0].strip() != "---":
        raise ValueError("missing opening YAML frontmatter '---'")
    end_idx = None
    for idx in range(1, len(lines)):
        if lines[idx].strip() == "---":
            end_idx = idx
            break
    if end_idx is None:
        raise ValueError("missing closing YAML frontmatter '---'")

    meta: dict[str, str] = {}
    for line in lines[1:end_idx]:
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if ":" not in line:
            raise ValueError(f"invalid frontmatter line: {line}")
        key, value = line.split(":", 1)
        meta[key.strip()] = value.strip().strip("\"'")
    body = "\n".join(lines[end_idx + 1 :])
    return meta, body


def validate_skill_dir(skill_dir: Path) -> list[str]:
    errors: list[str] = []
    skill_md = skill_dir / "SKILL.md"
    if not skill_md.is_file():
        return [f"{skill_dir}: missing SKILL.md"]

    content = skill_md.read_text(encoding="utf-8")
    line_count = len(content.splitlines())
    if line_count >= MAX_LINES:
        errors.append(f"{skill_md}: {line_count} lines (must be < {MAX_LINES})")

    try:
        meta, body = parse_frontmatter(content)
    except ValueError as exc:
        errors.append(f"{skill_md}: {exc}")
        return errors

    name = meta.get("name", "")
    description = meta.get("description", "")
    if not name:
        errors.append(f"{skill_md}: missing 'name' in frontmatter")
    else:
        if len(name) > MAX_NAME_LEN:
            errors.append(f"{skill_md}: name '{name}' exceeds {MAX_NAME_LEN} chars")
        if not NAME_RE.match(name):
            errors.append(f"{skill_md}: name '{name}' must be lowercase-hyphenated")
        if name != skill_dir.name:
            errors.append(f"{skill_md}: name '{name}' does not match directory '{skill_dir.name}'")

    if not description:
        errors.append(f"{skill_md}: missing 'description' in frontmatter")

    for target in LINK_RE.findall(body):
        if target.startswith(("http://", "https://", "mailto:")):
            continue
        resolved = (skill_dir / target).resolve()
        if not resolved.exists():
            errors.append(f"{skill_md}: broken relative link '{target}'")

    refs_dir = skill_dir / "references"
    if refs_dir.is_dir():
        for ref_file in refs_dir.rglob("*.md"):
            ref_text = ref_file.read_text(encoding="utf-8")
            for target in LINK_RE.findall(ref_text):
                if target.startswith(("http://", "https://", "mailto:")):
                    continue
                resolved = (ref_file.parent / target).resolve()
                if resolved.is_relative_to(refs_dir.resolve()):
                    errors.append(f"{ref_file}: nested reference link '{target}' violates one-level depth")

    return errors


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Validate one or more skill directories.")
    parser.add_argument("paths", nargs="+", type=Path, help="Skill directory paths")
    args = parser.parse_args(argv)

    all_errors: list[str] = []
    for path in args.paths:
        all_errors.extend(validate_skill_dir(path.resolve()))

    if all_errors:
        for err in all_errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print(f"OK: validated {len(args.paths)} skill(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))


#!/usr/bin/env python3
"""Validate commit messages against Conventional Commits and 50/72 limits."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

TYPES = "feat|fix|refactor|perf|docs|test|build|ci|chore|style|revert"
SUBJECT_RE = re.compile(rf"^(?:{TYPES})(?:\([a-z0-9._-]+\))?!?: [a-z0-9].*$")
FOOTER_RE = re.compile(r"^(?:BREAKING CHANGE:|Refs\s+#|Closes\s+#)")
MAX_SUBJECT_LEN = 50
MAX_BODY_LINE_LEN = 72


def validate_message(text: str) -> list[str]:
    lines = [line.rstrip("\r") for line in text.splitlines()]
    while lines and not lines[-1].strip():
        lines.pop()

    if not lines:
        return ["empty commit message"]

    errors: list[str] = []
    subject = lines[0]
    if len(subject) > MAX_SUBJECT_LEN:
        errors.append(f"subject exceeds {MAX_SUBJECT_LEN} chars ({len(subject)})")
    if subject.endswith("."):
        errors.append("subject must not end with a period")
    if not SUBJECT_RE.match(subject):
        errors.append("subject must match '<type>(<scope>): <lowercase imperative>'")

    if len(lines) > 1:
        if lines[1].strip() != "":
            errors.append("line 2 must be blank between subject and body")
        for idx, line in enumerate(lines[2:], start=3):
            if line.startswith("#") or "http://" in line or "https://" in line or FOOTER_RE.match(line):
                continue
            if len(line) > MAX_BODY_LINE_LEN:
                errors.append(f"line {idx} exceeds {MAX_BODY_LINE_LEN} chars ({len(line)})")

    return errors


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Validate a Git commit message.")
    parser.add_argument("file", nargs="?", type=Path, help="Optional commit message file (reads stdin if omitted)")
    args = parser.parse_args(argv)

    text = args.file.read_text(encoding="utf-8") if args.file else sys.stdin.read()
    errors = validate_message(text)
    if errors:
        for err in errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print("OK: valid commit message.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))


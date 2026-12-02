#!/usr/bin/env python3
"""Lint LLM-facing markdown artifacts against llm-standards syntax rules."""

from __future__ import annotations

import argparse
import re
import sys
from pathlib import Path

HEADING_RE = re.compile(r"^(#{1,6})\s+")
LIST_RE = re.compile(r"^(\s*)(?:[-*+]|\d+\.)\s+")
BOLD_RE = re.compile(r"\*\*[^*\n]+\*\*|__[^_\n]+__")
ITALIC_RE = re.compile(r"(?<!\*)\*(?!\*)[^*\n]+(?<!\*)\*(?!\*)")
INLINE_CODE_RE = re.compile(r"`+[^`\n]*`+")
PIPE_TABLE_RE = re.compile(r"^\s*\|.+\|\s*$")


def strip_frontmatter(lines: list[str]) -> tuple[list[str], int]:
    if lines and lines[0].strip() == "---":
        for idx in range(1, len(lines)):
            if lines[idx].strip() == "---":
                return lines[idx + 1 :], idx + 2
    return lines, 1


def lint_file(path: Path, max_lines: int | None) -> list[str]:
    raw_lines = path.read_text(encoding="utf-8").splitlines()
    if max_lines is not None and len(raw_lines) > max_lines:
        return [f"{path}: {len(raw_lines)} lines exceeds --max-lines {max_lines}"]

    lines, start_lineno = strip_frontmatter(raw_lines)
    errors: list[str] = []
    in_fence = False
    indent_unit: int | None = None

    for offset, line in enumerate(lines):
        lineno = start_lineno + offset
        stripped = line.lstrip()
        if stripped.startswith("```"):
            in_fence = not in_fence
            continue
        if in_fence:
            continue

        heading = HEADING_RE.match(line)
        if heading and len(heading.group(1)) > 2:
            errors.append(f"{path}:{lineno}: heading level > 2 ({heading.group(1)})")

        list_match = LIST_RE.match(line)
        if list_match:
            indent = len(list_match.group(1).replace("\t", "  "))
            if indent > 0:
                if indent_unit is None:
                    indent_unit = indent
                level = 1 + (indent // max(indent_unit, 1))
                if level > 2:
                    errors.append(f"{path}:{lineno}: list nesting > 2 levels")

        if PIPE_TABLE_RE.match(line):
            errors.append(f"{path}:{lineno}: pipe table is disallowed")

        cleaned = INLINE_CODE_RE.sub("", line)
        if BOLD_RE.search(cleaned):
            errors.append(f"{path}:{lineno}: bold formatting is disallowed")
        if not list_match and ITALIC_RE.search(cleaned):
            errors.append(f"{path}:{lineno}: italic formatting is disallowed")
        elif list_match:
            after_marker = cleaned[list_match.end() :] if len(cleaned) >= list_match.end() else cleaned
            if ITALIC_RE.search(after_marker):
                errors.append(f"{path}:{lineno}: italic formatting is disallowed")

    return errors


def main(argv: list[str]) -> int:
    parser = argparse.ArgumentParser(description="Lint LLM-facing markdown artifacts.")
    parser.add_argument("files", nargs="+", type=Path, help="Markdown files to lint")
    parser.add_argument("--max-lines", type=int, default=None, help="Optional max line cap")
    args = parser.parse_args(argv)

    all_errors: list[str] = []
    for file_path in args.files:
        if not file_path.is_file():
            all_errors.append(f"{file_path}: file not found")
            continue
        all_errors.extend(lint_file(file_path, args.max_lines))

    if all_errors:
        for err in all_errors:
            print(f"ERROR: {err}", file=sys.stderr)
        return 1

    print(f"OK: linted {len(args.files)} file(s).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))


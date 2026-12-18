#!/usr/bin/env python3
"""
Vernier Agent Skill Validator
Validates SKILL.md against the open Agent Skills specification, checks internal
markdown links, and verifies repository structure and component guide completeness.
"""

from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

REQUIRED_DIRS = ["references", "components", "examples", "scripts", "assets"]
REQUIRED_FILES = ["SKILL.md", "README.md", "LICENSE"]
REQUIRED_COMPONENT_SECTIONS = [
    "## Design & Anatomy",
    "## Implementation Pattern",
    "## Interaction & Keyboard Model",
    "## Accessibility (WCAG & ARIA)",
    "## Responsive Behavior",
    "## Edge Cases",
]


def parse_frontmatter(text: str) -> tuple[dict[str, str], str]:
    match = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n(.*)$", text, re.DOTALL)
    if not match:
        raise ValueError("SKILL.md must begin with YAML frontmatter delimited by '---'.")

    raw_yaml, body = match.group(1), match.group(2)
    fields: dict[str, str] = {}
    current_key: str | None = None
    multiline_buf: list[str] = []

    for line in raw_yaml.splitlines():
        if current_key and (line.startswith("  ") or line.strip() == ""):
            multiline_buf.append(line.strip())
            fields[current_key] = " ".join(part for part in multiline_buf if part).strip()
            continue

        current_key = None
        multiline_buf = []
        if ":" in line and not line.startswith(" "):
            key, val = line.split(":", 1)
            key = key.strip()
            val = val.strip()
            if val in (">-", ">", "|", "|-"):
                current_key = key
            else:
                fields[key] = val.strip('"').strip("'")

    return fields, body


def validate_skill_md(errors: list[str], warnings: list[str]) -> None:
    skill_path = ROOT / "SKILL.md"
    if not skill_path.is_file():
        errors.append("Missing required SKILL.md at repository root.")
        return

    text = skill_path.read_text(encoding="utf-8")
    try:
        fields, body = parse_frontmatter(text)
    except ValueError as exc:
        errors.append(str(exc))
        return

    name = fields.get("name", "")
    if not name:
        errors.append("SKILL.md frontmatter missing required 'name' field.")
    else:
        if len(name) > 64:
            errors.append(f"SKILL.md 'name' exceeds 64 chars ({len(name)}).")
        if not re.fullmatch(r"[a-z0-9]+(?:-[a-z0-9]+)*", name):
            errors.append(
                f"SKILL.md 'name' ('{name}') must be lowercase alphanumeric with single hyphens only."
            )
        if ROOT.name != name:
            warnings.append(
                f"Parent folder '{ROOT.name}' differs from skill name '{name}' (expected 'vernier/' when installed)."
            )

    desc = fields.get("description", "")
    if not desc:
        errors.append("SKILL.md frontmatter missing required 'description' field.")
    elif len(desc) > 1024:
        errors.append(f"SKILL.md 'description' exceeds 1024 chars ({len(desc)}).")

    line_count = len(body.splitlines())
    if line_count > 500:
        warnings.append(f"SKILL.md body is {line_count} lines (recommended <= 500 for progressive disclosure).")

    check_links(skill_path, text, errors)


def check_links(source_file: Path, content: str, errors: list[str]) -> None:
    # Ignore links inside fenced code blocks
    cleaned = re.sub(r"```.*?```", "", content, flags=re.DOTALL)
    for match in re.finditer(r"\[[^\]]+\]\(([^)]+)\)", cleaned):
        target = match.group(1).strip()
        if target.startswith(("http://", "https://", "mailto:", "#")):
            continue
        target_path = target.split("#", 1)[0]
        resolved = (source_file.parent / target_path).resolve()
        if not resolved.exists():
            errors.append(f"Broken link in {source_file.name}: '{target}' -> {resolved}")


def validate_structure(errors: list[str]) -> None:
    for d in REQUIRED_DIRS:
        if not (ROOT / d).is_dir():
            errors.append(f"Missing required directory: {d}/")
    for f in REQUIRED_FILES:
        if not (ROOT / f).is_file():
            errors.append(f"Missing required file: {f}")

    readme = ROOT / "README.md"
    if readme.is_file():
        check_links(readme, readme.read_text(encoding="utf-8"), errors)


def validate_components(errors: list[str]) -> None:
    comp_dir = ROOT / "components"
    if not comp_dir.is_dir():
        return
    guides = sorted(comp_dir.glob("*.md"))
    if len(guides) < 19:
        errors.append(f"Expected at least 19 component guides in components/, found {len(guides)}.")
    for guide in guides:
        content = guide.read_text(encoding="utf-8")
        for section in REQUIRED_COMPONENT_SECTIONS:
            if section not in content:
                errors.append(f"{guide.name} is missing required section: '{section}'")


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    validate_structure(errors)
    validate_skill_md(errors, warnings)
    validate_components(errors)

    for w in warnings:
        print(f"WARNING: {w}")
    for e in errors:
        print(f"ERROR:   {e}")

    if errors:
        print(f"\nValidation FAILED with {len(errors)} error(s).")
        return 1

    print("Validation PASSED: SKILL.md, structure, links, and component guides are valid.")
    return 0


if __name__ == "__main__":
    sys.exit(main())

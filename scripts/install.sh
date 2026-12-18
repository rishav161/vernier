#!/usr/bin/env bash
set -euo pipefail

# Vernier UI Engineering Skill Installer (macOS / Linux)
# Usage: ./scripts/install.sh [--target agents|antigravity|claude|cursor|codex|gemini] [--scope global|project] [--uninstall]

TARGET="agents"
SCOPE="global"
UNINSTALL="false"

while [[ $# -gt 0 ]]; do
  case "$1" in
    --target) TARGET="${2:-agents}"; shift 2 ;;
    --scope) SCOPE="${2:-global}"; shift 2 ;;
    --uninstall) UNINSTALL="true"; shift ;;
    -h|--help)
      echo "Usage: $0 [--target agents|antigravity|claude|cursor|codex|gemini] [--scope global|project] [--uninstall]"
      exit 0
      ;;
    *) echo "Unknown option: $1"; exit 1 ;;
  esac
done

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

if [[ "$SCOPE" == "project" ]]; then
  case "$TARGET" in
    agents|antigravity|codex) BASE_DIR="$PWD/.agents/skills" ;;
    claude) BASE_DIR="$PWD/.claude/skills" ;;
    cursor) BASE_DIR="$PWD/.cursor/skills" ;;
    gemini) BASE_DIR="$PWD/.gemini/skills" ;;
    *) echo "Invalid target: $TARGET"; exit 1 ;;
  esac
else
  case "$TARGET" in
    agents) BASE_DIR="$HOME/.agents/skills" ;;
    antigravity) BASE_DIR="$HOME/.gemini/antigravity/skills" ;;
    claude) BASE_DIR="$HOME/.claude/skills" ;;
    cursor) BASE_DIR="$HOME/.cursor/skills" ;;
    codex) BASE_DIR="$HOME/.codex/skills" ;;
    gemini) BASE_DIR="$HOME/.gemini/skills" ;;
    *) echo "Invalid target: $TARGET"; exit 1 ;;
  esac
fi

DEST_DIR="$BASE_DIR/vernier"

if [[ "$UNINSTALL" == "true" ]]; then
  if [[ -d "$DEST_DIR" ]]; then
    rm -rf "$DEST_DIR"
    echo "Uninstalled Vernier from: $DEST_DIR"
  else
    echo "Vernier is not installed at: $DEST_DIR"
  fi
  exit 0
fi

mkdir -p "$DEST_DIR"
for item in SKILL.md README.md LICENSE references components examples assets scripts; do
  if [[ -e "$REPO_ROOT/$item" ]]; then
    cp -R "$REPO_ROOT/$item" "$DEST_DIR/"
  fi
done

echo "Vernier installed successfully to: $DEST_DIR"
echo "Invoke with /vernier (where supported) or ask your agent to build/review a UI."

#!/usr/bin/env bash
# Aggiorna le skill vendorizzate in .claude/skills/ (frontend + science + scientific).
# Ri-clona i repo upstream e ricopia le skill. NON tocca la cartella globale ~/.claude.
set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
DEST="$SCRIPT_DIR/.claude/skills"
TMP="$(mktemp -d)"
trap 'rm -rf "$TMP"' EXIT

echo "→ Destinazione: $DEST"
mkdir -p "$DEST"

echo "→ Clono impeccable (pbakaus/impeccable)..."
git clone --depth 1 https://github.com/pbakaus/impeccable.git "$TMP/impeccable"

echo "→ Clono ui-ux-pro-max (nextlevelbuilder/ui-ux-pro-max-skill)..."
git clone --depth 1 https://github.com/nextlevelbuilder/ui-ux-pro-max-skill.git "$TMP/ui-ux"

echo "→ Clono science-skills (google-deepmind/science-skills)..."
git clone --depth 1 https://github.com/google-deepmind/science-skills.git "$TMP/science"

echo "→ Clono scientific-agent-skills (K-Dense-AI/scientific-agent-skills)..."
git clone --depth 1 https://github.com/K-Dense-AI/scientific-agent-skills.git "$TMP/kdense"

echo "→ Aggiorno impeccable..."
rm -rf "$DEST/impeccable"
cp -R "$TMP/impeccable/.claude/skills/impeccable" "$DEST/impeccable"

echo "→ Aggiorno suite ui-ux-pro-max..."
for s in "$TMP"/ui-ux/.claude/skills/*/ ; do
  name="$(basename "$s")"
  rm -rf "$DEST/$name"
  cp -R "$s" "$DEST/$name"
  echo "   • $name"
done

echo "→ Aggiorno science-skills (37 skill di bioinformatica/life sciences)..."
for s in "$TMP"/science/skills/*/ ; do
  name="$(basename "$s")"
  rm -rf "$DEST/$name"
  cp -R "$s" "$DEST/$name"
  echo "   • $name"
done

echo "→ Aggiorno scientific-agent-skills (138 skill: math/stat/ML/chimica/...)..."
for s in "$TMP"/kdense/scientific-skills/*/ ; do
  name="$(basename "$s")"
  rm -rf "$DEST/$name"
  cp -R "$s" "$DEST/$name"
  echo "   • $name"
done

echo "✓ Skill aggiornate. Contenuto di .claude/skills/:"
ls -1 "$DEST"

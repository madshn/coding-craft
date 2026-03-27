#!/usr/bin/env bash
set -euo pipefail

RED='\033[0;31m'
GREEN='\033[0;32m'
NC='\033[0m'

PASS=0
FAIL=0

check() {
  local desc="$1"
  shift
  if "$@" >/dev/null 2>&1; then
    echo -e "  ${GREEN}PASS${NC} $desc"
    PASS=$((PASS + 1))
  else
    echo -e "  ${RED}FAIL${NC} $desc"
    FAIL=$((FAIL + 1))
  fi
}

check_fail() {
  local desc="$1"
  shift
  if "$@" >/dev/null 2>&1; then
    echo -e "  ${RED}FAIL${NC} $desc (expected failure, got success)"
    FAIL=$((FAIL + 1))
  else
    echo -e "  ${GREEN}PASS${NC} $desc"
    PASS=$((PASS + 1))
  fi
}

for fixture in fixtures/*/; do
  name=$(basename "$fixture")
  echo ""
  echo "=== Testing $name ==="

  # Install deps
  echo "  Installing dependencies..."
  (cd "$fixture" && pnpm install --no-frozen-lockfile 2>&1 | tail -1)

  # Config import works
  check "ESLint config imports" \
    node -e "import('./${fixture}eslint.config.mjs')"

  # Biome resolves extended config
  check "Biome config resolves" \
    bash -c "cd '${fixture}' && pnpm biome check --max-diagnostics=0 known-good.ts"

  # Known-good passes Biome
  check "known-good.ts passes Biome" \
    bash -c "cd '${fixture}' && pnpm biome check known-good.ts"

  # Known-bad fails Biome
  check_fail "known-bad.ts fails Biome" \
    bash -c "cd '${fixture}' && pnpm biome check known-bad.ts"

  # Known-good passes ESLint
  check "known-good.ts passes ESLint" \
    pnpm eslint -c "${fixture}eslint.config.mjs" "${fixture}known-good.ts"

  # Known-bad fails ESLint
  check_fail "known-bad.ts fails ESLint" \
    pnpm eslint -c "${fixture}eslint.config.mjs" "${fixture}known-bad.ts"
done

echo ""
echo "=== Results ==="
echo -e "  ${GREEN}Passed:${NC} $PASS"
echo -e "  ${RED}Failed:${NC} $FAIL"
echo ""

if [ "$FAIL" -gt 0 ]; then
  echo -e "${RED}TEST MATRIX FAILED${NC}"
  exit 1
else
  echo -e "${GREEN}TEST MATRIX PASSED${NC}"
  exit 0
fi

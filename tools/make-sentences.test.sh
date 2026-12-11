#!/usr/bin/env bash
# Checks the sentence goals of the Makefile with dry runs (make -n): `make check full` must run exactly what
# `make check-full` runs (plus the one sub-make line, and a no-op line per extra word), and an unknown sentence must
# fail and name the valid ones. Run by `make test make` (also part of `make quick`).
set -euo pipefail
cd "$(dirname "$0")/.."
# Run as a top-level make: inside a recipe, MAKELEVEL > 0 turns the sentence block off.
unset MAKELEVEL MAKEFLAGS MFLAGS
export LOWPRIO=0

sentences=$(sed -n 's/^\([a-z0-9]*-[a-z0-9-]*\):.*/\1/p' Makefile)
failed=0
for joined in $sentences; do
  read -r -a words <<<"${joined//-/ }"
  want=$(make -n "$joined")
  # One `make <joined>` line first, then the joined target's own commands, then `:` for each word after the first.
  expected=$(printf 'make %s\n%s' "$joined" "$want")
  for ((i = 1; i < ${#words[@]}; i++)); do expected+=$'\n:'; done
  got=$(make -n "${words[@]}")
  if [[ "$got" != "$expected" ]]; then
    echo "FAIL: make ${words[*]} does not run $joined"
    diff <(echo "$expected") <(echo "$got") || true
    failed=1
  fi
done

if out=$(make -n check nonsense 2>&1); then
  echo "FAIL: an unknown sentence must fail"
  failed=1
elif [[ "$out" != *"unknown sentence"*"'make check full'"* ]]; then
  echo "FAIL: the unknown-sentence error must list the valid sentences, got: $out"
  failed=1
fi

if [[ "$(make help)" != *"check full"* ]]; then
  echo "FAIL: make help must show the sentence forms"
  failed=1
fi

[[ $failed == 0 ]] && echo "make sentences: $(wc -w <<<"$sentences") sentences OK"
exit "$failed"

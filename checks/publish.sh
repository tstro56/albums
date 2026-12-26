#!/bin/bash
# The only way to put a change live. Commit first, then: bash checks/publish.sh
# 1. quick checks here  2. every check on GitHub, in Chrome's and Safari's engines  3. live only if all passed
cd "$(dirname "$0")/.." || exit 1
[ -z "$(git status --porcelain)" ] || { echo "Commit your changes first."; exit 1; }
git fetch -q origin && git rebase -q origin/main || { echo "Someone else changed the same lines. Sort that out first."; exit 1; }
if [ "$1" != wait ]; then
  python3 checks/run.py quick || exit 1
  git push -q -f origin HEAD:check || exit 1
  echo "Sent to GitHub for the full check."
fi
sha=$(git rev-parse HEAD); repo=$(git remote get-url origin | sed -E 's#.*[:/]([^/]+/[^/]+)$#\1#;s#\.git$##')
for i in $(seq 1 ${TRIES:-17}); do
  s=$(gh api "repos/$repo/actions/runs?head_sha=$sha&branch=check" --jq '.workflow_runs[]|select(.name=="Checks")|.status+" "+(.conclusion//"")' 2>/dev/null | head -1)
  case "$s" in
    "completed success") git push -q origin HEAD:main && echo "All checks passed. It is live in about a minute." && exit 0; exit 1;;
    completed*) git fetch -q origin check-report && git show FETCH_HEAD:report.txt | grep -A14 "STOP\|DO NOT"; echo "NOT PUBLISHED: a check failed."; exit 1;;
  esac
  sleep 30
done
echo "Still checking (${s:-not started}). Run: bash checks/publish.sh wait"; exit 2

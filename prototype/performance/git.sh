#!/bin/bash
# restore points and worktrees on a big repo. $1 = number of files
N=$1; R=repo$N; rm -rf $R $R-wt $R.idx; mkdir $R; cd $R; git init -q .; git config user.email t@example.invalid; git config user.name t; git config gc.auto 0
python3 -I - $N <<'P'
import os,sys
n=int(sys.argv[1])
for i in range(n):
    d=f"d{i%100}/s{(i//100)%50}"
    if i<5000: os.makedirs(d,exist_ok=True)
    open(f"{d}/f{i}.ts","w").write(f"export const v{i} = {i};\n"*20)
P
t(){ local a=$(date +%s%N); "$@" >/dev/null 2>&1; local b=$(date +%s%N); echo $(( (b-a)/1000000 ))ms; }
git add -A; git commit -qm x
echo "files: $N"
echo "git status: $(t git status --porcelain)"
snap(){ GIT_INDEX_FILE=$PWD/../$R.idx git add -A && GIT_INDEX_FILE=$PWD/../$R.idx git write-tree; }
echo "restore point, empty private index: $(t snap)"
rm -f ../$R.idx; cp .git/index ../$R.idx
echo "restore point, index copied from repo: $(t snap)"
for i in 1 2 3 4 5 6 7 8 9 10; do echo "// change" >> d1/s0/f$((i*5000+1)).ts 2>/dev/null; echo x >> d2/s0/new$i.ts; done
echo "restore point after 20 changed files: $(t snap)"
echo "restore point, nothing changed: $(t snap)"
git config core.untrackedCache true; git config feature.manyFiles true; GIT_INDEX_FILE=$PWD/../$R.idx git update-index --index-version 4 --untracked-cache >/dev/null 2>&1
snap >/dev/null 2>&1
echo "restore point, with git's many-files settings: $(t snap)"
echo "new worktree: $(t git worktree add ../$R-wt -b w HEAD)"
git worktree remove --force ../$R-wt; git branch -qD w
echo "new worktree, 4 workers: $(t git -c checkout.workers=4 worktree add ../$R-wt -b w HEAD)"
echo "diff of session: $(t git diff HEAD --stat)"

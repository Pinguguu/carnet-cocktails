import re,sys
f="/root/.claude/projects/-home-user/3ba2d8bd-3e3d-5ec6-835c-419f5564b3bf.jsonl"
best=[]
for line in open(f):
    if '"job"' in line or '\\"job\\"' in line:
        urls=re.findall(r'https://export-download\.canva\.com/qJ-Wo/DAHdWJqJ-Wo/-1/0/[^"\\\s]+',line)
        if urls: best=urls
seen=[];[seen.append(u) for u in best if u not in seen]
open(sys.argv[1],"w").write("\n".join(seen)+"\n")
print(len(seen), seen[0][50:90] if seen else "")

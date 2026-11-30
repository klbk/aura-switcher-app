import sys, collections
# tokens.tsv: word kind idxInVisit way file ; out files: one line per word (cat output after Return)
rows=[l.split('\t') for l in open(sys.argv[1]).read().split('\n') if l]
outs={}
def line(f,i):
    if f not in outs:
        try: outs[f]=open(f).read().split('\n')
        except OSError: outs[f]=[]
    return outs[f][i] if i<len(outs[f]) else '∅'
n=collections.Counter(); ok=collections.Counter(); errs=[]; pos=collections.Counter()
for w,kind,k,way,f in rows:
    i=pos[f]; pos[f]+=1
    got=line(f,i).strip(); key=(kind,"first" if k=='0' else "second",way if k=='0' else "auto")
    n[key]+=1; ok[key]+= got==w
    if got!=w: errs.append(f"{kind} #{k} [{way}] {f.split('/')[-1]}: {w} → {got}")
tot=sum(n.values()); good=sum(ok.values())
print(f"right {good}/{tot}; "+"; ".join(f"{'/'.join(k)} {ok[k]}/{n[k]}" for k in sorted(n)))
print('\n'.join(errs[:60]))

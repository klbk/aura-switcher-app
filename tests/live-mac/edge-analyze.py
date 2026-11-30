import sys, collections
items=[l.split('\t') for l in open(sys.argv[1]).read().split('\n') if l]
out=open(sys.argv[2]).read().split()
tot=collections.Counter(); ok=collections.Counter(); errs=[]
for i,(k,e) in enumerate(items):
    g=out[i] if i<len(out) else '∅'; tot[k]+=1
    if g==e: ok[k]+=1
    else: errs.append(f"#{i+1} {k}: expected {e} → got {g}")
print({k: f"{ok[k]}/{tot[k]}" for k in tot}, "output words", len(out), "of", len(items))
print('\n'.join(errs[:40]))

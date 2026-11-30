import sys, collections
words=[l.split('\t') for l in open(sys.argv[1]).read().split('\n') if l]
out=open(sys.argv[2]).read().split()
ok=0; errs=[]; per=collections.Counter(); perok=collections.Counter(); prev=None; sw=swok=0
for i,(w,l,way) in enumerate(words):
    got=out[i] if i<len(out) else '∅'
    if way!='-': per[way]+=1; perok[way]+= got==w
    first= prev is not None and l!=prev; sw+=first; swok+= first and got==w
    if got==w: ok+=1
    else: errs.append(f"#{i+1} {l} [{way}]: {w} → {got}")
    prev=l
print(f"right {ok}/{len(words)}, first word after a language change {swok}/{sw}, output words {len(out)}")
if any(k!='none' for k in per): print("first word of a run, by way:", {k: f"{perok[k]}/{per[k]}" for k in per})
print('\n'.join(errs[:40]))

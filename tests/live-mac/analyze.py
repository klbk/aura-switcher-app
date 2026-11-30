import sys, re
art, out, tok = sys.argv[1:4]
orig=[l[3:] for l in open(art).read().split('\n') if l]
outl=open(out).read().split('\n')
toks=[l.split('\t') for l in open(tok).read().split('\n') if l]
W=re.compile(r"[^\W\d_]+(?:[ʼ'][^\W\d_]+)*")
c={'kept':0,'fixed':0,'missed':0,'broken':0}; issues=[]
for i,(o,u) in enumerate(zip(orig,outl)):
    ow=W.findall(o); uw=W.findall(u); tl=[t for t in toks if int(t[0])==i]
    for k,w in enumerate(ow):
        w2=uw[k] if k<len(uw) else '∅'
        t=tl[k] if k<len(tl) else None
        wr = t is not None and t[2]!=t[3]
        how = f"(meant {t[2]}, active {t[3]})" if t else ""
        if w==w2: c['fixed' if wr else 'kept']+=1
        elif wr: c['missed']+=1; issues.append(f"{i+1}: MISSED {w} → {w2} {how}")
        else: c['broken']+=1; issues.append(f"{i+1}: BROKEN {w} → {w2} {how}")
    if o!=u: issues.append(f"{i+1}: line differs\n   want: {o}\n   got:  {u}")
print(c); print('\n'.join(issues))

# Top-view run cycle, head down. 8 drawn frames; timing and stretch measured from the owner's videos
# (one stride is about 0.3 s; the body is about 1.3 times longer stretched than gathered).
import math,sys
N=8
def cap(x1,y1,x2,y2,w=52): return f'<line x1="{x1:.0f}" y1="{y1:.0f}" x2="{x2:.0f}" y2="{y2:.0f}" stroke="currentColor" stroke-width="{w}" stroke-linecap="round"/>'
def frame(i):
    a=2*math.pi*i/N; e=math.cos(a); s=math.sin(a); cx=360
    ry=140+26*e; rx=90-9*e; by=325; top=by-ry; bot=by+ry
    hy=bot+50; out=[]
    # tail: a curled plume, swinging
    sw=math.sin(a+.6); tx=cx+sw*46
    out.append(f'<path d="M{cx} {top+40:.0f}Q{cx+sw*14:.0f} {top-34:.0f} {tx:.0f} {top-62:.0f}T{tx+sw*34:.0f} {top-92:.0f}" fill="none" stroke="currentColor" stroke-width="62" stroke-linecap="round"/>')
    # hind legs: stretched back when extended, tucked under the body when gathered
    for sd,lead in ((-1,14),(1,-14)):
        if e>-.2:
            k=(e+.2)/1.2; out.append(cap(cx+sd*62,top+80,cx+sd*(96+34*k),top+70-(86*k)+lead*k,64))
    # front legs: reaching past the head when extended
    for sd,lead in ((-1,-16),(1,16)):
        if e>-.2:
            k=(e+.2)/1.2; out.append(cap(cx+sd*60,bot-50,cx+sd*(74+6*k),hy+62+78*k+lead*k,60))
        else:
            out.append(cap(cx+sd*60,bot-70,cx+sd*96,bot-84,56))   # elbows show a little when gathered
    out.append(f'<ellipse cx="{cx}" cy="{by}" rx="{rx:.0f}" ry="{ry:.0f}" transform="rotate({4*s:.1f} {cx} {by})"/>')
    # head with round, floppy ears; they flare while the dog is in the air
    fl=max(0,-s); 
    for sd in (-1,1):
        out.append(f'<ellipse cx="{cx+sd*(84+10*fl):.0f}" cy="{hy-8:.0f}" rx="36" ry="60" transform="rotate({-sd*(16+26*fl):.0f} {cx+sd*70:.0f} {hy-50:.0f})"/>')
    out.append(f'<circle cx="{cx}" cy="{hy:.0f}" r="90"/><ellipse cx="{cx}" cy="{hy-52:.0f}" rx="62" ry="46"/>')
    out.append(f'<ellipse cx="{cx}" cy="{hy+80:.0f}" rx="40" ry="38"/>')
    return "".join(out)
syms="".join(f'<symbol id="dog-top-{i}" viewBox="0 0 720 720" overflow="visible"><g fill="currentColor">{frame(i)}</g></symbol>\n' for i in range(N))
open(sys.argv[1],'w').write('<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>\n'+syms+'</defs></svg>')

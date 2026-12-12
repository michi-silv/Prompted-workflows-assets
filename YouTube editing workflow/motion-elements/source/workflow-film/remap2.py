SEG=[(0,16.7,1.0),(16.7,18.8,1.5),(18.8,19.6,1.6),(19.6,22.2,1.0),(22.2,23.4,1.4),(23.4,25.0,1.0)]
def M(t):
    o=0.0
    for a,b,f in SEG:
        if t<=a: return o
        if t<b: return o+(t-a)*f
        o+=(b-a)*f
    return o
TOTAL=M(25.0)

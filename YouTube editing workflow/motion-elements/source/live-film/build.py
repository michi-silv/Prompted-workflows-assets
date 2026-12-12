import re,os
B="../../brand/"
sym=open(B+"prompted-symbol.svg").read();sym=re.sub(r"<title>.*?</title>","",sym)
d=re.findall(r'<path[^>]*d="([^"]+)"',sym)
parts=f'<svg viewBox="0 0 256 256"><path fill="#3D5AFE" d="{d[0]}"/><path fill="#fff" fill-rule="evenodd" d="{d[1]}"/><path fill="#fff" d="{d[2]}"/></svg>'
t=open(os.environ.get("TPL","template.html")).read().replace("{{SYM}}",parts)
open(os.environ.get("OUT","film.html"),"w").write(t);print(len(t))

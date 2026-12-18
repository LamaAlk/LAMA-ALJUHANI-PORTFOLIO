import re
R='/home/claude/lama-aljuhani-portfolio/'
eng=open(R+'tools/rpt_engine.js').read()
ICON=('<svg viewBox=\\"22 22 56 52\\" aria-hidden=\\"true\\"><g fill=\\"none\\" stroke=\\"currentColor\\" stroke-width=\\"1.6\\" stroke-linecap=\\"round\\" stroke-linejoin=\\"round\\">'
'<path d=\\"M 37,39 V 29 A 3,3 0 0 1 40,26 H 60 A 3,3 0 0 1 63,29 V 39\\"/><rect x=\\"26\\" y=\\"39\\" width=\\"48\\" height=\\"25\\" rx=\\"5\\"/><line x1=\\"33\\" y1=\\"56\\" x2=\\"67\\" y2=\\"56\\"/><line x1=\\"33\\" y1=\\"46\\" x2=\\"36\\" y2=\\"46\\" stroke-width=\\"1.8\\"/><path d=\\"M 38,56 V 67 A 3,3 0 0 0 41,70 H 59 A 3,3 0 0 0 62,67 V 56\\"/></g></svg>')
def common(s):
    s=re.sub(r'<script id="rpt-engine">.*?</script>','',s,flags=re.S)
    s=s.replace('<style id="bar-print">','<script id="rpt-engine">'+eng+'</script><style id="bar-print">',1)
    old=re.search(r"pb\.innerHTML='<svg.*?</svg>';",s).group(0)
    s=s.replace(old,"pb.innerHTML='"+ICON+"';",1)
    a="pb.addEventListener('click',function(e){e.preventDefault();try{window.print()}catch(_){}});"
    if a in s: s=s.replace(a,"pb.addEventListener('click',function(e){e.preventDefault();if(window.__openReport){window.__openReport()}else{try{window.print()}catch(_){}}});")
    assert 'window.__openReport){window.__openReport()' in s
    s=s.replace('html body #mb-bar#mb-bar #mb-print svg *{stroke-width:.7!important}','')
    return s
f=R+'Dashboard_RUH_H/v4.html'; s=common(open(f).read())
s=re.sub(r'/\*RPT-BEGIN\*/.*?/\*RPT-END\*/\n','',s,flags=re.S)
m="window.drawAll=()=>"; assert s.count(m)==1
s=s.replace(m,'/*RPT-BEGIN*/'+open(R+'tools/rpt_ruh.js').read()+'/*RPT-END*/\n'+m,1); open(f,'w').write(s)
f=R+'chapters/Dashboard_MED_H.html'; s=common(open(f).read())
h="const FC=Object.fromEntries(FIELDS.map(f=>[f[0],f])); const fcol=d=>d.fc;"; assert s.count(h)==1
if 'window.__rptH=' not in s: s=s.replace(h,h+" window.__rptH=()=>({D:D,P:pool(),ST:ST,ZN:ZN});",1)
s=re.sub(r'<script id="rpt-adapter">.*?</script>','',s,flags=re.S)
s=s.replace('<script id="lx-lang">','<script id="rpt-adapter">'+open(R+'tools/rpt_medh.js').read()+'</script><script id="lx-lang">',1); open(f,'w').write(s)
f=R+'chapters/Dashboard_MED_C.html'; s=common(open(f).read())
s=re.sub(r'<script id="rpt-adapter">.*?</script>','',s,flags=re.S)
s=s.replace('<script id="lx-lang">','<script id="rpt-adapter">'+open(R+'tools/rpt_medc.js').read()+'</script><script id="lx-lang">',1); open(f,'w').write(s)
print('ok')

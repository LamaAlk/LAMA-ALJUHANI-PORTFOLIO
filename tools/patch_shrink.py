import re
CSS='<style id="bar-s80">html body #mb-bar#mb-bar#mb-bar #mb-secs a svg.mbi{width:calc(var(--u,1)*20.8px)!important}html body #mb-bar#mb-bar#mb-bar #mb-home svg,html body #mb-bar#mb-bar#mb-bar #mb-dash svg{height:calc(var(--u,1)*16px)!important}html body #mb-bar#mb-bar#mb-bar #mb-menu svg,html body #mb-bar#mb-bar#mb-bar #mb-undo svg,html body #mb-bar#mb-bar#mb-bar #mb-print svg{height:calc(var(--u,1)*15.2px)!important}</style>'
for f in ['Dashboard_RUH_H/v4.html','chapters/Dashboard_MED_H.html','chapters/Dashboard_MED_C.html']:
    s=open(f,encoding='utf8').read()
    s=re.sub(r'<style id="bar-s80">.*?</style>','',s,flags=re.S)
    i=s.rindex('</body>'); s=s[:i]+CSS+s[i:]
    open(f,'w',encoding='utf8').write(s); print(f,'ok')

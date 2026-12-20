import sys,re
CSS='''<style id="q-pbi-css">
#page-gis .q-glass{display:grid!important;place-items:center;background:linear-gradient(150deg,rgba(25,182,141,.30),rgba(11,110,91,.62) 60%,rgba(7,60,50,.78))!important;-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);box-shadow:inset 0 1px 0 rgba(255,255,255,.35),0 24px 40px -22px rgba(11,110,91,.55);border:0!important;text-align:center;color:#eafff8}
#page-gis .q-glass b{display:block;font:300 30px/1.25 var(--en,system-ui);letter-spacing:.06em;white-space:nowrap;text-transform:none}
#page-gis .q-glass small{display:block;margin-top:10px;font:300 15px/1.4 var(--en,system-ui);letter-spacing:.3em;opacity:.8}
#page-gis .q-tags{margin:0;display:flex;flex-wrap:wrap;gap:8px 14px;font:400 15px/1.6 var(--en,system-ui);color:#2e8a66}
html[lang=ar] #page-gis .q-tags{font-family:var(--font)}
</style>'''
ROW='''  <article class="q-row" id="q-pbi">
    <a class="q-card" href="chapters/powerbi-gis.html" target="_blank" rel="noopener" aria-label="Power BI + Esri GIS"><span class="q-img q-glass" dir="ltr"><span><b>Power BI + GIS</b><small>2022 · 2023</small></span></span></a>
    <div class="q-txt"><a href="chapters/powerbi-gis.html" target="_blank" rel="noopener"><i><span class="ds-en">My Work in Power BI + Esri GIS Integration, 2022 &amp; 2023</span><span class="ds-ar">أعمالي في تكامل Power BI وEsri GIS، 2022 و2023</span></i></a><p class="q-tags"><span class="ds-en">#IrrigationAndAfforestation #VehicleManagement #DashboardProjects</span><span class="ds-ar">#مشاريع_الري_والتشجير #إدارة_المركبات #مشاريع_الداشبورد</span></p></div>
  </article>
'''
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); n=0
    s=re.sub(r'<style id="q-pbi-css">.*?</style>','',s,flags=re.S)
    s=re.sub(r'  <article class="q-row" id="q-pbi">.*?</article>\n','',s,flags=re.S)
    i=s.find('class="ds-quick"')
    if i>=0:
        j=s.find('</nav>',i)
        if j>0: s=s[:j]+ROW+s[j:]; n+=1
    if '</head>' in s and n: s=s.replace('</head>',CSS+'</head>',1); n+=1
    open(f,'w',encoding='utf-8').write(s); print(f,n)

import sys,re
CSS='''<style id="xg-css">
#page-3d .xg{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;width:100vw;margin:var(--s-5,24px) calc(50% - 50vw) 0;padding:0;background:none;direction:ltr}
#page-3d .xg i{display:block;position:relative;overflow:hidden;aspect-ratio:1/1;background:#f2f2f2;border:0;border-radius:0}
#page-3d .xg i.big{grid-column:1 / span 2;grid-row:1 / span 2}
#page-3d .xg img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:transform .8s ease}
#page-3d .xg i:hover img{transform:scale(1.03)}
</style>'''
def T(n,cls,pos): return '<i%s><img src="projects/alula/gal-%s.webp" alt="" loading="lazy" style="object-position:%s"></i>'%(' class="big"' if cls else '',n,pos)
GAL='\n <div class="xg" id="xg">'+T('dallah',1,'50% 38%')+T('mug',0,'50% 45%')+T('case',0,'50% 60%')+T('haramph',0,'50% 50%')+T('sheet1',0,'50% 12%')+T('sheet2',0,'50% 22%')+'</div>'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); n=0
    s=re.sub(r'<style id="xg-css">.*?</style>','',s,flags=re.S)
    s=re.sub(r'[ \t]*<div class="xg" id="xg">.*?</div>\n?','',s,flags=re.S)
    i=s.find('id="haram-row"')
    if i>=0:
        j=s.find('</button>',i)
        k=s.find('</div>',j)   # closes .al-rows
        if j>0 and k>0: s=s[:k]+GAL.lstrip('\n')+'\n '+s[k:]; n+=1
    if n and '</head>' in s: s=s.replace('</head>',CSS+'</head>',1); n+=1
    open(f,'w',encoding='utf-8').write(s); print(f,n)

import sys,re
OLD_GLOBE='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 010 18M12 3a14 14 0 000 18"/></svg>'
NEW_GLOBE=('<svg viewBox="26 22 178 162" width="30" height="27" aria-hidden="true"><defs><mask id="dg-mask"><rect width="220" height="200" fill="#FFFFFF"/><circle cx="158" cy="138" r="50" fill="#000000"/></mask><clipPath id="dg-clip"><circle cx="158" cy="138" r="42"/></clipPath></defs>'
'<g fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><g mask="url(#dg-mask)"><rect x="30" y="26" width="154" height="104" rx="12"/><path d="M 88,130 L 76,162 H 112"/></g>'
'<g mask="url(#dg-mask)"><rect x="46" y="86" width="14" height="30" rx="3"/><rect x="66" y="64" width="14" height="52" rx="3"/><rect x="86" y="75" width="14" height="41" rx="3"/><rect x="106" y="58" width="14" height="58" rx="3"/></g>'
'<g mask="url(#dg-mask)"><circle cx="144" cy="78" r="20"/><line x1="144" y1="78" x2="144" y2="58"/><line x1="144" y1="78" x2="159" y2="65"/><line x1="144" y1="78" x2="127" y2="70"/></g>'
'<circle cx="158" cy="138" r="42"/><g clip-path="url(#dg-clip)" stroke-width="2.4"><line x1="158" y1="96" x2="158" y2="180"/><line x1="116" y1="138" x2="200" y2="138"/><ellipse cx="158" cy="138" rx="18" ry="42"/><path d="M 122,112 Q 158,125 194,112"/><path d="M 122,164 Q 158,151 194,164"/></g></g></svg>')
OLD_COPY="""b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+(s?s.innerHTML:'')+'</svg>';"""
NEW_COPY="""b.innerHTML='<svg viewBox="'+((s&&s.getAttribute('viewBox'))||'0 0 24 24')+'" aria-hidden="true">'+(s?s.innerHTML.replace(/dg-(mask|clip)/g,'dg-$1-b'):'')+'</svg>';"""
CSS=('<style id="lxm-dash">#lxm-bar#lxm-bar::before{display:none!important}'
'#lxm-bar#lxm-bar #lxm-undo svg *,#lxm-bar#lxm-bar button:not([data-page="gis"]) svg *{stroke-width:.7!important}'
'.site-nav .nav-gis svg{overflow:visible}</style>')
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); n=0
    if OLD_GLOBE in s: s=s.replace(OLD_GLOBE,NEW_GLOBE); n+=1
    if OLD_COPY in s: s=s.replace(OLD_COPY,NEW_COPY); n+=1
    if 'lxm-dash' not in s and '</head>' in s: s=s.replace('</head>',CSS+'</head>',1); n+=1
    open(f,'w',encoding='utf-8').write(s); print(f,'dashicon changes',n)

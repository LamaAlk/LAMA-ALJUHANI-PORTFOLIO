import re
import sys
UNDO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); n=0
    for a,b in [("height:calc(var(--u,1)*58px + env(safe-area-inset-bottom,0px))","height:calc(var(--u,1)*30px + env(safe-area-inset-bottom,0px))"),
      ("width:calc(var(--u,1)*44px);height:calc(var(--u,1)*42px)","width:calc(var(--u,1)*34px);height:calc(var(--u,1)*30px)"),
      ("#lxm-bar svg{width:calc(var(--u,1)*23px);height:calc(var(--u,1)*23px)","#lxm-bar svg{width:calc(var(--u,1)*15px);height:calc(var(--u,1)*15px)"),
      ("#lxm-bar .sep{flex:none;width:1px;height:calc(var(--u,1)*24px)","#lxm-bar .sep{flex:none;width:1px;height:calc(var(--u,1)*16px)"),
      ("(66*u)","(38*u)"),("(38*u)","(58*u)")]:
        if a in s: s=s.replace(a,b); n+=1
    a="  var vv=window.visualViewport, H=document.documentElement, B=document.body;\n  function setU(){"
    if "id='top250'" not in s and s.count(a)==1:
        s=s.replace(a,"  (function(){ var st=document.createElement('style'); st.id='top250'; st.textContent='html body{padding-top:250px!important}'; document.head.appendChild(st); })();\n"+a); n+=1
    a="  B.appendChild(bar); B.style.paddingBottom="
    if "lxm-undo" not in s and s.count(a)==1:
        s=s.replace(a,"  { var ub=document.createElement('button'); ub.type='button'; ub.id='lxm-undo'; ub.setAttribute('aria-label','Back'); ub.innerHTML='%s'; ub.style.cssText='position:absolute;right:calc(var(--u,1)*8px);top:0'; ub.addEventListener('click',function(){ history.back(); }); bar.appendChild(ub); }\n"%UNDO+a); n+=1
    ADD="  (function(){ document.documentElement.classList.add('lxm-on'); var st=document.createElement('style'); st.id='lxm-cards'; st.textContent='html.lxm-on .site-nav{position:relative!important;display:grid!important;grid-template-columns:repeat(3,330px)!important;justify-content:center!important;gap:36px!important;padding:56px 0 96px!important;width:100%!important;height:auto!important}html.lxm-on .site-nav .nav-gis{display:contents!important}html.lxm-on .site-nav .gis-menu{display:none!important}html.lxm-on .site-nav a{width:330px!important;height:440px!important;gap:44px!important;border-radius:36px!important}html.lxm-on .site-nav a svg{width:132px!important;height:132px!important}html.lxm-on .site-nav a span{font-size:34px!important;line-height:1.3!important}'; document.head.appendChild(st); })();\n"
    a="  (function(){ var st=document.createElement('style'); st.id='top250';"
    if 'lxm-cards' not in s and s.count(a)==1:
        s=s.replace(a,ADD+a); n+=1
    OLD='#health .sp-tbl{overflow:auto!important}'
    NEW='html body #health :is(.sp-tbl,.hb,.hb.sm,.nm-l){overflow-x:hidden!important;overflow-y:auto!important;touch-action:pan-y!important;overscroll-behavior:contain!important;-webkit-overflow-scrolling:touch}'
    if OLD in s:
        s=s.replace(OLD,NEW); n+=1
    O2='-webkit-overflow-scrolling:touch}</style>'
    N2='-webkit-overflow-scrolling:touch}@media (pointer:coarse){html #health *:not(.seg):not(.pg-on):not(#mb-secs),html #Dashboard *:not(.seg):not(.pg-on):not(#mb-secs){scrollbar-width:auto!important;scrollbar-color:auto!important}html #health *:not(.seg):not(.pg-on):not(#mb-secs)::-webkit-scrollbar,html #Dashboard *:not(.seg):not(.pg-on):not(#mb-secs)::-webkit-scrollbar{display:block!important;width:20px!important;height:20px!important;background:rgba(3,34,33,.08)!important}html #health *:not(.seg):not(.pg-on):not(#mb-secs)::-webkit-scrollbar-thumb,html #Dashboard *:not(.seg):not(.pg-on):not(#mb-secs)::-webkit-scrollbar-thumb{background:rgba(3,98,76,.75)!important;border-radius:10px!important;min-height:80px}}</style>'
    if O2 in s and '(pointer:coarse){html #health' not in s:
        s=s.replace(O2,N2); n+=1
    B50='<style id="lxm-bar50">#lxm-bar#lxm-bar{height:calc(var(--u,1)*50px + env(safe-area-inset-bottom,0px))!important}#lxm-bar#lxm-bar a,#lxm-bar#lxm-bar button{width:calc(var(--u,1)*34px)!important;height:calc(var(--u,1)*50px)!important}#lxm-bar#lxm-bar svg{width:calc(var(--u,1)*25px)!important;height:calc(var(--u,1)*25px)!important}#lxm-bar#lxm-bar .sep{height:calc(var(--u,1)*27px)!important}#lxm-bar#lxm-bar #lxm-undo{width:calc(var(--u,1)*30px)!important;right:calc(var(--u,1)*4px)!important}#lxm-bar#lxm-bar{justify-content:space-evenly!important;gap:0!important;padding-left:calc(var(--u,1)*4px)!important;padding-right:calc(var(--u,1)*36px)!important}</style>'
    if 'lxm-bar50' not in s and s.count('</head>')>=1:
        s=s.replace('</head>',B50+'</head>',1); n+=1
    NEON='<style id="lxm-neon">\n#lxm-bar#lxm-bar{background:linear-gradient(180deg,rgba(2,14,10,.97),rgba(1,8,6,.99))!important;box-shadow:0 0 calc(var(--u,1)*22px) rgba(45,255,176,.22)!important;color:#8fd2c1!important;overflow:visible!important}\n#lxm-bar#lxm-bar::before{content:"";position:absolute;left:0;right:0;top:0;height:calc(var(--u,1)*1.2px);background:linear-gradient(90deg,transparent,#2dffb0 18%,#2dffb0 82%,transparent);box-shadow:0 0 calc(var(--u,1)*7px) #2dffb0,0 0 calc(var(--u,1)*16px) rgba(45,255,176,.55);pointer-events:none}\n#lxm-bar#lxm-bar a,#lxm-bar#lxm-bar button{position:relative!important;flex-direction:column!important;gap:calc(var(--u,1)*3.5px)!important;border-radius:0!important;background:none!important;color:#8fd2c1!important;font:600 calc(var(--u,1)*6px)/1 ui-monospace,Menlo,monospace!important;letter-spacing:.08em!important;text-transform:uppercase!important}\n#lxm-bar#lxm-bar svg{width:calc(var(--u,1)*19px)!important;height:calc(var(--u,1)*19px)!important}\n\n#lxm-bar#lxm-bar .on{color:#2dffb0!important;background:linear-gradient(180deg,rgba(45,255,176,.20),rgba(45,255,176,0) 75%)!important;clip-path:polygon(14% 0,86% 0,100% 100%,0 100%)}\n#lxm-bar#lxm-bar .on::before{content:"";position:absolute;left:22%;right:22%;bottom:calc(var(--u,1)*3px);height:calc(var(--u,1)*1.4px);background:#2dffb0;box-shadow:0 0 calc(var(--u,1)*6px) #2dffb0;border-radius:2px}\n#lxm-bar#lxm-bar .sep{position:relative;width:1px!important;height:calc(var(--u,1)*30px)!important;background:linear-gradient(180deg,transparent,rgba(45,255,176,.28),transparent)!important}\n#lxm-bar#lxm-bar .sep::after{content:"";position:absolute;left:50%;top:50%;width:calc(var(--u,1)*2.4px);height:calc(var(--u,1)*2.4px);margin:calc(var(--u,1)*-1.2px) 0 0 calc(var(--u,1)*-1.2px);border-radius:50%;background:#2dffb0;box-shadow:0 0 calc(var(--u,1)*5px) #2dffb0}\n#lxm-bar#lxm-bar #lxm-undo{position:absolute!important}\n</style>'
    if 'lxm-neon' not in s and s.count('</head>')>=1:
        s=s.replace('</head>',NEON+'</head>',1); n+=1
    GLOW='<style id="lxm-glow">#lxm-bar#lxm-bar .on{background:none!important;clip-path:none!important;isolation:isolate}\n#lxm-bar#lxm-bar .on::after{content:""!important;display:block!important;position:absolute;left:-45%;right:-45%;top:-5%;bottom:-5%;background:radial-gradient(ellipse 55% 60% at 50% 62%,rgba(45,255,176,.85),rgba(45,255,176,.38) 42%,transparent 78%);filter:blur(calc(var(--u,1)*7px));mix-blend-mode:screen;pointer-events:none;z-index:-1}\n</style>'
    if 'lxm-glow' not in s and s.count('</head>')>=1:
        s=s.replace('</head>',GLOW+'</head>',1); n+=1
    s2=re.sub(r'#lxm-bar#lxm-bar button:nth-child\(1\)::after\{content:"HOME"\}.*?#lxm-bar#lxm-bar #lxm-undo::after\{content:"BACK"\}','',s,flags=re.S)
    if s2!=s: s=s2; n+=1
    open(f,'w',encoding='utf-8').write(s); print(f,'changes',n,'top250',s.count("id='top250'"),'undo',s.count('lxm-undo'),'h58',s.count('*58px + env'),'cards',s.count('lxm-cards'))

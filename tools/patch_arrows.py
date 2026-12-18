import re
UP='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 15l6-6 6 6"/></svg>'
DN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>'
OLD_ICON='ub.innerHTML=\'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>\';'
NEW_ICON="ub.innerHTML='<span data-d=\"1\" style=\"display:flex\">%s</span><span data-d=\"-1\" style=\"display:flex\">%s</span>'; ub.setAttribute('aria-label','Closer level ▲ · Previous level ▼');" % (UP,DN)
OLD_CLK="ub.addEventListener('click',function(e){ e.preventDefault(); document.getElementById('mb-back').click(); });"
NEW_CLK="ub.addEventListener('click',function(e){ e.preventDefault(); var sp=e.target.closest&&e.target.closest('[data-d]'), d=sp?+sp.getAttribute('data-d'):-1; if(window.__fxStep&&window.__fxStep(d)) return; if(d<0) document.getElementById('mb-back').click(); });   /* ARROWS: ▲ closer level, ▼ previous level */"
for f in ['Dashboard_RUH_H/v4.html','chapters/Dashboard_MED_H.html','chapters/Dashboard_MED_C.html']:
    s=open(f,encoding='utf8').read(); n=0
    if 'ARROWS:' not in s:
        for a,b in [(OLD_ICON,NEW_ICON),(OLD_CLK,NEW_CLK),
          ("var stack=[], saved=new Map(), anc=[], lock={x:0,y:0}, down=null, tm=0;","var stack=[], saved=new Map(), anc=[], lock={x:0,y:0}, down=null, tm=0, fwd=[];"),
          ("function push(p){ if(!stack.length){","function push(p,keep){ if(!keep) fwd.length=0; if(!stack.length){"),
          ("  function drag(e){","  window.__fxStep=function(d){ if(d<0){ if(!stack.length) return false; fwd.push(stack[stack.length-1]); goBack(); return true; } if(!fwd.length) return false; push(fwd.pop(),true); return true; };   /* ARROWS */\n  function drag(e){")]:
            assert s.count(a)==1,(f,a[:40],s.count(a)); s=s.replace(a,b); n+=1
    open(f,'w',encoding='utf8').write(s); print(f,n)

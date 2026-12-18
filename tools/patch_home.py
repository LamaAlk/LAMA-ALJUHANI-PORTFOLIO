import sys
UNDO='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/></svg>'
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); n=0
    for a,b in [("height:calc(var(--u,1)*58px + env(safe-area-inset-bottom,0px))","height:calc(var(--u,1)*30px + env(safe-area-inset-bottom,0px))"),
      ("width:calc(var(--u,1)*44px);height:calc(var(--u,1)*42px)","width:calc(var(--u,1)*34px);height:calc(var(--u,1)*30px)"),
      ("#lxm-bar svg{width:calc(var(--u,1)*23px);height:calc(var(--u,1)*23px)","#lxm-bar svg{width:calc(var(--u,1)*15px);height:calc(var(--u,1)*15px)"),
      ("#lxm-bar .sep{flex:none;width:1px;height:calc(var(--u,1)*24px)","#lxm-bar .sep{flex:none;width:1px;height:calc(var(--u,1)*16px)"),
      ("(66*u)","(38*u)")]:
        if a in s: s=s.replace(a,b); n+=1
    a="  var vv=window.visualViewport, H=document.documentElement, B=document.body;\n  function setU(){"
    if "id='top250'" not in s and s.count(a)==1:
        s=s.replace(a,"  (function(){ var st=document.createElement('style'); st.id='top250'; st.textContent='html body{padding-top:250px!important}'; document.head.appendChild(st); })();\n"+a); n+=1
    a="  B.appendChild(bar); B.style.paddingBottom="
    if "lxm-undo" not in s and s.count(a)==1:
        s=s.replace(a,"  { var ub=document.createElement('button'); ub.type='button'; ub.id='lxm-undo'; ub.setAttribute('aria-label','Back'); ub.innerHTML='%s'; ub.style.cssText='position:absolute;right:calc(var(--u,1)*8px);top:0'; ub.addEventListener('click',function(){ history.back(); }); bar.appendChild(ub); }\n"%UNDO+a); n+=1
    open(f,'w',encoding='utf-8').write(s); print(f,'changes',n,'top250',s.count("id='top250'"),'undo',s.count('lxm-undo'),'h58',s.count('*58px + env'))

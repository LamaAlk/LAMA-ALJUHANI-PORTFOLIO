import sys
FILL="""  (function(){ var H=document.documentElement; /* lxm-fill: on Home the banner runs down to the bottom bar */
    function fit(){ var hero=document.querySelector('header.hero.has-banner'), bar=document.getElementById('lxm-bar'); if(!hero||!bar) return;
      hero.style.removeProperty('min-height'); if(!H.classList.contains('lm-home')) return;
      var h=Math.round(bar.getBoundingClientRect().top-hero.getBoundingClientRect().top); if(h>0) hero.style.setProperty('min-height',h+'px','important'); }
    window.__lxmFill=fit; addEventListener('resize',fit); addEventListener('load',fit); if(window.visualViewport) visualViewport.addEventListener('resize',fit);
    try{ new MutationObserver(fit).observe(H,{attributes:true,attributeFilter:['class']}); }catch(_){}
    [200,800,2000].forEach(function(t){ setTimeout(fit,t); }); fit(); })();
"""
MARK="/* lxm-fill:"
ANCH="  (function(){ var st=document.createElement('style'); st.id='top250';"
for f in sys.argv[1:]:
    s=open(f,encoding='utf-8').read(); n=0
    if MARK not in s and s.count(ANCH)==1:
        i=s.index(ANCH); j=s.index('\n',i)+1
        s=s[:j]+FILL+s[j:]; n+=1
    a2="html.lxm-on .site-nav a{width:330px!important;height:440px!important;gap:44px!important"
    if a2 in s: s=s.replace(a2,"html.lxm-on body .site-nav a{width:330px!important;height:660px!important;aspect-ratio:1/2!important;gap:44px!important"); n+=1
    a3="html.lxm-on .site-nav a{width:330px!important;height:660px!important;gap:44px!important"
    if a3 in s: s=s.replace(a3,"html.lxm-on body .site-nav a{width:330px!important;height:660px!important;aspect-ratio:1/2!important;gap:44px!important"); n+=1
    a4="padding:56px 0 96px!important"
    if a4 in s and 'lxm-cards' in s: s=s.replace(a4,"padding:30px 0 40px!important"); n+=1
    a="height:440px!important;gap:44px!important"
    if a in s: s=s.replace(a,"height:660px!important;gap:44px!important"); n+=1
    H2='<style id="lxm-home2">html.lxm-on body header.hero .site-nav#site-nav,html.lxm-on body header.hero nav.site-nav,html.lxm-on body .site-nav{padding:30px 0 24px!important}html.lxm-on body .site-nav a{box-sizing:border-box!important;padding:0 0 130px!important;justify-content:center!important}html.lxm-on.lm-home body{padding-bottom:0!important}html.lxm-on.lm-home body header.hero.hero-img.has-banner::before{background-repeat:no-repeat!important;background-size:auto 135%!important;background-position:center 45%!important;-webkit-mask-image:none!important;mask-image:none!important;box-shadow:inset 0 220px 180px -80px #080f0e!important}html.lxm-on body .site-nav a svg,html.lxm-on body .site-nav a svg *{stroke-width:.5!important;vector-effect:none}</style>'
    import re as _re; s=_re.sub(r'<style id="lxm-home2">.*?</style>','',s,flags=_re.S)
    if '</head>' in s: s=s.replace('</head>',H2+'</head>',1); n+=1
    open(f,'w',encoding='utf-8').write(s); print(f,'fill',n,s.count(MARK),'h660',s.count('height:660px!important;gap:44px'))

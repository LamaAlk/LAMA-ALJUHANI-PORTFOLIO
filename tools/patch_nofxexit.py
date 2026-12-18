fs=['Dashboard_RUH_H/v4.html','chapters/Dashboard_MED_H.html','chapters/Dashboard_MED_C.html']
R=[("{ stopE(e); goBack(); return; }   /* a card shown alone: tap closes it","{ return; }   /* NOFX: tapping inside an enlarged card never closes it (only the bottom back button does) */   /* a card shown alone: tap closes it"),
("    stopE(e); goBack();\n  },true);","    stopE(e);   /* NOFX: a tap outside the enlarged card does nothing (only the bottom back button exits) */\n  },true);"),
("addEventListener('keydown',function(e){ if(e.key==='Escape') goBack(); });","/* NOFX: Escape no longer exits the enlarged card */")]
for f in fs:
    s=open(f,encoding='utf8').read()
    for a,b in R:
        if b in s: continue
        assert s.count(a)==1,(f,a[:30],s.count(a)); s=s.replace(a,b)
    open(f,'w',encoding='utf8').write(s); print(f,'ok')

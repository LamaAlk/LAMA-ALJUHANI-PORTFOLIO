/* RUH report adapter (module scope): builds the report config from the live dashboard data and current filter */
function rptCfg(){
  const N=n=>Math.round(n).toLocaleString('en-US'), FA=FACF, HS=ALLF, RP=window.__RPT;
  let mx=0; for(const f of FAC) mx=Math.max(mx,Math.abs(f.x-KT.x),Math.abs(f.z-KT.z));
  const R=RP.nice(mx), pts=FA.map(f=>[f.x-KT.x,-(f.z-KT.z)]);
  const quads=QN.map((n,k)=>({n:0,t:''})); for(const f of FA) quads[qOf(f.x,f.z)].n++; quads.forEach((q,k)=>q.t=QN[k]+' · '+N(q.n));
  let nn=0,nc=0; for(let i=0;i<FA.length;i++){ let b=1e9; for(let j=0;j<FA.length;j++){ if(i===j) continue; const d=Math.hypot(FA[i].x-FA[j].x,FA[i].z-FA[j].z); if(d>0.005&&d<b) b=d; } if(b<1e9){ nn+=b; nc++; } }
  const beds=HS.reduce((s,x)=>s+x.beds,0), top=[...HS].sort((a,b)=>b.beds-a.beds), t10=top.slice(0,10).reduce((s,x)=>s+x.beds,0);
  const cls={A:0,B:0,C:0,D:0}; for(const h of HS){ const b=h.beds; cls[b>=500?'A':b>=250?'B':b>=100?'C':'D']++; }
  const cnt=new Map(); for(const f of FA) if(f.d) cnt.set(f.d,(cnt.get(f.d)||0)+1);
  const mu=new Map(); for(const d of DG){ if(!inF(d)) continue; const m=mu.get(d.b)||{a:0,n:0}; m.a+=d.a||0; m.n+=cnt.get(d)||0; mu.set(d.b,m); }
  const dens=[...mu].filter(([b,m])=>m.a>0).map(([b,m])=>({l:b.replace(/^بلدية\s+/,''),v:m.n/m.a})).sort((a,b)=>b.v-a.v).slice(0,6).map(x=>({...x,s:x.v.toFixed(2)}));
  const cat={}; for(const f of FA){ const o=cat[f.cat]||(cat[f.cat]={g:0,p:0}); if(f.s) o.p++; else o.g++; }
  const t1=Object.entries(cat).map(([n,o])=>[n,o.g,o.p,o.g+o.p]).sort((a,b)=>b[3]-a[3]).map(r=>[r[0],N(r[1]),N(r[2]),N(r[3])]);
  const st=new Map(), get=d=>{let o=st.get(d); if(!o){o={d,cl:0,n:0,cats:new Set(),beds:0}; st.set(d,o);} return o;};
  for(const f of FAC){ if(!f.d||!inF(f.d)) continue; const o=get(f.d); o.n++; o.cats.add(f.c); if(f.cl>1) o.cl++; }
  for(const x of HS){ if(x.dd&&inF(x.dd)) get(x.dd).beds+=x.beds; }
  const L=[...st.values()], pick=(list,val,txt)=>list.filter(o=>val(o)>0).sort((a,b)=>val(b)-val(a)).slice(0,3).map(o=>o.d.n+' ('+txt(o)+')');
  const w=(name,arr)=>[name,arr[0]||'—',arr[1]||'—',arr[2]||'—'];
  const t2=[w('رفاهية الوصول',pick(L,o=>o.cl,o=>N(o.cl)+' منشأة')),w('رفاهية التكامل',pick(L,o=>o.n*o.cats.size/6,o=>N(o.n)+' منشأة · '+o.cats.size+' أصناف')),w('رفاهية السعة',pick(L.filter(o=>o.d.pop),o=>o.beds/o.d.pop*1000,o=>(o.beds/o.d.pop*1000).toFixed(1)+' سرير/1000 نسمة'))];
  const need=DG.filter(d=>d.pop>0&&inF(d)).map(d=>({d,c:cnt.get(d)||0,v:d.pop/((cnt.get(d)||0)+1)})).sort((a,b)=>b.v-a.v).slice(0,5);
  const ds=DG.filter(inF), G5=RP.groups(ds,d=>cnt.get(d)||0,5), gi=new Map(); G5.forEach((g,k)=>g.items.forEach(d=>gi.set(d,k)));
  const gr=G5.map(()=>({A:0,B:0,C:0,g:0,p:0})); for(const f of FA){ const k=f.d?gi.get(f.d):undefined; if(k!==undefined){ if(f.s) gr[k].p++; else gr[k].g++; } }
  for(const h of HS){ const k=h.dd?gi.get(h.dd):undefined; if(k===undefined) continue; const b=h.beds; if(b>=500) gr[k].A++; else if(b>=250) gr[k].B++; else if(b>=100) gr[k].C++; }
  const t4=G5.map((g,k)=>{ const dv=g.items.filter(d=>d.dens>0).map(d=>d.dens), av=dv.length?dv.reduce((s,v)=>s+v,0)/dv.length:0; return ['المجموعة '+(k+1),N(g.items.length),(g.min===g.max?N(g.min):N(g.min)+'–'+N(g.max)),N(gr[k].A),N(gr[k].B),N(gr[k].C),N(gr[k].p),N(gr[k].g),av?N(av):'—']; });
  const t3=need.map(x=>[x.d.n,N(x.d.pop),N(x.c)]);
  return {title:'مؤشرات الرفاهية المكانية للخدمات الصحية بأحياء منطقة الرياض',email:'lama.alkalbi@outlook.sa',
    scopeR:'النطاق: '+((FZ||FB)?[FZ,FB].filter(Boolean).join(' · '):'كامل منطقة الدراسة'),scopeL:'مؤشرات الخدمات الصحية',
    kpis:[{v:N(FA.length),l:'منشأة صحية'},{v:N(HS.length),l:'مستشفى'},{v:N(beds),l:'سرير'}],
    mapsTitle:'التحليل المكاني للخدمات الصحية',center:'مركز الإحداثيات: حديقة الملك سلمان (0 ، 0)',scale:'المقياس الموحد: ±'+R+' كم لكل محور',R,
    mapA:{title:'الخريطة الاتجاهية',pts,quads},mapB:{title:'الخريطة الحرارية',pts},heatLo:'منخفضة',heatHi:'مرتفعة',
    mapNote:'الخريطتان مرسومتان برمجيًا من المواقع الفعلية لـ '+N(FA.length)+' منشأة صحية بعد التصفية الحالية، على شبكة إحداثيات بالكيلومتر ومقياس موحد.',
    insights:[(beds?Math.round(100*t10/beds):0)+'% من إجمالي الأسرّة في أكبر 10 مستشفيات.',(nc?Math.round(1000*nn/nc):0).toLocaleString('en-US')+' م متوسط المسافة إلى أقرب منشأة صحية.'],
    charts:[{title:'أكبر المنشآت من حيث السعة',unit:'الوحدة: سرير',type:'h',items:top.slice(0,5).map(x=>({l:x.name,v:x.beds,s:N(x.beds)})),note:'متوسط المنطقة '+N(AVGB)},
      {title:'تصنيف المستشفيات',unit:'الوحدة: مستشفى',type:'v',items:['A','B','C','D'].map(k=>({l:k,v:cls[k],s:N(cls[k])})),note:'A ≥ 500 · B 250–499 · C 100–249 · D < 100 سرير'},
      {title:'كثافة المنشآت حسب البلدية',unit:'الوحدة: منشأة/كم²',type:'h',items:dens}],
    tables:[{title:'الخدمات الصحية حسب التصنيف',cols:['التصنيف','حكومي','خاص','العدد'],rows:t1,w:['46%','18%','18%','18%']},
      {title:'مجموعات الأحياء الخمس المتشابهة في عدد المنشآت الصحية',cols:['المجموعة','عدد الأحياء','عدد المنشآت في الحي','مستشفيات مستوى A','مستشفيات مستوى B','مستشفيات مستوى C','منشآت خاصة','منشآت حكومية','متوسط الكثافة السكانية (نسمة/كم²)'],rows:t4,w:['11%','9%','12%','10%','10%','10%','10%','10%','18%']},
      {title:'الأحياء الأعلى في مؤشرات الرفاهية الصحية',cols:['المؤشر','الحي الأول','الحي الثاني','الحي الثالث'],rows:t2,w:['14%','29%','29%','28%']},
      {title:'الأحياء ذات الاحتياج الأعلى للخدمات',cols:['الحي','عدد السكان (نسمة)','عدد المنشآت'],rows:t3,w:['40%','30%','30%']}],
    sources:'تُستكمل بيانات الإصدار النهائي بتاريخ البيانات ومصادر الطبقات وتعريفات المؤشرات والنطاق الجغرافي. المصدر: لوحة مؤشرات الرفاهية المكانية للخدمات الصحية بمنطقة الرياض، وتُراعى التصفية الحالية المعروضة أعلى التقرير. الاحتياج = عدد السكان مقابل عدد المنشآت في الحي.',
    disclaimer:'أُعد هذا التقرير لأغراض الاستعراض وإبراز تطبيقات نظم المعلومات الجغرافية والتحليل المكاني. البيانات المعروضة توضيحية ولا تمثل مصدرًا رسميًا، ولا يُضمن دقتها أو اكتمالها أو حداثتها.',
    footerR:'مؤشرات الرفاهية المكانية للخدمات الصحية',footerL:new Date().toISOString().slice(0,10)};
}
window.__openReport=function(){ try{ window.__RPT.open(rptCfg()); }catch(e){ console.error('report',e); } };

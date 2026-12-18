/* MED_C (cafés, Madinah) report adapter */
(function(){
  var RP=function(){return window.__RPT;}, N=function(n){return Math.round(n).toLocaleString('en-US');};
  var ZT={in1:'داخل الدائري الأول',r1:'على الدائري الأول',in2:'داخل الدائري الثاني',r2:'على الدائري الثاني',in3:'داخل الدائري الثالث',r3:'على الدائري الثالث',out:'خارج حد الدراسة',salam:'طريق السلام',quba:'ممشى قباء'};
  var OL={indep:'مستقل',chain:'سلسلة محلية',intl:'سلسلة عالمية',unk:'غير محدد'};
  function avg(a){var v=a.filter(function(x){return x>0;});return v.length?v.reduce(function(s,x){return s+x;},0)/v.length:0;}
  function cfg(){
    var P=pool(), HZ=HARAM, KX=111.32*Math.cos(HZ[0]*Math.PI/180), KY=110.57, xy=function(d){return [(d.lng-HZ[1])*KX,(d.lat-HZ[0])*KY];};
    var mx=0; DATA.forEach(function(d){var p=xy(d);mx=Math.max(mx,Math.abs(p[0]),Math.abs(p[1]));});
    var R=RP().nice(mx), pts=P.map(xy), q=RP().quads(pts,['الشمال الشرقي','الشمال الغربي','الجنوب الغربي','الجنوب الشرقي']);
    var dist={}; P.forEach(function(d){var k=d.d||'غير محدد',o=dist[k]||(dist[k]={n:0,r:[],i:0});o.n++;if(d.r)o.r.push(d.r);if(d.org==='indep')o.i++;});
    var dk=Object.keys(dist), byN=dk.slice().sort(function(a,b){return dist[b].n-dist[a].n;});
    var km=P.length?P.reduce(function(a,d){var p=xy(d);return a+Math.hypot(p[0],p[1]);},0)/P.length:0, ind=P.filter(function(d){return d.org==='indep';}).length;
    var ct={}; P.forEach(function(d){var k=d.ct||'غير محدد';ct[k]=(ct[k]||0)+1;});
    var og={}; P.forEach(function(d){var k=OL[d.org]||'غير محدد';og[k]=(og[k]||0)+1;});
    var cat={}; P.forEach(function(d){var k=d.cat||'غير محدد',o=cat[k]||(cat[k]={n:0,r:[],v:0});o.n++;if(d.r)o.r.push(d.r);o.v+=(+d.rv||0);});
    var t1=Object.keys(cat).map(function(k){return [k,cat[k].n,avg(cat[k].r),cat[k].v];}).sort(function(a,b){return b[1]-a[1];});
    if(t1.length>9){var rest=t1.slice(8),nn=rest.reduce(function(a,r){return a+r[1];},0),vv=rest.reduce(function(a,r){return a+r[3];},0),rr=avg(rest.map(function(r){return r[2];}));t1=t1.slice(0,8).concat([['أخرى',nn,rr,vv]]);}
    t1=t1.map(function(r){return [r[0],N(r[1]),r[2]?r[2].toFixed(2):'—',N(r[3])];});
    var dl=dk.map(function(k){return {k:k,n:dist[k].n};}), G5=RP().groups(dl,function(o){return o.n;},5), gm={}; G5.forEach(function(g,i){g.items.forEach(function(o){gm[o.k]=i;});});
    var gx=G5.map(function(){return {i:0,c:0,ch:0,r:[]};}); P.forEach(function(d){var i=gm[d.d||'غير محدد']; if(i===undefined)return; var o=gx[i]; o.c++; if(d.org==='indep')o.i++; else o.ch++; if(d.r)o.r.push(d.r);});
    var t4=G5.map(function(g,i){var o=gx[i];return ['المجموعة '+(i+1),N(g.items.length),g.min===g.max?N(g.min):N(g.min)+'–'+N(g.max),N(o.i),N(o.ch),avg(o.r)?avg(o.r).toFixed(2):'—'];});
    var t2=byN.slice(0,4).map(function(k){var o=dist[k];return [k,N(o.n),avg(o.r)?avg(o.r).toFixed(2):'—',Math.round(100*o.i/o.n)+'%'];});
    var minN=dk.filter(function(k){return dist[k].n>=10&&avg(dist[k].r)>0;}).length>=5?10:3;
    var t3=dk.filter(function(k){return dist[k].n>=minN&&avg(dist[k].r)>0;}).sort(function(a,b){return avg(dist[b].r)-avg(dist[a].r);}).slice(0,5).map(function(k){return [k,avg(dist[k].r).toFixed(2),N(dist[k].n)];});
    var f=[]; if(window.__zSel)f.push(ZT[window.__zSel]||window.__zSel); if(state&&state.origin)f.push(OL[state.origin]||state.origin);
    var ratings=P.map(function(d){return d.r;});
    return {title:'مؤشرات المقاهي والكوفيهات بالمدينة المنورة',email:'lama.alkalbi@outlook.sa',scopeR:'النطاق: '+(f.length?f.join(' · '):'كامل منطقة الدراسة'),scopeL:'مؤشرات المقاهي',
      kpis:[{v:N(P.length),l:'مقهى وكوفي'},{v:N(dk.length),l:'حي'},{v:avg(ratings).toFixed(2),l:'متوسط التقييم'}],
      mapsTitle:'التحليل المكاني للمقاهي',center:'مركز الإحداثيات: المسجد النبوي (0 ، 0)',scale:'المقياس الموحد: ±'+R+' كم لكل محور',R:R,
      mapA:{title:'الخريطة الاتجاهية',pts:pts,quads:q},mapB:{title:'الخريطة الحرارية',pts:pts},
      mapNote:'الخريطتان مرسومتان برمجيًا من المواقع الفعلية لـ '+N(P.length)+' مقهى بعد التصفية الحالية، على شبكة إحداثيات بالكيلومتر ومقياس موحد.',
      insights:[(P.length?Math.round(100*ind/P.length):0)+'% من المقاهي مستقلة.',km.toFixed(1)+' كم متوسط البعد عن المسجد النبوي.'],
      charts:[{title:'أكثر الأحياء بالمقاهي',unit:'الوحدة: مقهى',type:'h',items:byN.slice(0,5).map(function(k){return {l:k,v:dist[k].n,s:N(dist[k].n)};})},
        {title:'نوع القهوة',unit:'الوحدة: مقهى',type:'v',items:Object.keys(ct).sort(function(a,b){return ct[b]-ct[a];}).map(function(k){return {l:k,v:ct[k],s:N(ct[k])};})},
        {title:'ملكية المقاهي',unit:'الوحدة: مقهى',type:'h',items:Object.keys(og).sort(function(a,b){return og[b]-og[a];}).map(function(k){return {l:k,v:og[k],s:N(og[k])};})}],
      tables:[{title:'المقاهي حسب التصنيف',cols:['التصنيف','العدد','متوسط التقييم','عدد التقييمات'],rows:t1,w:['40%','20%','20%','20%']},
        {title:'مجموعات الأحياء الخمس المتشابهة في عدد المقاهي',cols:['المجموعة','عدد الأحياء','عدد المقاهي في الحي','مقاهٍ مستقلة','سلاسل (محلية وعالمية)','متوسط التقييم'],rows:t4,w:['16%','14%','20%','16%','20%','14%']},
        {title:'الأحياء الأعلى تقييمًا (حد أدنى '+minN+' مقاهٍ)',cols:['الحي','متوسط التقييم','عدد المقاهي'],rows:t3,w:['40%','30%','30%']}],
      sources:'تُستكمل بيانات الإصدار النهائي بتاريخ البيانات ومصادر الطبقات وتعريفات المؤشرات والنطاق الجغرافي. المصدر: لوحة المقاهي والكوفيهات في المدينة المنورة (بيانات المقاهي المجمّعة من الخرائط المفتوحة وخرائط Google)، وتُراعى التصفية الحالية المعروضة أعلى التقرير. التقييمات كما وردت في المصدر.',
      disclaimer:'أُعد هذا التقرير لأغراض الاستعراض وإبراز تطبيقات نظم المعلومات الجغرافية والتحليل المكاني. البيانات المعروضة توضيحية ولا تمثل مصدرًا رسميًا، ولا يُضمن دقتها أو اكتمالها أو حداثتها.',
      footerR:'مؤشرات المقاهي والكوفيهات بالمدينة المنورة',footerL:new Date().toISOString().slice(0,10)};
  }
  window.__openReport=function(){ try{ RP().open(cfg()); }catch(e){ console.error('report',e); } };
})();

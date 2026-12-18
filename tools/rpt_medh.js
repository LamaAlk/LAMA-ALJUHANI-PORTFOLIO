/* MED_H (health facilities, Madinah) report adapter */
(function(){
  var RP=function(){return window.__RPT;}, N=function(n){return Math.round(n).toLocaleString('en-US');};
  function cfg(s){
    var P=s.P, D=s.D, ST=s.ST, HZ=HARAM, KX=111.32*Math.cos(HZ[0]*Math.PI/180), KY=110.57, xy=function(d){return [(d.lng-HZ[1])*KX,(d.lat-HZ[0])*KY];};
    var mx=0; D.forEach(function(d){var p=xy(d);mx=Math.max(mx,Math.abs(p[0]),Math.abs(p[1]));});
    var R=RP().nice(mx), pts=P.map(xy), q=RP().quads(pts,['الشمال الشرقي','الشمال الغربي','الجنوب الغربي','الجنوب الشرقي']);
    var H=P.filter(function(d){return d.t==='مستشفى';}), beds=H.reduce(function(a,d){return a+(+d.beds||0);},0), gov=P.filter(function(d){return d.gov;}).length;
    var avgK=P.length?P.reduce(function(a,d){return a+(+d.dk||0);},0)/P.length:0;
    var top=H.filter(function(d){return d.beds;}).sort(function(a,b){return b.beds-a.beds;}).slice(0,5);
    var cl={}; H.forEach(function(d){var k=d.cls||'غير محدد';cl[k]=(cl[k]||0)+1;});
    var MG=window.__MG, cnt={}, ar={};
    if(MG){ P.forEach(function(d){var k=MG.muniOf(d); if(k)cnt[k]=(cnt[k]||0)+1;}); MG.D.forEach(function(x){ar[x.m]=(ar[x.m]||0)+x.a;}); }
    var dens=MG?Object.keys(cnt).filter(function(k){return ar[k]>0;}).map(function(k){var v=cnt[k]/ar[k];return {l:(MG.MUNI[k]&&MG.MUNI[k].n||k).replace(/^بلدية\s+/,''),v:v,s:v.toFixed(2)};}).sort(function(a,b){return b.v-a.v;}).slice(0,5):[];
    var g={}; P.forEach(function(d){var k=d.t+' · '+d.cls,o=g[k]||(g[k]={g:0,p:0});if(d.gov)o.g++;else o.p++;});
    var t1=Object.keys(g).map(function(k){return [k,g[k].g,g[k].p,g[k].g+g[k].p];}).sort(function(a,b){return b[3]-a[3];});
    if(false){var rest=t1.slice(5).reduce(function(a,r){return [ 'أخرى',a[1]+r[1],a[2]+r[2],a[3]+r[3]];},['أخرى',0,0,0]); t1=t1.slice(0,5).concat([rest]);}
    t1=t1.map(function(r){return [r[0],N(r[1]),N(r[2]),N(r[3])];});
    var dd={}; P.forEach(function(d){var k=d.d||'غير محدد',o=dd[k]||(dd[k]={n:0,h:0,b:0});o.n++;if(d.t==='مستشفى'){o.h++;o.b+=(+d.beds||0);}});
    var t2=Object.keys(dd).map(function(k){return [k,dd[k].n,dd[k].h,dd[k].b];}).sort(function(a,b){return b[1]-a[1];}).slice(0,4).map(function(r){return [r[0],N(r[1]),N(r[2]),N(r[3])];});
    var dl=Object.keys(dd).map(function(k){return {k:k,n:dd[k].n};}), G5=RP().groups(dl,function(o){return o.n;},5), gm={}; G5.forEach(function(g,i){g.items.forEach(function(o){gm[o.k]=i;});});
    var gx=G5.map(function(){return {h:0,g:0,p:0,k:0,c:0};}); P.forEach(function(d){var i=gm[d.d||'غير محدد']; if(i===undefined)return; var o=gx[i]; if(d.t==='مستشفى')o.h++; if(d.gov)o.g++; else o.p++; o.k+=(+d.dk||0); o.c++;});
    var t4=G5.map(function(g,i){var o=gx[i];return ['المجموعة '+(i+1),N(g.items.length),g.min===g.max?N(g.min):N(g.min)+'–'+N(g.max),N(o.h),N(o.p),N(o.g),o.c?(o.k/o.c).toFixed(1)+' كم':'—'];});
    var sp={}; H.forEach(function(d){var k=d.sp||'عام',o=sp[k]||(sp[k]={n:0,b:0,k:0});o.n++;o.b+=(+d.beds||0);o.k+=(+d.dk||0);});
    var t3=Object.keys(sp).map(function(k){return [k,sp[k].n,sp[k].b,sp[k].k/sp[k].n];}).sort(function(a,b){return b[1]-a[1];}).slice(0,5).map(function(r){return [r[0],N(r[1]),N(r[2]),r[3].toFixed(1)+' كم'];});
    var f=[]; if(ST.type)f.push(ST.type); if(ST.sec)f.push(ST.sec==='gov'?'حكومي':'خاص'); if(ST.zone){var z=s.ZN.find(function(z){return z.k===ST.zone;});f.push(z?z.t:ST.zone);} if(ST.spec)f.push(ST.spec); if(ST.field)f.push(ST.field); if(ST.muni&&MG&&MG.MUNI[ST.muni])f.push(MG.MUNI[ST.muni].n); if(ST.br)f.push(ST.br.replace('|',' · '));
    return {title:'مؤشرات الخدمات الصحية بالمدينة المنورة',email:'lama.alkalbi@outlook.sa',scopeR:'النطاق: '+(f.length?f.join(' · '):'كامل منطقة الدراسة'),scopeL:'مؤشرات الخدمات الصحية',
      kpis:[{v:N(P.length),l:'منشأة صحية'},{v:N(H.length),l:'مستشفى'},{v:N(beds),l:'سرير'}],
      mapsTitle:'التحليل المكاني للخدمات الصحية',center:'مركز الإحداثيات: المسجد النبوي (0 ، 0)',scale:'المقياس الموحد: ±'+R+' كم لكل محور',R:R,
      mapA:{title:'الخريطة الاتجاهية',pts:pts,quads:q},mapB:{title:'الخريطة الحرارية',pts:pts},
      mapNote:'الخريطتان مرسومتان برمجيًا من المواقع الفعلية لـ '+N(P.length)+' منشأة صحية بعد التصفية الحالية، على شبكة إحداثيات بالكيلومتر ومقياس موحد.',
      insights:[(P.length?Math.round(100*gov/P.length):0)+'% من المنشآت الصحية حكومية.',avgK.toFixed(1)+' كم متوسط البعد عن المسجد النبوي.'],
      charts:[{title:'أكبر المنشآت من حيث السعة',unit:'الوحدة: سرير',type:'h',items:top.map(function(d){return {l:d.n,v:d.beds,s:N(d.beds)};})},
        {title:'تصنيف المستشفيات',unit:'الوحدة: مستشفى',type:'v',items:Object.keys(cl).map(function(k){return {l:k,v:cl[k],s:N(cl[k])};})},
        {title:'كثافة المنشآت حسب البلدية',unit:'الوحدة: منشأة/كم²',type:'h',items:dens}],
      tables:[{title:'الخدمات الصحية حسب التصنيف',cols:['التصنيف','حكومي','خاص','العدد'],rows:t1,w:['46%','18%','18%','18%']},
        {title:'مجموعات الأحياء الخمس المتشابهة في عدد المنشآت الصحية',cols:['المجموعة','عدد الأحياء','عدد المنشآت في الحي','المستشفيات','منشآت خاصة','منشآت حكومية','متوسط البعد عن المسجد النبوي'],rows:t4,w:['14%','12%','16%','13%','13%','13%','19%']},
        {title:'المستشفيات حسب الاختصاص',cols:['الاختصاص','عدد المستشفيات','الأسرّة','متوسط البعد عن المسجد النبوي'],rows:t3,w:['34%','20%','20%','26%']}],
      sources:'تُستكمل بيانات الإصدار النهائي بتاريخ البيانات ومصادر الطبقات وتعريفات المؤشرات والنطاق الجغرافي. المصدر: لوحة المنشآت الصحية في المدينة المنورة (بيانات المنشآت والمستشفيات المعلنة في المصادر)، وتُراعى التصفية الحالية المعروضة أعلى التقرير. الأسرّة بحسب المعلن في المصادر.',
      disclaimer:'أُعد هذا التقرير لأغراض الاستعراض وإبراز تطبيقات نظم المعلومات الجغرافية والتحليل المكاني. البيانات المعروضة توضيحية ولا تمثل مصدرًا رسميًا، ولا يُضمن دقتها أو اكتمالها أو حداثتها.',
      footerR:'مؤشرات الخدمات الصحية بالمدينة المنورة',footerL:new Date().toISOString().slice(0,10)};
  }
  window.__openReport=function(){ try{ var s=window.__rptH&&window.__rptH(); if(!s){window.print();return;} RP().open(cfg(s)); }catch(e){ console.error('report',e); } };
})();

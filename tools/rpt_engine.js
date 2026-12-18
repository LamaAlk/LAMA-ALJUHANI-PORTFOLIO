/* === Dashboard print report engine (A4 portrait · white · turquoise · Noto Kufi Arabic) ===
   window.__RPT.open(cfg)  → preview sheet with «طباعة / حفظ PDF» and «تصدير PNG 2480×3508 · 300 DPI»
   cfg = {title,email,scopeR,scopeL,kpis:[{v,l}×3],mapsTitle,mapsSub,center,R,mapA:{title,pts,quads:[{x,y,t}]},mapB:{title,pts},mapNote,
          insights:[txt,txt],charts:[{title,unit,type:'h'|'v',items:[{l,v,s}],note}×3],tables:[{title,cols:[..],rows:[[..]],w:[..]}×3],
          sources,disclaimer,footer} */
(function(){
var T='#0f8a7d',TD='#176E66',TL='#EDF6F3',TM='#bfe3dc',INK='#223C3B',MUT='#5B7772',LN='#D6E4E0';
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];});};
var fmt=function(n,d){n=+n;return n.toLocaleString('en-US',{maximumFractionDigits:d||0,minimumFractionDigits:d||0});};
var FONTS=['arabic-400','arabic-700','latin-400','latin-700'], FB='https://cdn.jsdelivr.net/npm/@fontsource/noto-kufi-arabic@5/';

/* ---------- coordinate grid shared by both maps (km, origin = the study centre) ---------- */
var PW=330,PH=312,PX=40,PY=6,PS=262;
function frame(R,centerLabel){
  var step=R<=15?5:R<=30?10:20, k=PS/(2*R), X=function(x){return PX+PS/2+x*k;}, Y=function(y){return PY+PS/2-y*k;}, g='';
  g+='<rect x="'+PX+'" y="'+PY+'" width="'+PS+'" height="'+PS+'" fill="#fafcfb"/>';
  return {step:step,k:k,X:X,Y:Y,head:g};
}
function axes(F,R){
  var g='',s=F.step,v;
  for(v=-R;v<=R+1e-9;v+=s){
    g+='<line x1="'+F.X(v)+'" y1="'+PY+'" x2="'+F.X(v)+'" y2="'+(PY+PS)+'" stroke="#a9c9c2" stroke-width=".5"/>';
    g+='<line x1="'+PX+'" y1="'+F.Y(v)+'" x2="'+(PX+PS)+'" y2="'+F.Y(v)+'" stroke="#a9c9c2" stroke-width=".5"/>';
    g+='<text x="'+F.X(v)+'" y="'+(PY+PS+11)+'" text-anchor="middle" font-size="8" fill="'+MUT+'">'+v+'</text>';
    g+='<text x="'+(PX-4)+'" y="'+(F.Y(v)+3)+'" text-anchor="end" font-size="8" fill="'+MUT+'">'+v+'</text>';
  }
  g+='<line x1="'+F.X(0)+'" y1="'+PY+'" x2="'+F.X(0)+'" y2="'+(PY+PS)+'" stroke="'+TD+'" stroke-width=".9"/><line x1="'+PX+'" y1="'+F.Y(0)+'" x2="'+(PX+PS)+'" y2="'+F.Y(0)+'" stroke="'+TD+'" stroke-width=".9"/>';
  g+='<rect x="'+PX+'" y="'+PY+'" width="'+PS+'" height="'+PS+'" fill="none" stroke="#a9c9c2" stroke-width=".7"/>';
  g+='<text x="'+(PX+PS/2)+'" y="'+(PY+PS+22)+'" text-anchor="middle" font-size="9" fill="'+INK+'">X (كم)</text>';
  g+='<text x="9" y="'+(PY+PS/2)+'" text-anchor="middle" font-size="9" fill="'+INK+'" transform="rotate(-90 9 '+(PY+PS/2)+')">Y (كم)</text>';
  return g;
}
function mapA(cfg){
  var R=cfg.R,F=frame(R),m=cfg.mapA,g=F.head+axes(F,R),i,p;
  for(i=0;i<m.pts.length;i++){p=m.pts[i]; if(Math.abs(p[0])>R||Math.abs(p[1])>R)continue; g+='<circle cx="'+F.X(p[0]).toFixed(1)+'" cy="'+F.Y(p[1]).toFixed(1)+'" r="1.7" fill="'+T+'" fill-opacity=".85"/>';}
  var q=m.quads||[],pos=[[1,1],[-1,1],[-1,-1],[1,-1]];
  for(i=0;i<q.length&&i<4;i++){
    var tx=PX+PS/2+pos[i][0]*PS*.25, ty=pos[i][1]>0?PY+14:PY+PS-6;
    g+='<text x="'+tx+'" y="'+ty+'" text-anchor="middle" font-size="9.5" font-weight="700" fill="'+TD+'" stroke="#fff" stroke-width="3" paint-order="stroke" stroke-linejoin="round">'+esc(q[i].t)+'</text>';
  }
  g+='<circle cx="'+F.X(0)+'" cy="'+F.Y(0)+'" r="3.4" fill="'+TD+'" stroke="#fff" stroke-width="1"/>';
  return '<svg viewBox="0 0 '+PW+' '+PH+'" xmlns="http://www.w3.org/2000/svg" class="mp">'+g+'</svg>';
}
var RAMP=[[0,[250,252,251]],[.14,[214,236,210]],[.3,[251,233,160]],[.5,[249,178,92]],[.72,[232,102,58]],[1,[178,24,43]]];
function ramp(t){var i;for(i=1;i<RAMP.length;i++)if(t<=RAMP[i][0]){var a=RAMP[i-1],b=RAMP[i],u=(t-a[0])/(b[0]-a[0]);return 'rgb('+[0,1,2].map(function(j){return Math.round(a[1][j]+(b[1][j]-a[1][j])*u);}).join(',')+')';}return 'rgb(178,24,43)';}
function mapB(cfg){
  var R=cfg.R,F=frame(R),m=cfg.mapB,N=56,cs=2*R/N,sg=Math.max(1.6,R/9),f=[],mx=0,i,j,p,a,b,d2,k;
  for(i=0;i<N;i++){f.push(new Float64Array(N));}
  var rr=Math.ceil(sg*3/cs);
  for(k=0;k<m.pts.length;k++){p=m.pts[k]; var ci=Math.floor((p[0]+R)/cs), cj=Math.floor((R-p[1])/cs);
    for(a=Math.max(0,ci-rr);a<=Math.min(N-1,ci+rr);a++)for(b=Math.max(0,cj-rr);b<=Math.min(N-1,cj+rr);b++){var cx=-R+(a+.5)*cs,cy=R-(b+.5)*cs;d2=(cx-p[0])*(cx-p[0])+(cy-p[1])*(cy-p[1]);f[a][b]+=Math.exp(-d2/(2*sg*sg));}}
  for(i=0;i<N;i++)for(j=0;j<N;j++)if(f[i][j]>mx)mx=f[i][j];
  var g=F.head+'<defs><filter id="hb" x="0" y="0" width="1" height="1"><feGaussianBlur stdDeviation="1.1"/></filter><clipPath id="hc"><rect x="'+PX+'" y="'+PY+'" width="'+PS+'" height="'+PS+'"/></clipPath></defs><g clip-path="url(#hc)"><g filter="url(#hb)">';
  var cw=PS/N;
  for(i=0;i<N;i++)for(j=0;j<N;j++){var t=mx?f[i][j]/mx:0; if(t<.025)continue; g+='<rect x="'+(PX+i*cw).toFixed(2)+'" y="'+(PY+j*cw).toFixed(2)+'" width="'+(cw+.25).toFixed(2)+'" height="'+(cw+.25).toFixed(2)+'" fill="'+ramp(t)+'" fill-opacity="'+Math.min(.93,.45+t).toFixed(2)+'"/>';}
  g+='</g></g>'+axes(F,R)+'<circle cx="'+F.X(0)+'" cy="'+F.Y(0)+'" r="3.4" fill="'+TD+'" stroke="#fff" stroke-width="1"/>';
  var lg='<linearGradient id="hl">'+RAMP.map(function(s){return '<stop offset="'+s[0]+'" stop-color="rgb('+s[1].join(',')+')"/>';}).join('')+'</linearGradient>';
  var lx=PX+PS/2-70,ly=PY+PS+27;
  g+='<defs>'+lg+'</defs><rect x="'+lx+'" y="'+ly+'" width="140" height="7" fill="url(#hl)" stroke="#a9c9c2" stroke-width=".4"/><text x="'+(lx-4)+'" y="'+(ly+7)+'" text-anchor="end" font-size="8" fill="'+MUT+'">'+esc(cfg.heatLo||'منخفضة')+'</text><text x="'+(lx+144)+'" y="'+(ly+7)+'" font-size="8" fill="'+MUT+'">'+esc(cfg.heatHi||'مرتفعة')+'</text>';
  return '<svg viewBox="0 0 '+PW+' '+PH+'" xmlns="http://www.w3.org/2000/svg" class="mp">'+g+'</svg>';
}

/* ---------- charts and tables (HTML) ---------- */
function chart(c){
  var mx=1,i,h='';for(i=0;i<c.items.length;i++)if(c.items[i].v>mx)mx=c.items[i].v;
  if(c.type==='v'){
    h='<div class="vb">'+c.items.map(function(x){return '<div class="vc"><b>'+esc(x.s!=null?x.s:fmt(x.v))+'</b><i style="height:'+Math.max(1.5,x.v/mx*100).toFixed(1)+'%"></i><span>'+esc(x.l)+'</span></div>';}).join('')+'</div>';
  }else{
    h='<div class="hbw">'+c.items.map(function(x){return '<div class="hr"><span class="hl">'+esc(x.l)+'</span><span class="ht"><i style="width:'+Math.max(2,x.v/mx*100).toFixed(1)+'%"></i></span><b>'+esc(x.s!=null?x.s:fmt(x.v))+'</b></div>';}).join('')+'</div>';
  }
  return '<div class="cc"><h3>'+esc(c.title)+'</h3>'+h+'<div class="un">'+esc(c.unit||'')+(c.note?' | '+esc(c.note):'')+'</div></div>';
}
function table(t){
  var w=t.w||[];
  return '<section class="tb"><h2>'+esc(t.title)+'</h2><table><thead><tr>'+t.cols.map(function(c,i){return '<th'+(w[i]?' style="width:'+w[i]+'"':'')+'>'+esc(c)+'</th>';}).join('')+'</tr></thead><tbody>'+
    t.rows.map(function(r){return '<tr>'+r.map(function(c,i){return '<td'+(i>0?' class="n"':'')+'>'+esc(c)+'</td>';}).join('')+'</tr>';}).join('')+'</tbody></table></section>';
}
var CSS='@page{size:A4 portrait;margin:8mm 10mm}'+
'*{box-sizing:border-box}html,body{margin:0;padding:0;background:#e9eeed}'+
'body{font-family:"Noto Kufi Arabic","Noto Sans Arabic","Segoe UI",Tahoma,sans-serif;font-size:8pt;line-height:1.55;color:'+INK+';direction:rtl}'+
'.sheet{width:210mm;min-height:297mm;margin:0 auto;padding:10mm;background:#fff;position:relative}'+
'h1{font-size:12pt;font-weight:700;color:'+TD+';margin:0;text-align:center;line-height:1.5}'+
'.by{font-size:8pt;font-weight:400;text-align:center;margin:0 0 1.2mm;direction:rtl;color:'+INK+'}.by span{direction:ltr;unicode-bidi:embed}'+
'.rule{height:.6mm;background:'+T+';margin:0 0 1.4mm}'+
'.sc{display:flex;justify-content:space-between;font-size:8pt;color:'+MUT+';margin:0 0 1mm}'+
'.kp{display:flex;gap:1.5mm;margin:0 0 1.6mm}.kp>div{flex:1;background:'+TL+';border-top:.7mm solid '+T+';text-align:center;padding:1mm 0}.kp b{display:block;font-size:12pt;color:'+TD+';line-height:1.35}.kp span{font-size:8pt}'+
'h2{font-size:9pt;font-weight:600;color:'+TD+';margin:0 0 .8mm}'+
'.sub{font-size:8pt;color:'+MUT+';display:flex;justify-content:space-between;margin:0 0 .8mm}'+
'.mps{display:flex;gap:3mm;margin:0}.mps>div{flex:1;min-width:0}.mps h3{font-size:9pt;font-weight:700;color:'+TD+';text-align:center;margin:0}.mp{width:auto;max-width:100%;height:55mm;display:block;direction:ltr;margin:0 auto}'+
'.note{font-size:7pt;color:'+MUT+';margin:.4mm 0 1.2mm}'+
'.ins{display:flex;background:'+TL+';border-inline-start:.9mm solid '+T+';margin:0 0 1.6mm}.ins>div{flex:1;padding:1.1mm 2.4mm;font-size:8pt}'+
'.chs{display:flex;gap:2.5mm;border-top:.3mm solid '+LN+';padding-top:1.4mm;margin:0 0 1.4mm}.cc{flex:1;min-width:0}.cc h3{font-size:9pt;font-weight:700;color:'+TD+';margin:0 0 1mm}'+
'.hr{display:grid;grid-template-columns:50% 1fr 10mm;align-items:center;gap:1.6mm;min-height:4.4mm}.hl{font-size:8pt;line-height:1.3}.ht{display:block;height:2.6mm;background:#eaf0ee;direction:ltr;position:relative}.ht i{position:absolute;right:0;top:0;bottom:0;background:'+T+'}.hr b{font-size:8pt;text-align:left;direction:ltr}'+
'.vb{display:flex;align-items:flex-end;justify-content:space-around;height:21mm;gap:1.5mm;padding-top:4mm}.vc{flex:1;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;height:100%;position:relative}.vc i{display:block;width:62%;background:'+T+';min-height:.5mm}.vc b{font-size:8pt;line-height:1.3}.vc span{font-size:8pt;margin-top:.6mm;text-align:center;line-height:1.25}'+
'.un{font-size:7pt;color:'+MUT+';margin-top:1mm}'+
'.tb{border-top:.3mm solid '+LN+';padding-top:1.2mm;margin:0 0 1.4mm;break-inside:avoid}'+
'table{width:100%;border-collapse:collapse;font-size:8pt;line-height:1.2}th{background:'+TL+';color:'+TD+';font-weight:600;text-align:right;padding:.6mm 1.5mm;border-bottom:.4pt solid '+LN+'}td{padding:.6mm 1.5mm;border-bottom:.4pt solid '+LN+'}td.n{text-align:right}'+
'.ft{border-top:.3mm solid '+LN+';padding-top:1.2mm;break-inside:avoid}.ft h2{margin:0 0 .6mm}.ft p{font-size:7pt;color:'+MUT+';margin:0 0 .8mm;line-height:1.45}.ft p b{color:'+INK+'}'+
'.fl{display:flex;justify-content:space-between;font-size:7pt;color:'+MUT+';border-top:.3mm solid '+T+';margin-top:1.2mm;padding-top:.8mm}'+
'body{-webkit-print-color-adjust:exact;print-color-adjust:exact}@media print{html,body{background:#fff}.sheet{width:auto;min-height:0;margin:0;padding:0}.cc,.kp,.mps,.ins,.tb,.ft{break-inside:avoid}}';
function body(cfg){
  var k=cfg.kpis||[];
  return '<div class="sheet" id="sheet"><h1>'+esc(cfg.title)+'</h1><div class="by">بواسطة : <span>'+esc(cfg.email)+'</span></div><div class="rule"></div>'+
  '<div class="sc"><span>'+esc(cfg.scopeR||'')+'</span><span>'+esc(cfg.scopeL||'')+'</span></div>'+
  '<div class="kp">'+k.map(function(x){return '<div><b>'+esc(x.v)+'</b><span>'+esc(x.l)+'</span></div>';}).join('')+'</div>'+
  '<h2>'+esc(cfg.mapsTitle||'')+'</h2><div class="sub"><span>'+esc(cfg.center||'')+'</span><span>'+esc(cfg.scale||'')+'</span></div>'+
  '<div class="mps"><div><h3>'+esc(cfg.mapA.title)+'</h3>'+mapA(cfg)+'</div><div><h3>'+esc(cfg.mapB.title)+'</h3>'+mapB(cfg)+'</div></div>'+
  '<div class="note">'+esc(cfg.mapNote||'')+'</div>'+
  '<div class="ins">'+(cfg.insights||[]).map(function(t){return '<div>'+esc(t)+'</div>';}).join('')+'</div>'+
  '<div class="chs">'+(cfg.charts||[]).map(chart).join('')+'</div>'+
  (cfg.tables||[]).map(table).join('')+
  '<div class="ft"><h2>مصادر البيانات والمنهجية</h2><p>'+esc(cfg.sources||'')+'</p><p><b>إخلاء المسؤولية:</b> '+esc(cfg.disclaimer||'')+'</p><div class="fl"><span>'+esc(cfg.footerR||cfg.title)+'</span><span>'+esc(cfg.footerL||'')+'</span></div></div></div>';
}
function fontLinks(){return FONTS.map(function(f){return '<link rel="stylesheet" href="'+FB+f+'.css">';}).join('');}
function doc(cfg){
  return '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+esc(cfg.title)+'</title>'+fontLinks()+'<style id="rcss">'+CSS+'@media screen{.sheet{box-shadow:0 2px 14px rgba(0,0,0,.18);margin:0 auto}}</style></head><body>'+body(cfg)+
  '<script>(function(){var sh=document.getElementById("sheet");function scr(){sh.style.zoom=innerWidth<800?innerWidth/(210*96/25.4):""}function fitK(){var z=sh.style.zoom;sh.style.zoom="";var h=sh.scrollHeight-2*10/25.4*96,av=277/25.4*96;sh.style.zoom=z;return h>av?Math.max(.8,av/h):1}addEventListener("beforeprint",function(){var k=fitK();sh.style.zoom=k<1?k:""});addEventListener("afterprint",scr);scr();addEventListener("resize",scr)})();<\/script></body></html>';
}

/* ---------- PNG 2480×3508 @ 300 DPI ---------- */
var fontCache=null;
function b64(buf){var b=new Uint8Array(buf),s='',i;for(i=0;i<b.length;i+=0x8000)s+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(s);}
function fontCSS(){
  if(fontCache)return fontCache;
  fontCache=Promise.all(FONTS.map(function(f){
    return fetch(FB+f+'.css').then(function(r){return r.text();}).then(function(css){
      var urls=[],m,re=/url\((https:[^)]+\.woff2)\)/g; while((m=re.exec(css)))urls.push(m[1]);
      return Promise.all(urls.map(function(u){return fetch(u).then(function(r){return r.arrayBuffer();}).then(function(b){return [u,'data:font/woff2;base64,'+b64(b)];});})).then(function(pairs){pairs.forEach(function(p){css=css.split(p[0]).join(p[1]);});return css;});
    }).catch(function(){return '';});
  })).then(function(a){return a.join('\n');});
  return fontCache;
}
var CT=(function(){var t=[],n,k,c;for(n=0;n<256;n++){c=n;for(k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0;}return t;})();
function crc(b){var c=0xFFFFFFFF,i;for(i=0;i<b.length;i++)c=CT[(c^b[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0;}
function addDPI(buf){
  var u=new Uint8Array(buf),ppm=11811,ch=new Uint8Array(21),dv=new DataView(ch.buffer);
  dv.setUint32(0,9);ch[4]=112;ch[5]=72;ch[6]=89;ch[7]=115;dv.setUint32(8,ppm);dv.setUint32(12,ppm);ch[16]=1;dv.setUint32(17,crc(ch.subarray(4,17)));
  var out=new Uint8Array(u.length+21);out.set(u.subarray(0,33));out.set(ch,33);out.set(u.subarray(33),54);return out;
}
function png(frameDoc,title){
  var W=794,H=1123,el=frameDoc.getElementById('sheet');
  return fontCSS().then(function(fc){
    var clone=el.cloneNode(true); clone.style.zoom=''; clone.removeAttribute('style');
    var css=frameDoc.getElementById('rcss').textContent.replace(/@media print\{[\s\S]*$/,'').replace(/@page\{[^}]*\}/,'');
    var h=Math.max(H,Math.ceil(el.scrollHeight/(el.style.zoom||1))), s=Math.min(1,H/h);
    var xml=new XMLSerializer().serializeToString(clone);
    var svg='<svg xmlns="http://www.w3.org/2000/svg" width="2480" height="3508" viewBox="0 0 '+W+' '+H+'"><foreignObject x="0" y="0" width="'+W+'" height="'+H+'"><div xmlns="http://www.w3.org/1999/xhtml" style="width:'+(W/s)+'px;height:'+(H/s)+'px;transform:scale('+s+');transform-origin:0 0;background:#fff;overflow:hidden;direction:rtl;font-family:\'Noto Kufi Arabic\',\'Noto Sans Arabic\',\'Segoe UI\',Tahoma,sans-serif;font-size:8pt;line-height:1.5;color:'+INK+'"><style>'+fc+css+' .sheet{width:'+W+'px;margin:0;box-shadow:none}</style>'+xml+'</div></foreignObject></svg>';
    return new Promise(function(res,rej){
      var im=new Image(); im.onload=function(){res(im);}; im.onerror=function(){rej(new Error('img'));}; im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
    });
  }).then(function(im){
    var cv=document.createElement('canvas'); cv.width=2480; cv.height=3508; var x=cv.getContext('2d'); x.fillStyle='#fff'; x.fillRect(0,0,2480,3508); x.drawImage(im,0,0,2480,3508);
    return new Promise(function(res){cv.toBlob(res,'image/png');});
  }).then(function(b){return b.arrayBuffer();}).then(function(buf){
    var blob=new Blob([addDPI(buf)],{type:'image/png'}),a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=(title||'report').replace(/[^\w\u0600-\u06FF]+/g,'_')+'_2480x3508_300dpi.png'; document.body.appendChild(a); a.click(); setTimeout(function(){a.remove();URL.revokeObjectURL(a.href);},4000);
  });
}

/* ---------- preview sheet ---------- */
function open(cfg){
  var old=document.getElementById('rpt-ov'); if(old)old.remove();
  var u='var(--u,1)', ov=document.createElement('div'); ov.id='rpt-ov'; ov.className='mb-keep'; ov.setAttribute('dir','rtl');
  ov.style.cssText='position:fixed;inset:0;z-index:2147483646;background:#e9eeed;display:flex;flex-direction:column;font-family:"Noto Kufi Arabic",system-ui,sans-serif';
  var bs='border:0;border-radius:calc('+u+'*6px);padding:0 calc('+u+'*14px);height:calc('+u+'*26px);font:700 calc('+u+'*11px)/1 inherit;font-family:inherit;cursor:pointer;color:#fff;background:'+T;
  ov.innerHTML='<div style="display:flex;gap:calc('+u+'*8px);align-items:center;justify-content:center;height:calc('+u+'*38px);background:#fff;box-shadow:0 1px 6px rgba(0,0,0,.15);flex:none"><button id="rpt-p" style="'+bs+'">طباعة / حفظ PDF</button><button id="rpt-g" style="'+bs+'">تصدير PNG</button><button id="rpt-x" style="'+bs+';background:#5b6f6b">إغلاق</button><span id="rpt-s" style="font:600 calc('+u+'*10px)/1 inherit;font-family:inherit;color:'+MUT+'"></span></div><iframe id="rpt-f" style="flex:1;border:0;width:100%;background:#e9eeed"></iframe>';
  document.body.appendChild(ov);
  var fr=ov.querySelector('#rpt-f'), st=ov.querySelector('#rpt-s'); fr.setAttribute('data-no-lx','1'); fr.srcdoc=doc(cfg);
  ov.querySelector('#rpt-x').onclick=function(){ov.remove();};
  ov.querySelector('#rpt-p').onclick=function(){try{fr.contentWindow.focus();var d=fr.contentDocument;(d.fonts&&d.fonts.ready?d.fonts.ready:Promise.resolve()).then(function(){fr.contentWindow.print();});}catch(e){window.print();}};
  ov.querySelector('#rpt-g').onclick=function(){st.textContent='جارٍ إنشاء الصورة…';png(fr.contentDocument,cfg.title).then(function(){st.textContent='تم التصدير';setTimeout(function(){st.textContent='';},3000);}).catch(function(){st.textContent='تعذّر إنشاء الصورة في هذا المتصفح';});};
}
function groups(items,val,k){
  var a=items.map(function(o){return {o:o,v:val(o)};}).sort(function(x,y){return x.v-y.v;}),n=a.length;k=Math.min(k,n);if(!n)return [];
  var s1=[0],s2=[0],i,j,m;for(i=0;i<n;i++){s1.push(s1[i]+a[i].v);s2.push(s2[i]+a[i].v*a[i].v);}
  function cost(i,j){var c=j-i+1,t=s1[j+1]-s1[i];return (s2[j+1]-s2[i])-t*t/c;}
  var dp=[],bk=[];for(m=0;m<=k;m++){dp.push(new Array(n+1).fill(Infinity));bk.push(new Array(n+1).fill(0));}dp[0][0]=0;
  for(m=1;m<=k;m++)for(j=m;j<=n;j++)for(i=m;i<=j;i++){var c=dp[m-1][i-1]+cost(i-1,j-1);if(c<dp[m][j]){dp[m][j]=c;bk[m][j]=i-1;}}
  var out=[],e=n;for(m=k;m>=1;m--){var st=bk[m][e];out.push(a.slice(st,e));e=st;}
  return out.map(function(g){return {items:g.map(function(x){return x.o;}),min:g[0].v,max:g[g.length-1].v};});/* highest group first */
}
function nice(mx){var st=mx<=15?5:mx<=30?10:20;return Math.max(st,Math.ceil(mx/st-1e-9)*st);}
function quads(pts,names){var q=[0,0,0,0],i;for(i=0;i<pts.length;i++){var x=pts[i][0],y=pts[i][1];q[y>=0?(x>=0?0:1):(x>=0?3:2)]++;}return q.map(function(n,k){return {t:names[k]+' · '+fmt(n),n:n};});}
window.__RPT={groups:groups,nice:nice,quads:quads,open:open,doc:doc,png:png,esc:esc,fmt:fmt,CSS:CSS};
})();

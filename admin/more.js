(function(){
'use strict';
const $=s=>document.querySelector('main section:not(.hide) '+s)||document.querySelector(s);
/* معلّمي — لوحة التحكم: الأقسام المنقولة من التطبيق (المحتوى، الهيكل، الفريق، الأدوات) */
const XG=['الصف الأول الابتدائي','الصف الثاني الابتدائي','الصف الثالث الابتدائي','الصف الرابع الابتدائي','الصف الخامس الابتدائي','الصف السادس الابتدائي','الصف الأول الإعدادي','الصف الثاني الإعدادي','الصف الثالث الإعدادي','الصف الأول الثانوي','الصف الثاني الثانوي','الصف الثالث الثانوي'];
const XTR=['علمي','أدبي'];
const XREG=['طرابلس','بنغازي','مصراتة','الزاوية','الخمس','زليتن','سرت','البيضاء','طبرق','درنة','أجدابيا','سبها','غات','أوباري','مرزق','غدامس','يفرن','غريان','ترهونة','صبراتة','الجفرة','الكفرة'];
const XLET=['أ','ب','ج','د'];
const xNT=g=>g==='الصف الثاني الثانوي'||g==='الصف الثالث الثانوي';
function xBase(g,t){
  const i=XG.indexOf(g);
  const p12=['الرياضيات','اللغة العربية','اللغة الإنجليزية','التربية الإسلامية','الحاسوب','التربية الوطنية'];
  if(i===0||i===1)return p12;
  if(i===2)return [...p12,'العلوم'];
  if(i>=3&&i<=5)return [...p12,'العلوم','الدراسات الاجتماعية'];
  if(i===6||i===7)return ['الرياضيات','اللغة العربية','اللغة الإنجليزية','العلوم','التاريخ','الجغرافيا','التربية الإسلامية','الحاسوب','التربية الوطنية'];
  if(i===8)return ['الرياضيات','اللغة العربية','اللغة الإنجليزية','العلوم','التاريخ الليبي الحديث والمعاصر','جغرافيا العالم','التربية الإسلامية','الحاسوب','التربية الوطنية'];
  if(i===9)return ['التربية الإسلامية','اللغة العربية','اللغة الإنجليزية','تقنية المعلومات','الرياضيات','الفيزياء','الكيمياء','الأحياء','التاريخ','الجغرافيا','علم الاجتماع','التربية الوطنية','التربية البدنية','اللغة الفرنسية','اللغة الإيطالية'];
  if(i===10&&t==='علمي')return ['التربية الإسلامية','اللغة العربية','اللغة الإنجليزية','تقنية المعلومات','الرياضيات','الفيزياء','الكيمياء','الأحياء','التاريخ','الجغرافيا','علم الاجتماع','التربية الوطنية'];
  if(i===10)return ['التربية الإسلامية','اللغة العربية','اللغة الإنجليزية','تقنية المعلومات','الإحصاء','التاريخ','الجغرافيا','الفلسفة','علم الاجتماع','أصول التربية وعلم النفس','التربية الوطنية','اللغة الفرنسية','اللغة الإيطالية'];
  if(i===11&&t==='علمي')return ['الرياضيات','الفيزياء','الكيمياء','الأحياء','اللغة العربية','اللغة الإنجليزية','تقنية المعلومات','أسس الإحصاء','التربية الإسلامية'];
  if(i===11)return ['الأدب والنصوص','القراءة والإنشاء','النقد الأدبي','الفلسفة','التاريخ','الجغرافيا','اللغة العربية','اللغة الإنجليزية','الإحصاء','التربية الإسلامية','تقنية المعلومات'];
  return p12;
}
let xSC=[],xER=[];
async function xLoadSC(){try{const {data}=await sb.from('subject_changes').select('grade,track,name,action');xSC=data||[]}catch(_){xSC=[]}}
async function xLoadER(){try{const {data}=await sb.from('extra_regions').select('name').order('id');xER=(data||[]).map(r=>r.name)}catch(_){xER=[]}}
const xAp=(c,g,t)=>c.grade===g&&((c.track||'')===''||c.track===t);
function xSubs(g,t){
  const hid=new Set(xSC.filter(c=>c.action==='hide'&&xAp(c,g,t)).map(c=>c.name));
  const out=xBase(g,t).filter(s=>!hid.has(s));
  xSC.forEach(c=>{if(c.action==='add'&&xAp(c,g,t)&&!out.includes(c.name))out.push(c.name)});
  return out;
}
const xRegs=()=>[...XREG,...xER.filter(e=>!XREG.includes(e))];
const xo=(a,sel,ph)=>(ph!=null?`<option value="">${esc(ph)}</option>`:'')+a.map(x=>`<option ${x===sel?'selected':''}>${esc(x)}</option>`).join('');
const xErr=e=>toast('فشل: '+((e&&e.message)||e));

/* محدّد الصف/القسم/المادة */
function xGSel(p){return `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px;margin:10px 0">
 <select id="${p}g">${xo(XG,'','الصف الدراسي')}</select>
 <select id="${p}t" class="hide">${xo(XTR,'')}</select>
 <select id="${p}s"><option value="">المادة</option></select></div>`}
function xGBind(p){
  const g=$('#'+p+'g'),t=$('#'+p+'t'),s=$('#'+p+'s');
  const fill=()=>{const nt=xNT(g.value);t.classList.toggle('hide',!nt);
    s.innerHTML=g.value?xo(xSubs(g.value,nt?t.value:''),'','المادة'):'<option value="">المادة</option>'};
  g.onchange=fill;t.onchange=fill;fill();
}
function xGVal(p){const g=$('#'+p+'g').value,nt=xNT(g),t=nt?$('#'+p+'t').value:null,s=$('#'+p+'s').value;return {grade:g,track:t,subject:s,ok:!!g&&!!s}}
function xGClear(p){$('#'+p+'s').value=''}
const xExt=f=>((f.name.split('.').pop()||'bin').toLowerCase().replace(/[^a-z0-9]/g,'')||'bin');
async function xUp(bucket,folder,f){
  const path=folder+'/'+Date.now()+'-'+Math.random().toString(36).slice(2,7)+'.'+xExt(f);
  const {error}=await sb.storage.from(bucket).upload(path,f,{contentType:f.type||undefined});if(error)throw error;
  return {path,url:sb.storage.from(bucket).getPublicUrl(path).data.publicUrl};
}
const xChips=(items,cur)=>`<div class="tabs">${items.map(([k,l])=>`<button class="chip ${k===cur?'on':''}" data-k="${k}" type="button">${l}</button>`).join('')}</div>`;
function xChipBind(root,fn){document.querySelectorAll(root+' .tabs .chip').forEach(b=>b.onclick=()=>fn(b.dataset.k))}
const xSub={cnt:'vid',str:'sub',team:'perm'};
const xMsg=(id,t,ok)=>{const e=$(id);if(e){e.textContent=t||'';e.style.color=ok?'var(--gr)':'var(--rd)'}};

/* ============ المحتوى ============ */
async function xCnt(){
  const cur=xSub.cnt;
  $('#v-cnt').innerHTML=xChips([['vid','🎬 الفيديوهات'],['qs','❓ الأسئلة'],['bk','📚 كتب وشيتات ودليل المعلم']],cur)+'<div id="xc"></div>';
  xChipBind('#v-cnt',k=>{xSub.cnt=k;xCnt()});
  await xLoadSC();
  try{await({vid:xVid,qs:xQs,bk:xBk})[cur]()}catch(e){$('#xc').innerHTML=`<div class="empty">خطأ: ${esc(e.message)}</div>`}
}

/* ---- الفيديوهات ---- */
let xvm=null,xvMode='link';
async function xVid(){
  xvm=null;xvMode='link';
  const {data:items,error}=await sb.from('videos').select('id,title,grade,subject,kind,published').order('created_at',{ascending:false}).limit(300);
  if(error)throw error;
  window.xVL=items||[];
  $('#xc').innerHTML=`<div class="grid two"><div class="card"><h3>🎬 إضافة فيديو</h3>
   <div class="tabs"><button class="chip on" id="vk1" type="button">رابط يوتيوب / تيك توك</button><button class="chip" id="vk2" type="button">ملف من جهازي</button></div>
   <div id="vlink"><div class="row" style="margin-top:0"><input id="vl" placeholder="الصق رابط الفيديو" style="direction:ltr;flex:1;min-width:200px"><button class="btn" id="vf" type="button">جلب</button></div></div>
   <div id="vfile" class="hide"><div class="row" style="margin-top:0"><button class="btn" id="vpf" type="button">🎞 اختر ملف الفيديو</button><button class="btn" id="vpc" type="button">🖼 صورة الغلاف (اختياري)</button></div>
    <input id="vvf" type="file" accept="video/*" class="hide"><input id="vcf" type="file" accept="image/*" class="hide"></div>
   <div id="vm" style="color:var(--mut);font-size:13px;margin:6px 0"></div>
   <input id="vt" placeholder="عنوان الفيديو" maxlength="150" style="margin-bottom:10px">
   <textarea id="vd" rows="3" placeholder="وصف مختصر" style="margin-bottom:4px"></textarea>
   ${xGSel('xv')}
   <div class="row" style="margin:6px 0 0"><button class="btn pri" id="vs" type="button">نشر</button><button class="btn" id="vdr" type="button">حفظ كمسودة</button><span id="vr" style="align-self:center;font-size:13px"></span></div></div>
   <div class="card"><h3>الفيديوهات (${window.xVL.length})</h3><div id="vlist"></div></div></div>`;
  xGBind('xv');
  const mode=m=>{xvMode=m;$('#vk1').classList.toggle('on',m==='link');$('#vk2').classList.toggle('on',m==='file');$('#vlink').classList.toggle('hide',m!=='link');$('#vfile').classList.toggle('hide',m!=='file')};
  $('#vk1').onclick=()=>mode('link');$('#vk2').onclick=()=>mode('file');
  $('#vpf').onclick=()=>$('#vvf').click();$('#vpc').onclick=()=>$('#vcf').click();
  $('#vvf').onchange=()=>{const f=$('#vvf').files[0];$('#vm').textContent=f?'الفيديو: '+f.name:''};
  $('#vcf').onchange=()=>{const f=$('#vcf').files[0];if(f)toast('الغلاف: '+f.name)};
  $('#vf').onclick=xFetchVid;
  $('#vs').onclick=()=>xSaveVid(true);$('#vdr').onclick=()=>xSaveVid(false);
  xVidList();
}
function xVidList(){
  const L=window.xVL;
  $('#vlist').innerHTML=L.length?L.map((v,i)=>`<div class="mini" style="display:flex;gap:10px;align-items:center"><span style="flex:1">${esc(v.title)}<small>${esc(v.grade||'')} · ${esc(v.subject||'')} · ${esc(v.kind||'')}</small></span>
   <label class="sw"><input type="checkbox" data-i="${i}" class="vpub" ${v.published?'checked':''}><span></span></label><button class="btn sm red vdel" data-i="${i}" type="button">حذف</button></div>`).join(''):'<div class="empty">لا فيديوهات بعد</div>';
  document.querySelectorAll('.vpub').forEach(c=>c.onchange=async()=>{const v=L[c.dataset.i];const {error}=await sb.from('videos').update({published:c.checked}).eq('id',v.id);if(error){c.checked=!c.checked;return xErr(error)}v.published=c.checked;toast(c.checked?'تم النشر':'أُخفي')});
  document.querySelectorAll('.vdel').forEach(b=>b.onclick=async()=>{const v=L[b.dataset.i];if(!confirm('حذف «'+v.title+'»؟'))return;const {error}=await sb.from('videos').delete().eq('id',v.id);if(error)return xErr(error);toast('تم الحذف');xVid()});
}
async function xFetchVid(){
  const url=$('#vl').value.trim();if(!url)return;
  const low=url.toLowerCase(),tt=low.includes('tiktok.com'),yt=low.includes('youtube.com')||low.includes('youtu.be');
  if(!tt&&!yt){xvm=null;return xMsg('#vm','الرابط يجب أن يكون ليوتيوب أو تيك توك')}
  $('#vf').disabled=true;xMsg('#vm','جارٍ الجلب…',true);
  let id=null,thumb=null,title='';
  if(yt){const m=url.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([A-Za-z0-9_-]{11})/);id=m&&m[1];if(id)thumb='https://i.ytimg.com/vi/'+id+'/hqdefault.jpg'}
  else{const m=url.match(/\/video\/(\d+)/);id=m&&m[1]}
  try{
    const api=tt?'https://www.tiktok.com/oembed?url='+encodeURIComponent(url):'https://www.youtube.com/oembed?format=json&url='+encodeURIComponent(url);
    const r=await fetch(api);
    if(r.ok){const d=await r.json();title=d.title||'';thumb=d.thumbnail_url||thumb;const h=String(d.html||'');
      if(!id){const m=tt?h.match(/data-video-id="(\d+)"/):h.match(/embed\/([A-Za-z0-9_-]{11})/);id=m&&m[1]}}
  }catch(_){}
  $('#vf').disabled=false;
  if(!id){xvm=null;return xMsg('#vm','تعذر التعرف على الفيديو. استخدم الرابط الكامل (وليس المختصر) وتأكد أنه عام')}
  xvm={kind:tt?'tiktok':'youtube',ext_id:id,thumb};
  if(title&&!$('#vt').value.trim())$('#vt').value=title;
  xMsg('#vm','✓ تم التعرف على الفيديو ('+(tt?'تيك توك':'يوتيوب')+')',true);
}
async function xSaveVid(pub){
  const title=$('#vt').value.trim(),gv=xGVal('xv'),link=xvMode==='link';
  if(!title||!gv.ok)return xMsg('#vr','اكتب العنوان واختر الصف والمادة');
  if(link&&!xvm)return xMsg('#vr','اضغط «جلب» أولاً');
  const vf=$('#vvf').files[0];if(!link&&!vf)return xMsg('#vr','اختر ملف الفيديو');
  $('#vs').disabled=$('#vdr').disabled=true;xMsg('#vr',link?'جارٍ الحفظ…':'جارٍ رفع الفيديو، قد يستغرق دقائق…',true);
  try{
    let kind='file',ext=null,vurl=null,thumb=null;
    if(link){kind=xvm.kind;ext=xvm.ext_id;thumb=xvm.thumb||null;
      if(thumb){try{const r=await fetch(thumb);if(r.ok){const b=await r.blob();const u=await xUp('videos','covers',new File([b],'c.jpg',{type:'image/jpeg'}));thumb=u.url}}catch(_){}}}
    else{vurl=(await xUp('videos','files',vf)).url;const cf=$('#vcf').files[0];if(cf)thumb=(await xUp('videos','covers',cf)).url}
    const {error}=await sb.from('videos').insert({title,description:$('#vd').value.trim(),grade:gv.grade,track:gv.track,subject:gv.subject,kind,ext_id:ext,source_url:link?$('#vl').value.trim():null,video_url:vurl,thumb_url:thumb,published:pub});
    if(error)throw error;
    toast(pub?'تم النشر':'تم الحفظ كمسودة');xVid();
  }catch(e){xMsg('#vr','تعذر الحفظ: '+(e.message||e));$('#vs').disabled=$('#vdr').disabled=false}
}

/* ---- الأسئلة ---- */
async function xQs(){
  const {data:rows,error}=await sb.from('questions').select('id,grade,subject,kind,body,image_url').order('created_at',{ascending:false}).limit(30);
  if(error)throw error;window.xQL=rows||[];
  $('#xc').innerHTML=`<div class="grid two"><div class="card"><h3>❓ إضافة سؤال</h3>${xGSel('xq')}
   <div class="tabs"><button class="chip on" id="qk1" type="button">اختيارات</button><button class="chip" id="qk2" type="button">كتابي</button></div>
   <textarea id="qb" rows="4" placeholder="نص السؤال" style="margin-bottom:10px"></textarea>
   <div class="row" style="margin-top:0"><button class="btn" id="qpi" type="button">🖼 صورة للسؤال (اختياري، حتى 3MB)</button><span id="qin" style="align-self:center;color:var(--mut);font-size:13px"></span></div><input id="qif" type="file" accept="image/*" class="hide">
   <div id="qmc"><div class="tabs">${[2,3,4].map(n=>`<button class="chip ${n===4?'on':''} qn" data-n="${n}" type="button">${n} خيارات</button>`).join('')}</div>
    ${[0,1,2,3].map(i=>`<div class="qo" id="qo${i}" style="display:flex;gap:8px;align-items:center;margin-bottom:8px"><input type="radio" name="qc" value="${i}" style="width:auto"><input id="qx${i}" placeholder="الخيار ${XLET[i]}"></div>`).join('')}
    <small style="color:var(--mut)">اضغط الدائرة بجانب الخيار الصحيح</small></div>
   <div id="qtx" class="hide"><textarea id="qa" rows="3" placeholder="الإجابة النموذجية (اختياري)"></textarea></div>
   <div class="row" style="margin:12px 0 0"><button class="btn pri" id="qs" type="button">نشر السؤال</button><span id="qr" style="align-self:center;font-size:13px"></span></div></div>
   <div class="card"><h3>آخر الأسئلة</h3><div id="ql"></div></div></div>`;
  xGBind('xq');
  let kind='mcq',cnt=4;
  const upd=()=>{$('#qmc').classList.toggle('hide',kind!=='mcq');$('#qtx').classList.toggle('hide',kind==='mcq');
    for(let i=0;i<4;i++)$('#qo'+i).classList.toggle('hide',i>=cnt);
    document.querySelectorAll('.qn').forEach(b=>b.classList.toggle('on',+b.dataset.n===cnt));
    $('#qk1').classList.toggle('on',kind==='mcq');$('#qk2').classList.toggle('on',kind!=='mcq')};
  $('#qk1').onclick=()=>{kind='mcq';upd()};$('#qk2').onclick=()=>{kind='text';upd()};
  document.querySelectorAll('.qn').forEach(b=>b.onclick=()=>{cnt=+b.dataset.n;const c=document.querySelector('input[name=qc]:checked');if(c&&+c.value>=cnt)c.checked=false;upd()});
  $('#qpi').onclick=()=>$('#qif').click();
  $('#qif').onchange=()=>{const f=$('#qif').files[0];if(!f)return;if(f.size>3*1024*1024){$('#qif').value='';return xMsg('#qr','حجم الصورة أكبر من 3 ميغابايت')}$('#qin').textContent=f.name;xMsg('#qr','')};
  $('#qs').onclick=async()=>{
    const gv=xGVal('xq'),body=$('#qb').value.trim(),mcq=kind==='mcq';
    const opts=[];for(let i=0;i<cnt;i++)opts.push($('#qx'+i).value.trim());
    const ch=document.querySelector('input[name=qc]:checked');
    if(!body)return xMsg('#qr','اكتب نص السؤال');if(!gv.ok)return xMsg('#qr','اختر الصف والمادة');
    if(mcq&&opts.some(o=>!o))return xMsg('#qr','اكتب كل الخيارات');if(mcq&&!ch)return xMsg('#qr','حدد الإجابة الصحيحة');
    $('#qs').disabled=true;xMsg('#qr','جارٍ الحفظ…',true);
    try{let url=null;const f=$('#qif').files[0];if(f)url=(await xUp('qimg','',f)).url;
      const ans=$('#qa').value.trim();
      const {error}=await sb.from('questions').insert({grade:gv.grade,track:gv.track,subject:gv.subject,kind,body,image_url:url,options:mcq?opts:null,correct:mcq?+ch.value:null,answer:(!mcq&&ans)?ans:null,published:true});
      if(error)throw error;toast('تم نشر السؤال');xQs();
    }catch(e){xMsg('#qr','تعذر الحفظ: '+(e.message||e));$('#qs').disabled=false}
  };
  const L=window.xQL;
  $('#ql').innerHTML=L.length?L.map((q,i)=>`<div class="mini" style="display:flex;gap:10px;align-items:center"><span style="flex:1">${esc((q.body||'').slice(0,160))}<small>${esc(q.grade||'')} · ${esc(q.subject||'')}</small></span><button class="btn sm red qdel" data-i="${i}" type="button">حذف</button></div>`).join(''):'<div class="empty">لا أسئلة بعد</div>';
  document.querySelectorAll('.qdel').forEach(b=>b.onclick=async()=>{const q=L[b.dataset.i];if(!confirm('حذف السؤال؟'))return;
    try{const u=q.image_url;if(u&&u.includes('/qimg/'))await sb.storage.from('qimg').remove([decodeURIComponent(u.split('/qimg/').pop())]);
      const {error}=await sb.from('questions').delete().eq('id',q.id);if(error)throw error;toast('تم الحذف');xQs()}catch(e){xErr(e)}});
  upd();
}

/* ---- كتب وشيتات ودليل المعلم ---- */
let xBt='sheet';
async function xBk(){
  const teacher=xBt==='teacher',tbl=teacher?'teacher_books':'books',bkt=teacher?'teacher':'books';
  let q=sb.from(tbl).select('id,title,grade,subject,published');
  if(!teacher)q=q.eq('kind',xBt);
  const {data:rows,error}=await q.order('created_at',{ascending:false}).limit(500);
  if(error)throw error;window.xBL=rows||[];
  const nm={sheet:'شيت أو ورقة تعليمية',teacher:'كتاب دليل المعلم',book:'كتاب'};
  $('#xc').innerHTML=`<div class="grid two"><div class="card"><h3>📚 إضافة</h3>
   ${xChips([['sheet','شيتات وأوراق'],['teacher','دليل المعلم'],['book','كتاب منفرد']],xBt)}
   <input id="bt" placeholder="عنوان ${nm[xBt]}" maxlength="150" style="margin-bottom:10px">
   <textarea id="bd" rows="2" placeholder="وصف مختصر"></textarea>
   ${xGSel('xb')}
   <div class="row" style="margin-top:0"><button class="btn" id="bcb" type="button">🖼 صورة الغلاف</button><button class="btn" id="bpb" type="button">📄 ملف PDF</button><button class="btn" id="bib" type="button">🗂 صور الصفحات</button></div>
   <input id="bcf" type="file" accept="image/*" class="hide"><input id="bpf" type="file" accept="application/pdf" class="hide"><input id="bif" type="file" accept="image/*" multiple class="hide">
   <div id="bfi" style="color:var(--mut);font-size:13px;margin-bottom:8px"></div>
   <div class="row" style="margin:6px 0 0"><button class="btn pri" id="bs" type="button">نشر</button><button class="btn" id="bdr" type="button">حفظ كمسودة</button><span id="br" style="align-self:center;font-size:13px"></span></div>
   <p style="color:var(--mut);font-size:12.5px;line-height:1.7;margin-top:10px">لرفع كتب كثيرة دفعة واحدة استخدم تبويب «المكتبة». ارفع ما يحق لك توزيعه فقط.</p></div>
   <div class="card"><h3>${nm[xBt]} (${window.xBL.length})</h3><div id="bl"></div></div></div>`;
  xChipBind('#xc',k=>{xBt=k;xBk()});
  xGBind('xb');
  const info=()=>{const c=$('#bcf').files[0],p=$('#bpf').files[0],n=$('#bif').files.length;$('#bfi').textContent=[c?'الغلاف: '+c.name:'',p?'PDF: '+p.name:'',n?n+' صورة صفحات':''].filter(Boolean).join(' · ')};
  $('#bcb').onclick=()=>$('#bcf').click();$('#bpb').onclick=()=>$('#bpf').click();$('#bib').onclick=()=>$('#bif').click();
  ['#bcf','#bpf','#bif'].forEach(s=>$(s).onchange=info);
  const save=async pub=>{
    const title=$('#bt').value.trim(),gv=xGVal('xb');
    if(!title||!gv.ok)return xMsg('#br','اكتب العنوان واختر الصف والمادة');
    $('#bs').disabled=$('#bdr').disabled=true;xMsg('#br','جارٍ الرفع…',true);
    try{
      const val=r=>teacher?r.path:r.url;
      const c=$('#bcf').files[0],p=$('#bpf').files[0],imgs=[...$('#bif').files];
      const cover=c?val(await xUp(bkt,'covers',c)):null,pdf=p?val(await xUp(bkt,'files',p)):null,im=[];
      for(const f of imgs)im.push(val(await xUp(bkt,'pages',f)));
      const row={images:im.length?im:null,title,grade:gv.grade,subject:gv.subject,track:gv.track,description:$('#bd').value.trim(),cover_url:cover,file_url:pdf,published:pub};
      if(!teacher)row.kind=xBt;
      const {error}=await sb.from(tbl).insert(row);if(error)throw error;
      toast(pub?'تم النشر':'تم الحفظ كمسودة');xBk();
    }catch(e){xMsg('#br','تعذر الحفظ: '+(e.message||e));$('#bs').disabled=$('#bdr').disabled=false}
  };
  $('#bs').onclick=()=>save(true);$('#bdr').onclick=()=>save(false);
  const L=window.xBL;
  $('#bl').innerHTML=L.length?L.map((b,i)=>`<div class="mini" style="display:flex;gap:10px;align-items:center"><span style="flex:1">${esc(b.title)}<small>${esc(b.grade||'')} · ${esc(b.subject||'')}</small></span>
   <label class="sw"><input type="checkbox" class="bpub" data-i="${i}" ${b.published?'checked':''}><span></span></label><button class="btn sm red bdel" data-i="${i}" type="button">حذف</button></div>`).join(''):'<div class="empty">لا شيء بعد</div>';
  document.querySelectorAll('.bpub').forEach(c=>c.onchange=async()=>{const b=L[c.dataset.i];const {error}=await sb.from(tbl).update({published:c.checked}).eq('id',b.id);if(error){c.checked=!c.checked;return xErr(error)}b.published=c.checked;toast(c.checked?'تم النشر':'أُخفي')});
  document.querySelectorAll('.bdel').forEach(b=>b.onclick=async()=>{const r=L[b.dataset.i];if(!confirm('حذف «'+r.title+'»؟'))return;const {error}=await sb.from(tbl).delete().eq('id',r.id);if(error)return xErr(error);toast('تم الحذف');xBk()});
}

/* ============ الهيكل: المواد والمراقبات ============ */
let xSG=XG[0],xST='علمي';
async function xStr(){
  const cur=xSub.str;
  $('#v-str').innerHTML=xChips([['sub','📘 المواد والصفوف'],['reg','📍 المراقبات (المناطق)']],cur)+'<div id="xs"></div>';
  xChipBind('#v-str',k=>{xSub.str=k;xStr()});
  try{await xLoadSC();await xLoadER();cur==='sub'?xSubUI():xRegUI()}catch(e){$('#xs').innerHTML=`<div class="empty">خطأ: ${esc(e.message)}</div>`}
}
function xSubUI(){
  const nt=xNT(xSG),t=nt?xST:'';
  const base=xBase(xSG,t);
  const hid=new Set(xSC.filter(c=>c.action==='hide'&&(c.track||'')===t&&c.grade===xSG).map(c=>c.name));
  const added=xSC.filter(c=>c.action==='add'&&(c.track||'')===t&&c.grade===xSG).map(c=>c.name);
  $('#xs').innerHTML=`<div class="card"><h3>📘 مواد الصف</h3>
   <div class="row" style="margin-top:0"><select id="sg" style="flex:1;min-width:200px">${xo(XG,xSG)}</select>${nt?`<select id="st2" style="width:auto">${xo(XTR,xST)}</select>`:''}</div>
   <p style="color:var(--mut);font-size:13px">أوقف المادة لإخفائها من التطبيق. التغييرات تنطبق على نسخ التطبيق عند فتحه.</p>
   ${base.map((s,i)=>`<div class="fr"><div><b>${esc(s)}</b></div><label class="sw"><input type="checkbox" class="sb" data-i="${i}" ${hid.has(s)?'':'checked'}><span></span></label></div>`).join('')}
   <h4 style="margin:18px 0 8px">مواد أضفتها</h4>
   ${added.length?added.map((s,i)=>`<div class="mini" style="display:flex;gap:10px;align-items:center"><span style="flex:1">${esc(s)}</span><button class="btn sm red sad" data-i="${i}" type="button">حذف</button></div>`).join(''):'<div class="empty" style="padding:8px">لا توجد مواد مضافة</div>'}
   <div class="row"><input id="sn" placeholder="اسم مادة جديدة" style="flex:1;min-width:180px"><button class="btn pri" id="sa" type="button">إضافة</button></div></div>`;
  $('#sg').onchange=()=>{xSG=$('#sg').value;xSubUI()};if(nt)$('#st2').onchange=()=>{xST=$('#st2').value;xSubUI()};
  const call=async(fn,name,action,ok)=>{try{await rpc(fn,{p_grade:xSG,p_track:t,p_name:name,p_action:action});toast(ok);await xLoadSC();xSubUI()}catch(e){xErr(e);xSubUI()}};
  document.querySelectorAll('.sb').forEach(c=>c.onchange=()=>{const s=base[c.dataset.i];c.checked?call('admin_subject_remove',s,'hide','أُظهرت المادة'):call('admin_subject_change',s,'hide','أُخفيت المادة')});
  document.querySelectorAll('.sad').forEach(b=>b.onclick=()=>{if(confirm('حذف المادة؟'))call('admin_subject_remove',added[b.dataset.i],'add','تم الحذف')});
  $('#sa').onclick=()=>{const n=$('#sn').value.trim();if(n.length<2)return toast('اكتب اسم المادة');if(xSubs(xSG,t).includes(n))return toast('المادة موجودة أصلًا');call('admin_subject_change',n,'add','تمت الإضافة')};
}
function xRegUI(){
  $('#xs').innerHTML=`<div class="card"><h3>📍 المراقبات (المناطق)</h3>
   <p style="color:var(--mut);font-size:13px">المراقبات الحالية: ${xRegs().length}. المناطق الأساسية ثابتة في التطبيق، ويمكنك إضافة مناطق جديدة وحذفها.</p>
   <div class="row" style="margin-top:0"><input id="rn" placeholder="اسم المراقبة" style="flex:1;min-width:180px"><button class="btn pri" id="ra" type="button">إضافة</button></div>
   <h4 style="margin:14px 0 8px">مراقبات أضفتها</h4>
   ${xER.length?xER.map((r,i)=>`<div class="mini" style="display:flex;gap:10px;align-items:center"><span style="flex:1">${esc(r)}</span><button class="btn sm red rd" data-i="${i}" type="button">حذف</button></div>`).join(''):'<div class="empty" style="padding:8px">لا توجد مراقبات مضافة بعد</div>'}
   <h4 style="margin:14px 0 8px">الأساسية</h4><div class="row" style="margin:0">${XREG.map(r=>`<span class="pill p-m">${esc(r)}</span>`).join('')}</div></div>`;
  const call=async(fn,n,ok)=>{try{await rpc(fn,{p_name:n});toast(ok);await xLoadER();xRegUI()}catch(e){xErr(e)}};
  $('#ra').onclick=()=>{const n=$('#rn').value.trim();if(n.length<2)return toast('اكتب اسم المراقبة');if(xRegs().includes(n))return toast('موجودة أصلًا');call('admin_region_add',n,'تمت الإضافة')};
  document.querySelectorAll('.rd').forEach(b=>b.onclick=()=>{if(confirm('حذف هذه المراقبة؟'))call('admin_region_remove',xER[b.dataset.i],'تم الحذف')});
}

/* ============ الفريق: الصلاحيات والمشرفون والمعلمون ============ */
const XROLE={admin:'مدير',content:'مشرف محتوى',forum:'مشرف منتدى'};
let xTF='pending';
async function xTeam(){
  const cur=xSub.team;
  $('#v-team').innerHTML=xChips([['perm','🛡 الصلاحيات والمشرفون'],['tch','🧑‍🏫 المعلمون']],cur)+'<div id="xt"></div>';
  xChipBind('#v-team',k=>{xSub.team=k;xTeam()});
  try{await(cur==='perm'?xPerm:xTch)()}catch(e){$('#xt').innerHTML=`<div class="empty">خطأ: ${esc(e.message)}</div>`}
}
async function xPerm(){
  const {data:rows,error}=await sb.from('profiles').select('id,full_name,email,role').neq('role','student').order('role');
  if(error)throw error;window.xPL=rows||[];
  $('#xt').innerHTML=`<div class="grid two"><div class="card"><h3>🛡 منح صلاحية إدارية</h3>
   <p style="color:var(--mut);font-size:13px;line-height:1.7">يجب أن يكون المستخدم مسجلًا. تُطلب بيانات التحقق الخاصة بك (الهاتف والرمز) مثل التطبيق تمامًا، ولا تُحفظ.</p>
   <input id="pe" type="email" placeholder="بريد المستخدم" style="direction:ltr;margin-bottom:10px">
   <select id="pr2" style="margin-bottom:10px">${Object.entries(XROLE).map(([k,v])=>`<option value="${k}" ${k==='content'?'selected':''}>${v}</option>`).join('')}</select>
   <input id="pph" placeholder="رقم هاتفك للتحقق" autocomplete="off" style="direction:ltr;margin-bottom:10px">
   <input id="pco" type="password" placeholder="رمز التحقق" autocomplete="off" style="direction:ltr;margin-bottom:10px">
   <div class="row" style="margin:0"><button class="btn pri" id="pg2" type="button">منح الصلاحية</button><span id="pm" style="align-self:center;font-size:13px"></span></div></div>
   <div class="card"><h3>المشرفون الحاليون (${window.xPL.length})</h3>
   ${window.xPL.length?window.xPL.map((u,i)=>`<div class="mini" style="display:flex;gap:10px;align-items:center"><span style="flex:1">${esc(u.full_name||'—')}<small style="direction:ltr;text-align:right">${esc(u.email||'')}</small></span><span class="pill p-y">${esc(XROLE[u.role]||u.role)}</span><button class="btn sm red prv" data-i="${i}" type="button">سحب</button></div>`).join(''):'<div class="empty">لا مشرفين</div>'}</div></div>`;
  $('#pg2').onclick=async()=>{
    const email=$('#pe').value.trim(),ph=$('#pph').value.trim(),co=$('#pco').value.trim();
    if(!email||!ph||!co)return xMsg('#pm','أكمل كل الحقول');
    $('#pg2').disabled=true;xMsg('#pm','جارٍ التنفيذ…',true);
    try{await rpc('grant_admin_access',{p_email:email,p_phone:ph,p_code:co,p_role:$('#pr2').value});$('#pco').value='';toast('تم منح الصلاحية');xPerm()}
    catch(e){xMsg('#pm',e.message||'حدث خطأ');$('#pg2').disabled=false}
  };
  document.querySelectorAll('.prv').forEach(b=>b.onclick=async()=>{const u=window.xPL[b.dataset.i];
    if(!confirm('سحب صلاحية '+(u.full_name||u.email)+'؟ سيعود مستخدمًا عاديًا.'))return;
    try{await rpc('admin_revoke_role',{p_user:u.id});toast('تم سحب الصلاحية');xPerm()}catch(e){xErr(e)}});
}
async function xTch(){
  const {data:rows,error}=await sb.from('profiles').select('id,full_name,email,grade,region,teacher_ok,banned,created_at').eq('account_type','teacher').order('created_at',{ascending:false}).limit(500);
  if(error)throw error;const all=rows||[];
  const pend=all.filter(u=>u.teacher_ok!==true).length;
  const L=all.filter(u=>xTF==='all'||(xTF==='pending'?u.teacher_ok!==true:u.teacher_ok===true));
  window.xTL=L;
  $('#xt').innerHTML=`<div class="card"><h3>🧑‍🏫 المعلمون (${all.length})</h3>
   <div class="tabs">${[['pending','بانتظار الموافقة ('+pend+')'],['ok','معتمدون'],['all','الكل']].map(([k,l])=>`<button class="chip ${k===xTF?'on':''} tf" data-k="${k}" type="button">${l}</button>`).join('')}</div>
   ${L.length?L.map((u,i)=>`<div class="fr"><div><b>${esc(u.full_name||'—')}</b>${u.banned?' <span class="pill p-r">محظور</span>':''}<small style="direction:ltr;text-align:right">${esc(u.email||'')}</small><small>${esc(u.grade||'')} ${esc(u.region||'')} · ${ago(u.created_at)}</small></div><label class="sw"><input type="checkbox" class="tok" data-i="${i}" ${u.teacher_ok===true?'checked':''}><span></span></label></div>`).join(''):'<div class="empty">لا نتائج</div>'}</div>`;
  document.querySelectorAll('.tf').forEach(b=>b.onclick=()=>{xTF=b.dataset.k;xTch()});
  document.querySelectorAll('.tok').forEach(c=>c.onchange=async()=>{const u=window.xTL[c.dataset.i];
    try{await rpc('set_teacher_ok',{p_user:u.id,p_ok:c.checked});toast(c.checked?'تم اعتماد المعلم':'أُلغي الاعتماد');xTch()}catch(e){c.checked=!c.checked;xErr(e)}});
}

/* ============ الأدوات: نسخ احتياطي وإحصاءات المعلّم الذكي ============ */
const XBK=[['profiles','المستخدمون'],['books','الكتب'],['teacher_books','دليل المعلم'],['videos','الفيديوهات'],['questions','الأسئلة'],['notifications','الإشعارات'],['reports','البلاغات'],['admin_log','سجل العمليات']];
async function xTools(){
  let ai={messages:0,students:0};try{const r=await rpc('admin_ai_stats');if(r)ai=r}catch(_){}
  $('#v-tools').innerHTML=`<div class="grid kpis"><div class="kpi" style="--c:var(--cy)"><small>🤖 رسائل المعلّم الذكي</small><div class="n">${nf(ai.messages)}</div></div><div class="kpi" style="--c:var(--gr)"><small>👥 طلاب استخدموه</small><div class="n">${nf(ai.students)}</div></div></div>
   <div class="card"><h3>💾 النسخ الاحتياطي</h3>
   <p style="color:var(--mut);font-size:13px;line-height:1.7">اضغط على جدول لتنزيل بياناته كملف CSV (حتى 5000 صف). جدول المستخدمين يحوي بيانات شخصية، فاحفظه في مكان آمن ولا ترفعه لأي موقع.</p>
   <div class="row" style="margin-top:0">${XBK.map(([t,l])=>`<button class="btn bkb" data-t="${t}" type="button">⬇ ${l}</button>`).join('')}</div><span id="bkm" style="color:var(--mut);font-size:13px"></span></div>`;
  document.querySelectorAll('.bkb').forEach(b=>b.onclick=async()=>{
    const t=b.dataset.t;b.disabled=true;xMsg('#bkm','جارٍ التحضير…',true);
    try{const {data,error}=await sb.from(t).select('*').limit(5000);if(error)throw error;
      if(!data||!data.length){xMsg('#bkm','الجدول فارغ',true);b.disabled=false;return}
      const keys=[...new Set(data.flatMap(r=>Object.keys(r)))];
      csvDl(t+'_'+new Date().toISOString().slice(0,10),[keys,...data.map(r=>keys.map(k=>{const v=r[k];return v!==null&&typeof v==='object'?JSON.stringify(v):v}))]);
      xMsg('#bkm','✓ تم تنزيل '+data.length+' صف من '+t,true)}
    catch(e){xMsg('#bkm','فشل: '+(e.message||e))}
    b.disabled=false});
}

/* ============ تعديل المستخدم داخل النافذة ============ */
async function xUserExtra(id){
  const dr=document.querySelector('#dw .dr'),kv=dr&&dr.querySelector('.kv');if(!kv)return;
  await xLoadER();
  const {data:p}=await sb.from('profiles').select('id,full_name,grade,track,region,account_type,teacher_ok,role').eq('id',id).maybeSingle();
  if(!p)return;
  const nt=()=>xNT($('#ug').value);
  const html=`<div class="sec" id="uedit"><h4>✏️ تعديل بيانات المستخدم</h4>
   <input id="un" value="${esc(p.full_name||'')}" placeholder="الاسم الكامل" style="margin-bottom:8px">
   <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px">
    <select id="uty"><option value="student" ${p.account_type!=='teacher'?'selected':''}>طالب</option><option value="teacher" ${p.account_type==='teacher'?'selected':''}>معلم</option></select>
    <select id="ug">${xo(XG,p.grade,'الصف')}</select>
    <select id="ut" class="${xNT(p.grade)?'':'hide'}">${xo(XTR,p.track)}</select>
    <select id="ure">${xo(xRegs(),p.region,'المنطقة')}</select></div>
   <label class="fr" id="uokr" style="${p.account_type==='teacher'?'':'display:none'}"><div><b>معلم معتمد</b><small>تفعيل ميزات المعلم</small></div><span class="sw"><input type="checkbox" id="uok" ${p.teacher_ok===true?'checked':''}><span></span></span></label>
   <div class="row" style="margin:8px 0 0"><button class="btn pri" id="usv" type="button">حفظ التعديلات</button></div></div>`;
  const anchor=kv.nextElementSibling;(anchor||kv).insertAdjacentHTML(anchor?'beforebegin':'afterend',html);
  $('#ug').onchange=()=>$('#ut').classList.toggle('hide',!nt());
  $('#uty').onchange=()=>{$('#uokr').style.display=$('#uty').value==='teacher'?'':'none'};
  $('#usv').onclick=async()=>{
    const name=$('#un').value.trim(),g=$('#ug').value,r=$('#ure').value,ty=$('#uty').value,tr=nt()?$('#ut').value:'';
    if(name.length<2||!g||!r)return toast('أكمل الاسم والصف والمنطقة');
    try{await rpc('admin_update_user',{p_user:id,p_name:name,p_grade:g,p_track:tr,p_region:r,p_type:ty});
      if(ty==='teacher'&&$('#uok').checked!==(p.teacher_ok===true))await rpc('set_teacher_ok',{p_user:id,p_ok:$('#uok').checked});
      toast('تم حفظ التعديلات');openUser(id);load(true)}catch(e){xErr(e)}
  };
}

/* ============ سجل الإشعارات: إعادة إرسال وحذف ============ */
async function xHist(){
  const el=$('#ph');if(!el)return;
  const {data}=await sb.from('notifications').select('id,title,body,target_grade,created_at').order('created_at',{ascending:false}).limit(40);
  window.xNL=data||[];
  el.innerHTML=window.xNL.length?window.xNL.map((n,i)=>`<div class="mini"><b>${esc(n.title)}</b> <span class="pill p-m">${esc(n.target_grade||'الكل')}</span><br>${esc(n.body)}<small>${full(n.created_at)}</small>
   <div class="row" style="margin:6px 0 0"><button class="btn sm nre" data-i="${i}" type="button">↻ إعادة إرسال</button><button class="btn sm red nde" data-i="${i}" type="button">حذف</button></div></div>`).join(''):'<div class="empty">لا شيء بعد</div>';
  document.querySelectorAll('.nre').forEach(b=>b.onclick=async()=>{const n=window.xNL[b.dataset.i];if(!confirm('إعادة إرسال «'+n.title+'» إلى '+(n.target_grade||'كل المستخدمين')+'؟'))return;
    b.disabled=true;const body={title:n.title,body:n.body};if(n.target_grade)body.grade=n.target_grade;
    const {data:d,error}=await sb.functions.invoke('send-push',{body});b.disabled=false;
    if(error)return toast('فشل إعادة الإرسال');toast('أُعيد الإرسال'+(d&&d.sent!=null?': وصل '+d.sent:''))});
  document.querySelectorAll('.nde').forEach(b=>b.onclick=async()=>{const n=window.xNL[b.dataset.i];if(!confirm('حذف من السجل؟'))return;
    const {error}=await sb.from('notifications').delete().eq('id',n.id);if(error)return xErr(error);toast('تم الحذف');xHist()});
}

/* ============ دردشات المعلّم الذكي ============ */
let xAiQ='',xAiSel=null;
async function xAi(){
  $('#v-ai').innerHTML=`<div class="card" style="margin-bottom:14px"><p style="color:var(--mut);font-size:13px;line-height:1.8;margin:0">محادثات المستخدمين مع المعلّم الذكي محفوظة في حساباتهم. الاطلاع عليها يُسجَّل باسمك، ويكون لمراجعة الجودة والسلامة فقط.</p></div>
  <div class="grid two"><div class="card"><h3>👥 المستخدمون</h3><input id="aq" placeholder="بحث بالاسم أو البريد" value="${esc(xAiQ)}" style="margin-bottom:10px"><div id="aul"><div class="empty">جارٍ التحميل…</div></div></div>
  <div class="card"><h3 id="aht">المحادثات</h3><div id="ach"><div class="empty">اختر مستخدماً من القائمة</div></div></div></div>`;
  let t;$('#aq').oninput=()=>{clearTimeout(t);t=setTimeout(()=>{xAiQ=$('#aq').value.trim();xAiUsers()},350)};
  xAiUsers();
  if(xAiSel)xAiOpen(xAiSel);
}
async function xAiUsers(){
  try{
    const L=(await rpc('admin_ai_chat_users',{p_q:xAiQ,p_limit:60,p_offset:0}))||[];
    window.xAU=L;
    $('#aul').innerHTML=L.length?L.map((u,i)=>`<div class="mini aur" data-i="${i}" style="cursor:pointer"><b>${esc(u.name||'—')}</b><small style="direction:ltr;text-align:right">${esc(u.email||'')}</small><small>${esc(u.grade||'')} · ${u.chats} محادثة · آخر نشاط ${ago(u.last)}</small></div>`).join(''):'<div class="empty">لا توجد محادثات محفوظة بعد</div>';
    document.querySelectorAll('.aur').forEach(r=>r.onclick=()=>{xAiSel=window.xAU[r.dataset.i];xAiOpen(xAiSel)});
  }catch(e){$('#aul').innerHTML=`<div class="empty">خطأ: ${esc(e.message||e)}</div>`}
}
async function xAiOpen(u){
  $('#aht').textContent='محادثات '+(u.name||u.email||'');
  $('#ach').innerHTML='<div class="empty">جارٍ التحميل…</div>';
  try{
    const L=(await rpc('admin_ai_chats',{p_user:u.id}))||[];
    window.xAC=L;
    if(!L.length){$('#ach').innerHTML='<div class="empty">لا توجد محادثات</div>';return}
    $('#ach').innerHTML=`<select id="acs" style="margin-bottom:12px">${L.map((c,i)=>`<option value="${i}">${esc(c.title)} — ${full(c.updated_at)}</option>`).join('')}</select><div id="acm" style="display:flex;flex-direction:column;gap:8px"></div>`;
    const show=()=>{const c=window.xAC[+$('#acs').value];
      $('#acm').innerHTML=(c.msgs||[]).map(m=>{const me=m.role==='user';
        return `<div style="align-self:${me?'flex-start':'flex-end'};max-width:88%;padding:10px 14px;border-radius:16px;white-space:pre-wrap;line-height:1.7;font-size:14px;background:${me?'rgba(10,132,255,.22)':'rgba(255,255,255,.07)'}"><small style="display:block;color:var(--mut);margin-bottom:2px">${me?'الطالب':'المعلّم الذكي'}</small>${esc(m.text||'')}</div>`}).join('')};
    $('#acs').onchange=show;show();
  }catch(e){$('#ach').innerHTML=`<div class="empty">خطأ: ${esc(e.message||e)}</div>`}
}

/* ============ دردشات الدعم الفني ============ */
let xSQ='',xSSel=null,xSTimer=null;
async function xSup(){
  clearInterval(xSTimer);
  $('#v-sup').innerHTML=`<div class="grid two"><div class="card"><h3>💬 المحادثات</h3><input id="sq" placeholder="بحث بالاسم أو البريد" value="${esc(xSQ)}" style="margin-bottom:10px"><div id="sul"><div class="empty">جارٍ التحميل…</div></div></div>
  <div class="card"><h3 id="sht">المحادثة</h3><div id="sch"><div class="empty">اختر محادثة من القائمة</div></div></div></div>`;
  let t;$('#sq').oninput=()=>{clearTimeout(t);t=setTimeout(()=>{xSQ=$('#sq').value.trim();xSList()},350)};
  await xSList();
  if(xSSel)xSOpen(xSSel,true);
  xSTimer=setInterval(()=>{if(!document.getElementById('sul')||document.getElementById('v-sup').classList.contains('hide')){clearInterval(xSTimer);return}
    xSList();if(xSSel&&!document.activeElement?.matches?.('#srp'))xSRefresh()},8000);
}
async function xSList(){
  try{
    const L=(await rpc('admin_support_threads',{p_q:xSQ,p_limit:80}))||[];
    window.xSU=L;const el=document.getElementById('sul');if(!el)return;
    el.innerHTML=L.length?L.map((u,i)=>`<div class="mini sur" data-i="${i}" style="cursor:pointer;${xSSel&&xSSel.id===u.id?'outline:2px solid #0A84FF;':''}"><b>${u.admin_unread?'🔵 ':''}${esc(u.name||'—')}${u.ai_paused?' <span style="color:#E8B93E;font-size:12px">⏸ AI متوقف</span>':''}</b><small style="direction:ltr;text-align:right">${esc(u.email||'')}</small><small>${esc((u.last_body||'').slice(0,70))} · ${ago(u.last_at)}</small></div>`).join(''):'<div class="empty">لا توجد محادثات دعم بعد</div>';
    el.querySelectorAll('.sur').forEach(r=>r.onclick=()=>{xSSel=window.xSU[r.dataset.i];xSOpen(xSSel);xSList()});
  }catch(e){const el=document.getElementById('sul');if(el)el.innerHTML=`<div class="empty">خطأ: ${esc(e.message||e)}</div>`}
}
function xSDraw(u,r,keep){
  const box=document.getElementById('sch');if(!box)return;
  const draft=(document.getElementById('srp')||{}).value||'';
  const bub=m=>{const me=m.sender==='user',ad=m.sender==='admin';
    return `<div style="align-self:${me?'flex-start':'flex-end'};max-width:88%;padding:10px 14px;border-radius:16px;white-space:pre-wrap;line-height:1.7;font-size:14px;background:${me?'rgba(10,132,255,.22)':ad?'rgba(52,199,89,.22)':'rgba(255,255,255,.07)'}"><small style="display:block;color:var(--mut);margin-bottom:2px">${me?'المستخدم':ad?'أنت (الإدارة)':'المساعد الآلي'} · ${ago(m.created_at)}</small>${esc(m.body)}</div>`};
  box.innerHTML=`<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px"><button class="btn" id="spz">${r.paused?'▶ تشغيل الـAI لهذه المحادثة':'⏸ إيقاف الـAI عن هذه المحادثة'}</button><button class="btn" id="sdl" style="color:#ff6b6b">🗑 حذف المحادثة</button></div>
  <p style="color:var(--mut);font-size:12.5px;margin:0 0 10px">${r.paused?'الـAI متوقف: ردودك فقط تصل للمستخدم.':'الـAI يرد تلقائيًا. عند ردّك يتوقف الـAI تلقائيًا في هذه المحادثة.'}</p>
  <div id="smg" style="display:flex;flex-direction:column;gap:8px;max-height:52vh;overflow:auto;margin-bottom:10px">${r.msgs.map(bub).join('')||'<div class="empty">لا رسائل</div>'}</div>
  <textarea id="srp" rows="3" placeholder="اكتب ردك للمستخدم…" style="width:100%;margin-bottom:8px">${esc(draft)}</textarea><button class="btn" id="ssd">إرسال الرد</button>`;
  const mg=document.getElementById('smg');if(!keep)mg.scrollTop=mg.scrollHeight;
  document.getElementById('spz').onclick=async()=>{try{await rpc('admin_support_pause',{p_user:u.id,p_paused:!r.paused});toast(r.paused?'تم تشغيل الـAI':'تم إيقاف الـAI');xSOpen(u,true);xSList()}catch(e){toast('خطأ: '+(e.message||e))}};
  document.getElementById('sdl').onclick=async()=>{if(!confirm('حذف المحادثة نهائيًا؟'))return;try{await rpc('admin_support_delete',{p_user:u.id});xSSel=null;toast('تم الحذف');xSup()}catch(e){toast('خطأ: '+(e.message||e))}};
  document.getElementById('ssd').onclick=async()=>{const v=document.getElementById('srp').value.trim();if(!v)return;
    try{await rpc('admin_support_reply',{p_user:u.id,p_body:v});document.getElementById('srp').value='';toast('أُرسل الرد');xSOpen(u);xSList()}catch(e){toast('خطأ: '+(e.message||e))}};
}
async function xSOpen(u,keep){
  document.getElementById('sht').textContent='محادثة '+(u.name||u.email||'');
  try{const r=await rpc('admin_support_msgs',{p_user:u.id});xSDraw(u,r,keep)}
  catch(e){document.getElementById('sch').innerHTML=`<div class="empty">خطأ: ${esc(e.message||e)}</div>`}
}
async function xSRefresh(){
  const u=xSSel;if(!u)return;
  try{const r=await rpc('admin_support_msgs',{p_user:u.id});
    const n=r.msgs.length,old=(document.getElementById('smg')||{}).children?.length||0;
    if(n!==old||document.getElementById('spz')?.textContent.includes('▶')!==r.paused)xSDraw(u,r,false)}catch(_){}
}

/* ============ معرّفات الأجهزة ============ */
let xDQ='';
async function xDev(){
  $('#v-dev').innerHTML=`<div class="card" style="margin-bottom:14px"><p style="color:var(--mut);font-size:13px;line-height:1.8;margin:0">«المعرّف» رقم يُنشأ عند تثبيت التطبيق ويتغير إذا حُذف التطبيق وأُعيد تثبيته. تظهر هنا فقط أجهزة من ثبّتوا النسخة الجديدة وفتحوها.</p></div>
  <div id="dst" class="grid two" style="margin-bottom:14px"></div>
  <div class="card"><input id="dq" placeholder="بحث بالاسم أو البريد أو الموديل أو المعرّف" value="${esc(xDQ)}" style="margin-bottom:10px"><div id="dls"><div class="empty">جارٍ التحميل…</div></div></div>`;
  let t;$('#dq').oninput=()=>{clearTimeout(t);t=setTimeout(()=>{xDQ=$('#dq').value.trim();xDLoad()},350)};
  xDLoad();
}
async function xDLoad(){
  try{
    const L=(await rpc('admin_devices',{p_q:xDQ,p_limit:500}))||[];
    const users=new Set(L.map(d=>d.uid)).size,br={};L.forEach(d=>{const k=(d.brand||'؟').toLowerCase();br[k]=(br[k]||0)+1});
    const top=Object.entries(br).sort((a,b)=>b[1]-a[1]).slice(0,6).map(([k,v])=>esc(k)+' '+v).join(' · ');
    document.getElementById('dst').innerHTML=`<div class="card"><h3>📱 ${L.length} جهاز</h3><small>لـ ${users} مستخدم</small></div><div class="card"><h3>الشركات</h3><small>${top||'—'}</small></div>`;
    document.getElementById('dls').innerHTML=L.length?L.map(d=>`<div class="mini"><b>${esc(d.name||'—')}</b><small style="direction:ltr;text-align:right">${esc(d.email||'')}</small><small>${esc([d.brand,d.model].filter(Boolean).join(' '))||'جهاز غير معروف'} · ${esc(d.os||'')} · نسخة ${esc(d.app_version||'—')}</small><small style="direction:ltr;text-align:right;font-family:monospace">ID: ${esc(d.device_id)}</small><small>أول ظهور ${ago(d.first_seen)} · آخر ظهور ${ago(d.last_seen)}</small></div>`).join(''):'<div class="empty">لا توجد أجهزة مسجلة بعد</div>';
  }catch(e){document.getElementById('dls').innerHTML=`<div class="empty">خطأ: ${esc(e.message||e)}</div>`}
}

/* ============ التركيب ============ */
/* ============ أعطال التطبيق ============ */
async function xCrash(){
  $('#v-crash').innerHTML=`<div class="card" style="margin-bottom:14px"><p style="color:var(--mut);font-size:13px;line-height:1.8;margin:0">أخطاء غير متوقعة وقعت في التطبيق عند المستخدمين خلال آخر 14 يومًا، مجمّعة حسب نوع الخطأ. إن بقيت القائمة فارغة فهذا جيد 🎉</p></div><div class="card"><div id="crl"><div class="empty">جارٍ التحميل…</div></div><button id="crc" style="margin-top:12px;padding:10px 16px;border-radius:12px;border:0;background:#FF3B30;color:#fff;font-weight:700">مسح السجل</button></div>`;
  document.getElementById('crc').onclick=async()=>{if(!confirm('مسح كل سجل الأعطال؟'))return;try{await rpc('admin_crashes_clear');toast('تم المسح');xCrash()}catch(e){toast('خطأ: '+(e.message||e))}};
  try{
    const L=(await rpc('admin_crashes',{p_limit:100}))||[];
    document.getElementById('crl').innerHTML=L.length?L.map(c=>`<div class="mini"><b style="color:#FF3B30;direction:ltr;text-align:right;display:block">${esc(c.msg)}</b><small>${c.total} مرة · ${c.devices} جهاز · نسخة ${esc(c.apps||'—')} · آخر مرة ${ago(c.last_at)}</small><small style="direction:ltr;text-align:right;white-space:pre-wrap;font-family:monospace;font-size:11px">${esc((c.stack||'').split('\n').slice(0,6).join('\n'))}</small></div>`).join(''):'<div class="empty">لا توجد أعطال مسجّلة 🎉</div>';
  }catch(e){document.getElementById('crl').innerHTML=`<div class="empty">خطأ: ${esc(e.message||e)}</div>`}
}
/* ============ طلاب الإنجليزية ============ */
let xEQ='';
async function xEng(){
  $('#v-eng').innerHTML=`<div class="card" style="margin-bottom:14px"><p style="color:var(--mut);font-size:13px;line-height:1.8;margin:0">الطلاب الذين سجّلوا في «تعلّم الإنجليزية مع المعلّم سالم»، وعدد الدروس التي أنهوها (لكل صف نحو 150 درسًا).</p></div>
  <div id="est" class="grid two" style="margin-bottom:14px"></div>
  <div class="card"><input id="eq" placeholder="بحث بالاسم أو البريد" value="${esc(xEQ)}" style="margin-bottom:10px"><div id="els"><div class="empty">جارٍ التحميل…</div></div></div>`;
  let t;$('#eq').oninput=()=>{clearTimeout(t);t=setTimeout(()=>{xEQ=$('#eq').value.trim();xELoad()},350)};
  xELoad();
}
async function xELoad(){
  try{
    const L=(await rpc('admin_english_students',{p_q:xEQ,p_limit:300}))||[];
    const act=L.filter(d=>d.last&&(Date.now()-new Date(d.last).getTime())<7*864e5).length;
    const tot=L.reduce((a,d)=>a+(d.done||0),0);
    const gr={};L.forEach(d=>{const k=d.grade||'؟';gr[k]=(gr[k]||0)+1});
    const top=Object.entries(gr).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([k,v])=>esc(k)+' '+v).join(' · ');
    document.getElementById('est').innerHTML=`<div class="card"><h3>🎓 ${L.length} طالب</h3><small>نشط هذا الأسبوع: ${act}</small></div><div class="card"><h3>${tot} درس</h3><small>${top||'—'}</small></div>`;
    document.getElementById('els').innerHTML=L.length?L.map(d=>`<div class="mini"><b>${esc(d.name||'—')}</b><small style="direction:ltr;text-align:right">${esc(d.email||'')}</small><small>${esc(d.grade||'')} · أنهى ${d.done||0} درسًا</small><small>${d.last?'آخر نشاط '+ago(d.last):'لم يبدأ أي درس بعد'} · سجّل ${ago(d.created_at)}</small></div>`).join(''):'<div class="empty">لا يوجد طلاب بعد</div>';
  }catch(e){document.getElementById('els').innerHTML=`<div class="empty">خطأ: ${esc(e.message||e)}</div>`}
}
window.XTITLES={cnt:'المحتوى: فيديوهات وأسئلة وكتب',str:'الهيكل: المواد والمراقبات',team:'الفريق والمعلمون',ai:'دردشات المعلّم الذكي',tools:'الأدوات والنسخ الاحتياطي',sup:'دردشات الدعم الفني',dev:'الأجهزة',crash:'أعطال التطبيق',eng:'طلاب الإنجليزية'};
window.XV={cnt:xCnt,str:xStr,team:xTeam,ai:xAi,sup:xSup,dev:xDev,crash:xCrash,eng:xEng,tools:xTools};
window.xMount=function xMount(){
  if(window.xMounted)return;window.xMounted=true;
  const st=document.createElement('style');
  st.textContent='aside{overflow-y:auto}@media(max-width:900px){aside{overflow-x:auto;overflow-y:hidden;justify-content:flex-start}.nav{flex:0 0 auto;min-width:64px}}';
  document.head.appendChild(st);
  const set=document.querySelector('.nav[data-t=set]'),main=document.querySelector('main');
  [['cnt','🎞','المحتوى'],['str','🏫','الهيكل'],['team','🛡','الفريق'],['ai','🤖','دردشات AI'],['sup','💬','الدعم'],['dev','📱','الأجهزة'],['crash','🐞','الأعطال'],['eng','🎓','الإنجليزية'],['tools','🧰','الأدوات']].forEach(([t,i,l])=>{
    const b=document.createElement('button');b.className='nav';b.dataset.t=t;b.innerHTML='<i>'+i+'</i>'+l;b.onclick=()=>go(t);set.before(b);
    const s=document.createElement('section');s.id='v-'+t;s.className='hide';main.appendChild(s)});
  const ou=window.openUser;window.openUser=async function(id){await ou(id);try{await xUserExtra(id)}catch(_){}};
  window.loadHist=xHist;
};

})();

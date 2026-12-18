(()=>{
const KEY='planner_v1';
const COLORS={'xanh dương':'#93c5fd','xanh lá':'#86efac','cam':'#fdba74','tím':'#c4b5fd','xám':'#cbd5e1','đỏ':'#fca5a5','hồng':'#f9a8d4','vàng':'#fde047','xanh ngọc':'#5eead4'};
const GROUPS=[['Học tập','#93c5fd','Study'],['Ngoại ngữ','#fde047','Language'],['Công việc','#fdba74','Work/Internship'],['Phát triển bản thân','#c4b5fd','Self-growth'],['Nghỉ ngơi','#cbd5e1','Rest/Personal']];
const PAL=Object.values(COLORS);
const DAYN=['T2','T3','T4','T5','T6','T7','CN'];
const DAYMAP={t2:0,t3:1,t4:2,t5:3,t6:4,t7:5,cn:6,'thứ 2':0,'thứ 3':1,'thứ 4':2,'thứ 5':3,'thứ 6':4,'thứ 7':5,mon:0,tue:1,wed:2,thu:3,fri:4,sat:5,sun:6};
const $=s=>document.querySelector(s);
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const pd=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
const dow=d=>(d.getDay()+6)%7;
const tm=s=>{const [h,m]=s.split(':').map(Number);return h*60+(m||0)};
const hm=m=>`${pad(Math.floor(m/60))}:${pad(m%60)}`;
const addD=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const monday=d=>addD(d,-dow(d));
let S,lang='vi',cur=new Date(),monthRef=new Date(),weekRef=new Date(),hoverYear=null;

function sample(){
  const t=new Date(),I=n=>iso(addD(t,n));
  const sub=[['Lập trình di động','Học tập','#93c5fd'],['Cơ sở dữ liệu','Học tập','#a5b4fc'],['Đồ án tốt nghiệp','Học tập','#7dd3fc'],['Tiếng Trung HSK','Ngoại ngữ','#fde047'],['Thực tập Frontend','Công việc','#fdba74'],['Đọc sách / Kỹ năng','Phát triển bản thân','#c4b5fd'],['Thể dục','Nghỉ ngơi','#86efac'],['Ăn uống & Nghỉ','Nghỉ ngơi','#cbd5e1']].map(([name,group,color])=>({id:uid(),name,group,color}));
  const id=n=>sub.find(s=>s.name.startsWith(n)).id;
  const ev=[];const add=(days,a,b,n,note)=>days.forEach(d=>ev.push({id:uid(),day:d,start:a,end:b,sid:id(n),note}));
  add([0,3],'07:30','10:30','Lập trình','Phòng A201 - Ôn React Native');
  add([1],'07:30','10:00','Cơ sở dữ liệu','Phòng B105');
  add([0,1,2,3,4],'06:00','06:45','Thể dục','Chạy bộ');
  add([0,1,2,3,4],'11:30','12:30','Ăn uống','Ăn trưa & nghỉ');
  add([0,2,4],'13:30','17:30','Thực tập','Task sprint');
  add([1,3],'14:00','16:00','Đồ án','Viết báo cáo chương 3');
  add([0,1,2,3,4,5],'19:30','20:30','Tiếng Trung','Từ vựng + nghe');
  add([2,4],'20:45','21:30','Đọc sách','30 trang');
  add([5],'09:00','12:00','Đồ án','Code module chính');
  add([6],'09:00','10:00','Thể dục','Bơi');
  add([6],'20:00','21:00','Đọc sách','Tổng kết tuần');
  const one=[{id:uid(),date:I(3),start:'23:00',end:'23:30',sid:id('Đồ án'),note:'DEADLINE nộp báo cáo'},{id:uid(),date:I(10),start:'08:00',end:'10:00',sid:id('Tiếng Trung'),note:'Thi thử HSK'},{id:uid(),date:I(18),start:'13:00',end:'15:00',sid:id('Cơ sở'),note:'Thi giữa kỳ'}];
  const hab=['Uống 2L nước','Học từ vựng','Ngủ trước 23:30','Tập thể dục'].map((name,i)=>{const log={};for(let k=1;k<t.getDate();k++)if((k+i)%3)log[`${t.getFullYear()}-${pad(t.getMonth()+1)}-${pad(k)}`]=1;return{id:uid(),name,log}});
  return{settings:{goalName:'Tốt nghiệp đại học',goalDate:iso(addD(t,120)),startDate:iso(addD(t,-60)),tabNames:['Môn học / Đồ án','Tiếng Trung','Sự nghiệp'],phase:'Giai đoạn nước rút – Học kỳ cuối',lang:'vi',wide:false,tab:'today'},
   subjects:sub,events:ev,oneoffs:one,done:{},habits:hab,notes:{},custom:[[],[{id:uid(),text:'Hoàn thành HSK 3 - bài 10',done:false}],[{id:uid(),text:'Cập nhật CV & LinkedIn',done:false},{id:uid(),text:'Nộp 5 hồ sơ thực tập',done:false}]],habitFocus:'Ngủ đủ giấc & học đều mỗi ngày'};
}
const NKEY='planner_notif_v1';
let NF={};
function defaultNotifCfg(){return{on:true,soon:true,start:true,end:false,life:false,sound:true}}
function loadNotifLog(){try{NF=JSON.parse(localStorage[NKEY]||'{}')||{}}catch(e){NF={}}
  const cut=iso(addD(new Date(),-3));
  Object.keys(NF).forEach(k=>{const d=k.slice(0,10);if(/^\d{4}-\d{2}-\d{2}$/.test(d)&&d<cut)delete NF[k]});
}
function markNotified(k){NF[k]=Date.now();try{localStorage[NKEY]=JSON.stringify(NF)}catch(e){}}
function nidOf(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return(h>>>0)%2147483000+1}
function sealPastNotifications(){
  const now=new Date(),ds=iso(now),nm=now.getHours()*60+now.getMinutes();
  eventsOn(ds).forEach(e=>{
    const s=tm(e.start),en=tm(e.end);
    if(nm>s-10+1)NF[`${ds}|${e.id}|soon`]=NF[`${ds}|${e.id}|soon`]||1;
    if(nm>s+2)NF[`${ds}|${e.id}|now`]=NF[`${ds}|${e.id}|now`]||1;
    if(nm>en-15+1)NF[`${ds}|${e.id}|ending`]=NF[`${ds}|${e.id}|ending`]||1;
    if(nm>en+2)NF[`${ds}|${e.id}|late`]=NF[`${ds}|${e.id}|late`]||1;
  });
  try{localStorage[NKEY]=JSON.stringify(NF)}catch(e){}
}
function cleanJunkSubjects(){
  if(!S?.subjects)return;
  const usedIds=new Set([...(S.events||[]).map(e=>e.sid),...(S.oneoffs||[]).map(e=>e.sid)]);
  const isJunk=n=>/^đã kết thúc$/i.test(n)||(/đã kết thúc/i.test(n)&&n.length<40)||(/\b\d{1,2}[\/\-]\d{1,2}[\/\-]20\d{2}\b/.test(n)&&(/(ThS\.|TS\.|Vấn đáp|Trắc nghiệm|Tự luận|Bảo vệ)/i.test(n)||n.length>45));
  const before=S.subjects.length;
  S.subjects=S.subjects.filter(s=>usedIds.has(s.id)||!isJunk(s.name||''));
  if(S.subjects.length!==before)try{localStorage[KEY]=JSON.stringify(S)}catch(e){}
}
function load(){try{S=JSON.parse(localStorage[KEY])}catch(e){}if(!S)S=sample();if(!S.trackFrom)S.trackFrom=iso(new Date());if(['c0','c1'].includes(S.settings.tab))S.settings.tab='today';S.settings.notif={...defaultNotifCfg(),...(S.settings.notif||{})};lang=S.settings.lang||'vi';cleanJunkSubjects();loadNotifLog();sealPastNotifications()}
let schedT,nativeReady=false;const isNative=()=>!!(window.Capacitor&&Capacitor.isNativePlatform&&Capacitor.isNativePlatform());
async function initNativeNotif(){
  if(!isNative()||nativeReady)return;
  try{
    const LN=Capacitor.Plugins.LocalNotifications;if(!LN)return;
    nativeReady=true;
    try{await LN.createChannel({id:'planner_alerts',name:'Nhắc lịch học & Công việc',description:'Thông báo khi sắp đến giờ và bắt đầu lịch',importance:4,visibility:1,vibration:true,lights:true})}catch(e){}
    try{await LN.registerActionTypes({types:[{id:'TASK_ACTIONS',actions:[{id:'done',title:'✔ Hoàn thành'},{id:'mute',title:'Đã biết'}]}]})}catch(e){}
    LN.addListener('localNotificationReceived',n=>{const k=n?.extra?.nkey;if(k)markNotified(k)});
    LN.addListener('localNotificationActionPerformed',act=>{
      const ex=act?.notification?.extra||{};
      if(ex.nkey)markNotified(ex.nkey);
      if(act.actionId==='done'&&ex.dkey){S.done[ex.dkey]=1;save();render()}
      else if(ex.date){cur=pd(ex.date);S.settings.tab='today';save();render()}
    });
  }catch(e){console.log('initNotif',e)}
}
async function cancelEventNotifs(ds,eid){
  if(!isNative())return;
  try{const LN=Capacitor.Plugins.LocalNotifications;if(!LN)return;
    const ids=['soon','now','ending','late'].map(k=>({id:nidOf(`${ds}|${eid}|${k}`)}));
    await LN.cancel({notifications:ids});
  }catch(e){}
}
function schedNative(){if(!isNative())return;clearTimeout(schedT);schedT=setTimeout(doSched,500)}
async function doSched(){try{const LN=Capacitor.Plugins.LocalNotifications;if(!LN)return;
  await initNativeNotif();
  const cfg={...defaultNotifCfg(),...(S.settings.notif||{})};
  const pend=await LN.getPending();if(pend.notifications.length)await LN.cancel({notifications:pend.notifications.map(n=>({id:n.id}))});
  if(!cfg.on)return;
  let p=await LN.checkPermissions();if(p.display!=='granted'){p=await LN.requestPermissions();if(p.display!=='granted')return}
  const now=Date.now(),list=[];
  for(let k=0;k<14;k++){const ds=iso(addD(new Date(),k)),base=pd(ds).getTime();
    eventsOn(ds).forEach(e=>{
      if(S.done[ds+'|'+e.id])return;
      if(e.isLife&&!cfg.life)return;
      const nm=e.note&&sb(e.sid).name==='Task'?e.note:sb(e.sid).name,s=tm(e.start),en=tm(e.end);
      const add=(kind,min,title,body)=>{
        const nkey=`${ds}|${e.id}|${kind}`;
        if(NF[nkey])return; // Đã thông báo hoặc đã trôi qua -> tuyệt đối không đặt lại
        const t=base+min*60000;
        if(t<=now+3000)return; // Mốc giờ đã qua -> bỏ qua luôn, không báo bù
        list.push({
          id:nidOf(nkey),title,body,
          summaryText:ds,
          schedule:{at:new Date(t),allowWhileIdle:true},
          channelId:'planner_alerts',
          smallIcon:'ic_stat_notify',
          iconColor:'#2563EB',
          autoCancel:true,
          actionTypeId:e.isLife?'':'TASK_ACTIONS',
          extra:{nkey,dkey:`${ds}|${e.id}`,date:ds,eid:e.id}
        });
      };
      if(cfg.soon)add('soon',s-10,'⏳ '+T('10 phút nữa: ','In 10 min: ')+nm,`${e.start} – ${e.end}${e.note&&nm!==e.note?' · '+e.note:''}`);
      if(cfg.start)add('now',s,'▶ '+T('Đến giờ: ','Now: ')+nm,`${e.start} – ${e.end}${e.note&&nm!==e.note?' · '+e.note:''}`);
      if(cfg.end)add('late',en,'✅ '+T('Kết thúc khung giờ: ','Finished slot: ')+nm,T('Bấm Hoàn thành nếu bạn đã xong mục này.','Tap Done if you completed this item.'));
    })}
  if(list.length){list.sort((a,b)=>a.schedule.at-b.schedule.at);await LN.schedule({notifications:list.slice(0,250)})}}catch(e){console.log('sched',e)}}
const save=()=>{S.settings.lang=lang;localStorage[KEY]=JSON.stringify(S);schedNative()};
const T=(vi,en)=>lang==='vi'?vi:en;
const sb=id=>S.subjects.find(s=>s.id===id)||{name:'?',group:'Học tập',color:'#ddd'};
const gname=g=>{const x=GROUPS.find(a=>a[0]===g);return x?(lang==='vi'?g:x[2]):g};

function eventsOn(ds){
  const d=pd(ds),w=dow(d);
  return [...S.events.filter(e=>e.day===w).map(e=>({...e,date:ds,rec:1})),...S.oneoffs.filter(e=>e.date===ds)].sort((a,b)=>tm(a.start)-tm(b.start));
}
const isDone=e=>S.done[e.date+'|'+e.id]===1;
function overdue(){const now=new Date(),td=iso(now),nm=now.getHours()*60+now.getMinutes(),out=[];
  for(let d=pd(S.trackFrom||td);iso(d)<=td;d=addD(d,1)){const ds=iso(d);eventsOn(ds).forEach(e=>{if(!e.isLife&&S.done[ds+'|'+e.id]===undefined&&(ds<td||tm(e.end)<=nm))out.push(e)})}
  return out.reverse()}
function overdueCard(){const l=overdue();return `<div class="card" style="border-color:${l.length?'#fca5a5':'#e2e8f0'}"><h3>❌ ${T('Chưa hoàn thành (quá giờ)','Overdue')} (${l.length})</h3>${l.map(e=>`<div class="chk"><input type="checkbox" data-dchk="${e.id}|${e.date}"><i class="dot" style="background:${sb(e.sid).color}"></i><span style="flex:1"><b>${e.date.slice(5)} ${e.start}-${e.end}</b> ${esc(e.note&&sb(e.sid).name==='Task'?e.note:sb(e.sid).name)}</span><button data-skip="${e.date}|${e.id}" title="${T('Bỏ qua, không tính vào tiến độ','Skip')}">${T('Bỏ qua','Skip')}</button></div>`).join('')||`<span class="tag">🎉 ${T('Không có việc quá hạn','Nothing overdue')}</span>`}</div>`}
const dur=e=>Math.max(0,tm(e.end)-tm(e.start))/60;
function hoursBy(list,key){const r={};list.forEach(e=>{const k=key(e);r[k]=(r[k]||0)+dur(e)});return r}
const fh=h=>(Math.round(h*10)/10)+'h';

/* ---------- shell ---------- */
function tabsList(){const n=S.settings.tabNames;return[['today',T('Hôm nay','Today')],['week',T('Tuần','Week')],['print',T('Thời gian biểu','Timetable')],['month',T('Tháng','Month')],['year',T('Năm','Year')],['c2',n[2]],['habits',T('Thói quen','Habits')],['assist',T('Trợ lý nhắc việc','Reminders')],['basic',T('Cơ bản','Basic')],['guide',T('Hướng dẫn','Guide')]]}
function shell(){
  renderTaskbar();
  const s=S.settings;document.body.classList.toggle('wide',s.wide);
  const lg=s.logo||'logo.png';if($('#appLogo'))$('#appLogo').src=lg;if($('#favIcon'))$('#favIcon').href=lg;
  $('#appTitle').textContent='📅 '+(s.title||T('Kế hoạch Học tập, Sự nghiệp & Trợ lý nhắc việc','Study, Career Planner & Reminder Assistant'))+' ✎';
  document.title=s.title||T('Kế hoạch Học tập','Study Planner');
  $('#phase').textContent='🏁 '+s.phase+' ✎';
  const now=new Date(),end=pd(s.goalDate),st=pd(s.startDate);
  const left=Math.ceil((end-now)/864e5),pct=Math.min(100,Math.max(0,(now-st)/(end-st)*100));
  $('#goalTxt').innerHTML=`<b>${esc(s.goalName)}</b> · ${s.goalDate} · ${left>=0?T('còn','in')+' <b>'+left+'</b> '+T('ngày','days'):T('đã qua','passed')} (${Math.round(pct)}%) ✎`;
  $('#goalBar').style.width=pct+'%';
  $('#btnPaste').textContent='📥 '+T('Dán môn & Lịch học','Paste subjects & schedule');
  $('#btnWide').textContent=s.wide?T('↔ Rộng','↔ Wide'):T('⇹ Gọn','⇹ Compact');
  $('#tabs').innerHTML=tabsList().map(([k,l])=>`<button class="${s.tab===k?'on':''}" data-t="${k}">${esc(l)}</button>`).join('');
}
function pctOf(l){return l.length?Math.round(l.filter(isDone).length/l.length*100):0}
function pctBar(l,label){const p=pctOf(l);return `<div style="margin:6px 0"><div class="row" style="justify-content:space-between"><span>${label}: <b>${l.filter(isDone).length}/${l.length}</b></span><b style="flex:none;color:${p>=80?'#16a34a':p>=40?'#d97706':'#dc2626'}">${p}%</b></div><div class="prog"><i style="width:${p}%"></i></div></div>`}
function monthEvents(ref){const n=new Date(ref.getFullYear(),ref.getMonth()+1,0).getDate();return [...Array(n)].flatMap((_,k)=>eventsOn(iso(new Date(ref.getFullYear(),ref.getMonth(),k+1))))}
function renderTaskbar(){document.querySelectorAll('.toast').forEach(x=>{if(S.done[x.dataset.dk])x.remove()});const ds=iso(new Date()),all=eventsOn(ds),l=all.filter(e=>!e.isLife), src=l.length?l:all,nm=new Date().getHours()*60+new Date().getMinutes();
  $('#taskbar').innerHTML=`<b style="white-space:nowrap">✅ ${T('Task hôm nay','Today')} ${src.filter(isDone).length}/${src.length} (${pctOf(src)}%)</b><button class="primary" data-a="addtask" style="padding:2px 8px">＋ Task</button>${overdue().length?`<button data-a="gooverdue" style="padding:2px 8px;color:#b91c1c;border-color:#fca5a5">❌ ${overdue().length} ${T('chưa xong','overdue')}</button>`:''}`+(src.map(e=>`<label class="tchip ${isDone(e)?'done':''} ${tm(e.start)<=nm&&tm(e.end)>nm&&!isDone(e)?'now':''}" style="border-left-color:${sb(e.sid).color}"><input type="checkbox" data-dchk="${e.id}|${e.date}" ${isDone(e)?'checked':''}><span data-ev="${e.id}" data-date="${e.date}"><b>${e.start}</b> ${esc(e.note&&sb(e.sid).name==='Task'?e.note:sb(e.sid).name)}</span></label>`).join('')||`<span class="tag">${T('Không có task','No tasks')}</span>`)}
function taskSub(){return ensureSub('Task')}
function conflicts(o,ig){
  const igSet=ig instanceof Set?ig:new Set(ig?[ig]:[]);
  const a=tm(o.start),b=tm(o.end),list=o.type==='w'?S.events.filter(e=>e.day===o.day):eventsOn(o.date);
  return list.filter(e=>!igSet.has(e.id)&&a<tm(e.end)&&b>tm(e.start));
}
function findFree(o,ig){const L=tm(o.end)-tm(o.start);for(let s=Math.max(300,tm(o.start));s+L<=1410;s+=15)if(!conflicts({...o,start:hm(s),end:hm(s+L)},ig).length)return s;for(let s=300;s<tm(o.start);s+=15)if(!conflicts({...o,start:hm(s),end:hm(s+L)},ig).length)return s;return null}
function guard(o,ig){const c=conflicts(o,ig);if(!c.length)return o;const f=findFree(o,ig),L=tm(o.end)-tm(o.start);
  const names=c.map(e=>`${sb(e.sid).name} ${e.start}-${e.end}`).join(', ');
  if(f!==null&&confirm(T(`Trùng giờ với: ${names}.\nTự động dời sang ${hm(f)}-${hm(f+L)}?`,`Conflicts with: ${names}.\nMove to ${hm(f)}-${hm(f+L)}?`)))return{...o,start:hm(f),end:hm(f+L)};
  if(f===null)alert(T('Không còn khung trống trong ngày: '+names,'No free slot: '+names));return null}
function dayPillsHtml(selDays,prefix='e'){
  const set=new Set(selDays);
  const presetVal=set.size===7?'all':(set.size===5&&[0,1,2,3,4].every(d=>set.has(d)))?'wd':(set.size===2&&set.has(5)&&set.has(6))?'we':set.size===1?String([...set][0]):'custom';
  return `<div class="row" style="margin-top:4px">
    <div style="min-width:170px"><label style="margin-top:0">${T('Chọn nhanh chu kỳ lặp','Quick repeat')}</label>
      <select id="${prefix}Quick" data-dayquick="${prefix}">
        <option value="all" ${presetVal==='all'?'selected':''}>🌟 ${T('Cả tuần (Thứ 2 – Chủ nhật)','Every day (Mon – Sun)')}</option>
        <option value="wd" ${presetVal==='wd'?'selected':''}>💼 ${T('Thứ 2 – Thứ 6 (Ngày trong tuần)','Weekdays (Mon – Fri)')}</option>
        <option value="we" ${presetVal==='we'?'selected':''}>🌿 ${T('Cuối tuần (Thứ 7 – Chủ nhật)','Weekend (Sat – Sun)')}</option>
        <option value="024">📘 ${T('Thứ 2, Thứ 4, Thứ 6','Mon, Wed, Fri')}</option>
        <option value="135">📙 ${T('Thứ 3, Thứ 5, Thứ 7','Tue, Thu, Sat')}</option>
        ${DAYN.map((d,i)=>`<option value="${i}" ${presetVal===String(i)?'selected':''}>${T('Chỉ','Only')} ${d}</option>`).join('')}
        ${presetVal==='custom'?`<option value="custom" selected>✨ ${T('Tùy chọn các thứ bên dưới','Custom days below')}</option>`:''}
      </select>
    </div>
  </div>
  <div class="dayPills" id="${prefix}Pills">${DAYN.map((d,i)=>`<label class="dpill ${set.has(i)?'on':''}"><input type="checkbox" data-dpill="${prefix}" value="${i}" ${set.has(i)?'checked':''}><span>${d}</span></label>`).join('')}</div>`;
}
function getPickedDays(prefix='e'){
  return [...document.querySelectorAll(`input[data-dpill="${prefix}"]:checked`)].map(x=>+x.value).sort((a,b)=>a-b);
}
function setPickedDays(prefix,days){
  const set=new Set(days);
  document.querySelectorAll(`input[data-dpill="${prefix}"]`).forEach(inp=>{
    inp.checked=set.has(+inp.value);
    inp.closest('.dpill')?.classList.toggle('on',inp.checked);
  });
}
function taskModal(){const n=new Date(),m=Math.min(1320,Math.ceil((n.getHours()*60+n.getMinutes())/15)*15),wd=dow(n);
  openM(`<h3 style="margin-top:0">＋ Task</h3><label>${T('Nội dung task','Task title')}</label><input id="tTitle">
  <div class="row">
    <div><label>${T('Chế độ lặp','Repeat mode')}</label><select id="tType"><option value="o">${T('Một lần (theo ngày)','One-off (by date)')}</option><option value="w">${T('Lặp hàng tuần (Cả tuần / chọn thứ)','Weekly repeat (Full week / days)')}</option></select></div>
    <div id="tDateWrap"><label>${T('Ngày','Date')}</label><input type="date" id="tDate" value="${iso(n)}"></div>
  </div>
  <div id="tDaysWrap" style="display:none;margin-top:6px">${dayPillsHtml([0,1,2,3,4,5,6],'t')}</div>
  <div class="row"><div><label>${T('Bắt đầu','Start')}</label><input type="time" id="tS" value="${hm(m)}"></div><div><label>${T('Kết thúc','End')}</label><input type="time" id="tE" value="${hm(m+60)}"></div></div>
  <div class="tag" style="margin-top:6px">${T('Task hiện ở thanh trên cùng, Hôm nay, Tuần, Thời gian biểu và Trợ lý; có thể chọn lặp cả tuần hoặc từng thứ.','Shown everywhere; supports one-off or full-week / multi-day repeat.')}</div>
  <div class="row" style="margin-top:12px"><button class="primary" data-a="tasksave">${T('Thêm','Add')}</button><button data-a="close">${T('Hủy','Cancel')}</button></div>`);setTimeout(()=>$('#tTitle').focus())}
function taskSave(){const title=$('#tTitle').value.trim(),a=$('#tS').value,b=$('#tE').value,tp=$('#tType')?.value||'o';
  if(!title||tm(b)<=tm(a))return alert(T('Nhập nội dung và giờ hợp lệ','Invalid input'));
  if(tp==='w'){
    const days=getPickedDays('t');if(!days.length)return alert(T('Hãy chọn ít nhất 1 thứ trong tuần','Select at least 1 day'));
    days.forEach(d=>S.events.push({id:uid(),day:d,start:a,end:b,sid:taskSub().id,note:title}));
    save();closeM();render();infoToast('✅ '+T('Đã thêm Task lặp lại','Recurring Task added'),`${title} (${days.length===7?T('Cả tuần','Every day'):days.map(d=>DAYN[d]).join(', ')})`);return;
  }
  if(!$('#tDate').value)return alert(T('Chọn ngày hợp lệ','Pick a valid date'));
  const g=guard({type:'o',date:$('#tDate').value,start:a,end:b});if(!g)return;
  S.oneoffs.push({id:uid(),date:g.date,start:g.start,end:g.end,sid:taskSub().id,note:title});save();closeM();render()}
function clearDone(id){Object.keys(S.done).forEach(k=>{if(k.endsWith('|'+id))delete S.done[k]})}
function beep(){if(S?.settings?.notif?.sound===false)return;try{const c=new (window.AudioContext||window.webkitAudioContext)(),o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=880;g.gain.value=.07;o.start();o.stop(c.currentTime+.2)}catch(e){}}
function toast(e,kind){const key=e.date+'|'+e.id,nkey=`${e.date}|${e.id}|${kind}`,nm=e.note&&sb(e.sid).name==='Task'?e.note:sb(e.sid).name;
  const msg={soon:T('⏳ 10 phút nữa bắt đầu ('+e.start+')','⏳ Starts in 10 min ('+e.start+')'),now:T('▶ Đến giờ thực hiện ('+e.start+'–'+e.end+')','▶ Time to start ('+e.start+'–'+e.end+')'),late:T('✅ Đã hết khung giờ '+e.end+' – đánh dấu hoàn thành?','✅ Slot ended at '+e.end+' – mark done?')}[kind];
  if(!msg)return;
  document.querySelectorAll('.toast').forEach(x=>{if(x.dataset.dk===key)x.remove()});
  const d=document.createElement('div');d.className='toast '+kind;d.dataset.dk=key;d.dataset.nk=nkey;
  d.innerHTML=`<b>${esc(nm)}</b><div>${msg}</div><div class="row" style="margin-top:6px"><button class="primary" data-a="toastdone" data-key="${key}">✔ ${T('Hoàn thành','Done')}</button><button data-a="toastx">${T('Đã biết','Dismiss')}</button></div>`;
  $('#toasts').appendChild(d);setTimeout(()=>d.remove(),18000);
  beep();
  if(!isNative()&&window.Notification&&Notification.permission==='granted'){try{new Notification(nm,{body:msg.replace(/^\S+\s/,''),tag:nkey,renotify:false})}catch(x){}}}
let lastCheckMin=-1;
function checkReminders(){
  const cfg={...defaultNotifCfg(),...(S.settings.notif||{})};
  if(!cfg.on)return;
  const now=new Date(),ds=iso(now),nm=now.getHours()*60+now.getMinutes();
  if(lastCheckMin>=0&&Math.abs(nm-lastCheckMin)>5)sealPastNotifications(); // App vừa mở lại từ nền -> khóa các thông báo cũ đã trôi qua
  lastCheckMin=nm;
  eventsOn(ds).forEach(e=>{
    if(isDone(e))return;
    if(e.isLife&&!cfg.life)return;
    const s=tm(e.start),en=tm(e.end);
    // Chỉ thông báo đúng trong cửa sổ 2 phút của mốc giờ; quá mốc giờ đó coi như đã đi qua, tuyệt đối không báo lại
    let kind=null;
    if(cfg.soon&&nm>=s-10&&nm<=s-9)kind='soon';
    else if(cfg.start&&nm>=s&&nm<=s+1)kind='now';
    else if(cfg.end&&nm>=en&&nm<=en+1)kind='late';
    if(!kind)return;
    const nkey=`${ds}|${e.id}|${kind}`;
    if(NF[nkey])return;
    markNotified(nkey);
    toast(e,kind);
  });
}
function render(){shell();const v=$('#view');const t=S.settings.tab;
  v.innerHTML=({today:vToday,week:vWeek,month:vMonth,year:vYear,c0:()=>vCustom(0),c1:()=>vCustom(1),c2:()=>vCustom(2),habits:vHabits,print:vPrint,assist:vAssist,basic:vBasic,guide:vGuide}[t]||vToday)();
  after&&after();after=null;}
let after=null;

/* ---------- shared pieces ---------- */
function statsTable(list){
  const by=hoursBy(list,e=>e.sid),tot=Object.values(by).reduce((a,b)=>a+b,0);
  const rest=list.filter(e=>sb(e.sid).group==='Nghỉ ngơi').reduce((a,e)=>a+dur(e),0);
  return `<table><tr><th class="l">${T('Môn / Việc','Subject')}</th><th>${T('Giờ','Hours')}</th></tr>${Object.entries(by).map(([k,h])=>`<tr><td class="l"><i class="dot" style="background:${sb(k).color}"></i>${esc(sb(k).name)}</td><td>${fh(h)}</td></tr>`).join('')||`<tr><td colspan=2>—</td></tr>`}
  <tr><th class="l">${T('Học/làm','Study/work')}</th><th>${fh(tot-rest)}</th></tr><tr><th class="l">${T('Nghỉ ngơi','Rest')}</th><th>${fh(rest)}</th></tr></table>`}
function blockHtml(e,ppm,y0,extra=''){const s=sb(e.sid);return `<div class="blk ${isDone(e)?'done':''}" data-ev="${e.id}" data-date="${e.date}" style="${extra}top:${(tm(e.start)-y0)*ppm}px;height:${Math.max(18,(tm(e.end)-tm(e.start))*ppm-1)}px;background:${s.color};border-color:rgba(0,0,0,.35)" title="${esc(s.name)} ${e.start}-${e.end}"><b>${esc(s.name)}</b> <span class="tag">${e.start}-${e.end}</span><br>${esc(e.note||'')}</div>`}
function lanes(list,ppm,y0){ // simple lane layout for overlaps
  const out=[];let groups=[],last=-1;
  list.forEach(e=>{const a=tm(e.start),b=tm(e.end);if(groups.length&&a<last){groups[groups.length-1].push(e);last=Math.max(last,b)}else{groups.push([e]);last=b}});
  groups.forEach(g=>{const lanesEnd=[];g.forEach(e=>{let i=lanesEnd.findIndex(x=>x<=tm(e.start));if(i<0){i=lanesEnd.length;lanesEnd.push(0)}lanesEnd[i]=tm(e.end);e._l=i});g.forEach(e=>{const n=lanesEnd.length;out.push(blockHtml(e,ppm,y0,`left:${e._l/n*100}%;width:${100/n-1}%;`))})});
  return out.join('')}

/* ---------- today ---------- */
function vToday(){
  const ds=iso(cur),list=eventsOn(ds),d=list.filter(isDone).length,ppm=1,y0=300,H=(23.5*60-y0)*ppm+30;
  let lines='';for(let h=5;h<=23;h++)lines+=`<div class="ln" style="top:${(h*60-y0)*ppm}px"></div><div class="hr" style="top:${(h*60-y0)*ppm}px">${pad(h)}:00</div>`;
  const n=new Date(),nm=n.getHours()*60+n.getMinutes();
  const nowLine=ds===iso(n)&&nm>=y0&&nm<=24*60?`<div class="now" style="top:${(nm-y0)*ppm}px"></div>`:'';
  return `<div class="cols"><div class="card"><div class="row" style="margin-bottom:8px"><button data-a="dayprev">◀</button><h3 style="flex:1;margin:0;text-align:center">${T('Hôm nay','Day')}: ${DAYN[dow(cur)]}, ${ds}</h3><button data-a="daynext">▶</button><button data-a="daytoday">${T('Hôm nay','Today')}</button><button class="primary" data-a="addev" data-date="${ds}">＋</button></div>
  <div class="tl" style="height:${H}px">${lines}${lanes(list,ppm,y0)}${nowLine}</div></div>
  <div>${overdueCard()}<div class="card"><h3>${T('Tiến độ ngày','Progress')}</h3><b>${d}/${list.length}</b> ${T('việc xong','done')}<div class="prog"><i style="width:${list.length?d/list.length*100:0}%"></i></div><div style="font-size:28px;font-weight:700;margin-top:6px">${pctOf(list)}%</div><div class="tag">${T('Tỉ lệ hoàn thành hôm nay','Completion today')}</div>${pctBar([...Array(7)].flatMap((_,k)=>eventsOn(iso(addD(monday(cur),k)))),T('Tuần này','This week'))}${pctBar(monthEvents(cur),T('Tháng này','This month'))}</div>
  <div class="card"><h3>${T('Thống kê giờ trong ngày','Hours today')}</h3>${statsTable(list)}</div></div></div>`}

/* ---------- week ---------- */
function vWeek(){
  const m=monday(weekRef),days=[...Array(7)].map((_,i)=>addD(m,i)),ds=days.map(iso),evs=ds.map(eventsOn);
  const subj=S.subjects.filter(s=>true);
  const rows=S.subjects.map(s=>{const hs=evs.map(l=>l.filter(e=>e.sid===s.id).reduce((a,e)=>a+dur(e),0));const t=hs.reduce((a,b)=>a+b,0);return t?`<tr><td class="l"><i class="dot" style="background:${s.color}"></i>${esc(s.name)}</td>${hs.map(h=>`<td>${h?fh(h):''}</td>`).join('')}<th>${fh(t)}</th></tr>`:''}).join('');
  const tots=evs.map(l=>l.reduce((a,e)=>a+dur(e),0));
  const ppm=.8,y0=300;let hrs='';for(let h=5;h<=23;h++)hrs+=`<div class="hr" style="position:absolute;top:${(h*60-y0)*ppm-7}px;right:4px;font-size:11px;color:#64748b">${pad(h)}:00</div>`;
  const H=(24*60-y0)*ppm;
  const cols=days.map((d,i)=>{let ln='';for(let h=5;h<=23;h++)ln+=`<div class="ln" style="top:${(h*60-y0)*ppm}px"></div>`;return `<div><div class="dh">${DAYN[i]} ${pad(d.getDate())}</div><div class="col ${ds[i]===iso(new Date())?'today':''}" data-day="${i}" style="height:${H}px">${ln}${lanes(evs[i],ppm,y0)}</div></div>`}).join('');
  return `<div class="card noprint"><div class="row"><button data-a="wprev">◀</button><b style="flex:1;text-align:center">${T('Tuần','Week')} ${ds[0]} → ${ds[6]}</b><button data-a="wnext">▶</button><button data-a="wtoday">${T('Tuần này','This week')}</button></div></div>
  <div class="card">${pctBar(evs.flat(),T('Hoàn thành tuần','Week completion'))}</div>
  <div class="card scroll"><h3>${T('Ma trận giờ theo môn × ngày','Hours matrix')}</h3><table><tr><th class="l">${T('Môn / Việc','Subject')}</th>${days.map((d,i)=>`<th>${DAYN[i]}<br><span class="tag">${pad(d.getDate())}/${pad(d.getMonth()+1)}</span></th>`).join('')}<th>${T('Tổng','Total')}</th></tr>${rows}<tr><th class="l">${T('Tổng ngày','Day total')}</th>${tots.map(h=>`<th>${fh(h)}</th>`).join('')}<th>${fh(tots.reduce((a,b)=>a+b,0))}</th></tr></table></div>
  <div class="card noprint"><b>${T('Ngân hàng môn (đổi màu bằng ô màu, bấm ✕ để xóa, kéo thả vào cột ngày để xếp lịch 1 giờ)','Subject bank (change color, delete, or drag onto a day column)')}:</b><br>${bankChips(true)}</div>
  <div class="card scroll"><h3>${T('Thời khóa biểu tuần (click để sửa, click ô trống để thêm)','Weekly timetable')}</h3><div class="wk"><div><div class="dh">&nbsp;</div><div style="position:relative;height:${H}px">${hrs}</div></div>${cols}</div></div>`}
function bankChips(editable){return S.subjects.map(s=>`<span class="chip" draggable="true" data-sid="${s.id}" style="background:${s.color}">${esc(s.name)}${editable?`<input type="color" value="${s.color}" data-color="${s.id}"><span data-delsub="${s.id}" style="cursor:pointer">✕</span>`:''}</span>`).join('')}

/* ---------- month ---------- */
function vMonth(){
  const y=monthRef.getFullYear(),mo=monthRef.getMonth(),first=new Date(y,mo,1),st=monday(first);
  let cells='';for(let i=0;i<42;i++){const d=addD(st,i),ds=iso(d),l=eventsOn(ds);
    cells+=`<div class="c ${d.getMonth()!==mo?'out':''} ${ds===iso(new Date())?'today':''}" data-goday="${ds}"><b>${d.getDate()}</b>${l.slice(0,4).map(e=>`<div class="ev" style="background:${sb(e.sid).color};${isDone(e)?'text-decoration:line-through':''}">${e.start} ${esc(sb(e.sid).name)}</div>`).join('')}${l.length>4?`<div class="tag">+${l.length-4}</div>`:''}</div>`}
  return `<div class="card"><div class="row"><button data-a="mprev">◀</button><h3 style="flex:1;text-align:center;margin:0">${T('Tháng','Month')} ${mo+1}/${y}</h3><button data-a="mnext">▶</button><button data-a="mtoday">${T('Hôm nay','Today')}</button></div>${pctBar(monthEvents(monthRef),T('Hoàn thành tháng','Month completion'))}</div>
  <div class="mg">${DAYN.map(d=>`<div class="hd">${d}</div>`).join('')}${cells}</div>`}

/* ---------- year ---------- */
function vYear(){
  const y=monthRef.getFullYear();let head='<tr><th>${T("Tháng","Mo")}</th>'.replace('${T("Tháng","Mo")}',T('Tháng','Mo'));for(let d=1;d<=31;d++)head+=`<th>${d}</th>`;head+='</tr>';
  let body='';for(let m=0;m<12;m++){body+=`<tr><th>${m+1}</th>`;for(let d=1;d<=31;d++){const dt=new Date(y,m,d);if(dt.getMonth()!==m){body+='<td class="off"></td>';continue}const ds=iso(dt),l=eventsOn(ds),cs=[...new Set(l.map(e=>e.sid))].slice(0,4);body+=`<td data-yd="${ds}" class="${ds===iso(new Date())?'today':''}">${cs.map(c=>`<i style="background:${sb(c).color}"></i>`).join('')}</td>`}body+='</tr>'}
  return `<div class="card"><div class="row"><button data-a="yprev">◀</button><h3 style="flex:1;text-align:center;margin:0">${T('Năm','Year')} ${y}</h3><button data-a="ynext">▶</button></div></div>
  <div class="cols"><div class="card scroll"><table class="yr">${head}${body}</table></div><div class="card" id="ysum"><h3>${T('Tóm tắt ngày','Day summary')}</h3><span class="tag">${T('Rê chuột / chọn một ngày','Hover or click a day')}</span></div></div>`}
function yearSummary(ds){const l=eventsOn(ds);$('#ysum').innerHTML=`<h3>${ds}</h3>${l.map(e=>`<div><i class="dot" style="background:${sb(e.sid).color}"></i><b>${e.start}-${e.end}</b> ${esc(sb(e.sid).name)} <span class="tag">${esc(e.note||'')}</span></div>`).join('')||'—'}`}

/* ---------- custom tabs ---------- */
function vCustom(i){
  const items=S.custom[i]||[];
  const head=i===0?`<div class="card"><h3>🎓 ${T('Ngân hàng môn học','Subject bank')}</h3><span class="tag">${T('Đổi màu bằng ô màu; kéo thả vào tab Tuần','Change colors here; drag into Week')}</span><br>${bankChips(true)}
  <h3 style="margin-top:10px">${T('Sắp tới (deadline / thi)','Upcoming')}</h3>${S.oneoffs.filter(e=>e.date>=iso(new Date())).sort((a,b)=>a.date.localeCompare(b.date)).map(e=>`<div class="chk"><i class="dot" style="background:${sb(e.sid).color}"></i><b>${e.date}</b> ${e.start} ${esc(sb(e.sid).name)} — ${esc(e.note||'')}</div>`).join('')||'—'}</div>`:'';
  const subs=i>0?`<div class="card"><h3>${T('Giờ học tuần này','Hours this week')}</h3>${statsTable(subsOfGroup(i))}</div>`:'';
  return head+subs+`<div class="card"><h3>✅ ${esc(S.settings.tabNames[i])} – ${T('Việc cần làm','To-do')}</h3>${items.map(x=>`<div class="chk ${x.done?'done':''}"><input type="checkbox" data-cchk="${i}|${x.id}" ${x.done?'checked':''}><span style="flex:1">${esc(x.text)}</span><button data-cdel="${i}|${x.id}">✕</button></div>`).join('')}
  <div class="row" style="margin-top:8px"><input id="cnew${i}" placeholder="${T('Thêm mục mới…','Add item…')}"><button class="primary" data-cadd="${i}">${T('Thêm','Add')}</button></div></div>`}
function subsOfGroup(i){const m=monday(new Date());const l=[...Array(7)].flatMap((_,k)=>eventsOn(iso(addD(m,k))));return i===1?l.filter(e=>sb(e.sid).group==='Ngoại ngữ'):l.filter(e=>['Công việc','Phát triển bản thân'].includes(sb(e.sid).group))}

/* ---------- habits ---------- */
function vHabits(){
  const y=monthRef.getFullYear(),m=monthRef.getMonth(),n=new Date(y,m+1,0).getDate();
  const k=d=>`${y}-${pad(m+1)}-${pad(d)}`;
  return `<div class="card"><div class="row"><button data-a="mprev">◀</button><h3 style="flex:1;text-align:center;margin:0">${T('Thói quen','Habits')} ${m+1}/${y}</h3><button data-a="mnext">▶</button></div></div>
  <div class="card">🎯 <b>${T('Trọng tâm','Focus')}:</b> <input id="habFocus" value="${esc(S.habitFocus||'')}"></div>
  <div class="card scroll"><table class="hab"><tr><th class="l">${T('Thói quen','Habit')}</th>${[...Array(n)].map((_,i)=>`<th>${i+1}</th>`).join('')}<th>%</th><th></th></tr>
  ${S.habits.map(h=>{const c=[...Array(n)].filter((_,i)=>h.log[k(i+1)]).length;return `<tr><td class="l">${esc(h.name)}</td>${[...Array(n)].map((_,i)=>`<td class="k ${h.log[k(i+1)]?'x':''}" data-hab="${h.id}|${k(i+1)}">${h.log[k(i+1)]?'✓':''}</td>`).join('')}<th>${Math.round(c/n*100)}%</th><td><button data-hdel="${h.id}">✕</button></td></tr>`}).join('')}</table>
  <div class="row" style="margin-top:8px"><input id="habNew" placeholder="${T('Tên thói quen mới…','New habit…')}"><button class="primary" data-a="habadd">${T('Thêm','Add')}</button></div></div>
  <div class="card"><h3>${T('Hướng dẫn theo dõi','Tips')}</h3><ul><li>${T('Bấm vào ô ngày để tick hoàn thành.','Click a cell to tick.')}</li><li>${T('Chọn 3–5 thói quen nhỏ, theo dõi mỗi tối.','Pick 3–5 small habits; review nightly.')}</li><li>${T('Mục tiêu ≥ 80% mỗi tháng; không bỏ 2 ngày liên tiếp.','Aim ≥80%; never miss twice in a row.')}</li></ul></div>`}

/* ---------- print / full real-life timetable ---------- */
function vPrint(){
  const m=monday(weekRef),days=[...Array(7)].map((_,i)=>iso(addD(m,i)));
  const dayFull=[T('Thứ 2','Monday'),T('Thứ 3','Tuesday'),T('Thứ 4','Wednesday'),T('Thứ 5','Thursday'),T('Thứ 6','Friday'),T('Thứ 7','Saturday'),T('Chủ nhật','Sunday')];
  const evByD=days.map(eventsOn);
  const slotMap=new Map();
  evByD.flat().forEach(e=>{
    const st=tm(e.start),en=tm(e.end);
    let found=null;
    for(const [k,v] of slotMap){if(Math.abs(v.st-st)<=15&&Math.abs(v.en-en)<=20){found=v;break}}
    if(!found){const k=e.start+'-'+e.end;slotMap.set(k,{st,en,label:en-st<=35?e.start:`${e.start}–${e.end}`})}
  });
  let slots=[...slotMap.values()].sort((a,b)=>a.st-b.st||a.en-b.en);
  if(!slots.length)slots=[330,420,690,810,1080,1170,1320].map(s=>({st:s,en:s+60,label:hm(s)}));
  const merged=[];
  slots.forEach(s=>{const prev=merged[merged.length-1];if(prev&&s.st<prev.st+20){prev.en=Math.max(prev.en,s.en);prev.label=prev.en-prev.st<=35?hm(prev.st):`${hm(prev.st)}–${hm(prev.en)}`}else merged.push({...s})});
  const secOf=st=>st<690?'SÁNG':st<800?'TRƯA':st<1090?'CHIỀU':'TỐI';
  const secs=[['SÁNG',T('SÁNG','MORNING')],['TRƯA',T('TRƯA','NOON')],['CHIỀU',T('CHIỀU','AFTERNOON')],['TỐI',T('TỐI','EVENING')]];
  const usedIds=new Set();
  const cellBg=(e,s)=>{
    if(e.note&&e.note.includes('🎯'))return '#fecaca';
    if(e.isLife){
      if(/ăn|giải lao|thư giãn|thể dục/i.test(s.name))return '#dcfce7';
      if(/kiểm tra|tổng kết/i.test(s.name))return '#f3e8ff';
      return '#ffffff';
    }
    if(s.group==='Ngoại ngữ')return '#fef08a';
    if(s.group==='Phát triển bản thân')return '#e9d5ff';
    if(s.group==='Công việc')return '#fed7aa';
    return s.color||'#bfdbfe';
  };
  let bodyHtml='';
  secs.forEach(([sk,slabel])=>{
    const sSlots=merged.filter(x=>secOf(x.st)===sk);
    if(!sSlots.length)return;
    sSlots.forEach((sl,idx)=>{
      bodyHtml+=`<tr class="${idx===0?'secTop':''}">`;
      if(idx===0)bodyHtml+=`<th class="ttSec" rowspan="${sSlots.length}">${slabel}</th>`;
      bodyHtml+=`<th class="ttTime">${sl.label}</th>`;
      days.forEach((ds,di)=>{
        const matches=evByD[di].filter(e=>{
          if(usedIds.has(ds+'|'+e.id))return false;
          const a=tm(e.start),b=tm(e.end);
          return Math.abs(a-sl.st)<=25||(a>=sl.st&&a<sl.en);
        });
        if(!matches.length){bodyHtml+=`<td class="ttEmpty" data-ttadd="${di}|${hm(sl.st)}"></td>`;return}
        matches.forEach(e=>usedIds.add(ds+'|'+e.id));
        const primary=matches[0],ps=sb(primary.sid),bg=cellBg(primary,ps);
        const inner=matches.map(e=>{
          const s=sb(e.sid);
          const txt=e.isLife?(e.note||s.name):`<b>${esc(s.name)}</b>${e.note?`<div class="ttNote">${esc(e.note)}</div>`:''}`;
          return `<div class="ttItem ${isDone(e)?'done':''}" data-ev="${e.id}" data-date="${ds}">${txt}</div>`;
        }).join('<hr class="ttSep">');
        bodyHtml+=`<td style="background:${bg}">${inner}</td>`;
      });
      bodyHtml+=`</tr>`;
    });
  });
  const hasLife=S.events.some(e=>e.isLife);
  return `<div class="card noprint"><div class="row"><button class="primary" onclick="print()">🖨️ ${T('In / Lưu PDF','Print / PDF')}</button>${!hasLife?`<button data-a="addlife">🏡 ${T('Bổ sung khung sinh hoạt cá nhân chuẩn','Add daily routine')}</button>`:`<button data-a="rmlife">🧹 ${T('Ẩn khung sinh hoạt','Remove routine')}</button>`}<button data-a="wprev">◀</button><b style="text-align:center">${T('Tuần','Week')} ${days[0]} → ${days[6]}</b><button data-a="wnext">▶</button><button data-a="wtoday">${T('Tuần này','This week')}</button></div></div>
  <div class="card scroll"><h3 style="text-align:center;margin-bottom:10px">📋 ${esc(S.settings.title||S.settings.goalName)} – ${T('THỜI GIAN BIỂU HỌC TẬP & SINH HOẠT','COMPLETE DAILY TIMETABLE')}</h3>
  <table class="ttReal"><thead><tr><th class="ttCorner"></th><th class="ttTime">${T('Giờ','Time')}</th>${days.map((d,i)=>`<th class="ttDay ${d===iso(new Date())?'today':''}">${dayFull[i]}<div class="tag">${d.slice(8)}/${d.slice(5,7)}</div></th>`).join('')}</tr></thead><tbody>${bodyHtml}</tbody></table></div>`}

/* ---------- assistant ---------- */
function vAssist(){
  const ds=iso(new Date()),all=eventsOn(ds),list=all.filter(e=>!e.isLife),n=new Date(),nm=n.getHours()*60+n.getMinutes();
  const next=list.filter(e=>tm(e.start)>nm&&!isDone(e))[0],curE=list.filter(e=>tm(e.start)<=nm&&tm(e.end)>nm)[0];
  const late=list.filter(e=>tm(e.end)<=nm&&!isDone(e));
  const up=S.oneoffs.filter(e=>e.date>ds&&e.date<=iso(addD(new Date(),7)));
  const nc={...defaultNotifCfg(),...(S.settings.notif||{})};
  const permSt=isNative()?T('Thông báo hệ thống điện thoại (Android)','Native Phone Notifications'):(window.Notification?Notification.permission:'unsupported');
  const row=e=>`<div class="chk ${isDone(e)?'done':''}"><input type="checkbox" data-dchk="${e.id}|${e.date}" ${isDone(e)?'checked':''}><i class="dot" style="background:${sb(e.sid).color}"></i><b>${e.start}-${e.end}</b><span style="flex:1">${esc(sb(e.sid).name)} <span class="tag">${esc(e.note||'')}</span></span></div>`;
  const notifCard=`<div class="card"><h3>🔔 ${T('Kiểm soát thông báo (như ứng dụng chuẩn trên điện thoại)','Notification settings')}</h3>
    <div class="chk"><label style="display:flex;align-items:center;gap:8px;flex:1;cursor:pointer"><input type="checkbox" data-ncfg="on" ${nc.on?'checked':''}> <b>${T('Bật thông báo nhắc lịch','Enable notifications')}</b></label><button data-a="testnotif">📲 ${T('Gửi thử thông báo','Test notification')}</button></div>
    <div style="${nc.on?'':'opacity:.5;pointer-events:none'}">
      <div class="chk"><label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" data-ncfg="soon" ${nc.soon?'checked':''}> ${T('Báo trước 10 phút khi sắp bắt đầu','Notify 10 minutes before start')}</label></div>
      <div class="chk"><label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" data-ncfg="start" ${nc.start?'checked':''}> ${T('Báo đúng giờ bắt đầu','Notify at exact start time')}</label></div>
      <div class="chk"><label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" data-ncfg="end" ${nc.end?'checked':''}> ${T('Báo 1 lần duy nhất khi kết thúc khung giờ (mặc định tắt để tránh làm phiền)','Notify once when time slot ends')}</label></div>
      <div class="chk"><label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" data-ncfg="life" ${nc.life?'checked':''}> ${T('Thông báo cả mục sinh hoạt cá nhân (ăn, ngủ, giải lao…)','Also notify daily routine items (meals, sleep, breaks…)')}</label></div>
      <div class="chk"><label style="display:flex;align-items:center;gap:8px;cursor:pointer"><input type="checkbox" data-ncfg="sound" ${nc.sound?'checked':''}> ${T('Âm báo nhẹ khi đang mở ứng dụng','Soft chime while app is open')}</label></div>
    </div>
    <div class="tag" style="margin-top:6px">✔ ${T('Quy tắc thông minh: Mỗi mốc chỉ thông báo ĐÚNG 1 LẦN. Những mốc giờ đã đi qua hoặc đã đánh dấu Hoàn thành sẽ tự động thu hồi và KHÔNG BAO GIỜ thông báo lại.','Each milestone fires ONLY ONCE. Past or completed items never re-notify.')} (${esc(permSt)})</div>
  </div>`;
  return notifCard+overdueCard()+`<div class="cols"><div><div class="card"><h3>⏰ ${T('Nhắc khung giờ sắp diễn ra','Coming up')}</h3>
  ${curE?`<div class="alert">▶ ${T('Đang diễn ra','Now')}: <b>${esc(sb(curE.sid).name)}</b> ${curE.start}-${curE.end}</div>`:''}
  ${next?`<div class="alert">⏳ ${T('Tiếp theo','Next')}: <b>${esc(sb(next.sid).name)}</b> ${T('lúc','at')} ${next.start} (${T('còn','in')} ${tm(next.start)-nm} ${T('phút','min')})</div>`:`<div class="tag">${T('Không còn lịch hôm nay','Nothing left today')}</div>`}
  ${up.map(e=>`<div class="alert" style="background:#fee2e2;border-color:#fca5a5">📌 ${e.date} ${e.start} ${esc(sb(e.sid).name)} – ${esc(e.note||'')}</div>`).join('')}</div>
  <div class="card"><h3>🔥 ${T('Việc cần làm ngay','Do now')}</h3>${[curE,...late].filter(Boolean).map(row).join('')||'—'}</div>
  <div class="card"><h3>📋 ${T('Danh sách việc học / task hôm nay','Today tasks')} (${list.filter(isDone).length}/${list.length} – ${pctOf(list)}%)</h3>${list.map(row).join('')||'—'}</div></div>
  <div class="card"><h3>📝 ${T('Ghi chú tổng kết ngày','Daily review')}</h3><textarea id="dnote" rows="12" placeholder="${T('Hôm nay học được gì? Việc gì chưa xong? Mai ưu tiên gì?','What did you learn? What is pending?')}">${esc(S.notes[ds]||'')}</textarea></div></div>`}

/* ---------- basic preset timetables ---------- */
let basicSel='fulltime';
const BASIC_PRESETS={
  fulltime:{
    title:'💼 Đi làm Full-time 8h/ngày (Giờ hành chính 08:00–17:00)',
    desc:'Tối ưu cho người đi làm 8 tiếng T2–T6: giữ năng lượng ban ngày, tận dụng 19:30–21:30 buổi tối và cuối tuần để trau dồi ngoại ngữ/chứng chỉ/kỹ năng mới mà không kiệt sức.',
    rows:[
      ['SÁNG','05:45','06:15',{all:['Thức dậy, vệ sinh cá nhân, uống nước ấm & giãn cơ nhẹ','life','#ffffff']}],
      ['SÁNG','06:15','06:45',{all:['Ăn sáng & xem mục tiêu trọng tâm trong ngày','meal','#dcfce7']}],
      ['SÁNG','06:45','07:45',{wd:['Chuẩn bị & di chuyển đi làm (nghe podcast / sách nói)','life','#f1f5f9'],we:['Thể dục buổi sáng / Chạy bộ / Cà phê thư giãn','meal','#dcfce7']}],
      ['SÁNG','08:00','12:00',{wd:['Làm việc Full-time ca sáng (Deep Work – xử lý việc khó nhất)','work','#bfdbfe'],sat:['Học chuyên sâu / Làm dự án cá nhân / Chứng chỉ (4 pomodoro)','study','#fed7aa'],sun:['Nghỉ ngơi, dạo phố, gia đình / Dọn dẹp nhà cửa','meal','#dcfce7']}],
      ['TRƯA','12:00','12:40',{all:['Ăn trưa & đi bộ thả lỏng 5–10 phút','meal','#dcfce7']}],
      ['TRƯA','12:40','13:15',{all:['Ngủ trưa ngắn (25–30 phút) phục hồi sự tỉnh táo','life','#ffffff']}],
      ['CHIỀU','13:30','17:00',{wd:['Làm việc Full-time ca chiều (họp, phối hợp, hoàn tất task)','work','#bfdbfe'],sat:['Trau dồi kỹ năng mới / Ngoại ngữ / Đọc sách chuyên ngành','grow','#fed7aa'],sun:['Hoạt động cá nhân, mua sắm, chuẩn bị đồ cho tuần mới','meal','#dcfce7']}],
      ['CHIỀU','17:00','18:15',{wd:['Tan làm di chuyển về + Tập thể dục / Chạy bộ / Gym','meal','#dcfce7'],we:['Thể thao, vận động ngoài trời & tắm rửa thư giãn','meal','#dcfce7']}],
      ['CHIỀU','18:15','19:15',{all:['Tắm rửa, ăn tối & trò chuyện cùng gia đình','meal','#dcfce7']}],
      ['TỐI','19:30','21:00',{d024:['Nâng cấp bản thân: Học Ngoại ngữ / Kỹ năng nghề nghiệp (3 pomodoro)','study','#fed7aa'],d13:['Đọc sách / Học khóa online / Làm side-project cá nhân','grow','#fed7aa'],we:['Giải trí cuối tuần, xem phim, gặp gỡ bạn bè','meal','#dcfce7']}],
      ['TỐI','21:00','21:20',{all:['Giải lao, thư giãn mắt, hạn chế mạng xã hội','meal','#dcfce7']}],
      ['TỐI','21:20','21:50',{wd:['Tổng kết ngày, ghi chú kiến thức mới & lên 3 việc ưu tiên ngày mai','rev','#e9d5ff'],we:['Viết nhật ký tuần & lên kế hoạch mục tiêu tuần tới','rev','#e9d5ff']}],
      ['TỐI','21:50','22:15',{all:['Vệ sinh cá nhân, đọc sách giấy nhẹ nhàng','life','#ffffff']}],
      ['TỐI','22:15','22:45',{all:['Đi ngủ đúng giờ (ngủ đủ 7.5 tiếng)','life','#f1f5f9']}]
    ]
  },
  parttime_am:{
    title:'🌤️ Làm Part-time Ca Sáng (08:00–12:00) + Chiều & Tối Học / Rèn kỹ năng',
    desc:'Phù hợp người vừa làm thêm ca sáng 4h vừa đi học hoặc tự học chuyển ngành: buổi chiều dành trọn cho học chuyên môn sâu, buổi tối ôn tập & ngoại ngữ.',
    rows:[
      ['SÁNG','05:45','06:15',{all:['Thức dậy, vệ sinh cá nhân, thay đồ','life','#ffffff']}],
      ['SÁNG','06:15','06:45',{all:['Ăn sáng nạp năng lượng','meal','#dcfce7']}],
      ['SÁNG','06:45','07:45',{wd:['Di chuyển đi làm Part-time / Nghe ngoại ngữ thụ động','life','#f1f5f9'],we:['Tập thể dục sáng & thư giãn tại nhà','meal','#dcfce7']}],
      ['SÁNG','08:00','12:00',{d012345:['Làm việc Part-time ca sáng (4 tiếng tập trung)','work','#bfdbfe'],sun:['Tổng ôn kiến thức trong tuần / Thi thử / Làm project','study','#fed7aa']}],
      ['TRƯA','12:00','12:45',{all:['Ăn trưa & nghỉ ngơi','meal','#dcfce7']}],
      ['TRƯA','12:45','13:20',{all:['Ngủ trưa phục hồi năng lượng (30 phút)','life','#ffffff']}],
      ['CHIỀU','13:30','15:30',{wd:['Học chuyên môn chính / Làm bài tập lớn (4 pomodoro)','study','#fed7aa'],we:['Học kỹ năng thực chiến / Xây dựng portfolio cá nhân','grow','#fed7aa']}],
      ['CHIỀU','15:30','15:50',{all:['Giải lao, ăn nhẹ, giãn cơ','meal','#dcfce7']}],
      ['CHIỀU','15:50','17:20',{wd:['Trau dồi Ngoại ngữ / Luyện đề / Code thực hành (3 pomodoro)','grow','#fed7aa'],we:['Hoạt động cá nhân, đi chơi, phụ việc nhà','meal','#dcfce7']}],
      ['CHIỀU','17:20','18:15',{all:['Tập thể dục, tắm rửa & thư giãn','meal','#dcfce7']}],
      ['TỐI','18:15','19:00',{all:['Ăn tối','meal','#dcfce7']}],
      ['TỐI','19:15','20:45',{wd:['Ôn bài theo kế hoạch / Đọc tài liệu mở rộng (3 pomodoro)','study','#fed7aa'],we:['Thư giãn tối cuối tuần, xem phim / đọc sách yêu thích','meal','#dcfce7']}],
      ['TỐI','20:45','21:00',{all:['Giải lao 15 phút','meal','#dcfce7']}],
      ['TỐI','21:00','21:40',{all:['Bài tự kiểm tra, xào lại kiến thức đã học trong ngày','rev','#e9d5ff']}],
      ['TỐI','21:40','22:00',{all:['Soạn đồ & kế hoạch ngày mai, vệ sinh cá nhân','life','#ffffff']}],
      ['TỐI','22:00','22:30',{all:['Đi ngủ','life','#f1f5f9']}]
    ]
  },
  parttime_pm:{
    title:'🌆 Làm Part-time Ca Chiều/Tối (13:30–17:30 hoặc 17:30–21:30) + Sáng Học Vàng',
    desc:'Tận dụng "giờ vàng" buổi sáng (07:30–11:30) khi não tỉnh táo nhất cho việc học quan trọng & trau dồi kiến thức, buổi chiều/tối đi làm Part-time.',
    rows:[
      ['SÁNG','05:30','06:00',{all:['Thức dậy, vệ sinh cá nhân, uống nước','life','#ffffff']}],
      ['SÁNG','06:00','06:30',{all:['Ăn sáng','meal','#dcfce7']}],
      ['SÁNG','06:30','07:15',{all:['Tập thể dục nhẹ 20 phút & xem mục tiêu học buổi sáng','meal','#dcfce7']}],
      ['SÁNG','07:15','09:15',{wd:['Giờ vàng: Học môn quan trọng nhất / Đồ án (4 pomodoro)','study','#fed7aa'],sat:['Luyện Ngoại ngữ chuyên sâu & Kỹ năng mềm','grow','#fed7aa'],sun:['Nghỉ ngơi, đi dạo, tái tạo năng lượng','meal','#dcfce7']}],
      ['SÁNG','09:15','09:35',{all:['Giải lao giữa giờ, uống nước','meal','#dcfce7']}],
      ['SÁNG','09:35','11:30',{wd:['Học môn ưu tiên #2 / Trau dồi kiến thức ngoài (4 pomodoro)','grow','#fed7aa'],we:['Đọc sách, làm project cá nhân hoặc phụ việc nhà','grow','#fed7aa']}],
      ['TRƯA','11:35','12:30',{all:['Ăn trưa','meal','#dcfce7']}],
      ['TRƯA','12:35','13:10',{all:['Ngủ trưa 30 phút trước ca làm','life','#ffffff']}],
      ['CHIỀU','13:30','17:30',{d012345:['Làm việc Part-time ca chiều (4 tiếng)','work','#bfdbfe'],sun:['Hoạt động cá nhân, gặp bạn bè, mua sắm','meal','#dcfce7']}],
      ['CHIỀU','17:30','18:30',{all:['Tan ca về nhà, tắm rửa & thư giãn','life','#ffffff']}],
      ['TỐI','18:30','19:15',{all:['Ăn tối','meal','#dcfce7']}],
      ['TỐI','19:30','21:00',{wd:['Ôn nhẹ Ngoại ngữ / Làm bài tập ngắn (3 pomodoro)','study','#fed7aa'],we:['Giải trí cuối tuần','meal','#dcfce7']}],
      ['TỐI','21:00','21:40',{all:['Tự kiểm tra & hệ thống lại kiến thức sáng nay','rev','#e9d5ff']}],
      ['TỐI','21:40','22:00',{all:['Soạn lịch ngày mai, vệ sinh cá nhân','life','#ffffff']}],
      ['TỐI','22:00','22:30',{all:['Đi ngủ','life','#f1f5f9']}]
    ]
  },
  student:{
    title:'🎓 Sinh viên / Học sinh Chuẩn Pomodoro (Học trường + Tự học + Sinh hoạt)',
    desc:'Khung thời gian biểu mẫu mực cân bằng giữa giờ học trên trường, các ca tự học Pomodoro chiều – tối, giải lao, thể chất và bài tự kiểm tra cuối ngày.',
    rows:[
      ['SÁNG','05:30','06:00',{all:['Thức dậy, vệ sinh cá nhân, thay đồ','life','#ffffff']}],
      ['SÁNG','06:00','06:30',{all:['Ăn sáng','meal','#dcfce7']}],
      ['SÁNG','06:30','07:15',{wd:['Khởi hành đến trường','life','#ffffff'],we:['Thư giãn tại nhà / Đi chơi / Phụ việc nhà','meal','#dcfce7']}],
      ['SÁNG','07:15','11:30',{wd:['Học ở trường / Giảng đường','work','#bfdbfe'],we:['Tự học kỹ năng ngoài: Ngoại ngữ / Lập trình / Đọc sách','grow','#fed7aa']}],
      ['TRƯA','11:40','12:30',{all:['Ăn trưa','meal','#dcfce7']}],
      ['TRƯA','12:40','13:10',{all:['Ngủ trưa','life','#ffffff']}],
      ['CHIỀU','13:20','15:20',{d024:['Học ở trường / Thực hành phòng lab','work','#bfdbfe'],d1356:['Học và làm bài tập các môn mới học (4 pomodoro)','study','#fed7aa']}],
      ['CHIỀU','15:25','15:55',{all:['Giải lao, thư giãn, ăn nhẹ','meal','#dcfce7']}],
      ['CHIỀU','16:00','17:15',{d024:['Ra về & trau dồi nghe podcast / từ vựng','life','#ffffff'],d1356:['Ôn bài theo kế hoạch & mở rộng kiến thức (2 pomodoro)','study','#fed7aa']}],
      ['CHIỀU','17:25','18:05',{all:['Thể dục, tắm & nghỉ ngơi xem TV','life','#ffffff']}],
      ['TỐI','18:10','18:40',{all:['Ăn tối','meal','#dcfce7']}],
      ['TỐI','18:45','20:45',{all:['Ôn bài theo kế hoạch & luyện chuyên sâu (4 pomodoro)','study','#fed7aa']}],
      ['TỐI','20:45','21:00',{all:['Giải lao 15 phút','meal','#dcfce7']}],
      ['TỐI','21:00','21:40',{all:['Bài tự kiểm tra, xào lại những gì đã học','rev','#e9d5ff']}],
      ['TỐI','21:40','22:00',{d01236:['Soạn tập vở cho ngày mai, vệ sinh cá nhân','life','#ffffff'],d45:['Vệ sinh cá nhân & đọc sách nhẹ','life','#ffffff']}],
      ['TỐI','22:00','22:30',{all:['Đi ngủ','life','#f1f5f9']}]
    ]
  },
  freelance:{
    title:'🚀 Tự do / Freelance / Ôn thi Nước rút Toàn thời gian',
    desc:'Chia ngày thành 3 khối Deep Work năng suất cao đan xen vận động, đọc sách mở rộng tư duy và nghỉ ngơi khoa học để duy trì phong độ dài hạn.',
    rows:[
      ['SÁNG','06:00','06:30',{all:['Thức dậy, vệ sinh cá nhân, thiền / hít thở 10 phút','life','#ffffff']}],
      ['SÁNG','06:30','07:15',{all:['Ăn sáng & lập 3 mục tiêu quan trọng nhất ngày','meal','#dcfce7']}],
      ['SÁNG','07:30','09:30',{d012345:['Khối Deep Work 1: Việc / Môn khó nhất cần tập trung tuyệt đối (4 pomodoro)','study','#fed7aa'],sun:['Nghỉ sáng Chủ nhật / Cà phê đọc sách','meal','#dcfce7']}],
      ['SÁNG','09:30','09:50',{all:['Giải lao, đi lại vận động nhẹ','meal','#dcfce7']}],
      ['SÁNG','09:50','11:40',{d012345:['Khối Deep Work 2: Dự án chính / Luyện đề thực chiến','work','#bfdbfe'],sun:['Tổng kết tuần & dọn dẹp không gian sống','life','#f1f5f9']}],
      ['TRƯA','11:45','12:35',{all:['Ăn trưa','meal','#dcfce7']}],
      ['TRƯA','12:40','13:15',{all:['Ngủ trưa 30 phút','life','#ffffff']}],
      ['CHIỀU','13:30','15:30',{wd:['Khối Work 3: Hoàn thành task / Thực hành kỹ năng (4 pomodoro)','study','#fed7aa'],we:['Trau dồi kiến thức mới: Công nghệ / Tài chính / Ngoại ngữ','grow','#fed7aa']}],
      ['CHIỀU','15:30','16:00',{all:['Giải lao, ăn nhẹ','meal','#dcfce7']}],
      ['CHIỀU','16:00','17:15',{wd:['Trau dồi ngoài: Ngoại ngữ / Đọc sách chuyên sâu','grow','#fed7aa'],we:['Hoạt động cá nhân, gặp gỡ bạn bè, sở thích','meal','#dcfce7']}],
      ['CHIỀU','17:15','18:15',{all:['Thể thao / Chạy bộ / Gym & tắm rửa','meal','#dcfce7']}],
      ['TỐI','18:15','19:00',{all:['Ăn tối cùng gia đình','meal','#dcfce7']}],
      ['TỐI','19:15','20:45',{wd:['Học mở rộng / Viết blog / Side-project nhẹ nhàng','grow','#fed7aa'],we:['Thư giãn tối cuối tuần','meal','#dcfce7']}],
      ['TỐI','20:45','21:30',{all:['Tự kiểm tra kiến thức & đánh giá hiệu suất ngày','rev','#e9d5ff']}],
      ['TỐI','21:30','22:15',{all:['Đọc sách giấy, vệ sinh cá nhân, tắt màn hình','life','#ffffff']}],
      ['TỐI','22:15','22:45',{all:['Đi ngủ','life','#f1f5f9']}]
    ]
  }
};
function cellForBasic(spec,d){
  if(spec.all)return spec.all;
  if(d<=4&&spec.wd)return spec.wd;
  if(d>=5&&spec.we)return spec.we;
  if(d===5&&spec.sat)return spec.sat;
  if(d===6&&spec.sun)return spec.sun;
  if([0,2,4].includes(d)&&spec.d024)return spec.d024;
  if([1,3].includes(d)&&spec.d13)return spec.d13;
  if([1,3,5,6].includes(d)&&spec.d1356)return spec.d1356;
  if([0,1,2,3,4,5].includes(d)&&spec.d012345)return spec.d012345;
  if([0,1,2,3,6].includes(d)&&spec.d01236)return spec.d01236;
  if([4,5].includes(d)&&spec.d45)return spec.d45;
  return['Nghỉ ngơi / Cá nhân','life','#ffffff'];
}
function vBasic(){
  const p=BASIC_PRESETS[basicSel]||BASIC_PRESETS.fulltime;
  const dayFull=[T('Thứ 2','Monday'),T('Thứ 3','Tuesday'),T('Thứ 4','Wednesday'),T('Thứ 5','Thursday'),T('Thứ 6','Friday'),T('Thứ 7','Saturday'),T('Chủ nhật','Sunday')];
  const secs=['SÁNG','TRƯA','CHIỀU','TỐI'];
  let bodyHtml='';
  secs.forEach(sk=>{
    const sRows=p.rows.filter(r=>r[0]===sk);
    if(!sRows.length)return;
    sRows.forEach((r,idx)=>{
      const[,st,en,spec]=r;
      const lbl=tm(en)-tm(st)<=35?st:`${st}–${en}`;
      bodyHtml+=`<tr class="${idx===0?'secTop':''}">`;
      if(idx===0)bodyHtml+=`<th class="ttSec" rowspan="${sRows.length}">${sk}</th>`;
      bodyHtml+=`<th class="ttTime">${lbl}</th>`;
      for(let d=0;d<7;d++){
        const[txt,,bg]=cellForBasic(spec,d);
        bodyHtml+=`<td style="background:${bg}">${esc(txt)}</td>`;
      }
      bodyHtml+=`</tr>`;
    });
  });
  return `<div class="card noprint">
    <h3>🗂️ ${T('Khung Thời Gian Biểu Cơ Bản – Chọn theo chế độ làm việc & sinh hoạt','Basic Timetable Templates – Choose your lifestyle')}</h3>
    <div class="row" style="margin-top:8px">
      <div style="flex:2;min-width:240px">
        <label style="margin-top:0">${T('Chọn mẫu thời gian biểu sinh hoạt','Select routine template')}</label>
        <select id="basicOpt">
          ${Object.entries(BASIC_PRESETS).map(([k,v])=>`<option value="${k}" ${k===basicSel?'selected':''}>${esc(v.title)}</option>`).join('')}
        </select>
      </div>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:18px;flex:none">
        <button class="primary" data-a="basicapply">✅ ${T('Áp dụng mẫu này lên Lịch chính','Apply template to Calendar')}</button>
        <button data-a="basicmerge">🧩 ${T('Chỉ lấy khung sinh hoạt & giờ làm (giữ môn học hiện tại)','Merge routine & work (keep my subjects)')}</button>
        <button data-a="basicimg">🖼️ ${T('Tải thành Hình ảnh PNG','Download PNG Image')}</button>
        <button onclick="print()">🖨️ ${T('In / PDF','Print / PDF')}</button>
      </div>
    </div>
    <div class="alert" style="margin-top:10px;margin-bottom:0">💡 ${esc(p.desc)}</div>
  </div>
  <div class="card scroll" id="basicPoster">
    <h3 style="text-align:center;margin-bottom:10px">${esc(p.title)}</h3>
    <table class="ttReal">
      <thead><tr><th class="ttCorner"></th><th class="ttTime">${T('Giờ','Time')}</th>${dayFull.map(dn=>`<th>${dn}</th>`).join('')}</tr></thead>
      <tbody>${bodyHtml}</tbody>
    </table>
    <div class="row" style="margin-top:10px;font-size:12px;justify-content:center;gap:14px">
      <span><i class="dot" style="background:#bfdbfe;border:1px solid #64748b"></i>${T('Giờ làm việc / Học chính khóa','Work / Classes')}</span>
      <span><i class="dot" style="background:#fed7aa;border:1px solid #64748b"></i>${T('Tự học & Trau dồi kiến thức ngoài','Self-study & Growth')}</span>
      <span><i class="dot" style="background:#dcfce7;border:1px solid #64748b"></i>${T('Ăn uống, Giải lao & Thể chất','Meals, Breaks & Exercise')}</span>
      <span><i class="dot" style="background:#e9d5ff;border:1px solid #64748b"></i>${T('Tự kiểm tra & Tổng kết tối','Nightly Review')}</span>
    </div>
  </div>`;
}
function infoToast(title,body){
  const d=document.createElement('div');d.className='toast now';
  d.innerHTML=`<b>${esc(title)}</b><div>${esc(body)}</div>`;
  $('#toasts').appendChild(d);setTimeout(()=>d.remove(),4500);
}
let confirmAct=null;
function askApplyModal(title,desc,detailHtml,onYes){
  confirmAct=onYes;
  openM(`<h3 style="margin-top:0">❓ ${esc(title)}</h3>
    <p style="margin:8px 0;color:#334155;line-height:1.5">${esc(desc)}</p>
    ${detailHtml?`<div class="alert" style="background:#f8fafc;border-color:#cbd5e1;color:#334155;font-size:13px">${detailHtml}</div>`:''}
    <div class="row" style="margin-top:14px;justify-content:flex-end">
      <button data-a="close">✖ ${T('Không, chỉ xem thôi','No, cancel')}</button>
      <button class="primary" data-a="confirmyes">✔ ${T('Có, áp dụng lên Lịch','Yes, apply to Calendar')}</button>
    </div>`);
}
function askBasicPreset(mergeOnly){
  const p=BASIC_PRESETS[basicSel]||BASIC_PRESETS.fulltime;
  const title=T('Bạn có muốn áp dụng khung thời gian biểu này không?','Do you want to apply this timetable template?');
  const desc=mergeOnly
    ?T(`Hệ thống sẽ ghép khung sinh hoạt cá nhân & giờ làm việc của mẫu "${p.title}" vào lịch, đồng thời GIỮ NGUYÊN toàn bộ các môn học / lịch ôn hiện tại của bạn.`,`Merge routine & work hours from "${p.title}" while keeping all your existing study subjects.`)
    :T(`Hệ thống sẽ áp dụng toàn bộ mẫu "${p.title}" làm thời gian biểu tuần mới (các lịch thi / deadline có ngày cụ thể vẫn được giữ nguyên).`,`Replace current weekly recurring schedule with "${p.title}" (specific dated exams/deadlines remain intact).`);
  const detail=`<b>${esc(p.title)}</b><div class="tag" style="margin-top:4px">${esc(p.desc)}</div>`;
  askApplyModal(title,desc,detail,()=>doApplyBasicPreset(mergeOnly));
}
function doApplyBasicPreset(mergeOnly){
  const p=BASIC_PRESETS[basicSel]||BASIC_PRESETS.fulltime;
  if(!mergeOnly)S.events=[];
  else S.events=S.events.filter(e=>!e.isLife&&!e.isPresetWork);
  let cnt=0;
  const grpOf=k=>k==='work'?'Công việc':k==='study'?'Học tập':k==='grow'||k==='rev'?'Phát triển bản thân':'Nghỉ ngơi';
  p.rows.forEach(r=>{
    const[,st,en,spec]=r;
    for(let d=0;d<7;d++){
      const[txt,kind,bg]=cellForBasic(spec,d);
      const conflict=mergeOnly&&S.events.some(e=>e.day===d&&tm(st)<tm(e.end)&&tm(en)>tm(e.start));
      if(conflict)continue;
      const shortName=kind==='work'?(basicSel.startsWith('parttime')?'Làm việc Part-time':basicSel==='student'?'Học ở trường':'Làm việc Full-time'):kind==='study'?'Tự học & Ôn chuyên môn':kind==='grow'?'Trau dồi kỹ năng & Ngoại ngữ':kind==='rev'?'Tổng kết & Tự kiểm tra bài':txt.split(/[\/,(]/)[0].trim();
      const s=ensureSub(shortName,grpOf(kind),bg==='#ffffff'?'#e2e8f0':bg);
      S.events.push({id:uid(),day:d,start:st,end:en,sid:s.id,note:txt,isLife:(kind==='life'||kind==='meal')?1:0,isPresetWork:kind==='work'?1:0});
      cnt++;
    }
  });
  S.settings.tab='print';save();closeM();render();
  infoToast('✅ '+T('Đã áp dụng thời gian biểu','Timetable applied'),`${p.title} (${cnt} ${T('khung hoạt động trong tuần','weekly slots')})`);
}
function downloadBasicPng(){
  const p=BASIC_PRESETS[basicSel]||BASIC_PRESETS.fulltime;
  const dayFull=['Thứ 2','Thứ 3','Thứ 4','Thứ 5','Thứ 6','Thứ 7','Chủ nhật'];
  const W=1480,col0=68,col1=112,colW=Math.floor((W-60-col0-col1)/7);
  const wrap=(ctx,text,maxW)=>{
    const words=text.split(' '),lines=[];let cur='';
    words.forEach(w=>{const test=cur?cur+' '+w:w;if(ctx.measureText(test).width>maxW&&cur){lines.push(cur);cur=w}else cur=test});
    if(cur)lines.push(cur);return lines;
  };
  const tmp=document.createElement('canvas').getContext('2d');tmp.font='13px Segoe UI, Arial, sans-serif';
  const rowHeights=p.rows.map(r=>{
    let maxL=1;for(let d=0;d<7;d++){const[txt]=cellForBasic(r[3],d);maxL=Math.max(maxL,wrap(tmp,txt,colW-14).length)}
    return Math.max(44,maxL*18+16);
  });
  const headH=46,topPad=76,botPad=52,totH=topPad+headH+rowHeights.reduce((a,b)=>a+b,0)+botPad;
  const cv=document.createElement('canvas');cv.width=W;cv.height=totH;
  const c=cv.getContext('2d');
  c.fillStyle='#ffffff';c.fillRect(0,0,W,totH);
  c.fillStyle='#0f172a';c.font='bold 22px Segoe UI, Arial, sans-serif';c.textAlign='center';
  c.fillText(p.title.replace(/^[^\wÀ-Ỹ]+\s*/,''),W/2,44);
  const x0=30,y0=topPad,tableW=col0+col1+colW*7;
  c.fillStyle='#fef3c7';c.fillRect(x0,y0,tableW,headH);
  c.fillStyle='#ffffff';c.fillRect(x0,y0,col0,headH);
  c.strokeStyle='#0f172a';c.lineWidth=2;c.strokeRect(x0,y0,tableW,headH);
  c.fillStyle='#0f172a';c.font='bold 14px Segoe UI, Arial, sans-serif';c.textBaseline='middle';
  c.fillText('Giờ',x0+col0+col1/2,y0+headH/2);
  dayFull.forEach((dn,i)=>{const cx=x0+col0+col1+i*colW;c.beginPath();c.moveTo(cx,y0);c.lineTo(cx,y0+headH);c.stroke();c.fillText(dn,cx+colW/2,y0+headH/2)});
  let cy=y0+headH;
  ['SÁNG','TRƯA','CHIỀU','TỐI'].forEach(sk=>{
    const idxs=p.rows.map((r,i)=>r[0]===sk?i:-1).filter(i=>i>=0);if(!idxs.length)return;
    const secH=idxs.reduce((a,i)=>a+rowHeights[i],0);
    c.fillStyle='#fef9c3';c.fillRect(x0,cy,col0,secH);
    c.fillStyle='#0f172a';c.font='bold 14px Segoe UI, Arial, sans-serif';c.fillText(sk,x0+col0/2,cy+secH/2);
    let ry=cy;
    idxs.forEach(ri=>{
      const[,st,en,spec]=p.rows[ri],rh=rowHeights[ri],lbl=tm(en)-tm(st)<=35?st:`${st}-${en}`;
      c.fillStyle='#ffffff';c.fillRect(x0+col0,ry,col1,rh);
      c.fillStyle='#0f172a';c.font='bold 13px Segoe UI, Arial, sans-serif';c.fillText(lbl,x0+col0+col1/2,ry+rh/2);
      for(let d=0;d<7;d++){
        const[txt,,bg]=cellForBasic(spec,d),cx=x0+col0+col1+d*colW;
        c.fillStyle=bg||'#ffffff';c.fillRect(cx,ry,colW,rh);
        c.strokeStyle='#475569';c.lineWidth=1;c.strokeRect(cx,ry,colW,rh);
        c.fillStyle='#0f172a';c.font='13px Segoe UI, Arial, sans-serif';
        const lines=wrap(c,txt,colW-14),startY=ry+rh/2-(lines.length-1)*9;
        lines.forEach((ln,li)=>c.fillText(ln,cx+colW/2,startY+li*18));
      }
      c.strokeStyle='#475569';c.lineWidth=1;c.strokeRect(x0+col0,ry,col1,rh);
      ry+=rh;
    });
    c.strokeStyle='#0f172a';c.lineWidth=2;c.strokeRect(x0,cy,tableW,secH);
    c.beginPath();c.moveTo(x0+col0,cy);c.lineTo(x0+col0,cy+secH);c.moveTo(x0+col0+col1,cy);c.lineTo(x0+col0+col1,cy+secH);c.stroke();
    cy+=secH;
  });
  c.fillStyle='#94a3b8';c.font='12px Segoe UI, Arial, sans-serif';
  c.fillText('© Bản quyền này thuộc về NT Diễm Quỳnh',W/2,totH-20);
  const a=document.createElement('a');a.href=cv.toDataURL('image/png');a.download=`thoi-gian-bieu-${basicSel}.png`;a.click();
}

/* ---------- guide ---------- */
function vGuide(){return `<div class="card"><h3>📘 ${T('Hướng dẫn dán môn & lịch','How to paste')}</h3>
<p>${T('Bấm <b>📥 Dán môn & Lịch học</b>, dán văn bản (mỗi dòng 1 mục), chọn chế độ rồi bấm <b>Cập nhật lên Web</b>. Hệ thống tự nhận diện 4 kiểu dòng:','Click the paste button, paste lines, choose mode, then Update. 4 line types are recognized:')}</p><pre>${esc(SAMPLE_TXT)}</pre>
<ul><li><b>Môn: Tên | Nhóm: … | Màu: …</b> – ${T('khai báo môn.','define a subject.')}</li><li><b>T2 | 07:30-10:30 | Môn | Ghi chú</b> – ${T('lịch lặp hàng tuần (T2…T7, CN; nhiều ngày: T2,T4).','weekly recurring (T2..CN; multi: T2,T4).')}</li><li><b>2026-12-20 | 09:00-10:00 | Môn | Ghi chú</b> – ${T('sự kiện / deadline một lần.','one-off event / deadline.')}</li><li>${T('Dòng chỉ có tên → tạo thẻ môn trong Ngân hàng môn ở tab Tuần để kéo thả.','Plain name → subject card in Week tab; drag onto columns.')}</li></ul>
<p>${T('Nhóm hợp lệ','Groups')}: ${GROUPS.map(g=>g[0]).join(', ')}. ${T('Màu','Colors')}: ${Object.keys(COLORS).join(', ')}.</p>
<p>${T('Dữ liệu tự lưu vào localStorage. Dùng Xuất/Nhập JSON để sao lưu, hoặc Khôi phục dữ liệu mẫu.','Data auto-saves in localStorage. Use JSON export/import for backup.')}</p></div>`}
const SAMPLE_TXT=`Môn: Lập trình di động | Nhóm: Học tập | Màu: Xanh dương
Môn: Tiếng Trung | Nhóm: Ngoại ngữ | Màu: Vàng
T2 | 07:30-10:30 | Lập trình di động | Phòng A201 - Ôn React Native
T3,T5 | 19:30-20:30 | Tiếng Trung | Từ vựng HSK
2026-12-20 | 09:00-11:00 | Lập trình di động | Deadline đồ án
Trí tuệ nhân tạo
Mạng máy tính`;

/* ---------- parser ---------- */
function parseText(text,mode){
  if(mode==='replace'){S.subjects=[];S.events=[];S.oneoffs=[];S.done={}}
  let added={s:0,e:0,o:0,bad:[]};
  const find=n=>S.subjects.find(s=>s.name.toLowerCase()===n.toLowerCase());
  const ensure=(n,group,color)=>{let s=find(n);if(!s){const g=GROUPS.find(g=>g[0].toLowerCase()===(group||'').toLowerCase());s={id:uid(),name:n,group:g?g[0]:'Học tập',color:color||(g&&!color?null:null)||PAL[S.subjects.length%PAL.length]};if(!color&&g&&group)s.color=g[1];S.subjects.push(s);added.s++}else{if(group){const g=GROUPS.find(g=>g[0].toLowerCase()===group.toLowerCase());if(g)s.group=g[0]}if(color)s.color=color}return s};
  text.split(/\r?\n/).map(l=>l.trim()).filter(l=>l&&!l.startsWith('#')).forEach(line=>{
    const p=line.split('|').map(x=>x.trim());
    if(/^(môn|mon|subject)\s*:/i.test(p[0])){
      const kv={};p.forEach((x,i)=>{const m=x.match(/^([^:]+):\s*(.*)$/);if(m)kv[m[1].toLowerCase().trim()]=m[2].trim()});
      const name=p[0].replace(/^[^:]+:\s*/,'');const col=COLORS[(kv['màu']||kv['mau']||kv['color']||'').toLowerCase()]||(/^#[0-9a-f]{6}$/i.test(kv['màu']||'')?kv['màu']:null);
      ensure(name,kv['nhóm']||kv['nhom']||kv['group'],col);return}
    const day=p[0].toLowerCase(),isDate=/^\d{4}-\d{2}-\d{2}$/.test(p[0]);
    const days=p[0].split(/[,;\s]+/).map(x=>DAYMAP[x.toLowerCase()]);
    if(p.length>=3&&(isDate||days.every(d=>d!==undefined))){
      const m=p[1].match(/^(\d{1,2}):?(\d{2})?\s*[-–]\s*(\d{1,2}):?(\d{2})?$/);
      if(!m){added.bad.push(line);return}
      const a=`${pad(m[1])}:${m[2]||'00'}`,b=`${pad(m[3])}:${m[4]||'00'}`,s=ensure(p[2]);
      if(isDate){S.oneoffs.push({id:uid(),date:p[0],start:a,end:b,sid:s.id,note:p[3]||''});added.o++}
      else days.forEach(d=>{S.events.push({id:uid(),day:d,start:a,end:b,sid:s.id,note:p[3]||''});added.e++});return}
    if(p.length===1){const it=parseSmartLine(p[0]);if(it)ensure(it.name);else added.bad.push(line)}else added.bad.push(line)});
  return added}

/* ---------- modals ---------- */
const openM=h=>{$('#modalBox').innerHTML=h;$('#modal').classList.remove('hidden')};
const closeM=()=>$('#modal').classList.add('hidden');
function pasteModal(){const s=S.settings;
  openM(`<h2 style="margin-top:0">📥 ${T('Cấu hình nhanh – Dán môn & Lịch','Quick setup')}</h2>
  <div class="row"><div><label>${T('Tên mục tiêu đếm ngược','Goal name')}</label><input id="mGoal" value="${esc(s.goalName)}"></div><div><label>${T('Ngày đích','Target date')}</label><input type="date" id="mDate" value="${s.goalDate}"></div><div><label>${T('Ngày bắt đầu','Start date')}</label><input type="date" id="mStart" value="${s.startDate}"></div></div>
  <label>${T('Nhãn giai đoạn','Phase label')}</label><input id="mPhase" value="${esc(s.phase)}">
  <label>${T('Tên tab chuyên đề (mặc định: Sự nghiệp)','Custom tab name (default: Career)')}</label><input id="mT2" value="${esc(s.tabNames[2])}">
  <label>${T('Dán danh sách môn / lịch học','Paste subjects / schedule')}</label><textarea id="mText" rows="10" placeholder="${esc(SAMPLE_TXT)}"></textarea>
  <div class="row" style="margin-top:6px"><div class="tag">🖼️ ${T('Dán ảnh (Ctrl+V) vào hộp này hoặc chọn file ảnh – hệ thống sẽ đọc chữ (OCR) và điền vào ô trên để bạn kiểm tra.','Paste an image (Ctrl+V) or pick a file – text is OCR-ed into the box above for review.')}</div><input type="file" id="mImg" accept="image/*" style="flex:none;width:auto"></div><div id="ocrMsg" class="tag"></div>
  <label>${T('Chế độ','Mode')}</label><select id="mMode"><option value="append">${T('Thêm nối tiếp vào lịch hiện tại','Append to current')}</option><option value="replace">${T('Ghi đè lịch cũ','Overwrite old schedule')}</option></select>
  <div class="row" style="margin-top:12px"><button data-a="analyze">🧠 ${T('Phân tích & xếp ưu tiên','Analyze & rank')}</button></div><div id="prio"></div>
  <div class="row" style="margin-top:12px"><button class="primary" data-a="apply">✔ ${T('Cập nhật lên Web','Update')}</button><button data-a="expjson">⬇ ${T('Xuất JSON','Export')}</button><button data-a="impjson">⬆ ${T('Nhập JSON','Import')}</button><button class="danger" data-a="reset">↺ ${T('Khôi phục mẫu','Reset sample')}</button><button data-a="close">${T('Đóng','Close')}</button></div><div id="mMsg" class="tag" style="margin-top:6px"></div>`)}
function goalModal(){const s=S.settings;openM(`<h3 style="margin-top:0">🎯 ${T('Sửa mục tiêu','Edit goal')}</h3><label>${T('Tên mục tiêu','Goal name')}</label><input id="gName" value="${esc(s.goalName)}"><div class="row"><div><label>${T('Ngày bắt đầu','Start date')}</label><input type="date" id="gStart" value="${s.startDate}"></div><div><label>${T('Ngày đích','Target date')}</label><input type="date" id="gDate" value="${s.goalDate}"></div></div><label>${T('Nhãn giai đoạn','Phase label')}</label><input id="gPhase" value="${esc(s.phase)}"><div class="row" style="margin-top:12px"><button class="primary" data-a="goalsave">${T('Lưu','Save')}</button><button data-a="close">${T('Hủy','Cancel')}</button></div>`)}
let PR=[],PLAN=[],PCFG={budget:24,sess:1.5,life:true,grow:true,wake:'05:30',sleep:'22:00',growText:'Ngoại ngữ / Kỹ năng mềm, Đọc sách & Tin công nghệ, Rèn luyện thể chất / Đi dạo'};
const LIFE_TPL=[
  {key:'wake',start:'05:30',end:'06:00',name:'Thức dậy & Vệ sinh cá nhân',note:'Thức dậy, vệ sinh cá nhân, thay đồ, uống nước ấm',group:'Nghỉ ngơi',color:'#f8fafc',days:[0,1,2,3,4,5,6]},
  {key:'bfast',start:'06:00',end:'06:30',name:'Ăn sáng',note:'Ăn sáng nạp năng lượng',group:'Nghỉ ngơi',color:'#dcfce7',days:[0,1,2,3,4,5,6]},
  {key:'morn_wd',start:'06:30',end:'07:15',name:'Chuẩn bị / Khởi động ngày mới',note:'Chuẩn bị đồ đạc, xem mục tiêu ngày / khởi hành',group:'Nghỉ ngơi',color:'#f1f5f9',days:[0,1,2,3,4]},
  {key:'morn_we',start:'06:30',end:'07:30',name:'Thư giãn sáng cuối tuần',note:'Thư giãn tại nhà / Phụ việc nhà / Dạo bộ',group:'Nghỉ ngơi',color:'#dcfce7',days:[5,6]},
  {key:'lunch',start:'11:40',end:'12:30',name:'Ăn trưa',note:'Ăn trưa & thả lỏng mắt',group:'Nghỉ ngơi',color:'#dcfce7',days:[0,1,2,3,4,5,6]},
  {key:'nap',start:'12:40',end:'13:15',name:'Ngủ trưa',note:'Ngủ trưa phục hồi trí nhớ (30–35 phút)',group:'Nghỉ ngơi',color:'#e2e8f0',days:[0,1,2,3,4,5,6]},
  {key:'tea',start:'15:20',end:'15:50',name:'Giải lao & Ăn nhẹ',note:'Giải lao, thư giãn, ăn nhẹ / giãn cơ',group:'Nghỉ ngơi',color:'#dcfce7',days:[0,1,2,3,4,5,6]},
  {key:'sport',start:'17:15',end:'18:05',name:'Thể dục, Tắm & Thư giãn',note:'Vận động thể chất, tắm rửa, nghỉ ngơi xem tin/TV',group:'Nghỉ ngơi',color:'#bbf7d0',days:[0,1,2,3,4,5,6]},
  {key:'dinner',start:'18:10',end:'18:45',name:'Ăn tối',note:'Ăn tối & trò chuyện cùng gia đình',group:'Nghỉ ngơi',color:'#dcfce7',days:[0,1,2,3,4,5,6]},
  {key:'ebreak',start:'20:45',end:'21:00',name:'Giải lao tối',note:'Giải lao 15 phút, uống nước, thư giãn mắt',group:'Nghỉ ngơi',color:'#dcfce7',days:[0,1,2,3,4,5,6]},
  {key:'review',start:'21:00',end:'21:40',name:'Tổng kết & Tự kiểm tra bài',note:'Bài tự kiểm tra, xào lại kiến thức đã học trong ngày',group:'Phát triển bản thân',color:'#e9d5ff',days:[0,1,2,3,4,5,6]},
  {key:'prep',start:'21:40',end:'22:00',name:'Soạn đồ ngày mai & Vệ sinh',note:'Soạn tập vở/kế hoạch ngày mai, vệ sinh cá nhân',group:'Nghỉ ngơi',color:'#f1f5f9',days:[0,1,2,3,4,5,6]},
  {key:'sleep',start:'22:00',end:'22:30',name:'Đi ngủ',note:'Tắt thiết bị, đi ngủ đúng giờ để phục hồi sâu',group:'Nghỉ ngơi',color:'#cbd5e1',days:[0,1,2,3,4,5,6]}
];
function buildLifeItems(){
  if(!PCFG.life)return[];
  const wOff=tm(PCFG.wake||'05:30')-330,sMin=tm(PCFG.sleep||'22:00');
  const out=[];
  LIFE_TPL.forEach(t=>{
    let a=tm(t.start),b=tm(t.end);
    if(['wake','bfast','morn_wd','morn_we'].includes(t.key)){a=Math.max(240,a+wOff);b=Math.max(a+20,b+wOff)}
    if(t.key==='sleep'){a=sMin;b=Math.min(1435,sMin+30)}
    if(t.key==='prep'){b=sMin;a=sMin-20}
    if(t.key==='review'){b=sMin-20;a=sMin-60}
    if(t.key==='ebreak'){b=sMin-60;a=sMin-75}
    if(b<=a)return;
    t.days.forEach(d=>out.push({kind:'life',day:d,start:hm(a),end:hm(b),name:t.name,note:t.note,group:t.group,color:t.color,lifeKey:t.key}));
  });
  return out;
}
function parseGrowTopics(){
  if(!PCFG.grow)return[];
  const raw=(PCFG.growText||'').split(/[,;\n]+/).map(x=>x.trim()).filter(Boolean);
  const cols=['#fde047','#c4b5fd','#5eead4','#f9a8d4'];
  return raw.map((name,i)=>({
    name,
    group:/tiếng|anh|trung|nhật|hàn|ielts|toeic|hsk|ngoại ngữ/i.test(name)?'Ngoại ngữ':'Phát triển bản thân',
    color:cols[i%cols.length],
    note:/đọc|sách|tin/i.test(name)?'Đọc 20–30 trang sách / cập nhật kiến thức mới':/ngoại ngữ|tiếng|hsk|ielts|toeic/i.test(name)?'Luyện nghe + từ vựng & phản xạ giao tiếp':/thể|chạy|gym|dạo/i.test(name)?'Rèn luyện sức khỏe & tái tạo năng lượng':'Trau dồi kỹ năng thực tế & mở rộng kiến thức ngoài trường'
  }));
}
function parseSmartLine(raw){
  const l=raw.replace(/\s+/g,' ').trim();
  if(!l||l.startsWith('#'))return null;
  if(/^(đã kết thúc|da ket thuc|stt\b|môn thi\b|lịch thi\b|học phần\b|tên học phần\b)/i.test(l))return null;
  if(/đã kết thúc/i.test(l)&&l.split(' ').length<=8)return null;
  const p=l.split('|').map(x=>x.trim());
  if(p.length>=2){
    if(/^(môn|mon|subject)\s*:/i.test(p[0]))return{name:p[0].replace(/^[^:]+:\s*/,'').trim(),raw:l};
    const isIso=/^\d{4}-\d{2}-\d{2}$/.test(p[0]);
    const isDays=p[0].split(/[,;\s]+/).every(x=>DAYMAP[x.toLowerCase()]!==undefined);
    if(p.length>=3&&(isIso||isDays)){
      const tmM=p[1].match(/^(\d{1,2}):?(\d{2})?\s*[-–]\s*(\d{1,2}):?(\d{2})?$/);
      const st=tmM?`${pad(tmM[1])}:${tmM[2]||'00'}`:'08:00',en=tmM?`${pad(tmM[3])}:${tmM[4]||'00'}`:'09:30';
      return{name:p[2],examDate:isIso?p[0]:null,examStart:isIso?st:null,examEnd:isIso?en:null,note:p[3]||'',raw:l,pipe:true};
    }
  }
  let examDate=null,dm=l.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2})\b/);
  if(dm)examDate=`${dm[3]}-${pad(dm[2])}-${pad(dm[1])}`;
  else{const im=l.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/);if(im)examDate=`${im[1]}-${im[2]}-${im[3]}`}
  let examStart=null,examEnd=null;
  const hmM=l.match(/\b(\d{1,2})\s*(?:h|:|giờ)\s*(\d{2})?\b/i);
  if(hmM&&+hmM[1]<=23){const sm=(+hmM[1])*60+(+(hmM[2]||0));examStart=hm(sm);examEnd=hm(Math.min(1410,sm+120))}
  let room='';const rm=l.match(/\b([A-Z]\.?[A-Z]\d{2,4}(?:\.\d+)?|[A-Z]\.[A-Z]\d\.\d{3}|[A-Z]{1,2}\d{3}|Hội đồng\s*\d+)\b/i);
  if(rm)room=rm[1];
  let fmt='';const fm=l.match(/(vấn đáp(?:\s+trên\s+bài\s+tập\s+lớn)?|trắc nghiệm|tự luận|bảo vệ(?:\s+hội\s+đồng)?|thực hành|tiểu luận)/i);
  if(fm)fmt=fm[1];
  let name=l.replace(/^\d+[\.\)\s-]+/,'');
  const cutRe=/\s+(?:ThS\.|TS\.|PGS\.|GS\.|GV\.|CN\.|KS\.|Khoa\.\s|Vấn đáp|Trắc nghiệm|Tự luận|Bảo vệ|Thực hành|\d{1,2}[\/\-]\d{1,2}[\/\-]20\d{2}|20\d{2}-\d{2}-\d{2})/i;
  const cm=name.match(cutRe);
  if(cm&&cm.index>2)name=name.slice(0,cm.index);
  name=name.replace(/\s*\(\d+\)\s*$/,'').replace(/\s*\(IT\)\s*\(\d+\)\s*/i,' ').replace(/\((\d+)\)\s*([A-ZÀ-Ỹ])/g,' - $2').replace(/\s+/g,' ').trim();
  if(!name||name.length<2||/^(tự luận|trắc nghiệm|vấn đáp|đã kết thúc)$/i.test(name))return null;
  const past=examDate?examDate<iso(new Date()):false;
  return{name,examDate,examStart:examStart||'08:00',examEnd:examEnd||'10:00',room,fmt,past,raw:l};
}
function analyze(){
  const txt=$('#mText').value,items=[];
  txt.split(/\r?\n/).forEach(line=>{
    const it=parseSmartLine(line);if(!it)return;
    const ex=items.find(x=>x.name.toLowerCase()===it.name.toLowerCase());
    if(!ex)items.push(it);
    else if(it.examDate&&(!ex.examDate||it.examDate>ex.examDate))Object.assign(ex,it,{name:ex.name});
  });
  if(!items.length)S.subjects.filter(s=>s.group!=='Nghỉ ngơi'&&s.name!=='Task').forEach(s=>items.push({name:s.name}));
  const td=iso(new Date());
  items.sort((a,b)=>{
    const af=a.examDate&&a.examDate>=td?0:a.examDate?2:1;
    const bf=b.examDate&&b.examDate>=td?0:b.examDate?2:1;
    if(af!==bf)return af-bf;
    if(a.examDate&&b.examDate&&a.examDate!==b.examDate)return a.examDate.localeCompare(b.examDate);
    return 0;
  });
  PR=items.map((it,i)=>({...it,p:i+1}));
  PCFG.budget=Math.min(35,Math.max(8,PR.filter(x=>!x.past).length*4||16));
  buildPlanPreview();renderPrio();
}
function studyNote(it,idx,tot,isLast){
  const f=(it.fmt||'').toLowerCase();
  if(isLast)return T('Tổng duyệt trọng tâm, xem tóm tắt 1 trang & nghỉ sớm','Final review, 1-page summary & rest early');
  if(/bảo vệ/.test(f))return[T('Chốt slide, kiểm tra demo chạy mượt','Finalize slides & demo'),T('Tập thuyết trình bấm giờ & soạn câu hỏi phản biện','Timed presentation practice & Q&A prep'),T('Diễn tập trả lời hội đồng & rà báo cáo','Mock defense & report check')][idx%3];
  if(/vấn đáp/.test(f))return[T('Nắm chắc kiến trúc, luồng chính & bài tập lớn/code','Master architecture, core flow & project code'),T('Tự đặt câu hỏi vấn đáp & trả lời thành tiếng','Self Q&A aloud & key concepts'),T('Luyện vấn đáp thử & ôn phần còn yếu','Mock oral exam & weak spots')][idx%3];
  if(/trắc nghiệm/.test(f))return[T('Đọc đề cương, nắm khái niệm & ghi chú ý chính','Review outline & key concepts'),T('Học theo chương & làm câu hỏi trắc nghiệm','Chapter study & practice MCQs'),T('Giải đề trắc nghiệm bấm giờ, ôn kỹ câu sai','Timed mock test & review mistakes')][idx%3];
  if(/tự luận/.test(f))return[T('Hệ thống lý thuyết & công thức/thuật toán trọng tâm','Core theory & formulas/algorithms'),T('Giải bài tập dạng chuẩn & trình bày lời giải','Practice standard problems & written solutions'),T('Làm đề tự luận thử & rút kinh nghiệm','Timed written practice & review')][idx%3];
  return idx===0?T('Hệ thống kiến thức cốt lõi & đề cương','Review core concepts & outline'):idx===tot-1?T('Tổng hợp & luyện đề/bài tập trọng tâm','Consolidate & practice key problems'):T('Ôn chuyên sâu & thực hành','Deep study & practice')+' #'+(idx+1);
}
function buildPlanPreview(){
  const budget=+($('#pBudget')?.value||PCFG.budget)||22,len=+($('#pSess')?.value||PCFG.sess)||1.5;
  if($('#pLife'))PCFG.life=$('#pLife').checked;
  if($('#pGrow'))PCFG.grow=$('#pGrow').checked;
  if($('#pWake'))PCFG.wake=$('#pWake').value||'05:30';
  if($('#pSleep'))PCFG.sleep=$('#pSleep').value||'22:00';
  if($('#pGrowTxt'))PCFG.growText=$('#pGrowTxt').value;
  PCFG.budget=budget;PCFG.sess=len;PLAN=[];
  const lifeList=buildLifeItems(),growTopics=parseGrowTopics();
  const active=PR.filter(x=>!x.past);
  const td=iso(new Date()),L=Math.round(len*60),GAP=10,STEP=15;
  const sleepM=tm(PCFG.sleep||'22:00'),wakeM=tm(PCFG.wake||'05:30');
  const hasFutureExam=active.some(x=>x.examDate&&x.examDate>=td);
  const g=(t,mu,sd)=>Math.exp(-((t-mu)**2)/(2*sd*sd));
  const peak=m=>{const h=m/60;return Math.max(.96*g(h,8.75,1.5),.84*g(h,14.2,1.3),.88*g(h,19.6,1.2),0.55*g(h,16.4,1.0))};
  const baseFixed=[[695,795],[Math.max(1260,sleepM-60),1440],[0,Math.max(360,wakeM+60)]];
  lifeList.forEach(lf=>PLAN.push(lf));
  const lifeByDay=[...Array(7)].map((_,d)=>lifeList.filter(x=>x.day===d).map(x=>[tm(x.start),tm(x.end)]));
  if(hasFutureExam){
    const maxD=active.reduce((mx,x)=>x.examDate&&x.examDate>mx?x.examDate:mx,iso(addD(new Date(),13)));
    const endD=iso(addD(new Date(),Math.min(30,Math.max(6,Math.ceil((pd(maxD)-pd(td))/864e5)))));
    const days=[];for(let d=pd(td);iso(d)<=endD;d=addD(d,1))days.push(iso(d));
    const mode=$('#mMode')?.value||'append';
    const busy={},load={};
    days.forEach(ds=>{
      const wd=dow(pd(ds));
      const ex=mode==='replace'?[]:eventsOn(ds).filter(e=>!e.isLife).map(e=>[tm(e.start),tm(e.end)]);
      busy[ds]=[...ex,...lifeByDay[wd]];
      load[ds]=ex.reduce((a,b)=>a+(b[1]-b[0]),0)/60;
    });
    active.forEach(x=>{
      if(x.examDate&&x.examDate>=td&&busy[x.examDate]){
        const st=tm(x.examStart||'08:00'),en=Math.max(st+90,tm(x.examEnd||'10:00'));
        PLAN.push({kind:'exam',date:x.examDate,start:hm(st),end:hm(en),name:x.name,p:x.p,group:'Học tập',color:'#fca5a5',note:`🎯 THI${x.fmt?' '+x.fmt:''}${x.room?' - '+x.room:''}`});
        busy[x.examDate].push([Math.max(360,st-25),en+25]);load[x.examDate]+=(en-st)/60;
      }
    });
    const maxCap=Math.round((budget/7)*days.length/len);
    const n=active.length,ranked=[...active].sort((a,b)=>a.p-b.p),wsum=ranked.reduce((a,_,i)=>a+(n-i),0)||1;
    const need={};
    ranked.forEach((x,idx)=>{
      const avail=x.examDate&&x.examDate>=td?Math.max(1,Math.ceil((pd(x.examDate)-pd(td))/864e5)):days.length;
      const share=Math.max(2,Math.round(maxCap*(n-idx)/wsum));
      need[x.name]=Math.min(Math.max(1,avail+(avail<=2?1:0)),Math.min(12,share));
    });
    const queue=[];for(let r=0;r<12;r++)ranked.forEach(x=>{if(need[x.name]>r)queue.push(x)});
    const maxDayH=Math.min(8.5,Math.max(4.5,(budget/7)*1.45));
    const free=(ds,a,b)=>![...busy[ds].map(z=>[z[0]-GAP,z[1]+GAP]),...baseFixed].some(z=>a<z[1]&&b>z[0]);
    const placedBy={};
    queue.forEach(x=>{
      const rk=n>1?(x.p-1)/(n-1):0;let best=null;
      const lim=x.examDate&&x.examDate>=td?x.examDate:endD;
      days.filter(ds=>ds<=lim).forEach(ds=>{
        if(ds===x.examDate&&tm(x.examStart||'08:00')<720)return;
        const cntToday=(placedBy[x.name]||[]).filter(d=>d===ds).length;
        const dLeft=x.examDate?Math.max(0,Math.ceil((pd(x.examDate)-pd(ds))/864e5)):7;
        if(cntToday>=(dLeft<=2?2:1)||load[ds]+len>maxDayH)return;
        for(let st=Math.max(435,wakeM+90);st+L<=Math.min(1275,sleepM-60);st+=STEP){
          if(ds===td&&st<new Date().getHours()*60+20)continue;
          if(ds===x.examDate&&st+L>tm(x.examStart||'08:00')-40)continue;
          if(!free(ds,st,st+L))continue;
          const urg=x.examDate?Math.max(0,1.45-dLeft*0.12):0.3;
          let sc=peak(st)*(1.5-rk*0.55)+urg-load[ds]*0.32-cntToday*0.7;
          const prev=placedBy[x.name]||[];
          if(prev.length){const minGap=Math.min(...prev.map(p=>Math.abs((pd(ds)-pd(p))/864e5)));sc+=Math.min(3,minGap)*0.15}
          if(!best||sc>best.sc)best={ds,st,sc};
        }
      });
      if(!best)return;
      (placedBy[x.name]=placedBy[x.name]||[]).push(best.ds);
      busy[best.ds].push([best.st,best.st+L]);load[best.ds]+=len;
      const pom=Math.max(1,Math.round(L/30));
      PLAN.push({kind:'study',date:best.ds,start:hm(best.st),end:hm(best.st+L),name:x.name,p:x.p,fmt:x.fmt,examDate:x.examDate,pom,group:'Học tập'});
    });
    const bySub={};PLAN.filter(p=>p.kind==='study').sort((a,b)=>(a.date+a.start).localeCompare(b.date+b.start)).forEach(p=>{(bySub[p.name]=bySub[p.name]||[]).push(p)});
    Object.values(bySub).forEach(arr=>arr.forEach((p,i)=>{const isLast=i===arr.length-1&&p.examDate&&Math.ceil((pd(p.examDate)-pd(p.date))/864e5)<=1;p.note=`📖 Ôn (${i+1}/${arr.length} · ${p.pom} pomodoro): `+studyNote(p,i,arr.length,isLast)}));
    if(growTopics.length){
      const GL=60;
      days.forEach((ds,di)=>{
        if(load[ds]+1>maxDayH+0.5)return;
        const tp=growTopics[di%growTopics.length];
        const prefSlots=[960,975,1125,450,810];
        let slot=prefSlots.find(st=>st+GL<=sleepM-60&&!(ds===td&&st<new Date().getHours()*60+20)&&free(ds,st,st+GL));
        if(slot===undefined){for(let st=450;st+GL<=sleepM-60;st+=30){if(!(ds===td&&st<new Date().getHours()*60+20)&&free(ds,st,st+GL)){slot=st;break}}}
        if(slot!==undefined){
          busy[ds].push([slot,slot+GL]);load[ds]+=1;
          PLAN.push({kind:'grow',date:ds,start:hm(slot),end:hm(slot+GL),name:tp.name,group:tp.group,color:tp.color,note:'🌱 Trau dồi ngoài giờ: '+tp.note});
        }
      });
    }
  }else{
    const mode=$('#mMode')?.value||'append';
    const busy=[...Array(7)].map((_,d)=>[...(mode==='replace'?[]:S.events.filter(e=>e.day===d&&!e.isLife).map(e=>[tm(e.start),tm(e.end)])),...lifeByDay[d]]);
    const load=[...Array(7)].map((_,d)=>(mode==='replace'?[]:S.events.filter(e=>e.day===d&&!e.isLife)).reduce((a,e)=>a+dur(e),0));
    const used=[...Array(7)].map(()=>new Set());
    const free=(d,a,b)=>![...busy[d].map(x=>[x[0]-GAP,x[1]+GAP]),...baseFixed].some(x=>a<x[1]&&b>x[0]);
    if(active.length){
      const n=active.length,ranked=[...active].sort((a,b)=>a.p-b.p),wsum=ranked.reduce((a,_,i)=>a+(n-i),0)||1;
      const need={};ranked.forEach((x,i)=>{need[x.name]=Math.min(7,Math.max(1,Math.round(budget*(n-i)/wsum/len)))});
      const queue=[];for(let r=0;r<7;r++)ranked.forEach(x=>{if(need[x.name]>r)queue.push(x)});
      const pref={};
      queue.forEach(x=>{
        const rk=n>1?(x.p-1)/(n-1):0;let best=null;
        const mine=[...Array(7)].map((_,d)=>used[d].has(x.name)?d:-1).filter(d=>d>=0);
        for(let d=0;d<7;d++){if(used[d].has(x.name)||load[d]+len>8)continue;
          for(let st=Math.max(435,wakeM+90);st+L<=Math.min(1275,sleepM-60);st+=STEP){if(!free(d,st,st+L))continue;
            let sc=peak(st)*(1.6-rk)-load[d]*.35;
            if(mine.length)sc+=Math.min(...mine.map(m=>Math.abs(m-d)))*.25-(mine.some(m=>Math.abs(m-d)===1)?.3:0);
            if(pref[x.name]===st)sc+=.25;
            if(!best||sc>best.sc)best={d,st,sc}}}
        if(!best)return;
        busy[best.d].push([best.st,best.st+L]);used[best.d].add(x.name);load[best.d]+=len;pref[x.name]=best.st;
        const pom=Math.max(1,Math.round(L/30));
        PLAN.push({kind:'weekly',day:best.d,start:hm(best.st),end:hm(best.st+L),name:x.name,p:x.p,group:'Học tập',note:T(`📖 Học & làm bài tập (${pom} pomodoro) – Ưu tiên #`,`📖 Study (${pom} pomodoros) – Priority #`)+x.p});
      });
    }
    if(growTopics.length){
      const GL=60;
      for(let d=0;d<7;d++){
        const tp=growTopics[d%growTopics.length];
        const prefSlots=d>=5?[510,960,1125]:[960,975,1125,450];
        let slot=prefSlots.find(st=>st+GL<=sleepM-60&&free(d,st,st+GL));
        if(slot===undefined){for(let st=450;st+GL<=sleepM-60;st+=30){if(free(d,st,st+GL)){slot=st;break}}}
        if(slot!==undefined){
          busy[d].push([slot,slot+GL]);load[d]+=1;
          PLAN.push({kind:'grow_w',day:d,start:hm(slot),end:hm(slot+GL),name:tp.name,group:tp.group,color:tp.color,note:'🌱 Trau dồi kiến thức ngoài: '+tp.note});
        }
      }
    }
  }
  PLAN.sort((a,b)=>{
    const ka=a.date?`1_${a.date}_${a.start}`:`0_${a.day}_${a.start}`;
    const kb=b.date?`1_${b.date}_${b.start}`:`0_${b.day}_${b.start}`;
    return ka.localeCompare(kb);
  });
}
function renderPrio(){const n=PR.length,box=$('#prio');if(!box)return;
  if(!n&&!PLAN.length){box.innerHTML='';return}
  const studyCnt=PLAN.filter(x=>x.kind==='study'||x.kind==='weekly').length;
  const examCnt=PLAN.filter(x=>x.kind==='exam').length;
  const growCnt=PLAN.filter(x=>x.kind==='grow'||x.kind==='grow_w').length;
  const lifeCnt=PLAN.filter(x=>x.kind==='life').length;
  const nonLife=PLAN.map((p,i)=>({p,i})).filter(x=>x.p.kind!=='life');
  const lifeSample=PLAN.map((p,i)=>({p,i})).filter(x=>x.p.kind==='life'&&(x.p.day===0||x.p.lifeKey==='morn_we'&&x.p.day===5));
  const badgeOf=k=>k==='exam'?'<span style="background:#fee2e2;color:#b91c1c;padding:1px 6px;border-radius:6px;font-size:11px;font-weight:600">🎯 LỊCH THI</span>':(k==='grow'||k==='grow_w')?'<span style="background:#fef3c7;color:#92400e;padding:1px 6px;border-radius:6px;font-size:11px;font-weight:600">🌱 Trau dồi ngoài</span>':k==='life'?'<span style="background:#dcfce7;color:#166534;padding:1px 6px;border-radius:6px;font-size:11px">🏡 Sinh hoạt</span>':'<span style="background:#dbeafe;color:#1d4ed8;padding:1px 6px;border-radius:6px;font-size:11px;font-weight:600">📖 Học chính</span>';
  const rowHtml=({p,i})=>{
    const when=p.date?`<b>${DAYN[dow(pd(p.date))]} ${p.date.slice(8)}/${p.date.slice(5,7)}</b>`:p.kind==='life'?(p.lifeKey==='morn_wd'?'<b>T2–T6</b>':p.lifeKey==='morn_we'?'<b>T7–CN</b>':'<b>T2–CN</b>'):`<b>${DAYN[p.day]} ${T('hàng tuần','weekly')}</b>`;
    return `<tr style="${p.kind==='exam'?'background:#fff1f2':p.kind==='life'?'background:#f8fafc':(p.kind==='grow'||p.kind==='grow_w')?'background:#fffbeb':''}"><td>${when}<br><span class="tag">${p.start}–${p.end}</span></td><td class="l">${badgeOf(p.kind)} <b>${esc(p.name)}</b><div class="tag">${esc(p.note||'')}</div></td><td><button data-pdel="${i}" title="${T('Bỏ mục này','Remove')}">✕</button></td></tr>`;
  };
  box.innerHTML=`<div class="card" style="margin-top:10px"><h3>⭐ ${T('1. Thứ tự ưu tiên các môn / công việc của bạn (1 = quan trọng nhất)','1. Priority rank of your subjects/tasks (1 = highest)')}</h3>
  ${[...PR].sort((a,b)=>a.p-b.p).map(x=>{const idx=PR.indexOf(x);return `<div class="chk" style="${x.past?'opacity:.55':''}"><select data-prio="${idx}" style="width:70px">${PR.map((_,i)=>`<option ${i+1===x.p?'selected':''}>${i+1}</option>`).join('')}</select><span style="flex:1"><b>${esc(x.name)}</b>${x.examDate?` <span class="tag" style="background:${x.past?'#f1f5f9':'#fef3c7'};padding:2px 6px;border-radius:6px;color:${x.past?'#64748b':'#92400e'}">📅 ${x.examDate} ${x.examStart||''}${x.room?' · '+esc(x.room):''}${x.past?' (Đã qua)':''}</span>`:''}${x.fmt?` <span class="tag">· ${esc(x.fmt)}</span>`:''}</span><button data-prdel="${idx}" title="${T('Bỏ môn này','Remove subject')}">✕</button></div>`}).join('')}
  <h3 style="margin-top:14px">🏡 ${T('2. Khung sinh hoạt cá nhân & Trau dồi kiến thức ngoài (như thời gian biểu thực thụ)','2. Daily Personal Routine & Self-Growth')}</h3>
  <div class="row">
    <label style="display:flex;align-items:center;gap:6px;margin:0;cursor:pointer"><input type="checkbox" id="pLife" style="width:auto" ${PCFG.life?'checked':''}> <b>${T('Thêm nhịp sinh hoạt cá nhân chuẩn','Include daily personal routine')}</b> <span class="tag">(${T('thức dậy, ăn sáng/trưa/tối, ngủ trưa, giải lao, thể dục/tắm, tự kiểm tra bài tối, đi ngủ','wake, meals, nap, breaks, exercise, nightly review, sleep')})</span></label>
  </div>
  <div class="row" style="margin-top:6px">
    <div><label>${T('Giờ thức dậy','Wake-up time')}</label><input type="time" id="pWake" value="${PCFG.wake}"></div>
    <div><label>${T('Giờ đi ngủ','Bedtime')}</label><input type="time" id="pSleep" value="${PCFG.sleep}"></div>
    <div><label>${T('Tổng giờ học chính / tuần','Main study hours / week')}</label><input type="number" id="pBudget" value="${PCFG.budget}" min="2" max="60"></div>
    <div><label>${T('Thời lượng 1 ca học (giờ)','Study block (h)')}</label><input type="number" id="pSess" value="${PCFG.sess}" step="0.5" min="0.5" max="4"></div>
  </div>
  <div style="margin-top:8px">
    <label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="pGrow" style="width:auto" ${PCFG.grow?'checked':''}> <b>🌱 ${T('Đan xen hoạt động trau dồi kiến thức ở ngoài mỗi ngày (1h/ngày)','Add daily external knowledge & self-growth (1h/day)')}</b></label>
    <input id="pGrowTxt" value="${esc(PCFG.growText)}" placeholder="${T('Nhập các chủ đề cách nhau dấu phẩy: Ngoại ngữ, Đọc sách, Kỹ năng mềm, Code dự án cá nhân…','Comma-separated topics: Language, Reading, Soft skills…')}" style="margin-top:4px">
  </div>
  <div class="row" style="margin-top:8px"><button data-a="replan">🔄 ${T('Sắp xếp lại thời gian biểu','Re-optimize schedule')}</button></div>
  <div style="margin-top:12px;border-top:1px solid #e2e8f0;padding-top:10px">
    <h3 style="margin:0 0 6px">📅 ${T('3. Thời gian biểu toàn diện đề xuất','3. Complete Proposed Timetable')} (${studyCnt} ${T('ca học chính','study')}${examCnt?` · ${examCnt} ${T('lịch thi','exams')}`:''}${growCnt?` · ${growCnt} ${T('buổi trau dồi ngoài','self-growth')}`:''}${lifeCnt?` · ${T('đầy đủ khung sinh hoạt T2–CN','full daily routine Mon–Sun')}`:''})</h3>
    <div style="max-height:340px;overflow:auto;border:1px solid #e2e8f0;border-radius:8px"><table><tr><th>${T('Ngày / Giờ','Date / Time')}</th><th class="l">${T('Hoạt động & Nội dung chi tiết','Activity & Details')}</th><th></th></tr>${lifeSample.map(rowHtml).join('')}${nonLife.map(rowHtml).join('')}</table></div>
    <div class="row" style="margin-top:10px"><button class="primary" data-a="autosched">✅ ${T('Cập nhật toàn bộ Thời gian biểu này lên Lịch','Apply Complete Timetable to Calendar')}</button></div>
  </div></div>`}
function applyPlan(){
  if(!PLAN.length)buildPlanPreview();
  const mode=$('#mMode')?.value||'append';
  if(mode==='replace'){S.events=[];S.oneoffs=[];S.done={}}
  else if(PLAN.some(p=>p.kind==='life')){S.events=S.events.filter(e=>!e.isLife)}
  let studyPlaced=0,examPlaced=0,growPlaced=0,lifePlaced=0;
  const exDates=PLAN.filter(p=>p.date).map(p=>p.date).sort();
  if(exDates.length){
    S.settings.goalDate=exDates[exDates.length-1];
    S.settings.startDate=iso(new Date());
    if($('#mDate'))$('#mDate').value=S.settings.goalDate;
  }
  PLAN.forEach(p=>{
    const s=ensureSub(p.name,p.group,p.color);
    if(p.kind==='life'){
      S.events.push({id:uid(),day:p.day,start:p.start,end:p.end,sid:s.id,note:p.note,isLife:1});lifePlaced++;
    }else if(p.kind==='weekly'||p.kind==='grow_w'){
      const dup=S.events.some(e=>e.day===p.day&&e.start===p.start&&e.sid===s.id);
      if(!dup){S.events.push({id:uid(),day:p.day,start:p.start,end:p.end,sid:s.id,note:p.note});p.kind==='grow_w'?growPlaced++:studyPlaced++}
    }else{
      const dup=S.oneoffs.some(e=>e.date===p.date&&e.start===p.start&&e.sid===s.id);
      if(!dup){S.oneoffs.push({id:uid(),date:p.date,start:p.start,end:p.end,sid:s.id,note:p.note});p.kind==='exam'?examPlaced++:p.kind==='grow'?growPlaced++:studyPlaced++}
    }
  });
  return{studyPlaced,examPlaced,growPlaced,lifePlaced,hasDated:exDates.length>0,firstDate:exDates[0]||null};
}
function ensureSub(name,group,color){let s=S.subjects.find(s=>s.name.toLowerCase()===name.toLowerCase());if(!s){s={id:uid(),name,group:group||'Học tập',color:color||PAL[S.subjects.length%PAL.length]};S.subjects.push(s)}else{if(group)s.group=group;if(color)s.color=color}return s}
const DAILY_BASICS=[
  ['Thức dậy & Vệ sinh cá nhân','Nghỉ ngơi','#f8fafc'],
  ['Ăn sáng','Nghỉ ngơi','#dcfce7'],
  ['Đi học / Đi làm','Công việc','#93c5fd'],
  ['Tự học / Ôn bài','Học tập','#fed7aa'],
  ['Ngoại ngữ / Đọc sách','Phát triển bản thân','#fde047'],
  ['Ăn trưa','Nghỉ ngơi','#dcfce7'],
  ['Ngủ trưa','Nghỉ ngơi','#e2e8f0'],
  ['Giải lao / Ăn nhẹ','Nghỉ ngơi','#dcfce7'],
  ['Tập thể dục / Chạy bộ','Nghỉ ngơi','#86efac'],
  ['Tắm & Thư giãn','Nghỉ ngơi','#e2e8f0'],
  ['Ăn tối','Nghỉ ngơi','#dcfce7'],
  ['Việc nhà / Cá nhân','Nghỉ ngơi','#cbd5e1'],
  ['Tổng kết & Soạn đồ ngày mai','Phát triển bản thân','#e9d5ff'],
  ['Đi ngủ','Nghỉ ngơi','#cbd5e1']
];
let editSibIds=[];
function evModal(id,date,newDay,newDate){
  let e=id?(S.events.find(x=>x.id===id)||S.oneoffs.find(x=>x.id===id)):null;
  const rec=e?!!S.events.find(x=>x.id===id):(newDate?false:true);
  const defDay=newDay??dow(newDate?pd(newDate):(date?pd(date):new Date()));
  e=e||{start:'08:00',end:'09:00',sid:'',note:'',day:defDay,date:newDate||date||iso(new Date())};
  const curName=e.sid?sb(e.sid).name:'';
  const matchedBasic=DAILY_BASICS.find(b=>b[0].toLowerCase()===curName.toLowerCase());
  let selDays=[e.day??defDay];
  editSibIds=id?[id]:[];
  if(id&&rec){
    const sibs=S.events.filter(x=>x.sid===e.sid&&x.start===e.start&&x.end===e.end&&(x.note||'')===(e.note||''));
    selDays=[...new Set(sibs.map(x=>x.day))].sort((a,b)=>a-b);
    editSibIds=sibs.map(x=>x.id);
  }
  const key=date+'|'+id;
  openM(`<h3 style="margin-top:0">${id?T('Sửa mục','Edit'):T('Thêm mục','Add')}</h3>
  <div class="row">
    <div style="flex:1.4;min-width:200px">
      <label>${T('Tên môn / Công việc (tự điền tùy ý)','Subject / Activity name (type freely)')}</label>
      <input id="eName" value="${esc(curName)}" placeholder="${T('Nhập tên môn học hoặc công việc…','Enter subject or task name…')}">
    </div>
    <div style="flex:1;min-width:180px">
      <label>${T('Hoặc chọn nhanh việc hàng ngày cơ bản','Or pick a basic daily activity')}</label>
      <select id="eBasicPick">
        <option value="">— ${T('Chọn công việc cơ bản','Pick basic daily task')} —</option>
        ${DAILY_BASICS.map(([nm])=>`<option value="${esc(nm)}" ${matchedBasic&&matchedBasic[0]===nm?'selected':''}>${esc(nm)}</option>`).join('')}
      </select>
    </div>
  </div>
  <div class="row">
    <div><label>${T('Loại lịch','Schedule type')}</label><select id="eType"><option value="w" ${rec?'selected':''}>🔁 ${T('Lặp hàng tuần (Cả tuần / chọn nhiều thứ)','Weekly repeat (Full week / multi-day)')}</option><option value="o" ${!rec?'selected':''}>📌 ${T('Một lần (theo ngày cụ thể)','One-off (specific date)')}</option></select></div>
    <div id="eDateWrap" style="${rec?'display:none':''}"><label>${T('Ngày (một lần)','Date')}</label><input type="date" id="eDate" value="${e.date||date||iso(new Date())}"></div>
  </div>
  <div id="eDaysWrap" style="${rec?'':'display:none'};margin-top:6px">${dayPillsHtml(selDays,'e')}</div>
  <div class="row"><div><label>${T('Bắt đầu','Start')}</label><input type="time" id="eS" value="${e.start}"></div><div><label>${T('Kết thúc','End')}</label><input type="time" id="eE" value="${e.end}"></div></div>
  <label>${T('Ghi chú','Note')}</label><input id="eN" value="${esc(e.note)}">
  ${id&&date?`<label style="display:flex;align-items:center;gap:6px;margin-top:10px;cursor:pointer"><input type="checkbox" id="eDone" style="width:auto" ${S.done[key]?'checked':''}> ${T('Đã hoàn thành ngày','Done on')} ${date}</label>`:''}
  <div class="row" style="margin-top:12px"><button class="primary" data-a="evsave" data-id="${id||''}" data-date="${date||''}">${T('Lưu','Save')}</button>${id?`<button class="danger" data-a="evdel" data-id="${id}">${T('Xóa ngày này','Delete this')}</button>${editSibIds.length>1?`<button class="danger" data-a="evdelall">${T('Xóa tất cả các thứ ('+editSibIds.length+')','Delete all days ('+editSibIds.length+')')}</button>`:''}`:''}<button data-a="close">${T('Hủy','Cancel')}</button></div>`);
  if(!id)setTimeout(()=>$('#eName')?.focus());
}
function evSave(id,date){
  const prev=id?(S.events.find(x=>x.id===id)||S.oneoffs.find(x=>x.id===id)):null;
  const rawName=($('#eName')?.value||'').trim()||($('#eBasicPick')?.value||'').trim();
  if(!rawName){alert(T('Hãy nhập tên môn / công việc hoặc chọn ở ô bên cạnh','Please enter a name or pick a basic activity'));$('#eName')?.focus();return}
  const basicHit=DAILY_BASICS.find(b=>b[0].toLowerCase()===rawName.toLowerCase());
  const subObj=basicHit?ensureSub(basicHit[0],basicHit[1],basicHit[2]):ensureSub(rawName);
  const o={sid:subObj.id,start:$('#eS').value,end:$('#eE').value,note:$('#eN').value};
  if(prev?.isLife||(basicHit&&basicHit[1]==='Nghỉ ngơi'))o.isLife=1;
  if(tm(o.end)<=tm(o.start)){alert(T('Giờ kết thúc phải sau giờ bắt đầu','End must be after start'));return}
  const type=$('#eType').value,dt=$('#eDate').value;
  if(type==='w'){
    const days=getPickedDays('e');
    if(!days.length){alert(T('Hãy chọn ít nhất 1 thứ trong tuần (hoặc chọn Cả tuần)','Please select at least 1 weekday'));return}
    const rmSet=new Set(editSibIds.length?editSibIds:(id?[id]:[]));
    if(days.length===1){
      const gd=guard({...o,type:'w',day:days[0]},rmSet);if(!gd)return;
      o.start=gd.start;o.end=gd.end;
    }else{
      const busyDays=[];
      days.forEach(d=>{const c=conflicts({...o,type:'w',day:d},rmSet).filter(x=>!x.isLife);if(c.length)busyDays.push(`${DAYN[d]} (${c.map(x=>sb(x.sid).name).join(', ')})`)});
      if(busyDays.length&&!confirm(T(`Khung giờ ${o.start}–${o.end} đang trùng với môn khác ở: ${busyDays.join('; ')}.\nBạn vẫn muốn lưu lặp cho tất cả các ngày đã chọn chứ?`,`Time ${o.start}–${o.end} overlaps on: ${busyDays.join('; ')}.\nSave across all selected days anyway?`)))return;
    }
    const prevByDay={};
    S.events.filter(x=>rmSet.has(x.id)).forEach(x=>{prevByDay[x.day]=x.id});
    S.events=S.events.filter(x=>!rmSet.has(x.id));
    if(id)S.oneoffs=S.oneoffs.filter(x=>x.id!==id);
    let keptMainId=null;
    days.forEach(d=>{
      const eid=prevByDay[d]||(d===prev?.day&&id?id:uid());
      if(d===(date?dow(pd(date)):prev?.day))keptMainId=eid;
      S.events.push({...o,id:eid,day:d});
    });
    Object.keys(prevByDay).forEach(d=>{if(!days.includes(+d))clearDone(prevByDay[d])});
    if(date&&$('#eDone')&&(keptMainId||id)){const k=date+'|'+(keptMainId||id);if($('#eDone').checked)S.done[k]=1;else delete S.done[k]}
    save();closeM();render();
    if(days.length>1)infoToast('✅ '+T('Đã lưu lịch lặp lại','Saved recurring schedule'),`${sb(o.sid).name}: ${days.length===7?T('Cả tuần (T2–CN)','Full week (Mon–Sun)'):days.map(d=>DAYN[d]).join(', ')} (${o.start}–${o.end})`);
    return;
  }
  const nid=id||uid();
  const gd=guard({...o,type:'o',date:dt},id);if(!gd)return;o.start=gd.start;o.end=gd.end;
  if(id){const rmSet=new Set(editSibIds.length?editSibIds:[id]);S.events=S.events.filter(x=>!rmSet.has(x.id));S.oneoffs=S.oneoffs.filter(x=>x.id!==id)}
  S.oneoffs.push({...o,id:nid,date:dt});
  if(id&&date&&$('#eDone')){const k=date+'|'+id;if($('#eDone').checked)S.done[k]=1;else delete S.done[k]}
  save();closeM();render()}

function logoModal(){
  const curL=S.settings.logo||'logo.png';
  openM(`<h3 style="margin-top:0">🖼️ ${T('Đổi ảnh đại diện góc trái','Change corner avatar')}</h3>
  <div style="display:flex;align-items:center;gap:14px;margin:10px 0"><img id="lPrev" src="${esc(curL)}" style="width:64px;height:64px;border-radius:14px;object-fit:cover;border:1px solid #cbd5e1"><div style="flex:1"><label style="margin-top:0">${T('Chọn ảnh từ máy / điện thoại','Choose image from device')}</label><input type="file" id="lFile" accept="image/*"><div class="tag" style="margin-top:4px">${T('Hoặc dán ảnh (Ctrl+V) trực tiếp, hoặc nhập link ảnh bên dưới.','Or paste image (Ctrl+V), or enter image URL below.')}</div></div></div>
  <label>${T('Link ảnh (tùy chọn)','Image URL (optional)')}</label><input id="lUrl" value="${curL.startsWith('data:')?'':(curL==='logo.png'?'':esc(curL))}" placeholder="https://...">
  <div class="row" style="margin-top:12px"><button class="primary" data-a="logosave">${T('Lưu ảnh','Save')}</button><button data-a="logoreset">${T('Ảnh mặc định','Reset default')}</button><button data-a="close">${T('Hủy','Cancel')}</button></div>`);
}
function resizeImgFile(file,cb){
  const rd=new FileReader();rd.onload=e=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas'),M=256;let w=im.width,h=im.height;if(w>M||h>M){if(w>h){h=Math.round(h*M/w);w=M}else{w=Math.round(w*M/h);h=M}}c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);cb(c.toDataURL('image/jpeg',0.88))};im.src=e.target.result};rd.readAsDataURL(file);
}
/* ---------- events ---------- */
document.addEventListener('click',ev=>{
  const t=ev.target,q=s=>t.closest(s);let el;
  if(t.closest('#logoBtn'))return logoModal();
  if(t.closest('#appTitle')){openM('<h3 style="margin-top:0">✎ '+T('Đổi tên ứng dụng','Rename app')+'</h3><input id="tName" value="'+esc(S.settings.title||'')+'" placeholder="'+T('Để trống = tên mặc định','Empty = default')+'"><div class="row" style="margin-top:12px"><button class="primary" data-a="titlesave">'+T('Lưu','Save')+'</button><button data-a="close">'+T('Hủy','Cancel')+'</button></div>');setTimeout(()=>$('#tName')?.focus());return}
  if(t.closest('.goal')||t.closest('#phase')||t.closest('#appTitle+.sub'))return goalModal();
  if(el=q('[data-skip]')){const[d,id]=el.dataset.skip.split('|');S.done[el.dataset.skip]=2;cancelEventNotifs(d,id);save();return render()}
  if(el=q('[data-a="toastdone"]')){const[d,id]=el.dataset.key.split('|');S.done[el.dataset.key]=1;cancelEventNotifs(d,id);save();el.closest('.toast').remove();return render()}
  if(el=q('[data-a="toastx"]')){const nk=el.closest('.toast')?.dataset.nk;if(nk)markNotified(nk);el.closest('.toast').remove();return}
  if(t.id==='btnPaste')return pasteModal();
  if(t.id==='btnLang'){lang=lang==='vi'?'en':'vi';save();return render()}
  if(t.id==='btnWide'){S.settings.wide=!S.settings.wide;save();return render()}
  if(el=q('[data-t]')){S.settings.tab=el.dataset.t;save();return render()}
  if(el=q('[data-ev]')){return evModal(el.dataset.ev,el.dataset.date)}
  if(el=q('[data-goday]')){cur=pd(el.dataset.goday);S.settings.tab='today';save();return render()}
  if(el=q('[data-yd]')){return yearSummary(el.dataset.yd)}
  if(el=q('[data-dchk]')){return}
  if(el=q('[data-hab]')){const[i,d]=el.dataset.hab.split('|');const h=S.habits.find(x=>x.id===i);h.log[d]?delete h.log[d]:h.log[d]=1;save();return render()}
  if(el=q('[data-hdel]')){S.habits=S.habits.filter(h=>h.id!==el.dataset.hdel);save();return render()}
  if(el=q('[data-prdel]')){const idx=+el.dataset.prdel;PR.splice(idx,1);[...PR].sort((a,b)=>a.p-b.p).forEach((x,i)=>x.p=i+1);buildPlanPreview();renderPrio();return}
  if(el=q('[data-pdel]')){PLAN.splice(+el.dataset.pdel,1);renderPrio();return}
  if(el=q('[data-cdel]')){const[i,id]=el.dataset.cdel.split('|');S.custom[i]=S.custom[i].filter(x=>x.id!==id);save();return render()}
  if(el=q('[data-cadd]')){const i=el.dataset.cadd,v=$('#cnew'+i).value.trim();if(v){S.custom[i].push({id:uid(),text:v,done:false});save();render()}return}
  if(el=q('[data-delsub]')){if(confirm(T('Xóa môn này và các lịch liên quan?','Delete subject and its events?'))){const id=el.dataset.delsub;S.subjects=S.subjects.filter(s=>s.id!==id);S.events=S.events.filter(e=>e.sid!==id);S.oneoffs=S.oneoffs.filter(e=>e.sid!==id);save();render()}return}
  if(el=q('[data-ttadd]')){const[d,st]=el.dataset.ttadd.split('|');evModal(null,null,+d);$('#eS').value=st;$('#eE').value=hm(Math.min(1410,tm(st)+60));return}
  if(q('.col')&&!q('.blk')&&S.settings.tab==='week'){const c=q('.col'),r=c.getBoundingClientRect(),min=Math.round(((ev.clientY-r.top)/.8+300)/30)*30;const day=+c.dataset.day;evModal(null,null,day);$('#eS').value=hm(min);$('#eE').value=hm(min+60);return}
  if(el=q('[data-a]')){const a=el.dataset.a;
    const m={dayprev:()=>cur=addD(cur,-1),daynext:()=>cur=addD(cur,1),daytoday:()=>cur=new Date(),wprev:()=>weekRef=addD(weekRef,-7),wnext:()=>weekRef=addD(weekRef,7),wtoday:()=>weekRef=new Date(),mprev:()=>monthRef=new Date(monthRef.getFullYear(),monthRef.getMonth()-1,1),mnext:()=>monthRef=new Date(monthRef.getFullYear(),monthRef.getMonth()+1,1),mtoday:()=>monthRef=new Date(),yprev:()=>monthRef=new Date(monthRef.getFullYear()-1,0,1),ynext:()=>monthRef=new Date(monthRef.getFullYear()+1,0,1)};
    if(m[a]){m[a]();return render()}
    if(a==='confirmyes'){const fn=confirmAct;confirmAct=null;if(fn)fn();return}
    if(a==='basicapply')return askBasicPreset(false);
    if(a==='basicmerge')return askBasicPreset(true);
    if(a==='basicimg')return downloadBasicPng();
    if(a==='addlife'){askApplyModal(T('Bổ sung khung sinh hoạt cá nhân?','Add daily personal routine?'),T('Bạn có muốn thêm khung sinh hoạt cá nhân chuẩn (thức dậy, ăn sáng/trưa/tối, ngủ trưa, giải lao, thể dục, tổng kết tối, đi ngủ) vào Thời gian biểu không?','Add daily routine blocks (wake, meals, nap, breaks, exercise, nightly review, sleep) to your timetable?'),'',()=>{S.events=S.events.filter(e=>!e.isLife);PCFG.life=true;buildLifeItems().forEach(p=>{const s=ensureSub(p.name,p.group,p.color);S.events.push({id:uid(),day:p.day,start:p.start,end:p.end,sid:s.id,note:p.note,isLife:1})});save();closeM();render();infoToast('✅ '+T('Đã bổ sung khung sinh hoạt','Routine added'),T('Đã thêm nhịp sinh hoạt cá nhân Thứ 2 – Chủ nhật.','Added Mon–Sun personal routine.'))});return}
    if(a==='rmlife'){askApplyModal(T('Ẩn khung sinh hoạt cá nhân?','Hide daily routine?'),T('Bạn có muốn gỡ các mục sinh hoạt cá nhân khỏi lịch không? (Các môn học và công việc của bạn vẫn giữ nguyên)','Remove daily routine blocks? (Your study subjects and tasks remain intact)'),'',()=>{S.events=S.events.filter(e=>!e.isLife);save();closeM();render();infoToast('🧹 '+T('Đã ẩn khung sinh hoạt','Routine removed'),T('Chỉ hiển thị các môn học & công việc chính.','Showing main study & work items only.'))});return}
    if(a==='analyze')return analyze();
    if(a==='replan'){buildPlanPreview();renderPrio();return}
    if(a==='autosched'){if(!PR.length)analyze();
      const mMode=$('#mMode')?.value||'append',mTxt=($('#mText')?.value||'').trim();
      const studyCnt=PLAN.filter(x=>x.kind==='study'||x.kind==='weekly').length,examCnt=PLAN.filter(x=>x.kind==='exam').length,growCnt=PLAN.filter(x=>x.kind==='grow'||x.kind==='grow_w').length,lifeCnt=PLAN.filter(x=>x.kind==='life').length;
      if(!$('#askAutoBox')){
        const host=$('[data-a="autosched"]')?.parentElement;
        if(host){
          const div=document.createElement('div');div.id='askAutoBox';div.className='alert';div.style.cssText='margin-top:8px;width:100%;background:#eff6ff;border-color:#93c5fd';
          div.innerHTML=`<b>❓ ${T('Bạn có chắc chắn muốn áp dụng Thời gian biểu đề xuất này lên Lịch không?','Do you want to apply this proposed timetable to your Calendar?')}</b>
            <div class="tag" style="margin-top:4px;color:#334155">${mMode==='replace'?T('⚠️ Chế độ: Ghi đè lịch cũ','⚠️ Mode: Overwrite old schedule'):T('➕ Chế độ: Thêm nối tiếp vào lịch hiện tại','➕ Mode: Append to current schedule')} · ${studyCnt} ${T('ca học chính','study')}${examCnt?` + ${examCnt} ${T('lịch thi','exams')}`:''}${growCnt?` + ${growCnt} ${T('trau dồi ngoài','self-growth')}`:''}${lifeCnt?` + ${T('khung sinh hoạt T2–CN','daily routine')}`:''}</div>
            <div class="row" style="margin-top:8px;justify-content:flex-end"><button data-a="autono">✖ ${T('Không áp dụng','No, cancel')}</button><button class="primary" data-a="autoyes">✔ ${T('Có, áp dụng ngay','Yes, apply now')}</button></div>`;
          host.after(div);div.scrollIntoView({behavior:'smooth',block:'nearest'});
          return;
        }
      }
      return}
    if(a==='autono'){const b=$('#askAutoBox');if(b)b.remove();return}
    if(a==='autoyes'){
      const txt=($('#mText')?.value||'').trim(),mode=$('#mMode')?.value||'append';
      if(txt&&txt.includes('|'))parseText(txt,mode);
      const r=applyPlan();S.settings.tab='print';weekRef=r.firstDate?pd(r.firstDate):new Date();cur=new Date();save();closeM();render();
      infoToast('✅ '+T('Đã áp dụng Thời gian biểu lên Lịch','Timetable Applied'),`${r.studyPlaced} ${T('ca học','study')}${r.examPlaced?` + ${r.examPlaced} ${T('lịch thi','exams')}`:''}${r.growPlaced?` + ${r.growPlaced} ${T('trau dồi ngoài','self-growth')}`:''}${r.lifePlaced?` + ${T('khung sinh hoạt','routine')}`:''}`);
      return}
    if(a==='goalsave'){const s=S.settings;if(!$('#gName').value.trim()||!$('#gDate').value)return alert(T('Nhập tên và ngày đích','Name and date required'));s.goalName=$('#gName').value.trim();s.goalDate=$('#gDate').value;s.startDate=$('#gStart').value||s.startDate;s.phase=$('#gPhase').value;save();closeM();return render()}
    if(a==='titlesave'){S.settings.title=$('#tName').value.trim();save();closeM();return render()}
    if(a==='logosave'){const u=$('#lUrl')?.value.trim(),pv=$('#lPrev')?.dataset.data;S.settings.logo=pv||(u||'logo.png');save();closeM();return render()}
    if(a==='logoreset'){delete S.settings.logo;save();closeM();return render()}
    if(a==='close')return closeM();
    if(a==='addev')return evModal(null,null,null,el.dataset.date);
    if(a==='evsave')return evSave(el.dataset.id||null,el.dataset.date||null);
    if(a==='testnotif'){
      if(isNative()){(async()=>{try{const LN=Capacitor.Plugins.LocalNotifications;await initNativeNotif();let p=await LN.checkPermissions();if(p.display!=='granted')p=await LN.requestPermissions();if(p.display!=='granted')return alert(T('Hãy cấp quyền Thông báo cho ứng dụng trong Cài đặt điện thoại.','Please allow Notifications in phone Settings.'));await LN.schedule({notifications:[{id:999991,title:'📅 '+(S.settings.title||T('Kế hoạch Học tập','Study Planner')),body:T('Thông báo hoạt động chuẩn! Các lịch đã qua sẽ không bao giờ báo lại.','Notifications work! Past events will never re-notify.'),schedule:{at:new Date(Date.now()+1500),allowWhileIdle:true},channelId:'planner_alerts',smallIcon:'ic_stat_notify',iconColor:'#2563EB',autoCancel:true}]});alert(T('Đã gửi! Thông báo sẽ hiện trên thanh trạng thái sau ~1 giây.','Sent! Check your notification bar in ~1 second.'))}catch(e){alert('Error: '+e.message)}})();return}
      if(window.Notification){Notification.requestPermission().then(p=>{if(p==='granted')new Notification('📅 '+(S.settings.title||'Kế hoạch Học tập'),{body:T('Thông báo trình duyệt đã bật thành công!','Browser notifications enabled!')});else alert(T('Trình duyệt chưa cấp quyền thông báo.','Notification permission not granted.'))});return}
      return alert(T('Thiết bị không hỗ trợ API thông báo.','Notifications not supported.'));
    }
    if(a==='gooverdue'){S.settings.tab='assist';save();return render()}
    if(a==='addtask')return taskModal();
    if(a==='tasksave')return taskSave();
    if(a==='evdel'){const id=el.dataset.id;clearDone(id);S.events=S.events.filter(x=>x.id!==id);S.oneoffs=S.oneoffs.filter(x=>x.id!==id);save();closeM();return render()}
    if(a==='evdelall'){const rm=new Set(editSibIds);editSibIds.forEach(clearDone);S.events=S.events.filter(x=>!rm.has(x.id));save();closeM();return render()}
    if(a==='habadd'){const v=$('#habNew').value.trim();if(v){S.habits.push({id:uid(),name:v,log:{}});save();render()}return}
    if(a==='apply'){const s=S.settings;s.goalName=$('#mGoal').value;s.goalDate=$('#mDate').value||s.goalDate;s.startDate=$('#mStart').value||s.startDate;s.phase=$('#mPhase').value;if($('#mT2'))s.tabNames[2]=$('#mT2').value||s.tabNames[2];
      const txt=$('#mText').value,r=txt.trim()?parseText(txt,$('#mMode').value):{s:0,e:0,o:0,bad:[]};save();render();
      $('#mMsg').innerHTML=`✅ ${T('Đã cập nhật','Updated')}: +${r.s} ${T('môn','subjects')}, +${r.e} ${T('lịch tuần','weekly')}, +${r.o} ${T('sự kiện','one-off')}.${r.bad.length?`<br>⚠️ ${T('Không nhận diện','Unparsed')}: ${r.bad.map(esc).join('; ')}`:''}`;return}
    if(a==='expjson'){const b=new Blob([JSON.stringify(S,null,1)],{type:'application/json'}),u=URL.createObjectURL(b),l=document.createElement('a');l.href=u;l.download='planner-backup.json';l.click();return}
    if(a==='impjson'){const i=document.createElement('input');i.type='file';i.accept='.json';i.onchange=()=>i.files[0].text().then(x=>{try{const d=JSON.parse(x);if(!d.subjects||!d.settings)throw 0;S=d;save();closeM();render()}catch(e){alert(T('File không hợp lệ','Invalid file'))}});i.click();return}
    if(a==='reset'){if(confirm(T('Khôi phục dữ liệu mẫu? Dữ liệu hiện tại sẽ mất.','Reset to sample data?'))){S=sample();S.settings.lang=lang;save();closeM();render()}return}
  }
  if(t.id==='modal')closeM();
});
document.addEventListener('change',ev=>{const t=ev.target;
  if(t.id==='eBasicPick'){if(t.value&&$('#eName')){$('#eName').value=t.value;$('#eName').focus()}return}
  if(t.id==='eType'){const w=t.value==='w';if($('#eDaysWrap'))$('#eDaysWrap').style.display=w?'':'none';if($('#eDateWrap'))$('#eDateWrap').style.display=w?'none':'';return}
  if(t.id==='tType'){const w=t.value==='w';if($('#tDaysWrap'))$('#tDaysWrap').style.display=w?'':'none';if($('#tDateWrap'))$('#tDateWrap').style.display=w?'none':'';return}
  if(t.dataset.dayquick){
    const p=t.dataset.dayquick,v=t.value;
    const map={all:[0,1,2,3,4,5,6],wd:[0,1,2,3,4],we:[5,6],'024':[0,2,4],'135':[1,3,5]};
    if(map[v])setPickedDays(p,map[v]);
    else if(/^[0-6]$/.test(v))setPickedDays(p,[+v]);
    return;
  }
  if(t.dataset.dpill){
    t.closest('.dpill')?.classList.toggle('on',t.checked);
    const p=t.dataset.dpill,days=getPickedDays(p),sel=$('#'+p+'Quick');
    if(sel){
      const k=days.join(',');
      sel.value=k==='0,1,2,3,4,5,6'?'all':k==='0,1,2,3,4'?'wd':k==='5,6'?'we':k==='0,2,4'?'024':k==='1,3,5'?'135':days.length===1?String(days[0]):'custom';
      if(sel.value===''||!sel.value){if(![...sel.options].some(o=>o.value==='custom'))sel.add(new Option('✨ '+T('Tùy chọn các thứ bên dưới','Custom days below'),'custom'));sel.value='custom'}
    }
    return;
  }
  if(t.id==='basicOpt'){basicSel=t.value;render();return}
  if(t.dataset.prio!==undefined){const i=+t.dataset.prio,np=+t.value,old=PR[i].p,o=PR.find(x=>x.p===np);if(o)o.p=old;PR[i].p=np;buildPlanPreview();renderPrio()}
  if(['pBudget','pSess','mMode','pLife','pGrow','pWake','pSleep','pGrowTxt'].includes(t.id)){if(PR.length){buildPlanPreview();renderPrio()}}
  if(t.dataset.color){sb(t.dataset.color).color=t.value;save();render()}
  if(t.dataset.ncfg){S.settings.notif={...defaultNotifCfg(),...(S.settings.notif||{}),[t.dataset.ncfg]:t.checked};if(t.dataset.ncfg==='on'&&t.checked&&!isNative()&&window.Notification&&Notification.permission==='default')Notification.requestPermission();save();render();return}
  if(t.dataset.dchk){const[id,d]=t.dataset.dchk.split('|'),k=d+'|'+id;if(t.checked&&d>iso(new Date())&&!confirm(T('Task này chưa đến ngày. Vẫn đánh dấu hoàn thành?','Future task. Mark done anyway?'))){t.checked=false;return}if(t.checked){S.done[k]=1;cancelEventNotifs(d,id)}else delete S.done[k];save();render()}
  if(t.dataset.cchk){const[i,id]=t.dataset.cchk.split('|');const x=S.custom[i].find(x=>x.id===id);x.done=t.checked;save();render()}
  if(t.id==='habFocus'){S.habitFocus=t.value;save()}});
document.addEventListener('input',ev=>{if(ev.target.id==='dnote'){S.notes[iso(new Date())]=ev.target.value;save()}});
document.addEventListener('mouseover',ev=>{const el=ev.target.closest('[data-yd]');if(el&&el.dataset.yd!==hoverYear){hoverYear=el.dataset.yd;yearSummary(hoverYear)}});
let dragSid=null;
document.addEventListener('dragstart',ev=>{const c=ev.target.closest('[data-sid]');if(c){dragSid=c.dataset.sid;ev.dataTransfer.setData('text/plain',dragSid)}});
document.addEventListener('dragover',ev=>{if(ev.target.closest('.col'))ev.preventDefault()});
document.addEventListener('drop',ev=>{const c=ev.target.closest('.col');if(!c||!dragSid)return;ev.preventDefault();const r=c.getBoundingClientRect(),min=Math.round(((ev.clientY-r.top)/.8+300)/30)*30;
  const g=guard({type:'w',day:+c.dataset.day,start:hm(min),end:hm(min+60)});if(!g){dragSid=null;return}
  S.events.push({id:uid(),day:g.day,start:g.start,end:g.end,sid:dragSid,note:''});dragSid=null;save();render()});
function loadTess(){return window.Tesseract?Promise.resolve():new Promise((ok,no)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';s.onload=ok;s.onerror=()=>no(new Error('offline'));document.head.appendChild(s)})}
async function ocr(file){const m=$('#ocrMsg');if(!m)return;
  try{m.textContent='⏳ '+T('Đang tải bộ đọc ảnh…','Loading OCR…');await loadTess();
    const r=await Tesseract.recognize(file,'vie+eng',{logger:x=>{if(x.status==='recognizing text')m.textContent='🔍 '+T('Đang đọc ảnh','Reading')+' '+Math.round(x.progress*100)+'%'}});
    const txt=r.data.text.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).join('\n');const ta=$('#mText');ta.value=(ta.value?ta.value+'\n':'')+txt;
    m.textContent='✅ '+T('Đã đọc xong. Hãy sửa lại theo cú pháp (T2 | 07:30-10:30 | Môn | Ghi chú) rồi bấm Cập nhật.','Done. Edit into the syntax, then Update.')}
  catch(e){m.textContent='⚠️ '+T('Không đọc được ảnh (cần Internet để tải OCR).','OCR failed (needs Internet).')}}
document.addEventListener('paste',ev=>{if($('#modal').classList.contains('hidden'))return;const it=[...(ev.clipboardData?.items||[])].find(i=>i.type.startsWith('image/'));if(it){ev.preventDefault();const f=it.getAsFile();if($('#lPrev')){resizeImgFile(f,d=>{$('#lPrev').src=d;$('#lPrev').dataset.data=d});return}ocr(f)}});
document.addEventListener('change',ev=>{if(ev.target.id==='mImg'&&ev.target.files[0])ocr(ev.target.files[0]);if(ev.target.id==='lFile'&&ev.target.files[0])resizeImgFile(ev.target.files[0],d=>{if($('#lPrev')){$('#lPrev').src=d;$('#lPrev').dataset.data=d}})});
document.addEventListener('input',ev=>{if(ev.target.id==='lUrl'&&$('#lPrev')){delete $('#lPrev').dataset.data;$('#lPrev').src=ev.target.value.trim()||'logo.png'}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeM()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden){sealPastNotifications();renderTaskbar()}});
load();initNativeNotif();render();checkReminders();schedNative();
setInterval(checkReminders,20000);
setInterval(()=>{if($('#modal').classList.contains('hidden'))renderTaskbar()},30000);
setInterval(()=>{if(['today','assist'].includes(S.settings.tab)&&$('#modal').classList.contains('hidden')&&!document.activeElement.matches('input,textarea,select'))render()},60000);
if(['today'].includes(S.settings.tab))setTimeout(()=>scrollTo(0,0));
})();

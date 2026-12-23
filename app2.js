function toCSV(){
  const rows=[CSV_COLS.join(",")];
  state.reservations.forEach(r=>{
    const tt=computeTotals(r);
    rows.push([r.id,r.guest,r.spot,r.checkin,r.checkout,nights(r.checkin,r.checkout),r.adults,r.children,r.vehicle,r.plate,r.phone,r.email,r.country,
      itemsSummary(r),tt.subtotal.toFixed(2),tt.vat.toFixed(2),tt.total.toFixed(2),
      Number(r.paid||0).toFixed(2),(tt.total-Number(r.paid||0)).toFixed(2),r.method,status(r),r.notes,r.createdAt].map(csvEsc).join(","));
  });
  return rows.join("\n");
}
function download(name,content,type){
  const blob=new Blob([content],{type:type||"text/plain"});
  const a=document.createElement("a"); a.href=URL.createObjectURL(blob); a.download=name; a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
}
function shoppingCSV(){
  const rows=["item,qty,note,done,createdAt"];
  state.shopping.forEach(i=>rows.push([i.item,i.qty,i.note,i.done?"yes":"no",i.createdAt].map(csvEsc).join(",")));
  return rows.join("\n");
}
function utilitiesCSV(){
  const rows=["type,date,reading,used,note"];
  ["water","electricity"].forEach(type=>{
    let prev=null;
    utilRows(type).forEach(u=>{ const rd=Number(u.reading)||0; const used=prev===null?"":Math.max(0,rd-prev); prev=rd;
      rows.push([type,u.date,rd,used,u.note].map(csvEsc).join(",")); });
  });
  return rows.join("\n");
}
function exportCSV(){ download("reservations.csv", toCSV(), "text/csv"); toast(t("saved")); }
function exportJSON(){ download("camplog-backup-"+todayISO()+".json", JSON.stringify(state,null,2), "application/json"); toast(t("saved")); }

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg,err){ const el=document.getElementById("toast"); el.textContent=msg; el.className="toast show"+(err?" err":""); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.className="toast",2600); }

/* ---------- Language ---------- */
// Language belongs to this device, so one person's choice does not switch everybody.
function setLang(l){ LANG=l; try{ localStorage.setItem('camplog_lang',l); }catch(e){} applyLang(); if(sbUser&&dataLoaded) render(); }
function applyLang(){
  document.documentElement.lang = LANG;
  ["langEn","lLangEn"].forEach(idv=>{ const el=document.getElementById(idv); if(el) el.classList.toggle("active",LANG==="en"); });
  ["langSr","lLangSr"].forEach(idv=>{ const el=document.getElementById(idv); if(el) el.classList.toggle("active",LANG==="sr"); });
  document.querySelectorAll("[data-i18n]").forEach(el=>{ el.textContent=t(el.getAttribute("data-i18n")); });
  // login screen (static elements)
  const be=document.getElementById("loginBtn"); if(be&&!be.disabled) be.textContent=t("sign_in");
  const em=document.getElementById("login_email"); if(em) em.placeholder=t("login_email_ph");
  const pw=document.getElementById("login_pass"); if(pw) pw.placeholder=t("login_pass_ph");
  updateSyncStatus(); updateMobileTitle();
}

/* ---------- Navigation ---------- */
document.getElementById("nav").addEventListener("click",e=>{
  const b=e.target.closest("button[data-view]"); if(!b) return;
  currentView=b.dataset.view; toggleMenu(false);
  document.querySelectorAll("#nav button").forEach(x=>x.classList.toggle("active",x===b));
  updateMobileTitle(); if(dataLoaded){ render(); document.getElementById("main").scrollTop=0; scheduleReload(); }
});
function toggleMenu(open){ const on=document.getElementById("appRoot").classList.toggle("menu-open",open); document.getElementById("menuBtn").setAttribute("aria-expanded",on); }
function updateMobileTitle(){ const el=document.getElementById("mobileTitle"); if(el) el.textContent=t("nav_"+currentView); }

/* ============================================================
   RENDER VIEWS
   ============================================================ */
function render(){
  const m=document.getElementById("main");
  if(currentView==="dashboard") m.innerHTML=viewDashboard();
  else if(currentView==="map") m.innerHTML=viewMap();
  else if(currentView==="reservations") m.innerHTML=viewReservations();
  else if(currentView==="calendar") m.innerHTML=viewCalendar();
  else if(currentView==="timeline") m.innerHTML=viewTimeline();
  else if(currentView==="shopping") m.innerHTML=viewShopping();
  else if(currentView==="utilities") m.innerHTML=viewUtilities();
  else if(currentView==="settings") m.innerHTML=viewSettings();
  if(currentView==="reservations") wireReservations();
  if(currentView==="map") wireMap();
  if(currentView==="shopping") wireShopping();
  if(currentView==="utilities") wireUtilities();
  if(currentView==="settings") wireSettings();
}

/* ---------- Dashboard ---------- */
function occupiedOn(dateISO){ return state.reservations.filter(r=> parseISO(r.checkin)<=parseISO(dateISO) && parseISO(r.checkout)>parseISO(dateISO)); }
function viewDashboard(){
  const today=todayISO();
  const occ=occupiedOn(today);
  const free=pitchCount() - occ.length;
  const arrivals=state.reservations.filter(r=>r.checkin===today);
  const departures=state.reservations.filter(r=>r.checkout===today);
  const guestsTonight=occ.reduce((s,r)=>s+guestsOf(r),0);
  // revenue this month (by check-in month)
  const now=new Date(); const ym=now.getFullYear()+"-"+String(now.getMonth()+1).padStart(2,"0");
  const revMonth=state.reservations.filter(r=>r.checkin.startsWith(ym)).reduce((s,r)=>s+Number(r.paid||0),0);
  const outstanding=state.reservations.reduce((s,r)=>s+Math.max(0,computeTotals(r).total-Number(r.paid||0)),0);
  // upcoming 7 days
  const in7=iso(addDays(new Date(),7));
  const upcoming=state.reservations.filter(r=>r.checkin>=today && r.checkin<=in7).sort((a,b)=>a.checkin.localeCompare(b.checkin));

  // occupancy next 30 days bars
  let bars="";
  for(let i=0;i<30;i++){ const d=iso(addDays(new Date(),i)); const n=occupiedOn(d).length; const pct=Math.round(n/pitchCount()*100);
    const day=parseISO(d); const wd=day.getDay()===0||day.getDay()===6;
    bars+=`<div title="${fmtDate(d)}: ${n}/${pitchCount()}" style="flex:1;min-width:0;display:flex;flex-direction:column;justify-content:flex-end;align-items:center;gap:3px">
      <div style="width:100%;background:var(--panel2);border-radius:3px;height:90px;display:flex;align-items:flex-end">
        <div style="width:100%;background:${pct>=90?'var(--danger)':pct>=60?'var(--warn)':'var(--accent)'};height:${Math.max(3,pct)}%;border-radius:3px"></div>
      </div>
      <div class="bar-day" style="font-size:9px;color:${wd?'var(--accent2)':'var(--muted)'}">${day.getDate()}</div></div>`;
  }

  return `
  <div class="topbar"><h1>${t("dash_title")} <span style="color:var(--muted);font-size:15px;font-weight:400">— ${esc(state.settings.campName)}</span></h1>
    <div class="toolbar"><button class="btn primary" onclick="openNew()">${t("new_res")}</button></div></div>
  <div class="cards">
    <div class="card"><div class="label">${t("occ_today")}</div><div class="value">${occ.length}/${pitchCount()}</div><div class="sub">${free} ${t("free_today")}</div></div>
    <div class="card"><div class="label">${t("guests_tonight")}</div><div class="value">${guestsTonight}</div></div>
    <div class="card"><div class="label">${t("arrivals_today")}</div><div class="value">${arrivals.length}</div></div>
    <div class="card"><div class="label">${t("departures_today")}</div><div class="value">${departures.length}</div></div>
    <div class="card"><div class="label">${t("revenue_month")}</div><div class="value">${money(revMonth)}</div></div>
    <div class="card"><div class="label">${t("outstanding")}</div><div class="value" style="color:${outstanding>0?'var(--warn)':'inherit'}">${money(outstanding)}</div></div>
  </div>

  <div class="panel">
    <h2>${t("occupancy_30")}</h2>
    <div class="bars" style="display:flex;gap:min(3px,.5vw);align-items:flex-end;overflow:hidden">${bars}</div>
  </div>

  <div class="grid2">
    <div class="panel">
      <h2>${t("upcoming")}</h2>
      ${upcoming.length?`<div class="table-scroll"><table><tbody>${upcoming.map(r=>`<tr onclick="openEdit('${r.id}')" style="cursor:pointer">
        <td><strong>${esc(r.guest)}</strong></td><td><span class="pill spot">${t("spot_label")} ${r.spot}</span></td>
        <td>${fmtDate(r.checkin)}</td><td>${guestsOf(r)} ${t("guests_label")}</td><td>${pill(r)}</td></tr>`).join("")}</tbody></table></div>`
        :`<div class="empty">${t("no_upcoming")}</div>`}
    </div>
    <div class="panel">
      <h2>${t("todays_departures")}</h2>
      ${departures.length?`<div class="table-scroll"><table><tbody>${departures.map(r=>`<tr onclick="openEdit('${r.id}')" style="cursor:pointer">
        <td><strong>${esc(r.guest)}</strong></td><td><span class="pill spot">${t("spot_label")} ${r.spot}</span></td>
        <td>${money(computeTotals(r).total-Number(r.paid||0))}</td><td>${pill(r)}</td></tr>`).join("")}</tbody></table></div>`
        :`<div class="empty">${t("no_departures")}</div>`}
    </div>
  </div>`;
}
function pill(r){ const s=status(r); return `<span class="pill ${s}">${t("st_"+s)}</span>`; }
function esc(s){ return (s==null?"":String(s)).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c])); }

/* ---------- Reservations ---------- */
function filteredReservations(){
  const today=todayISO();
  let list=state.reservations.slice();
  if(resFilter.text){ const q=resFilter.text.toLowerCase();
    list=list.filter(r=>[r.guest,r.phone,r.plate,r.email,r.country].some(v=>(v||"").toLowerCase().includes(q))); }
  if(resFilter.status!=="all") list=list.filter(r=>status(r)===resFilter.status);
  if(resFilter.range==="current") list=list.filter(r=>r.checkin<=today && r.checkout>today);
  else if(resFilter.range==="upcoming") list=list.filter(r=>r.checkin>today);
  else if(resFilter.range==="past") list=list.filter(r=>r.checkout<=today);
  const k=resSort.key,d=resSort.dir;
  list.sort((a,b)=>{ let va,vb;
    if(k==="spot"){va=String(a.spot);vb=String(b.spot);} else if(k==="nights"){va=nights(a.checkin,a.checkout);vb=nights(b.checkin,b.checkout);}
    else if(k==="total"){va=+a.total;vb=+b.total;} else if(k==="guests"){va=guestsOf(a);vb=guestsOf(b);}
    else {va=a[k]||"";vb=b[k]||"";}
    return (va>vb?1:va<vb?-1:0)*d; });
  return list;
}
function viewReservations(){
  const list=filteredReservations();
  return `
  <div class="topbar"><h1>${t("res_title")}</h1>
    <div class="toolbar">
      <button class="btn" onclick="exportCSV()">⬇ ${t("export_csv")}</button>
      <button class="btn primary" onclick="openNew()">${t("new_res")}</button>
    </div></div>
  <div class="panel">
    <div class="filters">
      <input type="text" id="searchInput" placeholder="${t("search_ph")}" value="${esc(resFilter.text)}">
      <select id="rangeSel">
        <option value="all" ${resFilter.range==="all"?"selected":""}>${t("filter_all")} (${t("nav_reservations")})</option>
        <option value="current" ${resFilter.range==="current"?"selected":""}>${t("filter_current")}</option>
        <option value="upcoming" ${resFilter.range==="upcoming"?"selected":""}>${t("filter_upcoming")}</option>
        <option value="past" ${resFilter.range==="past"?"selected":""}>${t("filter_past")}</option>
      </select>
      <select id="statusSel">
        <option value="all" ${resFilter.status==="all"?"selected":""}>${t("filter_all")}</option>
        <option value="paid" ${resFilter.status==="paid"?"selected":""}>${t("st_paid")}</option>
        <option value="partial" ${resFilter.status==="partial"?"selected":""}>${t("st_partial")}</option>
        <option value="unpaid" ${resFilter.status==="unpaid"?"selected":""}>${t("st_unpaid")}</option>
      </select>
    </div>
    ${list.length?`<div class="table-scroll"><table>
      <thead><tr>
        <th data-sort="guest">${t("th_guest")}</th><th data-sort="spot">${t("th_spot")}</th>
        <th data-sort="checkin">${t("th_checkin")}</th><th data-sort="checkout">${t("th_checkout")}</th>
        <th data-sort="nights">${t("th_nights")}</th><th data-sort="guests">${t("th_guests")}</th>
        <th data-sort="total">${t("th_total")}</th><th data-sort="status">${t("th_status")}</th><th></th>
      </tr></thead>
      <tbody>${list.map(r=>`<tr>
        <td><strong>${esc(r.guest)}</strong>${r.phone?`<div style="color:var(--muted);font-size:11px">${esc(r.phone)}</div>`:""}</td>
        <td><span class="pill spot">${r.spot}</span></td>
        <td>${fmtDate(r.checkin)}</td><td>${fmtDate(r.checkout)}</td>
        <td>${nights(r.checkin,r.checkout)}</td><td>${guestsOf(r)}</td>
        <td>${money(computeTotals(r).total)}<div style="color:var(--muted);font-size:11px">${money(r.paid)} ${LANG==="sr"?"upl.":"paid"}</div></td>
        <td>${pill(r)}</td>
        <td><div class="row-actions"><button class="btn sm" onclick="openEdit('${r.id}')">${t("edit")}</button></div></td>
      </tr>`).join("")}</tbody></table></div>`
    :`<div class="empty">${t("no_res")}</div>`}
  </div>`;
}
function wireReservations(){
  const s=document.getElementById("searchInput");
  if(s){ s.oninput=()=>{ resFilter.text=s.value; const list=filteredReservations(); render(); document.getElementById("searchInput").focus(); document.getElementById("searchInput").setSelectionRange(s.value.length,s.value.length); }; }
  const rg=document.getElementById("rangeSel"); if(rg) rg.onchange=()=>{ resFilter.range=rg.value; render(); };
  const st=document.getElementById("statusSel"); if(st) st.onchange=()=>{ resFilter.status=st.value; render(); };
  document.querySelectorAll("th[data-sort]").forEach(th=>th.onclick=()=>{ const k=th.dataset.sort; if(resSort.key===k) resSort.dir*=-1; else {resSort.key=k;resSort.dir=1;} render(); });
}

/* ---------- Calendar (month) ---------- */
function viewCalendar(){
  const y=calCursor.getFullYear(), m=calCursor.getMonth();
  const first=new Date(y,m,1); const startDow=(first.getDay()+6)%7; // Mon=0
  const daysInMonth=new Date(y,m+1,0).getDate();
  const monthName=calCursor.toLocaleDateString(LANG==="sr"?"sr-RS":"en-GB",{month:"long",year:"numeric"});
  const dows=(LANG==="sr"?["Pon","Uto","Sre","Čet","Pet","Sub","Ned"]:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]);
  let cells="";
  // leading blanks
  const prevDays=new Date(y,m,0).getDate();
  for(let i=0;i<startDow;i++){ const dnum=prevDays-startDow+i+1; cells+=`<div class="cal-day other"><div class="num">${dnum}</div></div>`; }
  for(let d=1;d<=daysInMonth;d++){
    const dISO=iso(new Date(y,m,d));
    const evs=state.reservations.filter(r=>r.checkin<=dISO && r.checkout>dISO);
    const full=evs.length>=pitchCount();
    const isToday=dISO===todayISO();
    let evHtml=evs.slice(0,3).map(r=>`<div class="cal-ev ${status(r)==='unpaid'?'full':''}" onclick="openEdit('${r.id}')" title="${esc(r.guest)} (${t('spot_label')} ${r.spot})">${r.spot}· ${esc(r.guest)}</div>`).join("");
    if(evs.length>3) evHtml+=`<div class="cnt">+${evs.length-3}…</div>`;
    cells+=`<div class="cal-day ${isToday?'today':''}"><div class="num"><span>${d}</span><span class="cnt ${full?'':''}" style="color:${full?'var(--danger)':'var(--muted)'}">${evs.length}/${pitchCount()}</span></div>${evHtml}</div>`;
  }
  return `
  <div class="topbar"><h1>${t("cal_title")}</h1>
    <div class="toolbar"><button class="btn primary" onclick="openNew()">${t("new_res")}</button></div></div>
  <div class="panel">
    <div class="cal-head">
      <div class="cal-nav">
        <button class="btn" onclick="calMove(-1)">‹</button>
        <div class="cal-month">${monthName}</div>
        <button class="btn" onclick="calMove(1)">›</button>
      </div>
      <button class="btn" onclick="calToday()">${t("today")}</button>
    </div>
    <div class="calendar">
      ${dows.map(d=>`<div class="cal-dow">${d}</div>`).join("")}
      ${cells}
    </div>
  </div>`;
}
function calMove(n){ calCursor.setMonth(calCursor.getMonth()+n); render(); }
function calToday(){ calCursor=new Date(); calCursor.setDate(1); render(); }

/* ---------- Timeline (spots x days) ---------- */
function viewTimeline(){
  const y=tlCursor.getFullYear(), m=tlCursor.getMonth();
  const daysInMonth=new Date(y,m+1,0).getDate();
  const monthName=tlCursor.toLocaleDateString(LANG==="sr"?"sr-RS":"en-GB",{month:"long",year:"numeric"});
  let header=`<th class="spot-col">${t("spot_label")}</th>`;
  for(let d=1;d<=daysInMonth;d++){ const date=new Date(y,m,d); const wd=date.getDay()===0||date.getDay()===6; const isT=iso(date)===todayISO();
    header+=`<th class="day ${wd?'weekend':''} ${isT?'today':''}">${d}</th>`; }
  let rows="";
  pitchList().forEach(sp=>{
    let row=`<td class="spot-col">${sp}</td>`;
    const resForSpot=state.reservations.filter(r=>String(r.spot)===String(sp));
    for(let d=1;d<=daysInMonth;d++){
      const dISO=iso(new Date(y,m,d));
      const date=new Date(y,m,d); const wd=date.getDay()===0||date.getDay()===6;
      // a block starts on its check-in day (if within month) — render spanning block
      const starting=resForSpot.find(r=>r.checkin===dISO);
      let inner="";
      if(starting){
        const n=nights(starting.checkin,starting.checkout);
        const remaining=daysInMonth-d+1;
        const span=Math.min(n,remaining);
        inner=`<div class="tl-block ${status(starting)}" style="right:-${(span-1)*100}%;width:calc(${span*100}% + ${span-1}px)" onclick="openEdit('${starting.id}')" title="${esc(starting.guest)} — ${fmtDate(starting.checkin)}→${fmtDate(starting.checkout)}">${esc(starting.guest)}</div>`;
      } else {
        // continuation from previous month
        const cont=resForSpot.find(r=>r.checkin<dISO && r.checkout>dISO && d===1);
        if(cont){ const remToCheckout=nights(dISO,cont.checkout); const span=Math.min(remToCheckout,daysInMonth);
          inner=`<div class="tl-block ${status(cont)}" style="right:-${(span-1)*100}%;width:calc(${span*100}% + ${span-1}px)" onclick="openEdit('${cont.id}')" title="${esc(cont.guest)}">${esc(cont.guest)}</div>`; }
      }
      row+=`<td class="cell ${wd?'weekend':''}">${inner}</td>`;
    }
    rows+=`<tr>${row}</tr>`;
  });
  return `
  <div class="topbar"><h1>${t("tl_title")}</h1>
    <div class="toolbar"><button class="btn primary" onclick="openNew()">${t("new_res")}</button></div></div>
  <div class="panel">
    <div class="cal-head">
      <div class="cal-nav">
        <button class="btn" onclick="tlMove(-1)">‹</button>
        <div class="cal-month">${monthName}</div>
        <button class="btn" onclick="tlMove(1)">›</button>
      </div>
      <button class="btn" onclick="tlToday()">${t("today")}</button>
    </div>
    <div class="timeline-wrap">
      <table class="timeline"><thead><tr>${header}</tr></thead><tbody>${rows}</tbody></table>
    </div>
    <div class="legend">
      <span><i style="background:var(--accent)"></i>${t("legend_paid")}</span>
      <span><i style="background:var(--warn)"></i>${t("legend_partial")}</span>
      <span><i style="background:var(--danger)"></i>${t("legend_unpaid")}</span>
    </div>
  </div>`;
}
function tlMove(n){ tlCursor.setMonth(tlCursor.getMonth()+n); render(); }
function tlToday(){ tlCursor=new Date(); tlCursor.setDate(1); render(); }

/* ============================================================
   CAMPSITE MAP (bird's-eye)
   ============================================================ */
let mapDate = todayISO();
function resOnPitchDate(pitch,dISO){ return state.reservations.find(r=>String(r.spot)===String(pitch) && r.checkin<=dISO && r.checkout>dISO); }
function viewMap(){
  const d=mapDate;
  const occ=state.reservations.filter(r=>r.checkin<=d && r.checkout>d).length;
  const rowsHtml=PITCH_LAYOUT.map((rowArr,ri)=>{
    const stagger = (ri===1||ri===2) ? "stagger" : "";
    const cells=rowArr.map(p=>{
      const r=resOnPitchDate(p,d);
      let cls="pitch "+(r?("occupied "+status(r)):"free");
      if(r&&r.checkin===d) cls+=" arr";
      if(r){ /* departure shown on checkout day even though spot is free that night */ }
      const dep=state.reservations.find(x=>String(x.spot)===String(p)&&x.checkout===d);
      if(!r&&dep) cls="pitch free dep";
      const guest=r?`<div class="pguest">${esc(r.guest)}</div>`:(dep?`<div class="pguest">↩ ${esc(dep.guest)}</div>`:"");
      return `<div class="${cls}" onclick="openPitch('${p}')" title="${p}${r?' — '+esc(r.guest):''}"><div class="plabel">${p}</div>${guest}</div>`;
    }).join("");
    return `<div class="map-row ${stagger}">${cells}</div>`;
  }).join("");
  return `
  <div class="topbar"><h1>${t("map_title")}</h1>
    <div class="toolbar"><button class="btn primary" onclick="openNew()">${t("new_res")}</button></div></div>
  <div class="panel">
    <div class="map-toolbar">
      <button class="btn sm" onclick="mapShift(-1)">‹ ${t("prev_day")}</button>
      <input type="date" id="map_date" value="${d}">
      <button class="btn sm" onclick="mapShift(1)">${t("next_day")} ›</button>
      <button class="btn sm" onclick="mapToday()">${t("today")}</button>
      <span style="color:var(--muted);font-size:13px;margin-left:auto">${fmtDate(d)} — <strong>${occ}/${pitchCount()}</strong> ${t("occupied_lbl")}</span>
    </div>
    <div class="map-field">${rowsHtml}</div>
    <div class="map-legend">
      <span><i style="background:#2f9e6e"></i>${t("free_today")}</span>
      <span><i style="background:#c76b3a"></i>${t("occupied_lbl")}</span>
      <span><i style="background:#c9902f"></i>${t("st_partial")}</span>
      <span><i style="background:#c0392b"></i>${t("st_unpaid")}</span>
      <span><i style="background:#2f9e6e;outline:2px solid #7fe0aa"></i>${t("arrival_lbl")}</span>
      <span><i style="background:#2f9e6e;outline:2px dashed #f0c577"></i>${t("departure_lbl")}</span>
    </div>
    <p style="color:var(--muted);font-size:12px;margin-top:12px">${t("map_hint")}</p>
  </div>`;
}
function wireMap(){ const el=document.getElementById("map_date"); if(el) el.onchange=()=>{ mapDate=el.value||todayISO(); render(); }; }
function mapShift(n){ mapDate=iso(addDays(parseISO(mapDate),n)); render(); }
function mapToday(){ mapDate=todayISO(); render(); }
function openPitch(pitch){
  const d=mapDate; const r=resOnPitchDate(pitch,d);
  if(r){ openEdit(r.id); return; }
  openNew();
  document.getElementById("f_spot").value=pitch;
  document.getElementById("f_checkin").value=d;
  document.getElementById("f_checkout").value=iso(addDays(parseISO(d),1));
  renderItems();
}

/* ============================================================
   SHOPPING LIST
   ============================================================ */
function viewShopping(){
  const items=state.shopping.slice().sort((a,b)=>(a.done?1:0)-(b.done?1:0) || (b.createdAt||"").localeCompare(a.createdAt||""));
  const pending=items.filter(i=>!i.done).length;
  return `
  <div class="topbar"><h1>${t("shop_title")}</h1></div>
  <div class="panel">
    <div class="shop-add">
      <input class="big" data-draft id="shop_item" placeholder="${t("shop_item_ph")}">
      <input data-draft id="shop_qty" style="width:120px" placeholder="${t("shop_qty_ph")}">
      <input data-draft id="shop_note" style="width:180px" placeholder="${t("shop_note_ph")}">
      <button class="btn primary" onclick="addShoppingItem()">${t("shop_add")}</button>
    </div>
    <div style="color:var(--muted);font-size:13px;margin-bottom:8px">${pending} ${t("shop_pending")}
      ${items.some(i=>i.done)?`· <a href="#" onclick="clearDoneShopping();return false">${t("shop_clear_done")}</a>`:""}</div>
    ${items.length?items.map(i=>`<div class="shop-item ${i.done?'done':''}">
      <input type="checkbox" ${i.done?"checked":""} onchange="toggleShopping('${i.id}')">
      <div class="txt"><div class="n">${esc(i.item)}</div>${i.note?`<div class="meta">${esc(i.note)}</div>`:""}</div>
      ${i.qty?`<span class="shop-qty">${esc(i.qty)}</span>`:""}
      <button class="it-rm" onclick="delShopping('${i.id}')">✕</button>
    </div>`).join(""):`<div class="empty">${t("shop_empty")}</div>`}
  </div>`;
}
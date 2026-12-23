function wireShopping(){ const el=document.getElementById("shop_item"); if(el){ if(window.innerWidth>820&&!document.getElementById("resModal").classList.contains("show")) el.focus(); el.onkeydown=e=>{ if(e.key==="Enter") addShoppingItem(); }; } }
async function addShoppingItem(){
  const item=document.getElementById("shop_item").value.trim(); if(!item) return;
  const row={ item, qty:document.getElementById("shop_qty").value.trim(), note:document.getElementById("shop_note").value.trim(), done:false };
  const {data,error}=await sb.from('shopping_items').insert(row).select().single();
  if(error){ toast(error.message,true); return; }
  state.shopping.unshift(normRes(data)); render();
}
async function toggleShopping(id){ const i=state.shopping.find(x=>x.id===id); if(!i) return; const done=!i.done;
  const {error}=await sb.from('shopping_items').update({done}).eq('id',id); if(error){ toast(error.message,true); return; } i.done=done; render(); }
async function delShopping(id){ const {error}=await sb.from('shopping_items').delete().eq('id',id); if(error){ toast(error.message,true); return; } state.shopping=state.shopping.filter(x=>x.id!==id); render(); }
async function clearDoneShopping(){ const {error}=await sb.from('shopping_items').delete().eq('done',true); if(error){ toast(error.message,true); return; } state.shopping=state.shopping.filter(x=>!x.done); render(); }

/* ============================================================
   WATER & ELECTRICITY
   ============================================================ */
function utilRows(type){ return state.utilities.filter(u=>u.type===type).slice().sort((a,b)=>a.date.localeCompare(b.date)); }
function utilTable(type,unit,price){
  const rows=utilRows(type);
  let totalUse=0, totalCost=0, prev=null, body="";
  rows.forEach(u=>{
    const reading=Number(u.reading)||0;
    const delta = prev===null ? null : Math.max(0, reading-prev);
    if(delta!==null){ totalUse+=delta; totalCost+=delta*(price||0); }
    prev=reading;
    body=`<tr>
      <td>${fmtDate(u.date)}</td>
      <td style="text-align:right">${reading.toLocaleString()} ${unit}</td>
      <td style="text-align:right;color:var(--accent2)">${delta===null?"—":("+"+delta.toLocaleString()+" "+unit)}</td>
      <td style="text-align:right">${delta===null||!price?"—":money(delta*price)}</td>
      <td>${esc(u.note||"")}</td>
      <td><button class="it-rm" onclick="delUtility('${u.id}')">✕</button></td>
    </tr>`+body; // newest on top
  });
  return {html:body, totalUse, totalCost, count:rows.length};
}
function viewUtilities(){
  const w=utilTable("water","m³",state.settings.waterPrice);
  const e=utilTable("electricity","kWh",state.settings.elecPrice);
  const block=(type,title,unit,tbl)=>`
    <div class="panel">
      <h2>${title}</h2>
      <div class="util-add">
        <input type="date" id="${type}_date" value="${todayISO()}">
        <input class="val" type="number" step="0.001" data-draft id="${type}_reading" placeholder="${t("util_reading_ph")} (${unit})">
        <input data-draft id="${type}_note" placeholder="${t("shop_note_ph")}" style="flex:1;min-width:120px">
        <button class="btn primary" onclick="addUtility('${type}')">${t("shop_add")}</button>
      </div>
      ${tbl.count?`<div class="table-scroll"><table><thead><tr>
        <th>${t("util_date")}</th><th style="text-align:right">${t("util_reading")}</th>
        <th style="text-align:right">${t("util_used")}</th><th style="text-align:right">${t("util_cost")}</th>
        <th>${t("f_notes")}</th><th></th></tr></thead><tbody>${tbl.html}</tbody></table></div>
        <div class="balance-box" style="margin-top:12px"><span>${t("util_total_used")}</span><strong>${tbl.totalUse.toLocaleString()} ${unit}${tbl.totalCost?" · "+money(tbl.totalCost):""}</strong></div>`
        :`<div class="empty">${t("util_empty")}</div>`}
    </div>`;
  return `
  <div class="topbar"><h1>${t("util_title")}</h1></div>
  <p style="color:var(--muted);font-size:13px;margin-top:-8px">${t("util_hint")}</p>
  <div class="util-grid">
    ${block("water", "💧 "+t("util_water"), "m³", w)}
    ${block("electricity", "⚡ "+t("util_elec"), "kWh", e)}
  </div>`;
}
function wireUtilities(){}
async function addUtility(type){
  const date=document.getElementById(type+"_date").value||todayISO();
  const reading=document.getElementById(type+"_reading").value;
  if(reading===""||isNaN(Number(reading))) { toast(t("util_need_value"),true); return; }
  const row={ type, date, reading:Number(reading), note:document.getElementById(type+"_note").value.trim() };
  const {data,error}=await sb.from('utility_readings').insert(row).select().single();
  if(error){ toast(error.message,true); return; }
  state.utilities.push(normRes(data)); render();
}
async function delUtility(id){ const {error}=await sb.from('utility_readings').delete().eq('id',id); if(error){ toast(error.message,true); return; } state.utilities=state.utilities.filter(x=>x.id!==id); render(); }

/* ---------- Settings ---------- */
function viewSettings(){
  const totalRes=state.reservations.length;
  const totalGuests=state.reservations.reduce((s,r)=>s+guestsOf(r),0);
  const totalRev=state.reservations.reduce((s,r)=>s+Number(r.paid||0),0);
  return `
  <div class="topbar"><h1>${t("set_title")}</h1></div>
  <div class="settings-grid">
    <div class="panel">
      <h2>${t("set_general")}</h2>
      <div class="field"><label>${t("set_campname")}</label><input type="text" id="set_campName" value="${esc(state.settings.campName)}"></div>
      <div class="grid2">
        <div class="field"><label>${t("set_pitches")}</label><input type="text" value="${pitchCount()} (a1–d4)" disabled></div>
        <div class="field"><label>${t("set_currency")}</label><input type="text" id="set_currency" value="${esc(state.settings.currency)}"></div>
      </div>
      <div class="grid2">
        <div class="field"><label>${t("set_vat_enabled")}</label>
          <select id="set_vatEnabled">
            <option value="1" ${state.settings.vatEnabled?"selected":""}>${LANG==="sr"?"Da — dodaj PDV":"Yes — add VAT"}</option>
            <option value="0" ${!state.settings.vatEnabled?"selected":""}>${LANG==="sr"?"Ne":"No"}</option>
          </select></div>
        <div class="field"><label>${t("set_vat_rate")}</label><input type="number" id="set_vatRate" min="0" step="0.1" value="${state.settings.vatRate}"></div>
      </div>
      <div class="grid2">
        <div class="field"><label>${t("set_water_price")}</label><input type="number" id="set_waterPrice" min="0" step="0.001" value="${state.settings.waterPrice||0}"></div>
        <div class="field"><label>${t("set_elec_price")}</label><input type="number" id="set_elecPrice" min="0" step="0.001" value="${state.settings.elecPrice||0}"></div>
      </div>
      <button class="btn primary" id="saveSettingsBtn" style="margin-top:10px">${t("set_save")}</button>
    </div>

    <div class="panel" style="grid-column:1/-1">
      <div class="section-title"><h2 style="margin:0">${t("set_pricelist")}</h2>
        <button class="btn sm" onclick="addPriceRow()">${t("pl_add")}</button></div>
      <p style="color:var(--muted);font-size:12px;margin-top:0">${t("pl_desc")}</p>
      <div class="table-scroll"><table class="pl-table"><thead><tr>
        <th>${t("pl_name")}</th><th style="width:110px">${t("pl_price")}</th><th style="width:140px">${t("pl_per")}</th><th style="width:90px">${t("pl_vat")}</th><th style="width:40px"></th>
      </tr></thead><tbody id="plBody">${priceListRows()}</tbody></table></div>
      <button class="btn primary" onclick="savePriceList()" style="margin-top:12px">${t("pl_save")}</button>
    </div>

    <div class="panel">
      <h2>${t("set_account")}</h2>
      <div class="kv"><span>${t("acc_signed_in")}</span><strong>${esc(sbUser?sbUser.email:"—")}</strong></div>
      <div class="kv"><span>${t("acc_storage")}</span><strong>Supabase (online)</strong></div>
      <p style="color:var(--muted);font-size:12px">${t("acc_desc")}</p>
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:6px">
        <button class="btn" onclick="exportJSON()">${t("btn_export_json")}</button>
        <button class="btn" onclick="exportCSV()">${t("btn_export_csv")}</button>
        <button class="btn" onclick="doLogout()">${t("logout")}</button>
      </div>
    </div>

    <div class="panel">
      <h2>${t("set_stats")}</h2>
      <div class="kv"><span>${t("stat_total_res")}</span><strong>${totalRes}</strong></div>
      <div class="kv"><span>${t("stat_total_guests")}</span><strong>${totalGuests}</strong></div>
      <div class="kv"><span>${t("stat_total_rev")}</span><strong>${money(totalRev)}</strong></div>
    </div>

    <div class="panel" style="border-color:var(--danger)">
      <h2 style="color:var(--danger)">${t("danger_zone")}</h2>
      <button class="btn danger" onclick="clearAll()">${t("btn_clear")}</button>
    </div>
  </div>`;
}
function wireSettings(){
  const b=document.getElementById("saveSettingsBtn");
  if(b) b.onclick=()=>{
    state.settings.campName=document.getElementById("set_campName").value||"My Camp";
    state.settings.currency=document.getElementById("set_currency").value||"€";
    state.settings.vatEnabled=document.getElementById("set_vatEnabled").value==="1";
    state.settings.vatRate=parseFloat(document.getElementById("set_vatRate").value)||0;
    state.settings.waterPrice=parseFloat(document.getElementById("set_waterPrice").value)||0;
    state.settings.elecPrice=parseFloat(document.getElementById("set_elecPrice").value)||0;
    collectPriceList(); saveSettingsAndTell(); render();
  };
}
/* ----- price list editor ----- */
function priceListRows(){
  return state.settings.priceList.map((p,i)=>`<tr>
    <td><input value="${esc(p.name)}" data-pl="${i}" data-k="name"></td>
    <td><input type="number" step="0.01" min="0" value="${p.price}" data-pl="${i}" data-k="price"></td>
    <td><select data-pl="${i}" data-k="per"><option value="night" ${p.per==="night"?"selected":""}>${t("per_night")}</option><option value="stay" ${p.per==="stay"?"selected":""}>${t("per_stay")}</option></select></td>
    <td><select data-pl="${i}" data-k="vat"><option value="1" ${p.vat?"selected":""}>${LANG==="sr"?"Da":"Yes"}</option><option value="0" ${!p.vat?"selected":""}>${LANG==="sr"?"Ne":"No"}</option></select></td>
    <td><button type="button" class="it-rm" onclick="delPriceRow(${i})">✕</button></td>
  </tr>`).join("");
}
function collectPriceList(){
  document.querySelectorAll("#plBody [data-pl]").forEach(el=>{
    const i=+el.dataset.pl, k=el.dataset.k;
    if(k==="price") state.settings.priceList[i][k]=Number(el.value)||0;
    else if(k==="vat") state.settings.priceList[i][k]=el.value==="1";
    else state.settings.priceList[i][k]=el.value;
  });
}
function addPriceRow(){ collectPriceList(); state.settings.priceList.push({name:"",price:0,per:"night",vat:true}); document.getElementById("plBody").innerHTML=priceListRows(); }
function delPriceRow(i){ collectPriceList(); state.settings.priceList.splice(i,1); document.getElementById("plBody").innerHTML=priceListRows(); }
function savePriceList(){ collectPriceList(); state.settings.priceList=state.settings.priceList.filter(p=>p.name.trim()); saveSettingsAndTell(); render(); }
async function clearAll(){ if(!confirm(t("clear_warn"))) return;
  const {error}=await sb.from('reservations').delete().not('id','is',null);
  if(error){ toast(error.message,true); return; }
  state.reservations=[]; toast(t("cleared")); render(); }

/* ============================================================
   MODAL — add / edit reservation
   ============================================================ */
function fillSpotOptions(){
  const sel=document.getElementById("f_spot"); sel.innerHTML="";
  PITCH_LAYOUT.forEach((rowArr,ri)=>{
    const og=document.createElement("optgroup"); og.label=(t("row_label")||"Row")+" "+["A","B","C","D"][ri];
    rowArr.forEach(p=>{ const o=document.createElement("option"); o.value=p; o.textContent=p; og.appendChild(o); });
    sel.appendChild(og);
  });
}
function fillItemPicker(){
  const sel=document.getElementById("itemPicker"); sel.innerHTML="";
  state.settings.priceList.forEach((p,i)=>{
    const o=document.createElement("option"); o.value=i;
    o.textContent=p.name+" — "+money(p.price)+(p.per==="night"?"/"+ (LANG==="sr"?"noć":"night") :"");
    sel.appendChild(o);
  });
}
function openNew(){
  fillSpotOptions(); fillItemPicker();
  document.getElementById("resModalTitle").textContent=t("new_reservation");
  document.getElementById("deleteBtn").style.display="none";
  document.getElementById("formError").classList.remove("show");
  const f=id=>document.getElementById(id);
  f("f_id").value=""; f("f_guest").value=""; f("f_spot").value=pitchList()[0];
  f("f_checkin").value=todayISO(); f("f_checkout").value=iso(addDays(new Date(),1));
  f("f_adults").value=2; f("f_children").value=0; f("f_vehicle").value="camper_over8";
  f("f_phone").value=""; f("f_country").value=""; f("f_email").value=""; f("f_plate").value="";
  f("f_paid").value=0; f("f_method").value="cash"; f("f_notes").value="";
  modalItems=[];
  autoFillItems();   // pre-fill articles from the default guest details
  openModal();
}
function openEdit(id){
  const r=state.reservations.find(x=>x.id===id); if(!r) return;
  fillSpotOptions(); fillItemPicker();
  document.getElementById("resModalTitle").textContent=t("edit_reservation");
  document.getElementById("deleteBtn").style.display="inline-block";
  document.getElementById("formError").classList.remove("show");
  const f=id=>document.getElementById(id);
  f("f_id").value=r.id; f("f_guest").value=r.guest||""; f("f_spot").value=r.spot;
  f("f_checkin").value=r.checkin; f("f_checkout").value=r.checkout;
  f("f_adults").value=r.adults||0; f("f_children").value=r.children||0; f("f_vehicle").value=r.vehicle||"other";
  f("f_phone").value=r.phone||""; f("f_country").value=r.country||""; f("f_email").value=r.email||""; f("f_plate").value=r.plate||"";
  f("f_paid").value=r.paid||0; f("f_method").value=r.method||"cash"; f("f_notes").value=r.notes||"";
  modalItems = (r.items||[]).map(x=>Object.assign({},x));
  renderItems(); openModal();
}
function openModal(){ document.getElementById("resModal").classList.add("show"); }
function closeModal(){ document.getElementById("resModal").classList.remove("show"); }

/* ----- line items ----- */
function modalNights(){ const ci=document.getElementById("f_checkin").value, co=document.getElementById("f_checkout").value; return (ci&&co)?Math.max(0,nights(ci,co)):0; }
function renderItems(){
  const n=modalNights();
  document.getElementById("f_nights").value=n>0?n:"";
  const body=document.getElementById("itemsBody");
  if(!modalItems.length){ body.innerHTML=`<tr><td class="items-empty" colspan="6">${t("no_items")}</td></tr>`; }
  else {
    body.innerHTML=modalItems.map((it,i)=>{
      const mult=it.per==="night"?Math.max(1,n):1;
      const line=(Number(it.price)||0)*(Number(it.qty)||0)*mult;
      return `<tr>
        <td><input class="it-name" value="${esc(it.name)}" oninput="updateItem(${i},'name',this.value)"></td>
        <td><input class="it-num" type="number" step="0.01" min="0" value="${it.price}" oninput="updateItem(${i},'price',this.value)"></td>
        <td><input class="it-qty" type="number" min="0" value="${it.qty}" oninput="updateItem(${i},'qty',this.value)"></td>
        <td><select class="it-per" onchange="updateItem(${i},'per',this.value)">
          <option value="night" ${it.per==="night"?"selected":""}>${t("per_night")}${n>0?" ×"+n:""}</option>
          <option value="stay" ${it.per==="stay"?"selected":""}>${t("per_stay")}</option></select></td>
        <td class="it-line">${money(line)}</td>
        <td><button type="button" class="it-rm" title="${t("btn_delete")}" onclick="removeItem(${i})">✕</button></td>
      </tr>`;
    }).join("");
  }
  recalcTotals();
}
function updateItem(i,field,val){
  if(field==="name"){ modalItems[i].name=val; const m=state.settings.priceList.find(p=>p.name===val); if(m) modalItems[i].vat=m.vat; }
  else if(field==="per") modalItems[i].per=val;
  else modalItems[i][field]=Number(val)||0;
  // patch just this row's line total (avoid full re-render so input keeps focus)
  const n=modalNights(), it=modalItems[i], mult=it.per==="night"?Math.max(1,n):1;
  const line=(Number(it.price)||0)*(Number(it.qty)||0)*mult;
  const rows=document.querySelectorAll("#itemsBody tr");
  if(rows[i]){ const cell=rows[i].querySelector(".it-line"); if(cell) cell.textContent=money(line); }
  recalcTotals();
}
function removeItem(i){ modalItems.splice(i,1); renderItems(); }
function addPickedItem(){
  const idx=+document.getElementById("itemPicker").value;
  const p=state.settings.priceList[idx]; if(!p) return;
  modalItems.push({name:p.name, price:p.price, qty:1, per:p.per, vat:p.vat});
  renderItems();
}
function addItemByName(name, qty){
  const p=state.settings.priceList.find(x=>x.name===name); if(!p||qty<=0) return;
  modalItems.push({name:p.name, price:p.price, qty:qty, per:p.per, vat:p.vat});
}
function autoFillItems(){
  modalItems=[];
  const f=id=>document.getElementById(id);
  const vmap={camper_over8:"Camper over 8 meters", camper_upto8:"Camper up to 8 meters", campervan:"Campervan"};
  if(vmap[f("f_vehicle").value]) addItemByName(vmap[f("f_vehicle").value],1);
  addItemByName("Adult Person", +f("f_adults").value||0);
  addItemByName("Child (5–14 years)", +f("f_children").value||0);
  renderItems();
}
function recalcTotals(){
  const n=modalNights();
  let subtotal=0, vatable=0;
  modalItems.forEach(it=>{ const mult=it.per==="night"?Math.max(1,n):1; const line=(Number(it.price)||0)*(Number(it.qty)||0)*mult; subtotal+=line; if(it.vat) vatable+=line; });
  const vatOn=!!state.settings.vatEnabled, rate=Number(state.settings.vatRate)||0;
  const vat=r2(vatOn?vatable*rate/100:0);
  subtotal=r2(subtotal);
  const total=r2(subtotal+vat);
  document.getElementById("f_subtotal").textContent=money(subtotal);
  document.getElementById("f_vat").textContent=money(vat);
  document.getElementById("vatRateLbl").textContent=rate;
  document.getElementById("vatLine").style.display=vatOn?"flex":"none";
  document.getElementById("f_total_disp").textContent=money(total);
  const paid=Number(document.getElementById("f_paid").value||0);
  document.getElementById("f_balance").textContent=money(total-paid);
  return {subtotal,vat,total};
}
// recalc when dates or paid change (per-night items depend on nights)
document.addEventListener("input",e=>{ if(e.target&&(e.target.id==="f_checkin"||e.target.id==="f_checkout")) renderItems(); if(e.target&&e.target.id==="f_paid") recalcTotals(); });

async function saveReservation(){
  const f=id=>document.getElementById(id);
  const err=document.getElementById("formError");
  const guest=f("f_guest").value.trim(), spot=f("f_spot").value, ci=f("f_checkin").value, co=f("f_checkout").value;
  if(!guest||!spot||!ci||!co){ err.textContent=t("err_required"); err.classList.add("show"); return; }
  if(parseISO(co)<=parseISO(ci)){ err.textContent=t("err_dates"); err.classList.add("show"); return; }
  const id=f("f_id").value;
  // conflict check
  const conflict=state.reservations.some(r=>r.id!==id && String(r.spot)===String(spot) && overlaps(ci,co,r.checkin,r.checkout));
  if(conflict){ err.textContent=t("conflict"); err.classList.add("show"); return; }
  const items=modalItems.filter(it=>it.name && (Number(it.qty)||0)>0).map(it=>({name:it.name, price:Number(it.price)||0, qty:Number(it.qty)||0, per:it.per==="stay"?"stay":"night", vat:!!it.vat}));
  const tt=computeTotals({items, checkin:ci, checkout:co});
  const vals={
    guest, spot:String(spot), checkin:ci, checkout:co,
    adults:+f("f_adults").value||0, children:+f("f_children").value||0, vehicle:f("f_vehicle").value,
    phone:f("f_phone").value.trim(), country:f("f_country").value.trim(), email:f("f_email").value.trim(), plate:f("f_plate").value.trim(),
    items, subtotal:tt.subtotal, vat:tt.vat, total:tt.total,
    paid:+f("f_paid").value||0, method:f("f_method").value, notes:f("f_notes").value.trim()
  };
  const saveBtn=document.querySelector('#resModal .modal-foot .btn.primary'); if(saveBtn) saveBtn.disabled=true;
  const payload=resPayload(vals);
  if(id){
    const {data,error}=await sb.from('reservations').update(payload).eq('id',id).select().single();
    if(saveBtn) saveBtn.disabled=false;
    if(error){ err.textContent=dbErr(error); err.classList.add("show"); return; }
    const i=state.reservations.findIndex(r=>r.id===id); if(i>=0) state.reservations[i]=normRes(data);
  } else {
    const {data,error}=await sb.from('reservations').insert(payload).select().single();
    if(saveBtn) saveBtn.disabled=false;
    if(error){ err.textContent=dbErr(error); err.classList.add("show"); return; }
    state.reservations.push(normRes(data));
  }
  closeModal(); render(); toast(t("saved"));
}
async function deleteReservation(){
  const id=document.getElementById("f_id").value; if(!id) return;
  if(!confirm(t("confirm_delete"))) return;
  const {error}=await sb.from('reservations').delete().eq('id',id);
  if(error){ toast(error.message,true); return; }
  state.reservations=state.reservations.filter(r=>r.id!==id);
  closeModal(); render(); toast(t("deleted"));
}

/* close modal on overlay click / Esc */
document.getElementById("resModal").addEventListener("click",e=>{ if(e.target.id==="resModal") closeModal(); });
document.addEventListener("keydown",e=>{ if(e.key==="Escape") closeModal(); });

/* ---------- Boot ---------- */
async function init(){
  let saved=null; try{ saved=localStorage.getItem('camplog_lang'); }catch(e){}
  LANG=saved||(/^(sr|hr|bs|sh|cnr)\b/i.test(navigator.language||'')?'sr':'en');
  applyLang();
  const lf=document.getElementById('loginForm'); if(lf) lf.addEventListener('submit',doLogin);
  if(!window.supabase){
    const err=document.getElementById('loginErr'); err.textContent="Could not load the Supabase library — check your internet connection."; err.classList.add('show');
    showLogin(); return;
  }
  sb=supabase.createClient(SB_URL,SB_KEY);
  sb.auth.onAuthStateChange(ev=>{ if(ev==='SIGNED_OUT'&&sbUser) setTimeout(()=>{ if(sbUser) endSession(''); },0); });
  try{
    const {data:{session}}=await sb.auth.getSession();
    if(session){ sbUser=session.user; await enterApp(); return; }
  }catch(e){ console.warn(e); }
  showLogin();
}
init();


/* ============================================================
   CampLog — Campsite Reservation System
   Self-contained single-file app. No internet required.
   Data persists in the browser (localStorage) and optionally
   syncs to a DATA folder on disk (JSON + CSV).
   ============================================================ */

/* ---------- Translations ---------- */
const I18N = {
  en:{
    nav_dashboard:"Dashboard", nav_reservations:"Reservations", nav_calendar:"Calendar",
    nav_timeline:"Spot Timeline", nav_settings:"Settings & Backup",
    sync_local:"Saved on this computer", sync_folder:"Synced to DATA folder",
    new_reservation:"New Reservation", edit_reservation:"Edit Reservation",
    f_guest:"Guest name *", f_spot:"Spot number *", f_checkin:"Check-in *", f_checkout:"Check-out *",
    f_nights:"Nights", f_adults:"Adults", f_children:"Children", f_vehicle:"Accommodation",
    f_phone:"Phone", f_country:"Country", f_email:"Email", f_plate:"Vehicle plate",
    f_services:"Services paid for", f_total:"Total price", f_paid:"Amount paid",
    f_method:"Payment method", f_notes:"Notes", balance_due:"Balance due",
    v_tent:"Tent", v_caravan:"Caravan", v_camper:"Camper / RV", v_car:"Car", v_other:"Other",
    srv_electricity:"Electricity", srv_water:"Water hookup", srv_pets:"Pets",
    srv_breakfast:"Breakfast", srv_tourtax:"Tourist tax",
    pm_cash:"Cash", pm_card:"Card", pm_bank:"Bank transfer", pm_online:"Online",
    v_camper_over8:"Camper over 8m", v_camper_upto8:"Camper up to 8m", v_campervan:"Campervan",
    f_charges:"Charges / articles", btn_autofill:"Auto-add from details", btn_additem:"+ Add article",
    no_items:"No articles added yet. Use “Auto-add” or pick an article below.",
    per_night:"per night", per_stay:"one-time",
    t_subtotal:"Subtotal (net)", t_vat:"VAT", t_total:"Total",
    set_vat_enabled:"Add VAT to totals", set_vat_rate:"VAT rate (%)",
    set_pricelist:"Price list (articles)", pl_desc:"These articles appear when you create a reservation. “per night” is multiplied by the number of nights.",
    pl_add:"+ Add article", pl_name:"Article", pl_price:"Price", pl_per:"Charged", pl_vat:"VAT?", pl_save:"Save price list",
    nav_map:"Campsite Map", nav_shopping:"Shopping List", nav_utilities:"Water & Power",
    row_label:"Row", set_pitches:"Pitches", set_water_price:"Water price / m³", set_elec_price:"Electricity price / kWh",
    map_title:"Campsite Map", prev_day:"Prev", next_day:"Next", occupied_lbl:"occupied",
    arrival_lbl:"Arriving", departure_lbl:"Leaving",
    map_hint:"Click a free pitch to make a booking on the selected day, or an occupied pitch to open that reservation.",
    shop_title:"Shopping List", shop_item_ph:"What to buy (e.g. firewood, gas bottle)…",
    shop_qty_ph:"Qty (e.g. 2)", shop_note_ph:"Note (optional)", shop_add:"Add",
    shop_pending:"still to buy", shop_clear_done:"Clear bought items", shop_empty:"Nothing on the list yet.",
    util_title:"Water & Electricity", util_hint:"Enter your meter reading each time you check it. The app calculates how much was used and the cost.",
    util_water:"Water", util_elec:"Electricity", util_reading_ph:"Meter reading",
    util_date:"Date", util_reading:"Meter", util_used:"Used", util_cost:"Cost", util_total_used:"Total used",
    util_empty:"No readings yet.", util_need_value:"Enter a meter reading first.",
    sync_online:"Online — synced", logout:"Log out", sign_in:"Sign in", signing_in:"Signing in…",
    login_email_ph:"Email", login_pass_ph:"Password",
    set_account:"Account", acc_signed_in:"Signed in as", acc_storage:"Data storage",
    acc_desc:"Your data is stored online in Supabase and shared with everyone who logs in. Backups below download a copy to this device.",
    btn_delete:"Delete", btn_cancel:"Cancel", btn_save:"Save reservation",
    // dashboard
    dash_title:"Dashboard", occ_today:"Occupied tonight", free_today:"Free spots tonight",
    arrivals_today:"Arrivals today", departures_today:"Departures today",
    guests_tonight:"Guests tonight", revenue_month:"Revenue this month",
    outstanding:"Outstanding balance", upcoming:"Upcoming arrivals (7 days)",
    todays_departures:"Today's departures", new_res:"+ New reservation",
    no_upcoming:"No upcoming arrivals.", no_departures:"No departures today.",
    occupancy_30:"Occupancy — next 30 days",
    // reservations
    res_title:"Reservations", search_ph:"Search guest, phone, plate…",
    th_guest:"Guest", th_spot:"Spot", th_checkin:"Check-in", th_checkout:"Check-out",
    th_nights:"Nights", th_guests:"Guests", th_total:"Total", th_status:"Payment", th_actions:"",
    filter_all:"All statuses", filter_current:"Currently here", filter_upcoming:"Upcoming",
    filter_past:"Past", no_res:"No reservations yet. Click “New reservation” to add one.",
    edit:"Edit", st_paid:"Paid", st_partial:"Partial", st_unpaid:"Unpaid",
    export_csv:"Export CSV",
    // calendar
    cal_title:"Calendar", today:"Today",
    // timeline
    tl_title:"Spot Timeline", legend_paid:"Paid", legend_partial:"Partial", legend_unpaid:"Unpaid",
    // settings
    set_title:"Settings & Backup", set_general:"General settings",
    set_spots:"Number of spots", set_currency:"Currency symbol", set_price:"Default price / night",
    set_campname:"Camp name", set_save:"Save settings",
    set_data:"Data & Backup",
    folder_desc:"Connect a DATA folder to automatically save reservations.json and reservations.csv to disk. Works in Chrome and Edge.",
    btn_connect:"Connect DATA folder", btn_disconnect:"Disconnect folder",
    btn_export_json:"Download backup (JSON)", btn_export_csv:"Export to CSV",
    btn_import:"Restore from backup file", import_warn:"This replaces all current data. Continue?",
    set_stats:"Statistics", stat_total_res:"Total reservations", stat_total_guests:"Total guests served",
    stat_total_rev:"Total revenue recorded",
    danger_zone:"Danger zone", btn_clear:"Delete ALL data", clear_warn:"This permanently deletes every reservation. Are you absolutely sure?",
    // misc
    saved:"Saved", deleted:"Deleted", conflict:"Spot already booked for these dates!",
    err_required:"Please fill in guest name, spot and both dates.",
    err_dates:"Check-out must be after check-in.",
    confirm_delete:"Delete this reservation?", folder_connected:"DATA folder connected",
    folder_off:"Folder sync turned off", imported:"Data restored", cleared:"All data deleted",
    nights_label:"nights", guests_label:"guests", spot_label:"Spot",
    print:"Print"
  },
  sr:{
    nav_dashboard:"Pregled", nav_reservations:"Rezervacije", nav_calendar:"Kalendar",
    nav_timeline:"Pregled mesta", nav_settings:"Podešavanja i rezerva",
    sync_local:"Sačuvano na ovom računaru", sync_folder:"Sinhronizovano u DATA folder",
    new_reservation:"Nova rezervacija", edit_reservation:"Izmena rezervacije",
    f_guest:"Ime gosta *", f_spot:"Broj mesta *", f_checkin:"Dolazak *", f_checkout:"Odlazak *",
    f_nights:"Noćenja", f_adults:"Odrasli", f_children:"Deca", f_vehicle:"Smeštaj",
    f_phone:"Telefon", f_country:"Država", f_email:"Imejl", f_plate:"Registracija vozila",
    f_services:"Plaćene usluge", f_total:"Ukupna cena", f_paid:"Uplaćeno",
    f_method:"Način plaćanja", f_notes:"Napomene", balance_due:"Preostalo za naplatu",
    v_tent:"Šator", v_caravan:"Prikolica", v_camper:"Kamper", v_car:"Automobil", v_other:"Ostalo",
    srv_electricity:"Struja", srv_water:"Priključak za vodu", srv_pets:"Ljubimci",
    srv_breakfast:"Doručak", srv_tourtax:"Boravišna taksa",
    pm_cash:"Gotovina", pm_card:"Kartica", pm_bank:"Bankovni transfer", pm_online:"Onlajn",
    v_camper_over8:"Kamper preko 8m", v_camper_upto8:"Kamper do 8m", v_campervan:"Kamper-van",
    f_charges:"Stavke / artikli", btn_autofill:"Automatski iz podataka", btn_additem:"+ Dodaj stavku",
    no_items:"Još nema stavki. Koristite „Automatski“ ili izaberite stavku ispod.",
    per_night:"po noći", per_stay:"jednokratno",
    t_subtotal:"Međuzbir (bez PDV)", t_vat:"PDV", t_total:"Ukupno",
    set_vat_enabled:"Dodaj PDV na ukupno", set_vat_rate:"Stopa PDV (%)",
    set_pricelist:"Cenovnik (artikli)", pl_desc:"Ovi artikli se pojavljuju pri kreiranju rezervacije. „po noći“ se množi brojem noćenja.",
    pl_add:"+ Dodaj artikal", pl_name:"Artikal", pl_price:"Cena", pl_per:"Obračun", pl_vat:"PDV?", pl_save:"Sačuvaj cenovnik",
    nav_map:"Mapa kampa", nav_shopping:"Spisak za kupovinu", nav_utilities:"Voda i struja",
    row_label:"Red", set_pitches:"Parcele", set_water_price:"Cena vode / m³", set_elec_price:"Cena struje / kWh",
    map_title:"Mapa kampa", prev_day:"Pret.", next_day:"Sled.", occupied_lbl:"zauzeto",
    arrival_lbl:"Dolazak", departure_lbl:"Odlazak",
    map_hint:"Kliknite slobodnu parcelu da napravite rezervaciju za izabrani dan, ili zauzetu parcelu da otvorite tu rezervaciju.",
    shop_title:"Spisak za kupovinu", shop_item_ph:"Šta kupiti (npr. drva, plinska boca)…",
    shop_qty_ph:"Kol. (npr. 2)", shop_note_ph:"Napomena (opciono)", shop_add:"Dodaj",
    shop_pending:"za kupovinu", shop_clear_done:"Obriši kupljeno", shop_empty:"Spisak je prazan.",
    util_title:"Voda i struja", util_hint:"Unesite stanje brojila svaki put kada ga očitate. Program računa potrošnju i trošak.",
    util_water:"Voda", util_elec:"Struja", util_reading_ph:"Stanje brojila",
    util_date:"Datum", util_reading:"Brojilo", util_used:"Potrošeno", util_cost:"Trošak", util_total_used:"Ukupno potrošeno",
    util_empty:"Još nema očitavanja.", util_need_value:"Prvo unesite stanje brojila.",
    sync_online:"Onlajn — sinhronizovano", logout:"Odjava", sign_in:"Prijava", signing_in:"Prijavljivanje…",
    login_email_ph:"Imejl", login_pass_ph:"Lozinka",
    set_account:"Nalog", acc_signed_in:"Prijavljeni ste kao", acc_storage:"Skladište podataka",
    acc_desc:"Podaci se čuvaju onlajn u Supabase bazi i deljeni su sa svima koji se prijave. Rezervne kopije ispod preuzimaju kopiju na ovaj uređaj.",
    btn_delete:"Obriši", btn_cancel:"Otkaži", btn_save:"Sačuvaj rezervaciju",
    dash_title:"Pregled", occ_today:"Zauzeto večeras", free_today:"Slobodno večeras",
    arrivals_today:"Dolasci danas", departures_today:"Odlasci danas",
    guests_tonight:"Gostiju večeras", revenue_month:"Prihod ovog meseca",
    outstanding:"Neuplaćeno", upcoming:"Dolazeći gosti (7 dana)",
    todays_departures:"Današnji odlasci", new_res:"+ Nova rezervacija",
    no_upcoming:"Nema dolazaka uskoro.", no_departures:"Nema odlazaka danas.",
    occupancy_30:"Popunjenost — narednih 30 dana",
    res_title:"Rezervacije", search_ph:"Pretraga: ime, telefon, tablice…",
    th_guest:"Gost", th_spot:"Mesto", th_checkin:"Dolazak", th_checkout:"Odlazak",
    th_nights:"Noćenja", th_guests:"Gosti", th_total:"Ukupno", th_status:"Plaćanje", th_actions:"",
    filter_all:"Svi statusi", filter_current:"Trenutno ovde", filter_upcoming:"Predstojeće",
    filter_past:"Prošle", no_res:"Još nema rezervacija. Kliknite „Nova rezervacija“.",
    edit:"Izmeni", st_paid:"Plaćeno", st_partial:"Delimično", st_unpaid:"Neplaćeno",
    export_csv:"Izvezi CSV",
    cal_title:"Kalendar", today:"Danas",
    tl_title:"Pregled mesta", legend_paid:"Plaćeno", legend_partial:"Delimično", legend_unpaid:"Neplaćeno",
    set_title:"Podešavanja i rezerva", set_general:"Opšta podešavanja",
    set_spots:"Broj mesta", set_currency:"Simbol valute", set_price:"Podrazumevana cena / noć",
    set_campname:"Naziv kampa", set_save:"Sačuvaj podešavanja",
    set_data:"Podaci i rezervna kopija",
    folder_desc:"Povežite DATA folder da se rezervacije automatski snimaju kao reservations.json i reservations.csv. Radi u Chrome i Edge pregledaču.",
    btn_connect:"Poveži DATA folder", btn_disconnect:"Prekini vezu",
    btn_export_json:"Preuzmi rezervu (JSON)", btn_export_csv:"Izvezi u CSV",
    btn_import:"Vrati iz rezervne kopije", import_warn:"Ovo zamenjuje sve trenutne podatke. Nastaviti?",
    set_stats:"Statistika", stat_total_res:"Ukupno rezervacija", stat_total_guests:"Ukupno gostiju",
    stat_total_rev:"Ukupan zabeležen prihod",
    danger_zone:"Opasna zona", btn_clear:"Obriši SVE podatke", clear_warn:"Ovo trajno briše sve rezervacije. Da li ste sigurni?",
    saved:"Sačuvano", deleted:"Obrisano", conflict:"Mesto je već zauzeto za te datume!",
    err_required:"Unesite ime gosta, mesto i oba datuma.",
    err_dates:"Odlazak mora biti posle dolaska.",
    confirm_delete:"Obrisati ovu rezervaciju?", folder_connected:"DATA folder povezan",
    folder_off:"Sinhronizacija foldera isključena", imported:"Podaci vraćeni", cleared:"Svi podaci obrisani",
    nights_label:"noćenja", guests_label:"gostiju", spot_label:"Mesto",
    print:"Štampaj"
  }
};
let LANG = "en";
function t(k){ return (I18N[LANG] && I18N[LANG][k]) || (I18N.en[k]) || k; }

/* ---------- Campsite layout (bird's-eye) ---------- */
// Rows of pitches exactly as in the "raspored kampa" sketch.
// Rows a and d have 4 pitches; rows b and c have 3 and are staggered right.
const PITCH_LAYOUT = [
  ["a1","a2","a3","a4"],
  ["b1","b2","b3"],
  ["c1","c2","c3"],
  ["d1","d2","d3","d4"]
];
function pitchList(){ return PITCH_LAYOUT.reduce((a,r)=>a.concat(r),[]); }
function pitchCount(){ return pitchList().length; }

/* ---------- State ---------- */
let state = {
  reservations: [],
  shopping: [],      // { id, item, qty, note, done, createdAt }
  utilities: [],     // { id, date, type:'water'|'electricity', reading, note }
  settings: { spots:14, currency:"€", defaultPrice:25, campName:"Green Bay Campsite", lang:"en",
    vatEnabled:true, vatRate:15, priceList:[], waterPrice:0, elecPrice:0 }
};
// Default catalog from the Green Bay Campsite price list (net prices, excl. VAT).
// per: "night" = price × qty × nights ; "stay" = price × qty (one-time).
const DEFAULT_PRICELIST = [
  {name:"Camper over 8 meters", price:15,   per:"night", vat:true},
  {name:"Camper up to 8 meters", price:12,  per:"night", vat:true},
  {name:"Campervan",            price:10,   per:"night", vat:true},
  {name:"Adult Person",         price:6,    per:"night", vat:true},
  {name:"Child (5–14 years)",   price:2.5,  per:"night", vat:true},
  {name:"Pet",                  price:2.5,  per:"night", vat:true},
  {name:"Power Hookup",         price:5,    per:"night", vat:true},
  {name:"Washing Machine (token)", price:3, per:"stay",  vat:true},
  {name:"Tourist Tax (18+)",    price:1,    per:"night", vat:false},
  {name:"Tourist Tax (12–18)",  price:0.5,  per:"night", vat:false}
];
let modalItems = []; // line items currently being edited in the modal
let currentView = "dashboard";
let calCursor = new Date(); calCursor.setDate(1);
let tlCursor = new Date(); tlCursor.setDate(1);
let resSort = { key:"checkin", dir:1 };
let resFilter = { text:"", status:"all", range:"all" };
let dirHandle = null;

/* ---------- Date helpers ---------- */
function todayISO(){ const d=new Date(); return iso(d); }
function iso(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
function parseISO(s){ const [y,m,d]=s.split("-").map(Number); return new Date(y,m-1,d); }
function nights(ci,co){ return Math.round((parseISO(co)-parseISO(ci))/86400000); }
function addDays(d,n){ const x=new Date(d); x.setDate(x.getDate()+n); return x; }
function fmtDate(s){ if(!s) return ""; const d=parseISO(s); return d.toLocaleDateString(LANG==="sr"?"sr-RS":"en-GB",{day:"2-digit",month:"short",year:"numeric"}); }
function money(n){ return state.settings.currency + Number(n||0).toLocaleString(undefined,{maximumFractionDigits:2}); }
function overlaps(aIn,aOut,bIn,bOut){ return parseISO(aIn) < parseISO(bOut) && parseISO(aOut) > parseISO(bIn); }
function status(r){ const t=computeTotals(r).total, p=Number(r.paid||0); if(p>=t&&t>0) return "paid"; if(p>0) return "partial"; return "unpaid"; }
// Compute subtotal/vat/total for a reservation from its line items.
// Legacy reservations without items fall back to their stored total.
function computeTotals(r){
  const items=r.items||[];
  if(!items.length){ const t=Number(r.total||0); return {subtotal:t, vat:0, total:t}; }
  const n=Math.max(1,nights(r.checkin,r.checkout)||1);
  let subtotal=0, vatable=0;
  items.forEach(it=>{ const mult=it.per==="night"?n:1; const line=(Number(it.price)||0)*(Number(it.qty)||0)*mult; subtotal+=line; if(it.vat) vatable+=line; });
  const vat = state.settings.vatEnabled ? vatable*(Number(state.settings.vatRate)||0)/100 : 0;
  return {subtotal, vat, total:subtotal+vat};
}
function guestsOf(r){ return (Number(r.adults||0)+Number(r.children||0)); }

/* ============================================================
   SUPABASE DATA LAYER  (shared online database + auth)
   ============================================================ */
const RES_COLS=['guest','spot','checkin','checkout','adults','children','vehicle','plate','phone','email','country','items','subtotal','vat','total','paid','method','notes'];
function resPayload(r){ const o={}; RES_COLS.forEach(k=>{ o[k]=(r[k]===undefined?null:r[k]); }); o.updated_at=new Date().toISOString(); return o; }
function normRes(row){ if(row){ row.createdAt=row.created_at; row.updatedAt=row.updated_at; } return row; }

async function dbLoadAll(){
  const [res,shop,util,setg]=await Promise.all([
    sb.from('reservations').select('*').order('checkin',{ascending:true}),
    sb.from('shopping_items').select('*').order('created_at',{ascending:false}),
    sb.from('utility_readings').select('*').order('date',{ascending:true}),
    sb.from('app_settings').select('data').eq('id',1).maybeSingle()
  ]);
  const err=res.error||shop.error||util.error||setg.error; if(err) throw err;
  state.reservations=(res.data||[]).map(normRes);
  state.shopping=shop.data||[];
  state.utilities=util.data||[];
  const sdata=(setg.data&&setg.data.data)||{};
  state.settings=Object.assign(state.settings,sdata);
  if(!state.settings.priceList||!state.settings.priceList.length){ state.settings.priceList=DEFAULT_PRICELIST.map(x=>Object.assign({},x)); await dbSaveSettings(); }
  LANG=state.settings.lang||LANG;
}
async function dbSaveSettings(){ if(!sb) return; try{ await sb.from('app_settings').update({data:state.settings,updated_at:new Date().toISOString()}).eq('id',1); }catch(e){ console.warn("settings save failed",e); } }
// saveLocal() now persists the settings blob to Supabase (used by settings/lang code)
function saveLocal(){ dbSaveSettings(); try{ localStorage.setItem('camplog_lang', LANG); }catch(e){} }

/* ---------- Auth ---------- */
function showLogin(){ const l=document.getElementById('loginScreen'); l.style.display='flex'; document.getElementById('appRoot').style.display='none';
  const sub=document.getElementById('loginSub'); if(sub) sub.textContent=state.settings.campName||"Green Bay Campsite";
  setTimeout(()=>{ const e=document.getElementById('login_email'); if(e) e.focus(); },50); }
function hideLogin(){ document.getElementById('loginScreen').style.display='none'; document.getElementById('appRoot').style.display='grid'; }
async function doLogin(ev){ if(ev) ev.preventDefault();
  const email=document.getElementById('login_email').value.trim();
  const pass=document.getElementById('login_pass').value;
  const btn=document.getElementById('loginBtn'), err=document.getElementById('loginErr');
  err.classList.remove('show'); btn.disabled=true; btn.textContent=t('signing_in');
  const {data,error}=await sb.auth.signInWithPassword({email,password:pass});
  btn.disabled=false; btn.textContent=t('sign_in');
  if(error){ err.textContent=error.message; err.classList.add('show'); return false; }
  sbUser=data.user; await enterApp(); return false;
}
async function doLogout(){ try{ if(sbChannel){ sb.removeChannel(sbChannel); sbChannel=null; } await sb.auth.signOut(); }catch(e){} sbUser=null; showLogin(); }
async function enterApp(){
  hideLogin();
  const su=document.getElementById('sideUser'); if(su) su.textContent=sbUser?sbUser.email:'';
  try{ await dbLoadAll(); }catch(e){ toast((e&&e.message)||'Load failed',true); }
  applyLang(); render(); subscribeRealtime();
}

/* ---------- Realtime keep-in-sync across devices ---------- */
let sbChannel=null, reloadTimer=null;
function subscribeRealtime(){
  if(sbChannel) return;
  try{
    sbChannel=sb.channel('camplog-changes')
      .on('postgres_changes',{event:'*',schema:'public'},()=>scheduleReload())
      .subscribe();
    window.addEventListener('focus', scheduleReload);
  }catch(e){ console.warn("realtime unavailable",e); }
}
function scheduleReload(){ clearTimeout(reloadTimer); reloadTimer=setTimeout(async()=>{ if(!sbUser) return; try{ await dbLoadAll(); render(); }catch(e){} }, 500); }

function updateSyncStatus(){ const txt=document.getElementById("syncText"); if(txt) txt.textContent=t("sync_online"); const dot=document.getElementById("syncDot"); if(dot) dot.classList.add("on"); }

/* ---------- CSV ---------- */
const CSV_COLS=["id","guest","spot","checkin","checkout","nights","adults","children","accommodation","plate","phone","email","country","articles","subtotal_net","vat","total","paid","balance","method","status","notes","createdAt"];
function csvEsc(v){ v=(v==null?"":String(v)); return /[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v; }
function itemsSummary(r){
  if(!r.items||!r.items.length) return "";
  const n=nights(r.checkin,r.checkout);
  return r.items.map(it=>{
    const mult=it.per==="night"?Math.max(1,n):1;
    const line=(Number(it.price)||0)*(Number(it.qty)||0)*mult;
    return it.name+" x"+it.qty+(it.per==="night"?" x"+n+"n":"")+" = "+line.toFixed(2);
  }).join("; ");
}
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
function importBackup(){
  if(!confirm(t("import_warn"))) return;
  const inp=document.createElement("input"); inp.type="file"; inp.accept=".json";
  inp.onchange=()=>{ const f=inp.files[0]; if(!f) return; const rd=new FileReader();
    rd.onload=()=>{ try{ const d=JSON.parse(rd.result); state.reservations=d.reservations||[]; state.settings=Object.assign(state.settings,d.settings||{}); LANG=state.settings.lang||LANG; saveLocal(); applyLang(); render(); toast(t("imported")); }catch(e){ toast("Invalid file",true);} };
    rd.readAsText(f); };
  inp.click();
}

/* ---------- Toast ---------- */
let toastTimer;
function toast(msg,err){ const el=document.getElementById("toast"); el.textContent=msg; el.className="toast show"+(err?" err":""); clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.className="toast",2600); }

/* ---------- Language ---------- */
function setLang(l){ LANG=l; state.settings.lang=l; saveLocal(); applyLang(); render(); }
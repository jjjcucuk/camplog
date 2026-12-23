
/* ============================================================
   CampLog — Campsite Reservation System
   Single-file source. All data lives in the shared Supabase
   database; scripts/build-and-deploy.sh publishes the app.
   ============================================================ */

/* ---------- Translations ---------- */
const I18N = {
  en:{
    nav_dashboard:"Dashboard", nav_reservations:"Reservations", nav_calendar:"Calendar",
    nav_timeline:"Pitch Timeline", nav_settings:"Settings & Backup",
    sync_local:"Saved on this computer", sync_folder:"Synced to DATA folder",
    new_reservation:"New Reservation", edit_reservation:"Edit Reservation",
    f_guest:"Guest name *", f_spot:"Pitch *", f_checkin:"Check-in *", f_checkout:"Check-out *",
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
    sync_online:"Online — synced", sync_offline:"Offline — not up to date", load_failed:"Could not load the data. Check your internet connection.", retry:"Try again",
    no_access:"This account does not have access to CampLog.", save_failed:"Not saved. Check your connection and try again.", logout:"Log out", sign_in:"Sign in", signing_in:"Signing in…",
    login_email_ph:"Email", login_pass_ph:"Password",
    set_account:"Account", acc_signed_in:"Signed in as", acc_storage:"Data storage",
    acc_desc:"Your data is stored online in Supabase and shared with everyone who logs in. Backups below download a copy to this device.",
    btn_delete:"Delete", btn_cancel:"Cancel", btn_save:"Save reservation",
    // dashboard
    dash_title:"Dashboard", occ_today:"Occupied tonight", free_today:"free tonight",
    arrivals_today:"Arrivals today", departures_today:"Departures today",
    guests_tonight:"Guests tonight", revenue_month:"Revenue this month",
    outstanding:"Outstanding balance", upcoming:"Upcoming arrivals (7 days)",
    todays_departures:"Today's departures", new_res:"+ New reservation",
    no_upcoming:"No upcoming arrivals.", no_departures:"No departures today.",
    occupancy_30:"Occupancy — next 30 days",
    // reservations
    res_title:"Reservations", search_ph:"Search guest, phone, plate…",
    th_guest:"Guest", th_spot:"Pitch", th_checkin:"Check-in", th_checkout:"Check-out",
    th_nights:"Nights", th_guests:"Guests", th_total:"Total", th_status:"Payment", th_actions:"",
    filter_all:"All statuses", filter_current:"Currently here", filter_upcoming:"Upcoming",
    filter_past:"Past", no_res:"No reservations yet. Click “New reservation” to add one.",
    edit:"Edit", st_paid:"Paid", st_partial:"Partial", st_unpaid:"Unpaid",
    export_csv:"Export CSV",
    // calendar
    cal_title:"Calendar", today:"Today",
    // timeline
    tl_title:"Pitch Timeline", legend_paid:"Paid", legend_partial:"Partial", legend_unpaid:"Unpaid",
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
    saved:"Saved", deleted:"Deleted", conflict:"This pitch is already booked for these dates!",
    err_required:"Please fill in guest name, pitch and both dates.",
    err_dates:"Check-out must be after check-in.",
    confirm_delete:"Delete this reservation?", folder_connected:"DATA folder connected",
    folder_off:"Folder sync turned off", imported:"Data restored", cleared:"All data deleted",
    nights_label:"nights", guests_label:"guests", spot_label:"Pitch",
    print:"Print"
  },
  sr:{
    nav_dashboard:"Pregled", nav_reservations:"Rezervacije", nav_calendar:"Kalendar",
    nav_timeline:"Pregled parcela", nav_settings:"Podešavanja i rezerva",
    sync_local:"Sačuvano na ovom računaru", sync_folder:"Sinhronizovano u DATA folder",
    new_reservation:"Nova rezervacija", edit_reservation:"Izmena rezervacije",
    f_guest:"Ime gosta *", f_spot:"Parcela *", f_checkin:"Dolazak *", f_checkout:"Odlazak *",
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
    sync_online:"Onlajn — sinhronizovano", sync_offline:"Van mreže — podaci nisu ažurni", load_failed:"Podaci nisu učitani. Proverite internet vezu.", retry:"Pokušaj ponovo",
    no_access:"Ovaj nalog nema pristup programu CampLog.", save_failed:"Nije sačuvano. Proverite vezu i pokušajte ponovo.", logout:"Odjava", sign_in:"Prijava", signing_in:"Prijavljivanje…",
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
    th_guest:"Gost", th_spot:"Parcela", th_checkin:"Dolazak", th_checkout:"Odlazak",
    th_nights:"Noćenja", th_guests:"Gosti", th_total:"Ukupno", th_status:"Plaćanje", th_actions:"",
    filter_all:"Svi statusi", filter_current:"Trenutno ovde", filter_upcoming:"Predstojeće",
    filter_past:"Prošle", no_res:"Još nema rezervacija. Kliknite „Nova rezervacija“.",
    edit:"Izmeni", st_paid:"Plaćeno", st_partial:"Delimično", st_unpaid:"Neplaćeno",
    export_csv:"Izvezi CSV",
    cal_title:"Kalendar", today:"Danas",
    tl_title:"Pregled parcela", legend_paid:"Plaćeno", legend_partial:"Delimično", legend_unpaid:"Neplaćeno",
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
    saved:"Sačuvano", deleted:"Obrisano", conflict:"Parcela je već zauzeta za te datume!",
    err_required:"Unesite ime gosta, parcelu i oba datuma.",
    err_dates:"Odlazak mora biti posle dolaska.",
    confirm_delete:"Obrisati ovu rezervaciju?", folder_connected:"DATA folder povezan",
    folder_off:"Sinhronizacija foldera isključena", imported:"Podaci vraćeni", cleared:"Svi podaci obrisani",
    nights_label:"noćenja", guests_label:"gostiju", spot_label:"Parcela",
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
let dataLoaded = false;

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
  return {subtotal:r2(subtotal), vat:r2(vat), total:r2(subtotal+vat)};
}
// Round to cents, so a bill paid in full is never shown as "partial".
function r2(n){ return Math.round((n+Number.EPSILON)*100)/100; }
function guestsOf(r){ return (Number(r.adults||0)+Number(r.children||0)); }

/* ============================================================
   SUPABASE DATA LAYER  (shared online database + auth)
   ============================================================ */
const RES_COLS=['guest','spot','checkin','checkout','adults','children','vehicle','plate','phone','email','country','items','subtotal','vat','total','paid','method','notes'];
function resPayload(r){ const o={}; RES_COLS.forEach(k=>{ o[k]=(r[k]===undefined?null:r[k]); }); o.updated_at=new Date().toISOString(); return o; }
// Friendly text for database errors (23P01 = the double-booking rule).
function dbErr(e){ return e&&e.code==='23P01'?t('conflict'):((e&&e.message)||t('save_failed')); }
function normRes(row){ if(row){ row.createdAt=row.created_at; row.updatedAt=row.updated_at; } return row; }

// The API returns at most 1000 rows per request, so read page by page.
async function fetchAll(table,col,asc){
  const out=[];
  for(let from=0;;from+=1000){
    const {data,error}=await sb.from(table).select('*').order(col,{ascending:asc}).order('id').range(from,from+999);
    if(error) throw error;
    out.push(...data);
    if(data.length<1000) return out;
  }
}
async function dbLoadAll(){
  const user=sbUser;
  const [res,shop,util,setg]=await Promise.all([
    fetchAll('reservations','checkin',true),
    fetchAll('shopping_items','created_at',false),
    fetchAll('utility_readings','date',true),
    sb.from('app_settings').select('data').eq('id',1).maybeSingle()
  ]);
  if(setg.error) throw setg.error;
  if(sbUser!==user) return; // logged out while loading: drop the data
  state.reservations=res.map(normRes);
  state.shopping=shop.map(normRes);
  state.utilities=util.map(normRes);
  state.settings=Object.assign(state.settings,(setg.data&&setg.data.data)||{});
  dataLoaded=true;
  if(!state.settings.priceList||!state.settings.priceList.length){ state.settings.priceList=DEFAULT_PRICELIST.map(x=>Object.assign({},x)); await dbSaveSettings(); }
}
// Returns true only when the database confirmed the change.
async function dbSaveSettings(){
  if(!sb||!sbUser||!dataLoaded) return false;
  try{
    const {data,error}=await sb.from('app_settings').update({data:state.settings,updated_at:new Date().toISOString()}).eq('id',1).select('id');
    if(error) throw error;
    return data.length===1;
  }catch(e){ console.warn("settings save failed",e); return false; }
}
async function saveSettingsAndTell(){ const ok=await dbSaveSettings(); toast(ok?t("saved"):t("save_failed"),!ok); return ok; }

/* ---------- Auth ---------- */
function showLogin(msg){ document.getElementById('loginScreen').style.display='flex'; document.getElementById('appRoot').style.display='none';
  const err=document.getElementById('loginErr'); if(msg){ err.textContent=msg; err.classList.add('show'); }
  setTimeout(()=>{ const e=document.getElementById('login_email'); if(e) e.focus(); },50); }
function hideLogin(){ document.getElementById('loginScreen').style.display='none'; document.getElementById('appRoot').style.display='grid'; }
async function doLogin(ev){ if(ev) ev.preventDefault();
  const email=document.getElementById('login_email').value.trim();
  const pass=document.getElementById('login_pass').value;
  const btn=document.getElementById('loginBtn'), err=document.getElementById('loginErr');
  err.classList.remove('show'); btn.disabled=true; btn.textContent=t('signing_in');
  let data=null, error=null;
  try{ ({data,error}=await sb.auth.signInWithPassword({email,password:pass})); }catch(e){ error=e; }
  btn.disabled=false; btn.textContent=t('sign_in');
  if(error){ err.textContent=error.message; err.classList.add('show'); return false; }
  document.getElementById('login_pass').value='';
  sbUser=data.user; await enterApp(); return false;
}
// The family shares ONE account: sign out this device only. The default scope
// ("global") would log everybody else out as well.
async function doLogout(msg){ try{ await sb.auth.signOut({scope:'local'}); }catch(e){ console.warn(e); } endSession(typeof msg==='string'?msg:''); }
function endSession(msg){
  if(sbChannel){ sb.removeChannel(sbChannel); sbChannel=null; }
  sbUser=null; dataLoaded=false; state.reservations=[]; state.shopping=[]; state.utilities=[];
  closeModal(); toggleMenu(false); document.getElementById('main').innerHTML='';
  showLogin(msg);
}
async function enterApp(){
  hideLogin();
  const su=document.getElementById('sideUser'); if(su) su.textContent=sbUser?sbUser.email:'';
  applyLang();
  try{
    const {data,error}=await sb.from('allowed_emails').select('email').limit(1);
    if(error) throw error;
    if(!data.length){ await doLogout(t('no_access')); return; }
    await dbLoadAll();
    if(!sbUser) return;
  }catch(e){
    if(!sbUser) return;
    console.warn(e); setSync(false);
    // Never show an empty camp when the data simply did not arrive.
    document.getElementById('main').innerHTML=`<div class="panel empty"><p>${t('load_failed')}</p><p style="font-size:12px">${esc((e&&e.message)||'')}</p><button class="btn primary" onclick="enterApp()">${t('retry')}</button></div>`;
    return;
  }
  setSync(true); render(); subscribeRealtime();
}

/* ---------- Keep every open device up to date ---------- */
// Live messages give instant updates; the 30-second check and the refresh on
// returning to the app cover phones that slept or lost their connection.
let sbChannel=null, reloadTimer=null, syncOk=true;
function subscribeRealtime(){
  if(sbChannel) return;
  sbChannel=sb.channel('camplog-changes')
    .on('postgres_changes',{event:'*',schema:'public'},()=>scheduleReload())
    .subscribe();
}
function scheduleReload(){ clearTimeout(reloadTimer); reloadTimer=setTimeout(reloadNow,500); }
// True while somebody is typing something a redraw would throw away.
function hasDraft(){
  if(currentView==="settings") return true;
  if([...document.querySelectorAll('#main [data-draft]')].some(el=>el.value.trim()!=="")) return true;
  const a=document.activeElement;
  return !!(a&&a.closest&&a.closest('#main')&&a.matches('select,input[type=date]'));
}
async function reloadNow(){
  if(!sbUser||!dataLoaded||hasDraft()) return;
  try{ await dbLoadAll(); setSync(true); if(sbUser&&!hasDraft()) renderKeepingFocus(); }
  catch(e){ console.warn(e); setSync(false); }
}
function renderKeepingFocus(){
  const a=document.activeElement, id=a&&a.closest&&a.closest('#main')?a.id:"", pos=id?a.selectionStart:null, m=document.getElementById('main'), top=m.scrollTop;
  render(); m.scrollTop=top;
  const el=id&&document.getElementById(id); if(el){ el.focus({preventScroll:true}); if(pos!=null&&el.setSelectionRange) try{ el.setSelectionRange(pos,pos); }catch(e){} }
}
window.addEventListener('focus',scheduleReload);
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) scheduleReload(); });
window.addEventListener('online',scheduleReload);
window.addEventListener('offline',()=>setSync(false));
setInterval(()=>{ if(!document.hidden) reloadNow(); },30000);

function setSync(ok){ syncOk=ok; updateSyncStatus(); }
function updateSyncStatus(){ const txt=document.getElementById("syncText"); if(txt) txt.textContent=t(syncOk?"sync_online":"sync_offline"); const dot=document.getElementById("syncDot"); if(dot) dot.className="sync-dot "+(syncOk?"on":"off"); }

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
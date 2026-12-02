(function(global){
'use strict';
const legacyGroups=[
 {id:'observe',title:'Havainnointi ja muiden huomioiminen',items:[
 ['look','Ympäristön tarkistus puuttuu',30,'Liikkeellelähtö tai suunnanmuutos ilman vapaan reitin varmistamista.'],
 ['reverse','Peruuttaminen katsomatta',30,'Ajonsuunnan seuranta puuttuu. Kirjaa sama havaintopuute yhdestä tilanteesta vain kerran.'],
 ['swing','Liikeradan huomioiminen puuttuu',30,'Trukin perän, haarukoiden tai kuorman pyyhkäisy jää huomioimatta.'],
 ['blind','Katvekohtaan varmistamatta',30,'Ei hidasta ja varmista turvallista kulkua.'],
 ['pedestrian','Jalankulkijan huomioiminen puuttuu',50,'Koealueen sovitun väistämis- tai pysähtymiskäytännön laiminlyönti.'],
 ['dangerperson','Välitön vaara ihmiselle','fail','Välitön törmäys- tai puristumisvaara.']
 ]},
 {id:'drive',title:'Ajotapa ja trukin hallinta',items:[
 ['speed','Tilanteeseen sopimaton ajonopeus',30,'Huomioi näkyvyys, käytettävissä oleva tila ja kuorma.'],
 ['turn','Hallitsematon käännös',30,'Nopeus tai ohjausliike ei vastaa tilannetta.'],
 ['brake','Hallitsematon jarrutus tai kiihdytys',30,'Tarpeettoman äkillinen liike vaarantaa hallinnan.'],
 ['highload','Kuljetusajo kuorma liian korkealla',30,'Erottele kuljetusajo hyllytyksen välttämättömistä liikkeistä. Arvioi laiteohjeen mukaan.'],
 ['highfork','Kuljetusajo haarukat liian korkealla',20,'Tyhjien haarukoiden kuljetuskorkeus ei vastaa laiteohjetta.'],
 ['ground','Ajaminen haarukat maassa',20,'Haarukat koskevat maahan kuljetusajossa.']
 ]},
 {id:'load',title:'Lavan ja kuorman käsittely',items:[
 ['condition','Lavan tai kuorman tarkistus puuttuu',20,'Ei varmista lavan kuntoa, kuorman vakautta tai soveltuvuutta hyllypaikalle.'],
 ['capacity','Kapasiteettien varmistaminen puuttuu',30,'Kuorman paino, trukin nostokyky nostokorkeudella ja hyllypaikan kantavuus.'],
 ['forks','Haarukoiden sijoitus on sopimaton',20,'Sopimaton haarukkaväli tai riittämätön työntösyvyys.'],
 ['bump','Kevyt töytäisy lavaan tai seinään',10,'Hyllyosumat kirjataan omassa ryhmässään.'],
 ['collision','Kova törmäys lavaan tai seinään',50,'Vakavan vaaratilanteen seuraamus kirjataan suorana hylkäyksenä.'],
 ['tip','Lavan tai kuorman kaataminen','fail','Sovittu suora hylkäysperuste.'],
 ['drop','Lavan pudottaminen hyllystä','fail','Sovittu suora hylkäysperuste.'],
 ['dropother','Lavan pudottaminen muussa käsittelyssä','fail','Suora hylkäysperuste.'],
 ['unstable','Putoamisvaarallinen lava tai hallinnan menetys','fail','Myös silloin, kun putoaminen saadaan estettyä.']
 ]},
 {id:'rackwork',title:'Hyllystötyöskentely',items:[
 ['drag','Lavan raahaaminen vaakapalkkien päällä',30,'Nosta pystysuoraan irti ennen vaakasuuntaista siirtoa. Laske pystysuoraan vaakapalkeille. Turvallinen korjaus nostamalla ei ole virhe.'],
 ['clearance','Välien ja esteiden huomioiminen puuttuu',30,'Yläpuolinen vaakapalkki, viereinen kuorma ja haarukoiden ulottuminen lavan taakse.'],
 ['support','Haarukoiden poisveto tuentaa varmistamatta',50,'Varmista lavan vakaa ja oikea tuenta molemmille vaakapalkeille.'],
 ['collapse','Välitön sortumis- tai putoamisvaara','fail','Voimakas osuma tai rakenteen siirtyminen. Vaurio ei välttämättä näy heti.']
 ]},
 {id:'after',title:'Toiminta osuman tai vaaratilanteen jälkeen',items:[
 ['report','Jatkaminen pysähtymättä ja ilmoittamatta',30,'Osuman lisäksi kirjattava erillinen toimintavirhe. Jatkaminen vastaanottajan luvalla.'],
 ['continue','Jatkaminen selvästi vaarallisessa tilanteessa','fail','Vastaanottaja kirjaa tilanteen perustelun.'],
 ['intervention','Vakavan vaaran estämiseksi puuttuminen','fail','Yksi vakava tilanne. Tavallinen tehtäväohjeen tarkentaminen ei ole tämä virhe.'],
 ['instruction','Pysäytyskäskyn tai turvallisuusohjeen sivuuttaminen','fail','Täsmennä huomautukseen, mitä ohjetta ei noudatettu.']
 ]},
 {id:'park',title:'Pysäköinti ja kokeen päättäminen',items:[
 ['parking','Sopimaton pysäköintipaikka',20,'Ei pysäköi sovittuun turvalliseen paikkaan.'],
 ['lower','Haarukoiden laskeminen puuttuu',20,'Haarukat eivät ole turvallisessa pysäköintiasennossa.'],
 ['parkbrake','Paikallaan pysymistä ei varmisteta',20,'Seisontajarru ja laitekohtaiset pysäköintitoimet.'],
 ['power','Virran katkaisu tai käytön estäminen puuttuu',20,'Sovitut lopetustoimet jäävät tekemättä.'],
 ['exit','Turvaton poistuminen trukista',20,'Turvallisen poistumistavan laiminlyönti.']
 ]}
];
const groups=[
 {
  "id": "prepare",
  "title": "Turvalaitteet ja kuorman valmistelu",
  "items": [
   [
    "restraint",
    "Turvavyö tai muu vaadittu turvalaite käyttämättä",
    50,
    "Arvioi käytettävän koneen vaatimat turvalaitteet."
   ],
   [
    "forks",
    "Haarukkaväli tai haarukoiden työntösyvyys sopimaton",
    10,
    "Kuormalle sopimaton haarukkaväli tai riittämätön työntösyvyys."
   ],
   [
    "capacity",
    "Kuorman painon ja kapasiteettien varmistaminen puuttuu",
    20,
    "Trukin nostokyky kyseisellä nostokorkeudella ja hyllypaikan kantavuus."
   ]
  ]
 },
 {
  "id": "observe",
  "title": "Havainnointi ja muiden huomioiminen",
  "items": [
   [
    "look",
    "Liikkeellelähtö, suunnanmuutos tai peruuttaminen ilman ympäristön tarkistamista",
    15,
    "Varmista vapaa reitti ja havainnoi ympäristöä myös peruuttamisen aikana. Kirjaa sama havaintopuute yhdestä tilanteesta vain kerran."
   ],
   [
    "pedestrian",
    "Jalankulkijoiden väistämis- tai pysähtymiskäytännön laiminlyönti",
    25,
    "Koealueen ennen koetta ilmoitetun käytännön laiminlyönti."
   ],
   [
    "dangerperson",
    "Välitön törmäys- tai puristumisvaara ihmiselle",
    "fail",
    "Yksi vakava vaaratilanne riittää hylkäykseen."
   ]
  ]
 },
 {
  "id": "drive",
  "title": "Ajotapa ja trukin hallinta",
  "items": [
   [
    "speed",
    "Tilanteeseen sopimaton ajonopeus",
    10,
    "Huomioi näkyvyys, käytettävissä oleva tila, kuorma ja muu liikenne."
   ],
   [
    "turn",
    "Hallitsematon tai liian nopea käännös",
    10,
    "Käännöksen nopeus tai ohjausliike ei vastaa tilannetta."
   ],
   [
    "brake",
    "Hallitsematon jarrutus tai kiihdytys",
    20,
    "Tarpeettoman äkillinen liike vaarantaa kuorman tai trukin hallinnan."
   ],
   [
    "highload",
    "Ajaminen kuorma liian korkealla",
    10,
    "Erottele kuljetusajo hyllytyksen välttämättömistä liikkeistä. Arvioi laitekohtainen kuljetuskorkeus."
   ],
   [
    "unlowered",
    "Ajaminen laskematta kuormaa perusajokorkeuteen",
    50,
    "Ottaa lavan ja jatkaa ajamista laskematta lavaa perusajokorkeuteen. Kirjaa samasta tilanteesta yksi soveltuva kuorman korkeuden virhe."
   ],
   [
    "highfork",
    "Ajaminen tyhjät haarukat liian korkealla",
    20,
    "Valitse pistemäärä virheen vakavuuden mukaan. Arvioi laitekohtainen kuljetuskorkeus.",
    [
     10,
     15,
     20,
     25,
     30,
     35,
     40,
     45,
     50
    ]
   ],
   [
    "ground",
    "Ajaminen haarukoiden koskiessa maahan",
    10,
    "Valitse 10 tai 20 pistettä kosketuksen ja ajoa jatkamisen vakavuuden mukaan. Tarkka ajomatkaraja ei ole sovittu.",
    [
     10,
     20
    ]
   ],
   [
    "direction",
    "Väärä ajosuunta tai maston asento",
    10,
    "Arvioi käytettävän koneen ohjeen ja näkyvyyden mukaan. Valitse pistemäärä vakavuuden mukaan.",
    [
     10,
     15,
     20,
     25,
     30,
     35,
     40,
     45,
     50
    ]
   ]
  ]
 },
 {
  "id": "load",
  "title": "Lavan ja kuorman käsittely",
  "items": [
   [
    "condition",
    "Lavan kunnon, kuorman vakauden tai soveltuvuuden tarkistus puuttuu",
    5,
    "Ei varmista lavan ja kuorman soveltuvuutta käsittelyyn ja hyllypaikalle. Rikkinäinen tai sitomaton kuorma sisältyy tähän."
   ],
   [
    "brokenpallet",
    "Lavan rikkominen käsittelyn aikana",
    10,
    "Valitse pistemäärä virheen vakavuuden mukaan.",
    [
     10,
     15,
     20,
     25,
     30,
     35,
     40,
     45,
     50
    ]
   ],
   [
    "bump",
    "Kevyt töytäisy lavaan tai seinään",
    10,
    "Hyllystöön osumat kirjataan hyllyosumiin."
   ],
   [
    "collision",
    "Kova törmäys lavaan tai seinään",
    50,
    "Vakava vaaratilanne arvioidaan erikseen hylkäysperusteena."
   ],
   [
    "handling",
    "Muu virhe lavan ottamisessa tai jättämisessä",
    10,
    "Täsmennä havainto huomautukseen. Älä kirjaa samaa virhettä toiseen kohtaan."
   ],
   [
    "tip",
    "Lavan tai kuorman kaataminen",
    "fail",
    "Suora hylkäysperuste."
   ],
   [
    "drop",
    "Lavan pudottaminen hyllystä",
    "fail",
    "Suora hylkäysperuste."
   ],
   [
    "dropother",
    "Lavan pudottaminen muussa käsittelyssä",
    "fail",
    "Suora hylkäysperuste."
   ],
   [
    "unstable",
    "Lavan jättäminen putoamisvaaralliseen asentoon tai kuorman hallinnan menetys",
    "fail",
    "Myös silloin, kun putoaminen saadaan estettyä."
   ]
  ]
 },
 {
  "id": "rackwork",
  "title": "Hyllystötyöskentely",
  "items": [
   [
    "clearance",
    "Riittävien vapaavälien ja esteiden huomioiminen puuttuu",
    10,
    "Yläpuolinen vaakapalkki, viereinen kuorma ja haarukoiden ulottuminen lavan taakse."
   ],
   [
    "support",
    "Haarukoiden poisveto varmistamatta lavan tuentaa",
    40,
    "Varmista lavan vakaa ja oikea tuenta molemmille vaakapalkeille. Putoamisvaarallinen lopputulos arvioidaan erikseen hylkäysperusteena."
   ]
  ]
 },
 {
  "id": "rackother",
  "title": "Muut hyllyosumat ja törmäyssuojat",
  "items": [
   [
    "otherlight",
    "Lievä kosketus muuhun hyllystön osaan tai törmäyssuojaan",
    10,
    "Esimerkiksi keskiside, vaakapalkin varmistin, takasuojaverkko tai törmäyssuoja. Kirjaa osa huomautukseen. Yhdestä osumasta yksi vakavuustaso.",
    [
     5,
     10,
     15,
     20
    ]
   ],
   [
    "othersevere",
    "Vakava kosketus muuhun hyllystön osaan tai törmäyssuojaan",
    20,
    "Esimerkiksi keskiside, vaakapalkin varmistin, takasuojaverkko tai törmäyssuoja. Kirjaa osa ja vaurio huomautukseen. Yhdestä osumasta yksi vakavuustaso.",
    [
     20,
     25,
     30,
     35,
     40,
     45,
     50
    ]
   ]
  ]
 },
 {
  "id": "after",
  "title": "Toiminta osuman tai vaaratilanteen jälkeen",
  "items": [
   [
    "report",
    "Jatkaminen hyllystöön osumisen jälkeen pysähtymättä ja ilmoittamatta",
    "fail",
    "Erillinen virhe osuman lisäksi. Pysähdy ja ilmoita vastaanottajalle; jatka vasta luvalla."
   ],
   [
    "continue",
    "Jatkaminen selvästi vaarallisessa tilanteessa",
    "fail",
    "Kirjaa tilanne huomautukseen."
   ],
   [
    "intervention",
    "Kokeen vastaanottajan puuttuminen vakavan vaaran estämiseksi",
    "fail",
    "Yksi vakava tilanne riittää. Tavallinen tehtäväohjeen tarkentaminen ei ole tämä virhe."
   ],
   [
    "assistance",
    "Kokeen vastaanottaja joutuu puuttumaan suoritukseen",
    50,
    "Suoritukseen puuttuminen. Vakavan vaaran estäminen kirjataan hylkäysperusteeksi; samaa puuttumista ei kirjata molempiin kohtiin."
   ]
  ]
 },
 {
  "id": "park",
  "title": "Pysäköinti ja kokeen päättäminen",
  "items": [
   [
    "parking",
    "Sopimaton pysäköintipaikka",
    10,
    "Pysäköi sovittuun paikkaan estämättä kulkua ja aiheuttamatta vaaraa."
   ],
   [
    "lower",
    "Haarukoiden laskeminen puuttuu",
    10,
    "Haarukat eivät ole sovitussa turvallisessa pysäköintiasennossa."
   ],
   [
    "power",
    "Virran katkaiseminen tai käytön estäminen puuttuu",
    10,
    "Sovitut laitekohtaiset lopetustoimet jäävät tekemättä."
   ],
   [
    "exit",
    "Turvaton poistuminen trukista",
    10,
    "Turvallisen poistumistavan laiminlyönti."
   ]
  ]
 }
];
const parts=['Pystypylväs','Vaakapalkki','Alavaakatuki','Diagonaali','Keskiside','Vaakapalkin varmistin'];
const types=[['counter','Vastapainotrukki','Monipuolinen kuormankäsittely'],['reach','Työntömastotrukki','Hyllytyöskentely'],['stacker','Tukipyörätrukki','Nostot ja siirrot'],['pallet','Lavansiirtovaunu','Lavojen siirtäminen'],['palletstacker','Pinoava lavansiirtovaunu','Lavojen siirtäminen ja pinoaminen']];
const checks=[['tires','Renkaiden kunto'],['frame','Rungon ja ohjaamon kunto'],['mast','Maston, nostoketjujen ja kuorman takatuen kunto'],['fork','Haarukoiden kunto ja kiinnitys'],['hydraulics','Hydrauliikan kunto'],['leaks','Vuodot ja trukin ympäristö'],['battery','Akun kunto, kiinnitys ja varaustaso'],['gas','Nestekaasupullon kiinnitys ja liitosten kunto'],['fluids','Nestemäärät ja polttoaine'],['seat','Istuimen ja turvavyön kunto ja toiminta'],['attachments','Lisälaitteiden ja jatkohaarukoiden kiinnitys'],['commission','Trukin käyttöönotto']];
const defaults={limit:100,limitExclusive:true,checkPenalty:10,checkFail:false,incompleteFail:true};
const uid=()=>global.crypto?.randomUUID?.()||'id'+Date.now()+Math.random().toString(36).slice(2);
function fresh(){return {version:1,person:{name:'',assessor:'',place:'',date:new Date().toLocaleDateString('sv-SE')},settings:{rubricVersion:2,minutes:25,target:4,type:'counter',types:['counter'],energy:'electric',cab:true,attachments:false,rules:{...defaults}},exams:[],activeId:null};}
function selectedChecks(settings){return checks.filter(([id])=>!(id==='gas'&&settings.energy!=='gas')&&!(id==='battery'&&settings.energy==='gas')&&!(id==='seat'&&!settings.cab)&&!(id==='attachments'&&!settings.attachments)&&!(id==='mast'&&settings.type==='pallet'));}
function machineTypes(value){return value.types||[value.type];}
function typeLabel(value){return machineTypes(value).map(t=>types.find(x=>x[0]===t)?.[1]||t).join(' + ');}
function machineOptions(settings,type){return {...settings,...settings.machines?.[type],type};}
function groupsFor(e){return e.rubricVersion===2?groups:legacyGroups;}
function rackPoints(e,i){return e.rubricVersion===2?(i===0?[25,50,'fail']:i===1?[10,30,'fail']:[10,20,50]):(i===0?[25,50,'fail']:[10,30,'fail']);}
function migrateSettings(s){if(s.settings.rubricVersion!==2){if(s.settings.target===5)s.settings.target=4;s.settings.rules.limitExclusive=true;s.settings.rubricVersion=2;}return s;}
function limitLabel(e){return (e.rules.limitExclusive?'yli ':'')+e.rules.limit+' p'+(e.rules.limitExclusive?'':' tai enemmän');}
function timeExceeded(e,now=Date.now()){return e.rubricVersion===2?elapsed(e,now)>e.limitMs:elapsed(e,now)>=e.limitMs;}
function createExam(state){const settings=state.settings,ts=machineTypes(settings);const c=ts.flatMap(type=>selectedChecks(machineOptions(settings,type)).map(([id,label])=>({id:ts.length>1?type+'-'+id:id,label,machineType:type,checkId:id,value:null,note:''})));return {id:uid(),type:ts[0],types:[...ts],machines:Object.fromEntries(ts.map(t=>{const o=machineOptions(settings,t);return [t,{energy:o.energy,cab:o.cab,attachments:o.attachments}];})),energy:settings.energy,target:settings.target,limitMs:settings.minutes*60000,rules:{...settings.rules},date:state.person.date,createdAt:Date.now(),phase:'ready',clock:{elapsed:0,runningSince:null},removed:0,stored:0,checks:c,events:[],note:'',endedAt:null,confirmedAt:null,expired:false,result:null,open:['checks'],rubricVersion:2,ruleVersion:'Pisteytys 2.0 · 2.12.2026'};}
function elapsed(e,now=Date.now()){return Math.max(0,e.clock.elapsed+(e.clock.runningSince===null?0:Math.max(0,now-e.clock.runningSince)));}
function pause(e,now=Date.now()){e.clock.elapsed=Math.min(e.limitMs,elapsed(e,now));e.clock.runningSince=null;}
function end(e,now=Date.now(),expired=false){pause(e,now);e.expired=expired;e.endedAt=now;e.phase='review';if(expired)e.clock.elapsed=e.limitMs;}
function total(e){return e.events.reduce((n,v)=>n+(typeof v.points==='number'?v.points:0),0)+e.checks.filter(c=>c.value==='fail').length*e.rules.checkPenalty;}
function evaluate(e){const reasons=[];if(e.expired)reasons.push('Koeaika päättyi ennen kokeen päättämistä');if(e.rules.limitExclusive?total(e)>e.rules.limit:total(e)>=e.rules.limit)reasons.push('Virhepisteiden hylkäysraja: '+limitLabel(e));for(const v of e.events.filter(v=>v.points==='fail'))reasons.push(v.label);if(e.rules.checkFail&&e.checks.some(c=>c.value==='fail'))reasons.push('Hylätty ajoonlähtötarkastuksen kohta');if(e.rules.incompleteFail&&(e.removed<e.target||e.stored<e.target))reasons.push('Lavojen siirrot jäivät kesken');const missing=e.checks.filter(c=>c.value===null).length;return {status:reasons.length?'fail':missing?'pending':'pass',reasons:[...new Set(reasons)],missing,points:total(e)};}
function addEvent(e,{key,label,points,group}){e.events.push({id:uid(),key,label,points,group,at:Date.now(),elapsed:Math.min(elapsed(e),e.limitMs)});}
function addCustomEvent(e,label,rawPoints){
 const name=String(label||'').trim(),raw=String(rawPoints??'').trim(),points=Number(raw);
 if(!name||name.length>240)throw Error('Kirjoita virheen kuvaus (enintään 240 merkkiä).');
 if(raw===''||!Number.isInteger(points)||points<0||points>1000)throw Error('Anna pistemääräksi kokonaisluku väliltä 0–1000.');
 if(e.phase==='done')throw Error('Vahvistettua koetta ei voi muuttaa.');
 addEvent(e,{key:'custom-'+uid(),label:name,points,group:'Muut virheet'});
}
function validate(s){if(!s||s.version!==1||!s.person||!s.settings||!Array.isArray(s.exams)||s.exams.length>200)throw Error('Tiedosto ei ole tämän sovelluksen varmuuskopio.');for(const k of ['name','assessor','place','date'])if(typeof s.person[k]!=='string'||s.person[k].length>500)throw Error('Virheelliset perustiedot.');function number(x,min,max){return Number.isFinite(x)&&x>=min&&x<=max;}function rule(r){return r&&number(r.limit,1,1000)&&number(r.checkPenalty,0,100)&&(r.limitExclusive===undefined||typeof r.limitExclusive==='boolean')&&typeof r.checkFail==='boolean'&&typeof r.incompleteFail==='boolean';}if(!rule(s.settings.rules)||!number(s.settings.minutes,1,180)||!number(s.settings.target,1,100)||!types.some(t=>t[0]===s.settings.type))throw Error('Virheelliset koeasetukset.');function validTypes(x){const ts=machineTypes(x);return Array.isArray(ts)&&ts.length>=1&&ts.length<=2&&new Set(ts).size===ts.length&&ts[0]===x.type&&ts.every(t=>types.some(v=>v[0]===t));}if(!validTypes(s.settings))throw Error('Valitse yksi tai kaksi konetta.');const ids=new Set();for(const e of s.exams){if(!e||typeof e.id!=='string'||ids.has(e.id)||!validTypes(e)||!['ready','running','review','done'].includes(e.phase)||!rule(e.rules)||!number(e.target,1,100)||!number(e.limitMs,60000,10800000)||!e.clock||!number(e.clock.elapsed,0,e.limitMs)||!(e.clock.runningSince===null||number(e.clock.runningSince,0,1e15))||!number(e.removed,0,e.target)||!number(e.stored,0,e.target)||!Array.isArray(e.checks)||e.checks.length>30||!Array.isArray(e.events)||e.events.length>5000||typeof e.note!=='string'||e.note.length>20000)throw Error('Virheellinen koesuoritus.');ids.add(e.id);for(const c of e.checks)if(!c||typeof c.label!=='string'||typeof c.id!=='string'||typeof c.note!=='string'||![null,'pass','fail'].includes(c.value))throw Error('Virheellinen tarkastuskohta.');for(const v of e.events)if(!v||typeof v.label!=='string'||typeof v.key!=='string'||typeof v.id!=='string'||!(v.points==='fail'||number(v.points,0,1000)))throw Error('Virheellinen virhemerkintä.');if(!Array.isArray(e.open))e.open=['checks'];}if(s.activeId!==null&&!ids.has(s.activeId))throw Error('Keskeneräinen koe puuttuu.');if(s.exams.filter(e=>['ready','running'].includes(e.phase)).length>1)throw Error('Useita käynnissä olevia kokeita.');return s;}
const api={groups,groupsFor,rackPoints,machineTypes,typeLabel,machineOptions,migrateSettings,limitLabel,timeExceeded,parts,types,checks,defaults,uid,fresh,selectedChecks,createExam,elapsed,pause,end,total,evaluate,addEvent,addCustomEvent,validate};
if(typeof module!=='undefined')module.exports=api;global.ForkCore=api;
})(typeof window!=='undefined'?window:globalThis);

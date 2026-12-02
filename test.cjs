const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm');
const C=require('./src/core.js');
const state=C.fresh(),e=C.createExam(state);e.checks.forEach(c=>c.value='pass');e.removed=e.stored=4;
assert.equal(e.limitMs,1500000);assert.equal(e.target,4);
C.addCustomEvent(e,'Oma havainto','15');assert.equal(C.total(e),15);assert.equal(C.evaluate(e).status,'pass');
for(const bad of ['',-1,1.5,'abc',1001])assert.throws(()=>C.addCustomEvent(e,'Havainto',bad));assert.throws(()=>C.addCustomEvent(e,'  ',15));
C.addEvent(e,{key:'rack-0-0',label:'Pystypylväs – lievä kosketus',points:25,group:'Hyllyosumat'});assert.equal(C.total(e),40);
C.addEvent(e,{key:'rack-0-1',label:'Pystypylväs – mahdollinen vaurio',points:50,group:'Hyllyosumat'});assert.equal(C.total(e),90);assert.equal(C.evaluate(e).status,'pass');
C.addCustomEvent(e,'Lisähavainto',10);assert.equal(C.total(e),100);assert.equal(C.evaluate(e).status,'pass');C.addCustomEvent(e,'Ylitys',5);assert.equal(C.evaluate(e).status,'fail');e.events.pop();e.events.pop();assert.equal(C.evaluate(e).status,'pass');
C.addEvent(e,{key:'drop',label:'Lavan pudottaminen hyllystä',points:'fail',group:'Kuorma'});assert.equal(C.evaluate(e).status,'fail');e.events.pop();
e.clock.runningSince=1000;C.pause(e,6000);assert.equal(C.elapsed(e,999999),5000);
C.end(e,999999);e.phase='done';e.result=C.evaluate(e);e.confirmedAt=Date.now();assert.throws(()=>C.addCustomEvent(e,'Lukittu',10));state.exams=[e];state.activeId=e.id;
const restored=C.validate(JSON.parse(JSON.stringify(state)));assert.equal(C.total(restored.exams[0]),90);assert.equal(restored.exams[0].events[0].group,'Muut virheet');
const second=C.createExam(state);second.rules.limit=50;assert.equal(e.rules.limit,100);C.end(second,Date.now(),true);assert.equal(C.evaluate(second).status,'fail');
for(const filename of ['src/app.js','src/pwa.js','src/pdf.js','sw.js'])new vm.Script(fs.readFileSync(filename,'utf8'));
const manifest=JSON.parse(fs.readFileSync('manifest.webmanifest','utf8'));for(const icon of manifest.icons)assert.ok(fs.existsSync(icon.src));
console.log('PASS: oma pisteytys, syötteiden validointi, 25/50 pistettä, hylkäysraja, suora hylkäys, tauko, ajan päättyminen, lukitus ja varmuuskopio.');

const points=Object.fromEntries(C.groups.flatMap(g=>g.items).map(i=>[i[0],i[2]]));
assert.deepEqual(points,{restraint:50,forks:10,capacity:20,look:15,pedestrian:25,dangerperson:'fail',speed:10,turn:10,brake:20,highload:10,unlowered:50,highfork:20,ground:10,direction:10,condition:5,brokenpallet:10,bump:10,collision:50,handling:10,tip:'fail',drop:'fail',dropother:'fail',unstable:'fail',clearance:10,support:40,otherlight:10,othersevere:20,report:'fail',continue:'fail',intervention:'fail',assistance:50,parking:10,lower:10,power:10,exit:10});
const choices=Object.fromEntries(C.groups.flatMap(g=>g.items).filter(i=>i[4]).map(i=>[i[0],i[4]]));
assert.deepEqual(choices,{highfork:[10,15,20,25,30,35,40,45,50],ground:[10,20],direction:[10,15,20,25,30,35,40,45,50],brokenpallet:[10,15,20,25,30,35,40,45,50],otherlight:[5,10,15,20],othersevere:[20,25,30,35,40,45,50]});
assert.deepEqual([0,1,2,3].map(i=>C.rackPoints(e,i)),[[25,50,'fail'],[10,30,'fail'],[10,20,50],[10,20,50]]);
const joint=C.fresh();joint.settings.types=['pallet','counter'];joint.settings.type='pallet';joint.settings.machines={pallet:{energy:'electric',cab:false,attachments:false},counter:{energy:'gas',cab:true,attachments:false}};
const je=C.createExam(joint);assert.equal(C.typeLabel(je),'Lavansiirtovaunu + Vastapainotrukki');assert.equal(new Set(je.checks.map(c=>c.id)).size,je.checks.length);
assert.ok(je.checks.some(c=>c.id==='pallet-battery'));assert.ok(!je.checks.some(c=>c.id==='pallet-mast'));assert.ok(je.checks.some(c=>c.id==='counter-mast'));assert.ok(je.checks.some(c=>c.id==='counter-gas'));assert.ok(!je.checks.some(c=>c.id==='counter-battery'));assert.ok(je.checks.some(c=>c.id==='counter-seat'));
joint.exams=[je];joint.activeId=je.id;assert.deepEqual(C.validate(JSON.parse(JSON.stringify(joint))),joint);
joint.settings.types.push('reach');assert.throws(()=>C.validate(joint));joint.settings.types.pop();joint.settings.types=['pallet','pallet'];assert.throws(()=>C.validate(joint));joint.settings.types=['pallet','counter'];
joint.settings.type='palletstacker';joint.settings.types=['palletstacker'];joint.settings.cab=false;const pe=C.createExam(joint);assert.ok(pe.checks.some(c=>c.checkId==='mast'));assert.ok(C.typeLabel(pe).includes('Pinoava'));
const old=JSON.parse(JSON.stringify(state));delete old.settings.rubricVersion;delete old.settings.types;old.settings.target=5;delete old.settings.rules.limitExclusive;const oe=old.exams[0];delete oe.types;delete oe.rubricVersion;delete oe.rules.limitExclusive;oe.target=5;oe.removed=oe.stored=5;oe.ruleVersion='Pisteytys 1.0';const before=JSON.stringify(oe);C.migrateSettings(C.validate(old));assert.equal(JSON.stringify(oe),before);assert.equal(old.settings.target,4);assert.equal(old.settings.rules.limitExclusive,true);assert.ok(C.groupsFor(oe).some(g=>g.items.some(i=>i[0]==='drag')));assert.deepEqual(C.rackPoints(oe,2),[10,30,'fail']);oe.events.push({id:'boundary',key:'custom',label:'Raja',points:10});assert.equal(C.evaluate(oe).status,'fail');
const timed=C.createExam(C.fresh());timed.clock.runningSince=1000;assert.equal(C.timeExceeded(timed,1501000),false);assert.equal(C.timeExceeded(timed,1501001),true);
console.log('PASS: kouluttajien pisteytys, säädettävät pisteet, >100 raja, kaksi konetta, konekohtaiset tarkastukset, pinoava vaunu, vanhojen suoritusten säilyminen ja 25:00 raja.');

// A pallet truck can hit racking even though it does not perform shelving work.
const renderSource=fs.readFileSync('src/app.js','utf8').split('\n').filter(line=>/^(function (accordion|errorGroups|rack)\(|const btn=)/.test(line)).join('\n');
const renderContext=vm.createContext({C,esc:String});vm.runInContext(renderSource,renderContext);
for(const [type] of C.types){const s=C.fresh();s.settings.type=type;s.settings.types=[type];const html=renderContext.errorGroups(C.createExam(s));assert.ok(html.includes('data-section="rack"'),type+' rack impacts');assert.ok(html.includes('data-section="rackother"'),type+' other impacts');assert.ok(html.includes('id="score-otherlight"'),type+' adjustable light score');assert.ok(html.includes('id="score-othersevere"'),type+' adjustable severe score');assert.equal(html.includes('data-section="rackwork"'),type!=='pallet');}
console.log('PASS: hyllyosumat ja säädettävät pisteet näkyvät kaikille konetyypeille.');

import test from 'node:test';
import assert from 'node:assert/strict';
import {createCustomDraft,customOrderSummary,customOrderUrl,deliveryDateToday,validDeliveryDate,validateCustomStep} from '../src/customOrder.js';
import {customDraftKey,draftLifetime,restoreCustomDraft,saveCustomDraft} from '../src/customDraftStorage.js';
const valid=()=>({...createCustomDraft(),style:'Full apron',colors:['#14'],branding:['Embroidery'],quantity:'6',name:'Test Maker',phone:'+628123456789',email:'maker@example.com',city:'Jakarta'});
const storage=()=>{const entries=new Map();return{getItem:key=>entries.get(key)??null,setItem:(key,value)=>entries.set(key,value),removeItem:key=>entries.delete(key)};};

test('Delivery day follows Jakarta midnight rather than UTC midnight',()=>{
 assert.equal(deliveryDateToday(new Date('2026-11-30T17:30:00Z')),'2026-12-01');
 assert.equal(deliveryDateToday(new Date('2026-11-30T16:59:59Z')),'2026-11-30');
});
test('Optional date, today and future dates accepted; past and impossible dates rejected',()=>{
 for(const date of['','2026-12-01','2027-01-01'])assert.equal(validateCustomStep(2,{...valid(),date},'2026-12-01').date,undefined);
 for(const date of['2026-11-30','2026-02-29','2026-02-31','not-a-date'])assert.ok(validateCustomStep(2,{...valid(),date},'2026-12-01').date);
 assert.equal(validDeliveryDate('2028-02-29'),true);assert.equal(validDeliveryDate('2026-02-29'),false);
});
test('Draft and review step survive serialization, including contact details',()=>{
 const store=storage(),draft=valid();assert.equal(saveCustomDraft(store,draft,4),true);
 assert.deepEqual(restoreCustomDraft(store),{draft,step:4});
});
test('Expired, corrupt, future and version-incompatible drafts are ignored safely',()=>{
 const store=storage(),now=Date.now();saveCustomDraft(store,valid(),4,now-draftLifetime);assert.equal(restoreCustomDraft(store,now),null);assert.equal(store.getItem(customDraftKey),null);
 for(const value of['{broken',JSON.stringify({version:2,savedAt:now,draft:valid()}),JSON.stringify({version:1,savedAt:now+120000,draft:valid()})]){store.setItem(customDraftKey,value);assert.equal(restoreCustomDraft(store,now),null);}
});
test('Restoration sanitizes unknown fields and invalid choices; cannot skip validation',()=>{
 const store=storage(),draft={...valid(),unknown:'remove',colors:['#14','#14','Unknown','Truffle','Sage Berry','Pomegranate'],branding:['Embroidery','Unknown']};saveCustomDraft(store,draft,4);
 const saved=restoreCustomDraft(store);assert.deepEqual(saved.draft.colors,['#14']);assert.deepEqual(saved.draft.branding,['Embroidery']);assert.equal('unknown'in saved.draft,false);
 saveCustomDraft(store,{...valid(),style:''},4);assert.equal(restoreCustomDraft(store).step,0);
 saveCustomDraft(store,{...valid(),date:'2000-01-01'},4);assert.equal(restoreCustomDraft(store).step,2);
});
test('Unavailable browser storage never breaks ordering',()=>{
 const denied={getItem(){throw Error('Denied');},setItem(){throw Error('Quota');},removeItem(){throw Error('Denied');}};
 assert.equal(restoreCustomDraft(denied),null);assert.equal(saveCustomDraft(denied,valid(),0),false);
});
test('Apron style needs no fabric answer; color requires one or two numbered swatches',()=>{
 assert.deepEqual(validateCustomStep(0,valid()),{});
 assert.ok(validateCustomStep(0,{...valid(),style:'Help me choose'}).style);
 for(const colors of [[],['#1','#2','#3'],['#1','Unknown'],['A custom palette'],['Help me choose']])assert.ok(validateCustomStep(1,{...valid(),colors}).colors);
 assert.deepEqual(validateCustomStep(1,{...valid(),colors:['#1','#2']}),{});
 assert.deepEqual(validateCustomStep(1,{...valid(),additionalFabrics:['Red stripe'],branding:['Enamel pin']}),{});
 assert.ok(validateCustomStep(1,{...valid(),additionalFabrics:['Black stripe','Red stripe']}).additionalFabrics);
 assert.deepEqual(validateCustomStep(1,valid()),{});
 assert.ok(validateCustomStep(1,{...valid(),additionalFabrics:['Unknown']}).additionalFabrics);
 assert.ok(validateCustomStep(1,{...valid(),branding:['Enamel detail']}).branding);
});
test('Existing drafts keep up to two numbered colors, migrate enamel pins and drop removed fabric/palette fields',()=>{
 const store=storage();
 const legacy={...valid(),fabric:'Fabric Combination',otherFabric:'Cotton',palette:'Navy',colors:['A custom palette','#14','#3'],branding:['Enamel detail']};
 delete legacy.additionalFabrics;saveCustomDraft(store,legacy,4);
 const saved=restoreCustomDraft(store);
 assert.equal(saved.step,4);assert.deepEqual(saved.draft.colors,['#14','#3']);assert.deepEqual(saved.draft.additionalFabrics,[]);assert.deepEqual(saved.draft.branding,['Enamel pin']);
 for(const key of ['fabric','otherFabric','palette'])assert.equal(key in saved.draft,false);
 saveCustomDraft(store,{...legacy,colors:['A custom palette']},4);assert.equal(restoreCustomDraft(store).step,1);
 saveCustomDraft(store,{...valid(),additionalFabrics:['Black stripe','Red stripe']},4);
 assert.deepEqual(restoreCustomDraft(store).draft.additionalFabrics,['Black stripe']);assert.equal(restoreCustomDraft(store).step,4);
 saveCustomDraft(store,{...valid(),colors:['#1','#2','#3']},4);assert.deepEqual(restoreCustomDraft(store).draft.colors,['#1','#2']);
});
test('Review and WhatsApp include selected stripe fabrics and enamel pin without removed questions',()=>{
 const draft={...valid(),colors:['#14','#3'],additionalFabrics:['Red stripe'],branding:['Enamel pin']};
 const summary=customOrderSummary(draft);
 assert.deepEqual(summary[0].rows,[['Style','Full apron']]);
 assert.ok(summary[1].rows.some(([label,value])=>label==='Additional fabric preferences'&&value==='Red stripe'));
 const message=new URL(customOrderUrl(draft)).searchParams.get('text');
 assert.ok(message.includes('Color preferences: #14, #3'));assert.ok(message.includes('Additional fabric preferences: Red stripe'));assert.ok(message.includes('Branding: Enamel pin'));
 assert.ok(!message.includes('Fabric preference:'));assert.ok(!message.includes('Custom palette:'));
});

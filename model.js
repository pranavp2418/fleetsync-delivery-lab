export const sites=['Honolulu Hub','Kapolei Station','Kailua Station'];
export const steps=['Reserved','Synced','Identity verified','Inspection complete','Ready for pickup','Active','Returned'];
export const seed=Array.from({length:12},(_,i)=>({id:'FS-'+(1041+i),customer:['Maya K.','Noah L.','Leilani M.','Kai T.','Ava R.','Ben S.','Nina P.','Alex C.','Jordan B.','Drew N.','Sam V.','Taylor H.'][i],site:sites[i%3],vehicle:['Compact EV','Crossover','Hybrid SUV','Sedan'][i%4],unit:'VH-'+(301+i),stage:i===0?'Reserved':i===1?'Synced':i===2?'Identity verified':i===3?'Inspection complete':i===4?'Ready for pickup':i===5?'Active':i===6?'Returned':'Reserved',due:'2026-12-30T'+String(8+i%9).padStart(2,'0')+':00',identity:i>=2&&i<=6,inspection:i>=3&&i<=6,charge:i===7?14:70+i%4*5,telemetry:i===8?'stale':'fresh',damage:i===9?'unresolved':'clear',reservationSync:i>=1&&i<=6,notes:'',history:[]}));
export const clone=x=>JSON.parse(JSON.stringify(x));
export function blockers(r){return [!r.reservationSync&&'Reservation not synchronized',!r.identity&&'Identity not verified',!r.inspection&&'Inspection incomplete',r.charge<25&&'Charge below 25%',r.telemetry!=='fresh'&&'Telemetry stale',r.damage==='unresolved'&&'Damage requires review'].filter(Boolean);}
export function transition(r,action,detail=''){
 let n=clone(r); const fail=message=>({ok:false,message,reservation:r});
 if(action==='sync'){if(r.stage!=='Reserved')return fail('Sync only applies to a reserved booking.');n.reservationSync=true;n.stage='Synced';}
 else if(action==='verify'){if(r.stage!=='Synced')return fail('Synchronize before verifying identity.');n.identity=true;n.stage='Identity verified';}
 else if(action==='inspect'){if(r.stage!=='Identity verified')return fail('Verify identity first.');if(!['clear','minor','unresolved'].includes(detail))return fail('Select a damage assessment.');n.damage=detail;n.inspection=true;n.stage='Inspection complete';}
 else if(action==='resolve'){if(r.damage!=='unresolved')return fail('No unresolved damage to review.');if(!detail.trim())return fail('Resolution requires a note.');n.damage='minor';n.notes=detail.trim();}
 else if(action==='refresh'){n.telemetry='fresh';}
 else if(action==='recharge'){n.charge=85;}
 else if(action==='ready'){if(r.stage!=='Inspection complete')return fail('Complete the inspection first.');const b=blockers(r);if(b.length)return fail(b.join('; '));n.stage='Ready for pickup';}
 else if(action==='pickup'){if(r.stage!=='Ready for pickup')return fail('Booking must be ready for pickup.');if(blockers(r).length)return fail(blockers(r).join('; '));n.stage='Active';}
 else if(action==='return'){if(r.stage!=='Active')return fail('Only an active booking can be returned.');n.stage='Returned';}
 else return fail('Unknown action.');
 n.history.push({action,detail,at:new Date().toISOString(),from:r.stage,to:n.stage});return {ok:true,reservation:n,message:'Saved '+action};
}
export function validation(reservations){let counts={};reservations.forEach(r=>counts[r.unit]=(counts[r.unit]||0)+1);return reservations.flatMap(r=>{const issues=[];if(counts[r.unit]>1)issues.push(['Duplicate vehicle assignment','Critical']);if(!sites.includes(r.site))issues.push(['Invalid station','High']);if(!Number.isFinite(r.charge)||r.charge<0||r.charge>100)issues.push(['Invalid charge value','High']);if(r.charge<25)issues.push(['Low charge','High']);if(r.telemetry!=='fresh')issues.push(['Stale telemetry','High']);if(r.damage==='unresolved')issues.push(['Unresolved damage','Critical']);if(['Ready for pickup','Active'].includes(r.stage)&&blockers(r).length)issues.push(['Lifecycle reconciliation failed','Critical']);return issues.map(([rule,severity])=>({id:r.id,unit:r.unit,rule,severity}));});}
export const stories=[
['Discovery','Operations coordinator','lookup a reservation','I can confirm a booking before check-in','Given a known booking ID, search returns exactly its reservation; unknown IDs show no results.','Must'],
['Reservations','Operations coordinator','synchronize reservation and vehicle assignment','the fleet record matches booking status','Reserved → Synced; sync is rejected for subsequent states.','Must'],
['Onboarding','Customer service agent','verify identity after sync','only eligible customers proceed','Synced → Identity verified; verification before sync is rejected.','Must'],
['Inspection','Fleet attendant','record structured vehicle damage','the pre-trip condition is captured','Select Clear, Minor or Unresolved; inspection requires identity verification.','Must'],
['Inspection','Fleet supervisor','review unresolved damage with a note','unsafe releases are prevented','Unresolved damage cannot clear without a documented resolution.','Must'],
['Telemetry','Fleet attendant','refresh vehicle telemetry','I can confirm the data is current','Refresh sets telemetry to fresh and logs the action.','Must'],
['Telemetry','Fleet attendant','record a completed recharge','the vehicle meets minimum charge','Charge below 25% blocks readiness; recharge sets charge to 85%.','Must'],
['Pickup','Operations coordinator','validate all readiness checkpoints','I can release only an eligible vehicle','Ready status requires sync, identity, inspection, charge, telemetry, and cleared damage.','Must'],
['Pickup','Customer service agent','activate a ready reservation','pickup is accurately recorded','Only ready reservations with no blockers can be activated.','Must'],
['Return','Operations coordinator','close an active reservation','fleet availability can be reconciled','Active → Returned; other stages cannot return.','Must'],
['Data','Data analyst','identify duplicate vehicle assignments','conflicting bookings are flagged','All records sharing a vehicle ID appear in the exception list.','Must'],
['Data','Data analyst','validate station and charge data','invalid values are visible','Unknown station and charge outside 0–100 are flagged.','Must'],
['Data','Data analyst','reconcile pickup status against prerequisites','inconsistent records are isolated','Ready or active records with failed checks produce a critical exception.','Must'],
['Audit','Delivery analyst','review chronological action history','I can trace decisions and handoffs','Successful transitions capture action, prior state, next state, and timestamp.','Should'],
['Testing','QA analyst','record UAT results with comments','testing outcomes remain traceable','Each test has requirement reference, result, evidence note, and persists locally.','Must'],
['Testing','Project lead','record and triage defects','resolution ownership is clear','Defect has description, severity, owner and status; updates persist.','Must'],
['Reporting','Business analyst','export validation and UAT evidence','stakeholders receive portable status reports','CSV export includes headers and all visible dataset records.','Should'],
['Rollout','Operations manager','check readiness milestones','go-live decisions reflect evidence','Checklist includes training, data readiness, UAT approval, and contingency plan.','Should']
].map((s,i)=>({id:'FR-'+String(i+1).padStart(2,'0'),epic:s[0],persona:s[1],story:'As a '+s[1].toLowerCase()+', I want to '+s[2]+' so that '+s[3]+'.',acceptance:s[4],priority:s[5]}));
export const cases=[
[1,'Find known reservation','Search FS-1041','Correct booking displayed'],[1,'Unknown booking','Search ZZ-9999','No matching result'],
[2,'Sync reserved booking','Open Reserved; select Synchronize','State becomes Synced'],[2,'Duplicate sync','Sync a previously synced booking','Action rejected'],
[3,'Verify identity','Verify a synced booking','Identity verified'],[3,'Premature verification','Verify an unsynced booking','Action rejected'],
[4,'Clear inspection','Inspect verified booking; select Clear','Inspection complete'],[4,'Invalid inspection stage','Inspect before verification','Action rejected'],[4,'Damage exception','Inspect; select Unresolved','Damage remains a blocker'],
[5,'Review damage','Resolve with note','Damage moved to minor; note saved'],[5,'Resolve without note','Submit empty note','Action rejected'],
[6,'Refresh stale telemetry','Refresh telemetry','Telemetry fresh'],[7,'Charge exception','Examine FS-1048','Low charge exception'],[7,'Recharge','Record recharge','Charge is 85%'],
[8,'All checks pass','Advance complete eligible booking','Ready for pickup'],[8,'Stale telemetry readiness','Attempt Ready with stale telemetry','Rejected'],[8,'Unresolved damage readiness','Attempt Ready with unresolved damage','Rejected'],[8,'Low charge readiness','Attempt Ready below 25%','Rejected'],
[9,'Activate ready booking','Select handover','State Active'],[9,'Invalid activation','Attempt activation before Ready','Rejected'],
[10,'Return active booking','Select Return','State Returned'],[10,'Invalid return','Return Reserved booking','Rejected'],
[11,'Duplicate assignment','Use SQL fixture or test duplicate unit','Duplicate records flagged'],
[12,'Invalid station','Use SQL fixture with invalid station','Invalid station flagged'],[12,'Invalid charge','Use SQL fixture with charge 120','Charge out of range flagged'],
[13,'Lifecycle mismatch','Use fixture ready without identity','Critical reconciliation exception'],
[14,'Audit event','Synchronize FS-1041; inspect history','Action, state and timestamp shown'],
[15,'Persist UAT result','Mark result + evidence; reload','Saved result and evidence retained'],
[16,'Triage issue','Create defect; assign owner; update status','Issue persists after reload'],
[17,'Export results','Export UAT and exceptions','CSV opens with headers and values'],
[18,'Rollout checklist','Toggle training complete; reload','Checklist state remains saved'],
[18,'Release gate','Leave unresolved blockers and untested cases','Readiness indicates Hold']
].map((c,i)=>({id:'UAT-'+String(i+1).padStart(2,'0'),req:'FR-'+String(c[0]).padStart(2,'0'),title:c[1],action:c[2],expected:c[3]}));
export const checklist=['Requirements baseline reviewed','Training guide delivered to operations','Data reconciliation completed','Critical defects resolved','UAT evidence reviewed and approved','Rollback and help-desk handoff ready'];
export function gate(res,results,defects,checks){return {ready:validation(res).length===0&&cases.every(c=>results[c.id]?.status==='Pass')&&!defects.some(d=>['Critical','High'].includes(d.severity)&&d.status!=='Closed')&&checklist.every((_,i)=>checks[i]),passed:cases.filter(c=>results[c.id]?.status==='Pass').length};}

'use strict';
const {test}=require('node:test'),a=require('node:assert/strict');
const {curriculum:L,make}=require('./helpers/tutorial-opening-gate.cjs').openingGate();
const repaired=["electronic-component-basics-outline-029","digital-logic-apps-outline-016","electronic-component-basics-outline-030","electronic-component-basics-outline-031","electronic-component-basics-outline-032","electronic-component-basics-outline-033","opamp-apps-outline-018","electronic-component-basics-outline-034","opamp-apps-outline-019","oscillator-filter-apps-outline-050","oscillator-filter-apps-outline-051","oscillator-filter-apps-outline-052","oscillator-filter-apps-outline-053","oscillator-filter-apps-outline-054","electronic-component-basics-outline-047","electronic-component-basics-outline-048","electronic-component-basics-outline-049","electronic-component-basics-outline-050","oscillator-filter-apps-outline-055","oscillator-filter-apps-outline-056","electronic-component-basics-outline-051","electronic-component-basics-outline-052","oscillator-filter-apps-outline-057","oscillator-filter-apps-outline-058","electronic-component-basics-outline-053","electronic-component-basics-outline-054","number-systems-outline-001","number-systems-outline-002","number-systems-outline-003","number-systems-outline-004","number-systems-outline-005","electronic-component-basics-outline-055","digital-logic-apps-outline-017","digital-logic-apps-outline-018","digital-logic-apps-outline-019","digital-logic-apps-outline-020","electronic-component-basics-outline-056"];
test('all main plus supplemental lessons clone and open through real source guard',()=>{
 a.equal(Object.keys(L.byId).length,1656);
 for(const l of Object.values(L.byId)){a.equal(JSON.stringify(structuredClone(l)),JSON.stringify(l),l.id);const p=make(l);a.equal(p.tutorialLesson.id,l.id);}
});
for(const id of repaired)test(id+' rejects corrupt reference and false physical acceptance',()=>{
 const l=L.byId[id];a.doesNotThrow(()=>make(l),id);a.equal(l.pedagogyReview.physicalAcceptance,false);
 for(const mutation of [x=>{x.project.components[0].ref='INVALID';},x=>{x.materials[0].typeId='INVALID';},x=>{x.pedagogyReview.physicalAcceptance=true;},x=>{x.project.junctions.push({id:'INVALID'});}]){const c=structuredClone(l);mutation(c);a.throws(()=>make(c),/Özgün/);}
});
test('SC469 restored original nine-wire relay topology without physical acceptance',()=>{
 const l=L.byId['digital-logic-apps-outline-016'];a.equal(l.kind,'wiring');a.equal(l.project.wires.length,9);a.equal(l.steps.length,9);a.equal(l.pedagogyReview.sc469PhysicalRepair,'SC469-START-STOP-RELAY-NATIVE-V1');
 a.equal(l.pedagogyReview.physicalAcceptance,false);a.equal(l.pedagogyReview.windowsVisualAcceptance,false);a.equal(l.pedagogyReview.independentPedagogicalAcceptance,false);
 const p=make(l);a.equal(p.wires.length,9);
});
test('four authored filter concepts remain disconnected and retain unactivated original wired variants',()=>{
 for(const [id,n] of [['050',20],['051',20],['052',23],['053',26]]){
 const key='oscillator-filter-apps-outline-'+id,l=L.byId[key],v=L.activeFilterWiredReviewVariantsAG[key];a.equal(l.kind,'quiz');a.equal(l.project.referenceOnly,true);a.equal(l.project.wires.length,0);a.equal(v.status,'REVIEW_UNACTIVATED');a.equal(v.lesson.project.wires.length,n);a.equal(v.lesson.pedagogyReview.nativeIdealSmallSignalAcceptance,false);a.equal(v.lesson.pedagogyReview.physicalAcceptance,false);
 const bad=structuredClone(l);bad.quiz.answer=(bad.quiz.answer+1)%bad.quiz.options.length;a.throws(()=>make(bad),/Özgün/);
 }
});
test('late reconciliation preserves previously applied B54-B81 dependency chain and all four AG sources',()=>{
 for(const n of [54,55,56,57,58])a.equal(L['_batch'+n+'SupplementStatus'].status,'APPLIED');
 for(const k of ['_batch60OpampExamples','_batch61ComparatorExamples','_batch62NtcRcExamples','_batch63OpampNetwork','_batch64OpampDynamics','_batch65OpampApplications','_batch66OscillatorConcepts'])a.equal(L[k].status,'APPLIED',k);
 for(const k of ['_batch70BootstrapSchmitt','_batch71Ne555','_batch72Ne555Pwm','_batch73Ne555Monostable','_batch74Ne555Bistable','_batch75LowPass','_batch76HighPass','_batch77BandPass','_batch78TwinT','_batch79FM','_batch80FMReceiver','_batch81Preamp'])a.ok(L[k],k);
 const c=L.ana771Sc469ConceptReviewVariant;a.equal(c.status,'REVIEW_UNACTIVATED');a.equal(c.lesson.project.wires.length,0);a.equal(c.lesson.batch54Supplement.kind,'source-model-differentiation');
});

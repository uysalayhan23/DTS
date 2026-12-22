'use strict';
const test=require('node:test');
const assert=require('node:assert/strict');
const Physical=require('../dist/physical-metadata.js');
const Twin=require('../dist/digital-twin.js');
const queue=require('../docs/SELECTION2_PRODUCT_REPLACEMENT_QUEUE_V1.19.20.json');

test('family image and estimated terminal positions cannot promote the three-pole breaker',()=>{
  const mapping=Physical.componentMap['mcb-3p'],product=Physical.products[mapping.productKey];
  assert.equal(mapping.visualMatchStatus,'family');
  assert.equal(mapping.terminalGeometryStatus,'unverified');
  assert.equal(product.panelGeometryReady,false);
  const row=queue.products[mapping.productKey];
  assert.equal(row.status,'blocked');
  assert.ok(row.blockers.includes('exact-product-visual'));
  assert.ok(row.blockers.includes('verified-terminal-geometry'));
  const twin=Twin.registry([{id:'mcb-3p',siemensPhoto:'5SL6316-7',pins:[]}])['mcb-3p'];
  assert.equal(twin.panel.promoted,false);
  assert.equal(twin.terminals.activeAnchorVisualEligible,false);
});

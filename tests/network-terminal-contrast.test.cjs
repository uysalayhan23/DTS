const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const css=fs.readFileSync('dist/network-workshop.css','utf8');
const js=fs.readFileSync('dist/network-workshop.js','utf8');
const studio=fs.readFileSync('dist/studio.css','utf8');

test('terminal command remains readable over the studio input background override',()=>{
  assert.match(studio,/input:not\(\[type="checkbox"\]\)[^{]*\{[^}]*background:[^}]*!important/s);
  assert.match(js,/<input type="text" aria-label="Terminal komutu"/);
  const rule=css.match(/#networkWorkshop \.net-terminal form input\[type="text"\]\{([^}]+)\}/)?.[1];
  assert.ok(rule);
  assert.match(rule,/background:#101820!important/);
  assert.match(rule,/color:#f0fff5!important/);
  assert.match(rule,/-webkit-text-fill-color:#f0fff5!important/);
  assert.match(rule,/caret-color:#8ef5af/);
  assert.match(css,/#networkWorkshop \.net-terminal form input\[type="text"\]::placeholder\{[^}]*color:/);
});

'use strict';

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { createTutorialRuntime } = require('./helpers/tutorial-runtime.cjs');

const root = path.resolve(__dirname, '..');
const context = { window: {} };
for (const file of ['library.js', 'electronics-library-v119.js', 'electronics-ics-v11920.js', 'tutorial-components.js']) {
  vm.runInNewContext(fs.readFileSync(path.join(root, 'dist', file), 'utf8'), context);
}
const library = require('../dist/design-library.js').extend([
  ...context.window.COMPONENT_LIBRARY,
  ...require('../dist/arduino-library.js').components
]);
const byId = Object.fromEntries(require('../dist/symbols.js').prepareLibrary(library).map(def => [def.id, def]));
const simulation = require('../dist/simulation.js');
const conductors = require('../dist/conductors.js');

const outline = suffix => 'electronic-switching-outline-' + suffix;
const practiceId = outline('059');
const ids = ['electronic-switching-src-18', ...['057', '059', '061', '076'].map(outline)];
const expectedParts = {
  g1: 'arduino-bench-supply', sg: 'push-no', rin: 'resistor',
  u1: 'arduino-tlp521-1', g2: 'arduino-bench-supply', rout: 'resistor'
};
const expectedNets = [
  ['g1/P', 'sg/13'], ['sg/14', 'rin/1'], ['rin/2', 'u1/1'], ['u1/2', 'g1/M'],
  ['g2/P', 'rout/1'], ['rout/2', 'u1/4'], ['u1/3', 'g2/M']
];
const ep = (c, p) => ({ c, p });
const edgeName = end => end.c + '/' + end.p;
const wireKey = ({ from, to }) => [edgeName(from), edgeName(to)].sort().join('|');
const wireKeys = wires => Array.from(wires, wireKey).sort();
const makeWire = (from, to, role = 'SIGNAL') => ({ id: 'test-' + JSON.stringify([from, to]), from, to, role, color: '#8b5cf6' });
const solve = project => simulation.solveSc18OptocouplerCycle(project, byId, { now: 1000 });
const part = (project, id) => project.components.find(component => component.id === id);
const near = (actual, expected, tolerance = 1e-9) => {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance, 'expected ' + expected + ', got ' + actual);
};

let runtime, mode, lessons;
test.before(async () => {
  runtime = createTutorialRuntime(root);
  mode = await runtime.ctx.DTSTutorialBootstrap.ensure();
  await mode.ensureCurriculumLoaded();
  lessons = runtime.ctx.DTSTutorialLessons;
  assert.deepEqual(runtime.errors, []);
});
const fresh = id => JSON.parse(JSON.stringify(lessons.byId[id].project));

test('all five optocoupler lessons retain seven independent authored nets and the 059 meter leads', () => {
  for (const id of ids) {
    const lesson = lessons.byId[id];
    const project = lesson.project;
    assert.equal(lesson.kind, 'wiring', id);
    const parts = { ...expectedParts };
    let expected = expectedNets;
    if (id === practiceId) {
      Object.assign(parts, { v1: 'unit-ut33d-plus', 'v1-red': 'test-probe-red', 'v1-black': 'test-probe-black' });
      expected = [...expectedNets, ['v1/V', 'v1-red/PLUG'], ['v1/COM', 'v1-black/PLUG']];
    }
    assert.deepEqual(Object.fromEntries(project.components.map(c => [c.id, c.typeId])), parts, id);
    assert.deepEqual(wireKeys(project.wires), expected.map(net => [...net].sort().join('|')).sort(), id);
    assert.deepEqual(wireKeys(lesson.steps), wireKeys(project.wires), id);
    assert.equal(part(project, 'g1').dcVoltage, 5);
    assert.equal(part(project, 'g2').dcVoltage, 5);
    assert.equal(part(project, 'rin').resistance, 1000);
    assert.equal(part(project, 'rout').resistance, 4700);
    for (const wire of project.wires) {
      for (const terminal of [wire.from, wire.to]) {
        assert.ok(byId[part(project, terminal.c).typeId].pins.some(pin => pin.id === terminal.p), id + ' ' + edgeName(terminal));
      }
    }
    assert.notEqual(lesson.pedagogyReview?.physicalAcceptance, true);
    assert.notEqual(lesson.pedagogyReview?.windowsVisualAcceptance, true);
  }
});

test('SC18 measured LED current and collector response are repeatable in all five lessons', () => {
  for (const id of ids) {
    const project = fresh(id);
    for (const on of [false, true, false]) {
      part(project, 'sg').state = on;
      const result = solve(project);
      assert.equal(result.verified, true, id);
      assert.equal(result.isolated, true, id);
      near(result.ledCurrentA, on ? 0.0038 : 0);
      near(result.collectorVoltageV, on ? 0.2 : 5);
      near(result.collectorCurrentA, on ? (5 - 0.2) / 4700 : 0);
    }
    simulation.clear(project);
    assert.equal(part(project, 'u1')._sc18CollectorVoltageV, undefined, id);
  }
});

test('059 voltmeter follows solved collector voltage with correct polarity and no stale disconnected reading', () => {
  const project = fresh(practiceId);
  const meter = part(project, 'v1');
  const red = part(project, 'v1-red');
  const black = part(project, 'v1-black');
  near(solve(project).collectorVoltageV, 5);
  near(meter._meter?.value, 5, 0.003);
  part(project, 'sg').state = true;
  near(solve(project).collectorVoltageV, 0.2);
  near(meter._meter?.value, 0.2, 0.003);
  assert.equal(meter._meter.mode, 'DCV');
  [red.probeTarget, black.probeTarget] = [black.probeTarget, red.probeTarget];
  solve(project);
  near(meter._meter?.value, -0.2, 0.003);
  [red.probeTarget, black.probeTarget] = [black.probeTarget, red.probeTarget];
  const redTarget = red.probeTarget;
  delete red.probeTarget;
  solve(project);
  assert.equal(Number.isFinite(meter._meter?.value), false, 'open probe must not look like a valid 0 V measurement');
  red.probeTarget = redTarget;
  solve(project);
  near(meter._meter?.value, 0.2, 0.003);
  const redLeadIndex = project.wires.findIndex(wire => wireKey(wire) === 'v1-red/PLUG|v1/V');
  assert.ok(redLeadIndex >= 0);
  const [redLead] = project.wires.splice(redLeadIndex, 1);
  solve(project);
  assert.equal(Number.isFinite(meter._meter?.value), false, 'disconnected V jack invalidates VCE');
  project.wires.splice(redLeadIndex, 0, redLead);
  solve(project);
  near(meter._meter?.value, 0.2, 0.003);
  const outputReturn = project.wires.splice(6, 1)[0];
  solve(project);
  assert.equal(Number.isFinite(meter._meter?.value), false, 'open G2 return invalidates VCE');
  project.wires.splice(6, 0, outputReturn);
  solve(project);
  near(meter._meter?.value, 0.2, 0.003);
});

test('independent supply switches and each open path suppress only the unavailable measurement', () => {
  for (const id of ids) {
    const project = fresh(id);
    part(project, 'sg').state = true;
    assert.ok(solve(project).verified);
    const g1 = part(project, 'g1');
    const g2 = part(project, 'g2');
    g1.sourceEnabled = false;
    let result = solve(project);
    assert.equal(result.inputReady, false, id + ' disabled G1');
    assert.equal(result.outputReady, true, id + ' valid G2');
    near(result.ledCurrentA, 0);
    near(result.collectorVoltageV, 5);
    g1.sourceEnabled = true;
    g2.sourceEnabled = false;
    result = solve(project);
    assert.equal(result.inputReady, true, id + ' valid G1');
    assert.equal(result.outputReady, false, id + ' disabled G2');
    near(result.ledCurrentA, 0.0038);
    assert.equal(Number.isFinite(result.collectorVoltageV), false);
    g2.sourceEnabled = true;
    const authored = project.wires.slice();
    for (const [index, wire] of authored.slice(0, 7).entries()) {
      project.wires = authored.filter(item => item !== wire);
      result = solve(project);
      assert.equal(result.verified, false);
      assert.equal(result.inputReady, index >= 4, id + ' input ' + wireKey(wire));
      assert.equal(result.outputReady, index < 4, id + ' output ' + wireKey(wire));
      assert.equal(conductors.check(project, byId, wire.from, wire.to).ok, true, 'repair allowed');
      project.wires = authored;
      assert.equal(solve(project).verified, true, 'reconnected path');
    }
  }
});

test('editor and native solver refuse cross-domain bridges, same-side bypasses and disguised wire roles', () => {
  for (const id of ids) {
    const project = fresh(id);
    part(project, 'sg').state = true;
    const faults = [
      [ep('g1', 'M'), ep('g2', 'M')],
      [ep('sg', '14'), ep('u1', '1')],
      [ep('rin', '2'), ep('u1', '4')],
      [ep('u1', '4'), ep('g2', 'P')]
    ];
    for (const [from, to] of faults) {
      assert.equal(conductors.check(project, byId, from, to).ok, false, id + ' ' + edgeName(from) + ' > ' + edgeName(to));
      project.wires.push(makeWire(from, to, 'MEASURE'));
      const invalid = solve(project);
      assert.equal(invalid.verified, false);
      assert.equal(invalid.isolated, false);
      assert.equal(Number.isFinite(invalid.collectorVoltageV), false);
      project.wires.pop();
      assert.ok(solve(project).verified);
    }
    project.junctions = [{ id: 'bridge', x: 5, y: 5 }];
    project.wires.push(makeWire(ep('sg', '14'), { j: 'bridge' }));
    assert.equal(conductors.check(project, byId, { j: 'bridge' }, ep('u1', '4')).ok, false, id + ' junction');
    project.wires.push(makeWire({ j: 'bridge' }, ep('u1', '4')));
    const indirect = solve(project);
    assert.equal(indirect.isolated, false);
    assert.equal(indirect.verified, false);
  }
});

test('exchanging either pair of optocoupler pins cannot produce a verified measurement', () => {
  for (const id of ids) {
    for (const [first, second] of [['1', '2'], ['3', '4']]) {
      const project = fresh(id);
      part(project, 'sg').state = true;
      assert.equal(solve(project).verified, true);
      for (const wire of project.wires) {
        for (const terminal of [wire.from, wire.to]) {
          if (terminal.c !== 'u1') continue;
          if (terminal.p === first) terminal.p = second;
          else if (terminal.p === second) terminal.p = first;
        }
      }
      const result = solve(project);
      assert.equal(result.verified, false, id + ' swapped ' + first + '/' + second);
      assert.equal(result.transistorOn, false, id);
      if (id === practiceId && first === '3') assert.equal(Number.isFinite(part(project, 'v1')._meter?.value), false, id);
    }
  }
});

test('all five lessons open and accept the pupil input control and ordered inquiry sequence', async () => {
  const opened = [];
  Object.assign(runtime.ctx, {
    CCSSimulation: simulation,
    DTSStudio: { load(project) { opened.push(project.tutorialLesson.id); } }
  });
  runtime.ctx.DTSEditor.byId = byId;
  runtime.ctx.DTSEditor.render = () => {};
  runtime.ctx.DTSEditor.getProject = () => null;
  runtime.ctx.setTimeout = () => 0;
  for (const id of ids) {
    await mode.open(id);
    const project = fresh(id);
    assert.equal(mode.setSc18OptoInput(project, 'on'), true, id + ' on');
    assert.equal(part(project, 'sg').state, true);
    near(solve(project).collectorVoltageV, 0.2);
    assert.equal(mode.setSc18OptoInput(project, 'off'), true, id + ' off');
    assert.equal(part(project, 'sg').state, false);
    near(solve(project).collectorVoltageV, 5);
    assert.equal(mode.setSc18OptoInput(project, 'invalid'), false);
    assert.equal(part(project, 'sg').state, false);
    const steps = Array.from(lessons.byId[id].beginnerSteps);
    const indices = [/tahmin/i, /kanıt/i, /neden.sonuç/i, /öz değerlendirme/i].map(pattern => steps.findIndex(step => pattern.test(step)));
    assert.ok(indices.every((index, prior) => index >= 0 && (!prior || index > indices[prior - 1])), id + ' ordered inquiry');
  }
  assert.deepEqual(opened, ids);
  assert.deepEqual(runtime.errors, []);
});

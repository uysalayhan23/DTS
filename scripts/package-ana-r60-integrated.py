#!/usr/bin/env python3
"""Developer-only TEST-ONLY package: exact ANA dashboard + accepted K4, no source edits."""
import argparse
import hashlib
import importlib.util
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

DIST_TREE = 'b2ca5794cf2210b9b3dd037e416a9fa2bcb49576'
DASHBOARD = '3ec979f2c127f62dbaf93fa507fb01cbbf0cb808'
MERGED = 'b539f87ba4cb9d556ec9cd0d1537603d854be75c'
K4_SHA = '263f0a94637903ebac4327b89d7ab06a1eeeec5574ac19537b0a198882c50707'
K4_BLOB = '3263baceaf6af3d275935c862e7bf8a15a44622d'
ANCHOR = b'      </div>\n      <button id="teachCenter36Open"'
CARD = ('        <a id="labK4Entry" class="design-card tutorial-card" href="lab-k4/index.html" style="text-decoration:none"><span class="mode-number">08</span><svg viewBox="0 0 80 60" aria-hidden="true"><circle cx="23" cy="30" r="15"/><circle cx="23" cy="30" r="7"/><path d="M38 30h8M53 12h18v36H53zM57 18v24M67 18v24"/></svg><strong>MOTORLAR VE TRANSFORMATÖRLER LABORATUVARI</strong><span>Asenkron motor, transformatör ve zigzag atölyeleri.<br>Tek merkezden üç deney ortamına eriş.</span><b>Elektrik makineleri laboratuvarını aç →</b></a>\n').encode('utf-8')


def git_hash(kind, data):
    return hashlib.sha1(f'{kind} {len(data)}\0'.encode() + data).hexdigest()


def require(ok, message):
    if not ok:
        raise ValueError(message)


def overlay(dashboard, k4):
    require(git_hash('blob', dashboard) == DASHBOARD, 'Wrong ANA dashboard')
    require(len(k4) == 18111136 and hashlib.sha256(k4).hexdigest() == K4_SHA
            and git_hash('blob', k4) == K4_BLOB, 'Wrong K4 source')
    require(dashboard.count(ANCHOR) == 1 and b'id="labK4Entry"' not in dashboard,
            'Missing or ambiguous insertion point')
    require(b'id="dts-k4-return"' in k4 and b'href="../index.html"' in k4,
            'Missing K4 return route')
    result = dashboard.replace(ANCHOR, CARD + ANCHOR, 1)
    require(git_hash('blob', result) == MERGED and result.replace(CARD, b'', 1) == dashboard,
            'Noncanonical dashboard merge')
    return result


def recover(root, work):
    qa = work / 'qa'
    for folder in ('k4-final-acceptance', 'k4-q2-studio', 'k4-cycles-release'):
        source = root / 'qa' / folder
        target = qa / folder
        shutil.copytree(source / 'parts', target / 'parts')
        for name in ('restore.py', 'BASLAT.bat', 'transport.json'):
            if (source / name).is_file():
                shutil.copyfile(source / name, target / name)
    q2 = qa / 'k4-q2-studio'
    cycles = qa / 'k4-cycles-release'
    subprocess.run([sys.executable, str(q2 / 'restore.py')], check=True)
    output = work / 'cycles-product'
    subprocess.run([sys.executable, str(cycles / 'restore.py'), str(q2 / 'product'), str(output)], check=True)
    canonical = work / 'canonical-k4.html'
    subprocess.run([sys.executable, str(root / 'qa/k4-cycles-release/integration/prepare_return.py'),
                    str(output / 'index.html'), str(canonical)], check=True)
    return canonical.read_bytes()


def tree_hash(files):
    nodes = {}
    for path, data in files.items():
        node = nodes
        parts = path.split('/')
        for part in parts[:-1]:
            node = node.setdefault(part, {})
        node[parts[-1]] = data
    def build(node):
        entries = []
        for name, value in node.items():
            directory = isinstance(value, dict)
            digest = build(value) if directory else git_hash('blob', value)
            mode = b'40000' if directory else b'100644'
            key = name.encode('utf-8') + (b'/' if directory else b'')
            entries.append((key, mode + b' ' + name.encode('utf-8') + b'\0' + bytes.fromhex(digest)))
        return git_hash('tree', b''.join(value for _, value in sorted(entries)))
    return build(nodes)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('--source', type=Path, default=Path(__file__).resolve().parent.parent)
    p.add_argument('--canonical-k4', type=Path, help='Previously verified exact K4 HTML; otherwise recover from repository carriers')
    p.add_argument('--output', type=Path, required=True)
    a = p.parse_args()
    root, output = a.source.resolve(), a.output.resolve()
    require('TEST-ONLY' in output.name and output.suffix == '.zip', 'Explicit TEST-ONLY ZIP name required')
    require(not output.exists() and not output.with_suffix('.json').exists()
            and not output.with_suffix('.sha256').exists(), 'Output already exists')
    require(root not in output.parents, 'Output must be outside source')
    require(git_hash('blob', (root / 'scripts/package.py').read_bytes()) == 'cecc644f6dddf5184735574e4a29b412829111d9',
            'Unexpected packaging source')
    spec = importlib.util.spec_from_file_location('dts_package', root / 'scripts/package.py')
    pack = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(pack)
    names = pack.source_files()
    data = {name: (root / name).read_bytes() for name in names}
    require(tree_hash({n[5:]: b for n, b in data.items() if n.startswith('dist/')}) == DIST_TREE,
            'Full dist tree mismatch; no historical or partial fallback')
    require('dist/lab-k4/index.html' not in data, 'K4 already present')
    require('dist/sensor-lab-hub-sen12c.html' in data, 'SEN target absent')
    with tempfile.TemporaryDirectory(prefix='ana-k4-build-') as t:
        work = Path(t)
        k4 = a.canonical_k4.read_bytes() if a.canonical_k4 else recover(root, work)
        merged = overlay(data['dist/index.html'], k4)
        stage = work / 'stage'
        data['dist/index.html'] = merged
        data['dist/lab-k4/index.html'] = k4
        for name, value in data.items():
            target = stage / name
            target.parent.mkdir(parents=True, exist_ok=True)
            target.write_bytes(value)
        (stage / 'scripts').mkdir()
        shutil.copyfile(root / 'scripts/package.py', stage / 'scripts/package.py')
        pending = work / output.name
        subprocess.run([sys.executable, str(stage / 'scripts/package.py'), '--output', str(pending)], check=True)
        output.parent.mkdir(parents=True, exist_ok=True)
        created = []
        try:
            for src, dst in ((pending.with_suffix('.json'), output.with_suffix('.json')),
                             (pending.with_suffix('.sha256'), output.with_suffix('.sha256')), (pending, output)):
                with src.open('rb') as inp, dst.open('xb') as out:
                    created.append(dst)
                    shutil.copyfileobj(inp, out)
        except BaseException:
            for path in created:
                path.unlink(missing_ok=True)
            raise
    print('TEST-ONLY; final Windows/Edge and shared product acceptance not implied.')


if __name__ == '__main__':
    main()

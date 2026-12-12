"""Verify/restore historical K4 raw PNGs from indexed Git blobs; never run renders."""
import argparse
import hashlib
import json
import os
from pathlib import Path
import tempfile

PREFIX = 'qa/k4-cycles-release/evidence/render/'
NAMES = ('abb.png', 'motor-detail.png', 'motor.png', 'trafo-detail.png', 'trafo.png', 'zigzag.png')


def sha(data):
    return hashlib.sha256(data).hexdigest()


def git_sha(data):
    return hashlib.sha1(b'blob ' + str(len(data)).encode('ascii') + b'\0' + data).hexdigest()


def load_plan(path):
    plan = json.loads(path.read_text(encoding='utf-8'))
    if plan.get('historical_acceptance_only') is not True or set(plan['files']) != set(NAMES):
        raise ValueError('Unexpected render evidence identity')
    if plan['part_count'] != 105 or plan['chunk_size'] != 786432:
        raise ValueError('Unexpected chunk geometry')
    seen = set()
    for name in NAMES:
        item = plan['files'][name]
        total = 0
        for i, part in enumerate(item['parts']):
            expected = PREFIX + 'parts/' + Path(name).stem + f'/{i:02d}.bin'
            if part['path'] != expected or expected in seen:
                raise ValueError('Unexpected or duplicate path: ' + expected)
            seen.add(expected)
            size = part['bytes']
            if not 0 < size <= plan['chunk_size'] or (i < len(item['parts']) - 1 and size != plan['chunk_size']):
                raise ValueError('Invalid chunk length: ' + expected)
            total += size
        if total != item['bytes']:
            raise ValueError('File length mismatch: ' + name)
    if len(seen) != 105:
        raise ValueError('Part count mismatch')
    return plan


def verify(plan, repo):
    report = {'present': 0, 'verified': 0, 'missing': [], 'invalid': [], 'complete_pngs': [],
              'expected': 105, 'historical_acceptance_only': True, 'new_candidate_browser': 'NOT_RUN'}
    for name in NAMES:
        item = plan['files'][name]
        digest = hashlib.sha256()
        complete = True
        for part in item['parts']:
            path = repo / part['path']
            if not path.is_file():
                report['missing'].append(part['path']); complete = False; continue
            report['present'] += 1
            data = path.read_bytes()
            if len(data) != part['bytes'] or sha(data) != part['sha256'] or git_sha(data) != part['git_blob']:
                report['invalid'].append(part['path']); complete = False; continue
            report['verified'] += 1
            digest.update(data)
        if complete:
            if digest.hexdigest() == item['sha256']:
                report['complete_pngs'].append(name)
            else:
                report['invalid'].append(name + ': assembled hash mismatch')
    report['status'] = 'COMPLETE' if report['verified'] == 105 and len(report['complete_pngs']) == 6 and not report['invalid'] else 'INCOMPLETE'
    return report


def restore(plan, repo, output):
    report = verify(plan, repo)
    if report['status'] != 'COMPLETE':
        raise ValueError('Evidence incomplete or corrupt; no output created')
    if output.exists():
        raise FileExistsError(output)
    output.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=output.parent) as tmp:
        stage = Path(tmp) / 'restored'
        stage.mkdir()
        for name in NAMES:
            item = plan['files'][name]
            data = b''.join((repo / p['path']).read_bytes() for p in item['parts'])
            if len(data) != item['bytes'] or sha(data) != item['sha256']:
                raise ValueError('Source changed during restore: ' + name)
            (stage / name).write_bytes(data)
        if output.exists():
            raise FileExistsError(output)
        os.rename(stage, output)
    return report


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('repo', type=Path)
    p.add_argument('--plan', type=Path, default=Path(__file__).with_name('raw-render-manifest.json'))
    p.add_argument('--output', type=Path, help='Optional new output directory; requires all 105 parts')
    args = p.parse_args()
    plan = load_plan(args.plan)
    result = restore(plan, args.repo, args.output) if args.output else verify(plan, args.repo)
    print(json.dumps(result, indent=2))
    return 0 if result['status'] == 'COMPLETE' else 2


if __name__ == '__main__':
    raise SystemExit(main())

"""Build six-stage K4 REVIEW candidate, preserving the five exact historical stage pins."""
import argparse
import hashlib
import json
from pathlib import Path
from build_candidate import build
from apply_waveform import transform, ANCHOR

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('accepted', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    original = args.accepted.read_bytes()
    prior, stages = build(original)
    source = Path(__file__).with_name('waveform-guide.js').read_text(encoding='utf-8')
    result = transform(prior, source)
    start, end = b'const pages={', b';const nav='
    def pages(raw):
        if raw.count(start) != 1 or raw.count(end) != 1:
            raise ValueError('Ambiguous embedded pages')
        return raw.split(start, 1)[1].split(end, 1)[0]
    if pages(result) != pages(original):
        raise ValueError('Embedded page source changed')
    stages.append({'stage': 'apply_waveform.py', 'bytes': len(result),
                   'sha256': hashlib.sha256(result).hexdigest()})
    with args.output.open('xb') as output:
        output.write(result)
    print(json.dumps({'status':'REVIEW','stages':stages,'browser':'NOT_RUN','windows_edge':'NOT_RUN'}, indent=2))

if __name__ == '__main__':
    main()

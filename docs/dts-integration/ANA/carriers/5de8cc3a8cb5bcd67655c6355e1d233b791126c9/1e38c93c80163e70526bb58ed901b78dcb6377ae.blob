"""Append the waveform guide to the exact five-stage K4 quality REVIEW candidate."""
import hashlib
from pathlib import Path
import sys

BASE = 'c0ce02c7cd7a05b4cb75f391727bec42c30ae55fa1cb705c1626290eab7f45f8'
ANCHOR = b'  k4PhasorGuide();\n  function suspend()'

def transform(raw, source):
    if hashlib.sha256(raw).hexdigest() != BASE:
        raise ValueError('Wrong five-stage K4 candidate identity')
    if raw.count(ANCHOR) != 1 or b'function k4WaveformGuide' in raw:
        raise ValueError('Wrong or duplicate insertion boundary')
    if not source.startswith('function k4WaveformGuide(){') or '</script' in source.lower():
        raise ValueError('Invalid waveform source')
    replacement = b'  k4PhasorGuide();\n' + source.strip().encode('utf-8') + b'\n  k4WaveformGuide();\n  function suspend()'
    out = raw.replace(ANCHOR, replacement, 1)
    if out.replace(replacement, ANCHOR, 1) != raw:
        raise ValueError('Non-additive change')
    return out

if __name__ == '__main__':
    a, b = map(Path, sys.argv[1:])
    out = transform(a.read_bytes(), Path(__file__).with_name('waveform-guide.js').read_text(encoding='utf-8'))
    with b.open('xb') as f:
        f.write(out)
    print(len(out), hashlib.sha256(out).hexdigest())

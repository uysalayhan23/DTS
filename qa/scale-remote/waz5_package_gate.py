#!/usr/bin/env python3
"""SCALE B125: offline pre-package gate for exact recovered WAZ5 CAD assets.
Run on ANA's staging checkout, never on an already published product.
Default: verify only. --prepare may create the missing deterministic STEP ZIP;
it never edits links, package allowlists, source files or existing files.
"""
import argparse
import hashlib
import io
import json
import os
from pathlib import Path
import tempfile
import zipfile

REL = Path('dist/assets/cad/8540300000')
STEP = '8540300000.stp'
DXF = '8540300000_DXF.zip'
ZIP = '8540300000_STEP.zip'
EXPECTED = {
    STEP: (3701014, 'ccc071c3ada21ec698ae07715ebc143c942b6e449da32d806423a6035f98bd20', '401a902170b17e5c3c0e8195b6cfb3c67df29bbb'),
    DXF: (70081, '319047c3c69af2df3f033534db2fbafc195cdab5966319fb9f0ac067b8f03c03', '32e9d014134835c8896c8c489212f4062070bc31'),
    ZIP: (3701140, '8cdf6d635d1997588a8c6bac27eeb4b555fd35d3262c551b652a3bb2581e5469', 'fd262f2343374879a3f362584c9400270c91fd1f'),
}
MEMBERS = {
    'back': '01e301b00ddc2357df2e145c075a997b527f152c2c32c52f49ef059bcbc2ca65',
    'bottom': '301943e2f1112fa90739b220275c8c995f50bc9bec551d3c1f5f6ea1794be20e',
    'front': 'd7c8641d27a2a2bb12d9a416502cc6a8c3e360678684a0f66d82b7d93a7ed417',
    'left': '5d11fedabe326042fb4e22553387d5fb35424eda0570fa728370f03d90bb5ba0',
    'right': '924a0e4e86b4abf692a71dd85917c99c8d5a9802674eed13e4d3ae585cd8a3d3',
    'top': 'ca3a4786fc35b146dc56184bceec551861bd3753faf7f65a93fd3c343e69684f',
}

def identity(data):
    return (len(data), hashlib.sha256(data).hexdigest(),
            hashlib.sha1(b'blob '+str(len(data)).encode('ascii')+b'\0'+data).hexdigest())

def verify(data, name):
    if identity(data) != EXPECTED[name]:
        raise ValueError('Exact identity mismatch: '+name)
    return data

def checked_directory(root):
    root = Path(root).absolute()
    # Reject redirected components in the staging path. The caller owns the staging directory.
    for p in [*reversed(root.parents), root, *(root.joinpath(*REL.parts[:i]) for i in range(1,len(REL.parts)+1))]:
        if p.is_symlink() or (hasattr(p, 'is_junction') and p.is_junction()):
            raise ValueError('Redirected staging directory: '+str(p))
    directory = root/REL
    if not directory.is_dir():
        raise FileNotFoundError(str(directory))
    return directory

def read_exact(directory, name):
    p = directory/name
    if p.is_symlink() or not p.is_file():
        raise ValueError('Missing or redirected CAD file: '+name)
    return verify(p.read_bytes(), name)

def step_zip(step):
    verify(step, STEP)
    buf = io.BytesIO()
    zi = zipfile.ZipInfo(STEP, (1980,1,1,0,0,0))
    zi.create_system = 0
    zi.external_attr = 0x20
    zi.compress_type = zipfile.ZIP_STORED
    with zipfile.ZipFile(buf, 'w') as z:
        z.writestr(zi, step)
    data = verify(buf.getvalue(), ZIP)
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        if z.namelist() != [STEP] or z.testzip() is not None or z.read(STEP) != step:
            raise ValueError('STEP archive integrity failure')
    return data

def verify_dxf(data):
    verify(data, DXF)
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        if sorted(z.namelist()) != sorted('8540300000_'+v+'.DXF' for v in MEMBERS) or z.testzip() is not None:
            raise ValueError('DXF archive inventory or CRC mismatch')
        for v, sha in MEMBERS.items():
            if hashlib.sha256(z.read('8540300000_'+v+'.DXF')).hexdigest() != sha:
                raise ValueError('DXF member mismatch: '+v)

def publish_new(directory, data):
    # Fully write and verify a same-directory temporary file before creating the
    # destination using a no-replace hard link. Unsupported filesystems fail closed.
    target = directory/ZIP
    with tempfile.NamedTemporaryFile(prefix='.waz5-', dir=directory, delete=False) as f:
        tmp = Path(f.name)
        try:
            f.write(data)
            f.flush()
            os.fsync(f.fileno())
        except BaseException:
            f.close()
            tmp.unlink(missing_ok=True)
            raise
    try:
        verify(tmp.read_bytes(), ZIP)
        os.link(tmp, target)
    finally:
        tmp.unlink(missing_ok=True)

def gate(root, prepare=False):
    directory = checked_directory(root)
    step = read_exact(directory, STEP)
    dxf = read_exact(directory, DXF)
    verify_dxf(dxf)
    data = step_zip(step)
    target = directory/ZIP
    if target.is_symlink():
        raise ValueError('Redirected STEP ZIP')
    if target.exists():
        if read_exact(directory, ZIP) != data:
            raise ValueError('Different deterministic archive')
        action = 'verified-existing'
    elif prepare:
        publish_new(directory, data)
        action = 'created-exact-archive'
    else:
        raise FileNotFoundError('STEP ZIP missing; run --prepare in staging only')
    # Recheck all three on disk. No links or other product paths are changed.
    receipt = {}
    for name in (STEP, DXF, ZIP):
        size, sha, blob = identity(read_exact(directory, name))
        receipt[str((REL/name).as_posix())] = {'bytes': size, 'sha256': sha, 'gitBlob': blob}
    return {'schema': 'scale-waz5-package-gate-v1', 'status': 'PASS', 'action': action,
            'files': receipt, 'dxfMembers': len(MEMBERS), 'runtimeActivation': False,
            'physicalBindingAllowed': False, 'coordinateCredit': 0}

def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument('staging_root')
    p.add_argument('--prepare', action='store_true')
    args = p.parse_args()
    print(json.dumps(gate(args.staging_root, args.prepare), sort_keys=True, indent=2))

if __name__ == '__main__':
    main()

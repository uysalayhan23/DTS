#!/usr/bin/env python3
"""Restore exact WAZ5 CAD files from the archived original; no network or packages.
Usage: python WAZ5-B123-Restore.py ORIGINAL_ARTIFACT.zip OUTPUT_DIRECTORY
Does not edit project source, enable links or publish a product.
"""
import argparse
import hashlib
import io
from pathlib import Path
import tempfile
import zipfile

ARTIFACT = (640587, 'aa982bc04e0a8379511499c94264d45f129c2300abd58a12020fa44c4ed302f2', 'c6a7a4855cfba8267c19ebb26e853c996e1377d6')
EXPECTED = {
    '8540300000_DXF.zip': (70081, '319047c3c69af2df3f033534db2fbafc195cdab5966319fb9f0ac067b8f03c03', '32e9d014134835c8896c8c489212f4062070bc31'),
    '8540300000.stp': (3701014, 'ccc071c3ada21ec698ae07715ebc143c942b6e449da32d806423a6035f98bd20', '401a902170b17e5c3c0e8195b6cfb3c67df29bbb'),
    '8540300000_STEP.zip': (3701140, '8cdf6d635d1997588a8c6bac27eeb4b555fd35d3262c551b652a3bb2581e5469', 'fd262f2343374879a3f362584c9400270c91fd1f'),
}

def identity(data):
    return len(data), hashlib.sha256(data).hexdigest(), hashlib.sha1(b'blob '+str(len(data)).encode('ascii')+b'\0'+data).hexdigest()

def verify(data, expected, label):
    if identity(data) != expected:
        raise ValueError('Identity mismatch: '+label)


def restore(artifact, output):
    source = Path(artifact).read_bytes()
    verify(source, ARTIFACT, 'original artifact')
    with zipfile.ZipFile(io.BytesIO(source)) as z:
        if z.testzip() is not None:
            raise ValueError('Artifact CRC failure')
        files = {name: z.read('cad/'+name) for name in ('8540300000_DXF.zip', '8540300000.stp')}
    with zipfile.ZipFile(io.BytesIO(files['8540300000_DXF.zip'])) as z:
        if z.testzip() is not None or sorted(z.namelist()) != sorted('8540300000_'+v+'.DXF' for v in ('top','bottom','front','back','left','right')):
            raise ValueError('DXF ZIP inventory or CRC mismatch')
    step = files['8540300000.stp']
    buf = io.BytesIO()
    zi = zipfile.ZipInfo('8540300000.stp', (1980,1,1,0,0,0))
    zi.create_system = 0
    zi.external_attr = 0x20
    zi.compress_type = zipfile.ZIP_STORED
    with zipfile.ZipFile(buf,'w') as z:
        z.writestr(zi, step)
    files['8540300000_STEP.zip'] = buf.getvalue()
    with zipfile.ZipFile(io.BytesIO(files['8540300000_STEP.zip'])) as z:
        if z.testzip() is not None or z.namelist()!=['8540300000.stp'] or z.read('8540300000.stp')!=step:
            raise ValueError('STEP ZIP CRC or member mismatch')
    for name, data in files.items():
        verify(data, EXPECTED[name], name)
    root = Path(output)
    # Validate all existing destinations before writing any files.
    for name in files:
        p=root/name
        if p.is_symlink() or (p.exists() and (not p.is_file() or identity(p.read_bytes())!=EXPECTED[name])):
            raise FileExistsError('Refusing to replace different destination: '+str(p))
    root.mkdir(parents=True, exist_ok=True)
    for name,data in files.items():
        p=root/name
        if not p.exists():
            # Exclusive create: never overwrite a file appearing after validation.
            with p.open('xb') as f:
                f.write(data)
        verify(p.read_bytes(), EXPECTED[name], str(p))
    return {name: identity((root/name).read_bytes()) for name in files}

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('artifact')
    parser.add_argument('output')
    args=parser.parse_args()
    for name,result in restore(args.artifact,args.output).items():
        print(name, *result)

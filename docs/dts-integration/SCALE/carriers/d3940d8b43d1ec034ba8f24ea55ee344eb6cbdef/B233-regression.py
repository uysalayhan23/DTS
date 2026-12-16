import json, os, tempfile, unittest, zipfile
from pathlib import Path
import waz5_package_gate as g

ARCHIVE=Path(os.environ['WAZ5_TEST_CAD_ARCHIVE'])
class EvidenceGateTest(unittest.TestCase):
    def setUp(self):
        self.tmp=tempfile.TemporaryDirectory();self.root=Path(self.tmp.name);self.d=self.root/g.REL;self.d.mkdir(parents=True)
        with zipfile.ZipFile(ARCHIVE) as z:
            for n in (g.STEP,g.DXF): (self.d/n).write_bytes(z.read(n))
        self.record={'article':'8540300000','physicalBindingAllowed':False,'coordinateCredit':0,'terminalCoordinateStatus':'unverified','files':[{'path':g.REL.relative_to('dist').as_posix()+'/'+n,'bytes':g.EXPECTED[n][0],'sha256':g.EXPECTED[n][1]} for n in (g.DXF,g.STEP)],'stepDownloadArchive':{'path':g.REL.relative_to('dist').as_posix()+'/'+g.ZIP,'bytes':g.EXPECTED[g.ZIP][0],'sha256':g.EXPECTED[g.ZIP][1],'member':g.STEP,'memberBytes':g.EXPECTED[g.STEP][0],'memberSha256':g.EXPECTED[g.STEP][1]}}
        self.meta=self.d/'cad-geometry-evidence.json';self.js=self.root/'dist/physical-metadata.js';self.write()
    def tearDown(self): self.tmp.cleanup()
    def write(self):
        self.meta.write_text(json.dumps({'record':self.record}));self.js.write_text('rawCadEvidence:Object.freeze('+json.dumps(self.record)+'),\n')
    def prepare(self): return g.gate(self.root,True,True)
    def fails_closed(self):
        with self.assertRaises(ValueError): self.prepare()
        self.assertFalse((self.d/g.ZIP).exists())
    def test_prepare_exact(self):
        self.assertTrue(self.prepare()['evidenceVerified'])
        with zipfile.ZipFile(ARCHIVE) as z: self.assertEqual((self.d/g.ZIP).read_bytes(),z.read(g.ZIP))
    def test_existing(self):
        self.prepare();self.assertEqual(g.gate(self.root,False,True)['action'],'verified-existing')
    def test_missing(self): self.meta.unlink();self.fails_closed()
    def test_mismatch(self): self.record['article']='other';self.meta.write_text(json.dumps({'record':self.record}));self.fails_closed()
    def test_wrong_article(self): self.record['article']='other';self.write();self.fails_closed()
    def test_binding(self): self.record['physicalBindingAllowed']=True;self.write();self.fails_closed()
    def test_bool_credit(self): self.record['coordinateCredit']=False;self.write();self.fails_closed()
    def test_wrong_path(self): self.record['files'][0]['path']='../bad';self.write();self.fails_closed()
    def test_wrong_sha(self): self.record['files'][0]['sha256']='0'*64;self.write();self.fails_closed()
    def test_wrong_archive(self): self.record['stepDownloadArchive']['memberBytes']=0;self.write();self.fails_closed()
    def test_dup_key(self): self.js.write_text(self.js.read_text().replace('"article":','"article":"bad", "article":'));self.fails_closed()
    def test_dup_record(self): self.js.write_text(self.js.read_text()*2);self.fails_closed()
    def test_symlink(self): self.meta.unlink();self.meta.symlink_to(self.js);self.fails_closed()
    def test_wrong_raw(self): (self.d/g.STEP).write_bytes(b'wrong');self.fails_closed()
    def test_legacy(self): self.meta.unlink();self.assertFalse(g.gate(self.root,True)['evidenceVerified'])
if __name__=='__main__': unittest.main(verbosity=2)

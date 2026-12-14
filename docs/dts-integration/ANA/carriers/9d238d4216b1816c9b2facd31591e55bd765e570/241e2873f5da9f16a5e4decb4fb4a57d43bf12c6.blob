"""Run with WAZ5_TEST_CAD_DIR pointing to the exact three original CAD files."""
import os
from pathlib import Path
import shutil
import tempfile
import unittest
from unittest.mock import patch
import waz5_package_gate as g

SRC = Path(os.environ['WAZ5_TEST_CAD_DIR'])

class GateTest(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.root = Path(self.tmp.name)
        self.d = self.root/g.REL
        self.d.mkdir(parents=True)
        for name in (g.STEP, g.DXF):
            shutil.copyfile(SRC/name, self.d/name)

    def tearDown(self):
        self.tmp.cleanup()

    def prepare(self):
        return g.gate(self.root, True)

    def assert_no_zip(self):
        self.assertFalse((self.d/g.ZIP).exists())
        self.assertEqual(list(self.d.glob('.waz5-*')), [])

    def test_verify_missing_no_write(self):
        with self.assertRaises(FileNotFoundError): g.gate(self.root)
        self.assert_no_zip()

    def test_prepare_exact(self):
        self.assertEqual(self.prepare()['action'], 'created-exact-archive')
        self.assertEqual((self.d/g.ZIP).read_bytes(), (SRC/g.ZIP).read_bytes())

    def test_idempotence(self):
        self.prepare(); p = self.d/g.ZIP; before = p.stat().st_mtime_ns
        self.assertEqual(self.prepare()['action'], 'verified-existing')
        self.assertEqual(p.stat().st_mtime_ns, before)

    def test_verify_existing(self):
        shutil.copyfile(SRC/g.ZIP, self.d/g.ZIP)
        self.assertEqual(g.gate(self.root)['status'], 'PASS')

    def test_receipt(self):
        r = self.prepare()
        self.assertEqual(len(r['files']), 3)
        for n in g.EXPECTED:
            f = r['files'][(g.REL/n).as_posix()]
            self.assertEqual((f['bytes'], f['sha256'], f['gitBlob']), g.EXPECTED[n])
        self.assertEqual(r['dxfMembers'], 6)
        self.assertFalse(r['runtimeActivation'])
        self.assertFalse(r['physicalBindingAllowed'])
        self.assertEqual(r['coordinateCredit'], 0)

    def test_bad_step(self):
        (self.d/g.STEP).write_bytes(b'bad')
        with self.assertRaises(ValueError): self.prepare()
        self.assert_no_zip()

    def test_bad_dxf(self):
        (self.d/g.DXF).write_bytes(b'bad')
        with self.assertRaises(ValueError): self.prepare()
        self.assert_no_zip()

    def test_wrong_zip_never_overwritten(self):
        p = self.d/g.ZIP; p.write_bytes(b'bad')
        with self.assertRaises(ValueError): self.prepare()
        self.assertEqual(p.read_bytes(), b'bad')

    def test_missing_step(self):
        (self.d/g.STEP).unlink()
        with self.assertRaises(ValueError): self.prepare()
        self.assert_no_zip()

    def test_missing_dxf(self):
        (self.d/g.DXF).unlink()
        with self.assertRaises(ValueError): self.prepare()
        self.assert_no_zip()

    def test_missing_directory(self):
        with self.assertRaises(FileNotFoundError): g.gate(self.root/'missing', True)

    def test_step_symlink(self):
        p = self.d/g.STEP; p.unlink(); p.symlink_to(SRC/g.STEP)
        with self.assertRaises(ValueError): self.prepare()
        self.assert_no_zip()

    def test_zip_symlink(self):
        p = self.d/g.ZIP; p.symlink_to(SRC/g.ZIP)
        with self.assertRaises(ValueError): self.prepare()
        self.assertTrue(p.is_symlink())

    def test_dangling_zip_symlink(self):
        p = self.d/g.ZIP; p.symlink_to(self.root/'absent')
        with self.assertRaises(ValueError): self.prepare()
        self.assertTrue(p.is_symlink())

    def test_directory_symlink(self):
        alias = self.root/'alias'; alias.symlink_to(self.root, target_is_directory=True)
        with self.assertRaises(ValueError): g.gate(alias, True)
        self.assert_no_zip()

    def test_no_replace_race(self):
        real = os.link
        def race(src, dst):
            Path(dst).write_bytes(b'concurrent')
            real(src, dst)
        with patch.object(g.os, 'link', race):
            with self.assertRaises(FileExistsError): self.prepare()
        self.assertEqual((self.d/g.ZIP).read_bytes(), b'concurrent')
        self.assertEqual(list(self.d.glob('.waz5-*')), [])

    def test_unsupported_fs_fails_closed(self):
        with patch.object(g.os, 'link', side_effect=OSError('unsupported')):
            with self.assertRaises(OSError): self.prepare()
        self.assert_no_zip()

    def test_other_files_unchanged(self):
        p = self.root/'index.html'; p.write_bytes(b'untouched')
        raw_before = [(self.d/n).read_bytes() for n in (g.STEP,g.DXF)]
        self.prepare()
        self.assertEqual(p.read_bytes(), b'untouched')
        self.assertEqual([(self.d/n).read_bytes() for n in (g.STEP,g.DXF)], raw_before)

if __name__ == '__main__': unittest.main(verbosity=2)

import unittest
from update_er_phones import extract_number

class AuditTests(unittest.TestCase):
    def test_direct(self):
        self.assertEqual(extract_number("응급실 직통: 02-3779-1199", "1661-7575"), "02-3779-1199")
    def test_nursing(self):
        self.assertEqual(extract_number("문의전화 02-3779-1199 (응급실 간호)", "1661-7575"), "02-3779-1199")
    def test_generic(self):
        self.assertIsNone(extract_number("대표번호 02-1234-5678 응급실 운영", "02-1234-5678"))
    def test_ambiguous(self):
        self.assertIsNone(extract_number("응급실 직통: 02-1111-2222 응급실 전화: 02-3333-4444", "1661-7575"))
    def test_same_as_representative(self):
        self.assertIsNone(extract_number("응급실 전화: 02-1111-2222", "02-1111-2222"))
if __name__ == "__main__":
    unittest.main()

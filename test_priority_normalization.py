import unittest

from database import normalize_priority, normalize_status


class PriorityNormalizationTests(unittest.TestCase):
    def test_priority_is_normalized_to_title_case(self):
        self.assertEqual(normalize_priority("high"), "High")
        self.assertEqual(normalize_priority("HIGH"), "High")
        self.assertEqual(normalize_priority("medium"), "Medium")
        self.assertEqual(normalize_priority("low"), "Low")

    def test_status_is_normalized_to_canonical_values(self):
        self.assertEqual(normalize_status("open"), "Open")
        self.assertEqual(normalize_status("solved"), "Resolved")
        self.assertEqual(normalize_status("closed"), "Resolved")
        self.assertEqual(normalize_status("in progress"), "In Progress")


if __name__ == "__main__":
    unittest.main()

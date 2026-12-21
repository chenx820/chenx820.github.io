import io
import json
import os
import unittest
from unittest.mock import patch
from datetime import datetime, timezone

from scripts.visitors import main, query, snapshot


class VisitorStatistics(unittest.TestCase):
    def setUp(self):
        self.now = datetime(2026, 12, 17, 20, tzinfo=timezone.utc)
        self.totals = {
            "metadata": {"timeZone": "Asia/Shanghai"},
            "rows": [{"metricValues": [{"value": "8"}, {"value": "41"}]}],
        }

    @patch.dict(os.environ, GA4_PROPERTY_ID="123", GA4_ACCESS_TOKEN="test-only")
    @patch("scripts.visitors.Path.write_text")
    @patch("scripts.visitors.urlopen")
    def test_token_used_for_request_only(self, open_report, write):
        response = {"reports": [self.totals, {}]}
        open_report.return_value = io.BytesIO(json.dumps(response).encode())
        main()
        request = open_report.call_args.args[0]
        self.assertEqual(request.full_url,
                         "https://analyticsdata.googleapis.com/v1beta/properties/123:batchRunReports")
        self.assertEqual(request.get_header("Authorization"), "Bearer test-only")
        self.assertEqual(json.loads(request.data), query())
        public = json.loads(write.call_args.args[0])
        self.assertEqual(set(public), {"through", "users", "views", "countries"})
        self.assertNotIn("test-only", json.dumps(public))

    @patch.dict(os.environ, GA4_PROPERTY_ID="123", GA4_ACCESS_TOKEN="")
    @patch("scripts.visitors.urlopen")
    def test_missing_token_stops_before_request(self, open_report):
        with self.assertRaisesRegex(ValueError, "Missing GA4 read token"):
            main()
        open_report.assert_not_called()

    def test_reports_use_same_site_and_window(self):
        totals, regions = query()["requests"]
        for report in (totals, regions):
            self.assertEqual(report["dateRanges"], [
                {"startDate": "30daysAgo", "endDate": "yesterday"}
            ])
            host = report["dimensionFilter"]["filter"]
            self.assertEqual(host["fieldName"], "hostName")
            self.assertEqual(host["stringFilter"]["value"], "chenx820.github.io")
        self.assertNotIn("dimensions", totals)
        self.assertEqual(regions["dimensions"], [{"name": "countryId"}])

    def test_counts_overlap_and_unknown_regions_are_omitted(self):
        rows = [
            {"dimensionValues": [{"value": code}], "metricValues": [{"value": n}]}
            for code, n in [("US", "7"), ("HK", "4"), ("ZZ", "1"),
                            ("(not set)", "1"), ("CA", "0")]
        ]
        data = snapshot({"reports": [self.totals, {"rows": rows}]}, self.now)
        self.assertEqual(data, {"users": 8, "views": 41,
                                "countries": {"US": 7, "HK": 4},
                                "through": "2026-12-17"})

    def test_no_locations(self):
        data = snapshot({"reports": [self.totals, {}]}, self.now)
        self.assertEqual(data["countries"], {})

    def test_empty_total_cannot_replace_previous_report(self):
        self.totals["rows"][0]["metricValues"][0]["value"] = "0"
        with self.assertRaises(ValueError):
            snapshot({"reports": [self.totals, {}]}, self.now)

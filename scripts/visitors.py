"""Export only the public 30-day GA4 aggregates for the homepage."""

import json
import os
import re
from datetime import datetime, timedelta
from pathlib import Path
from urllib.request import Request, urlopen
from zoneinfo import ZoneInfo


def query():
    base = {
        "dateRanges": [{"startDate": "30daysAgo", "endDate": "yesterday"}],
        "dimensionFilter": {
            "filter": {
                "fieldName": "hostName",
                "stringFilter": {"matchType": "EXACT", "value": "chenx820.github.io"},
            }
        },
    }
    # Visitors may use several networks. Do not sum users across regions.
    return {"requests": [
        {**base, "metrics": [{"name": "totalUsers"}, {"name": "screenPageViews"}]},
        {**base, "dimensions": [{"name": "countryId"}],
         "metrics": [{"name": "totalUsers"}]},
    ]}


def snapshot(response, now):
    totals, regional = response["reports"]
    zone = ZoneInfo(totals["metadata"]["timeZone"])
    through = now.astimezone(zone).date() - timedelta(days=1)
    users, views = [int(m["value"]) for m in totals["rows"][0]["metricValues"]]
    if users <= 0 or views < 0:
        raise ValueError("No usable visitor totals")
    countries = {}
    for row in regional.get("rows", []):
        code = row["dimensionValues"][0]["value"]
        count = int(row["metricValues"][0]["value"])
        if re.fullmatch("[A-Z]{2}", code) and code != "ZZ" and count > 0:
            countries[code] = count
    return {"through": through.isoformat(), "users": users,
            "views": views, "countries": countries}


def main():
    property_id = os.environ["GA4_PROPERTY_ID"]
    if not re.fullmatch("[0-9]+", property_id):
        raise ValueError("GA4_PROPERTY_ID must be the numeric Analytics property ID")
    token = os.environ["GA4_ACCESS_TOKEN"]
    if not token:
        raise ValueError("Missing GA4 read token")
    request = Request(
        f"https://analyticsdata.googleapis.com/v1beta/properties/{property_id}:batchRunReports",
        data=json.dumps(query()).encode(),
        headers={"Authorization": f"Bearer {token}", "Content-Type": "application/json"},
    )
    now = datetime.now(ZoneInfo("UTC"))
    with urlopen(request, timeout=45) as response:
        data = snapshot(json.load(response), now)
    Path("visitors.json").write_text(json.dumps(data, sort_keys=True) + "\n")


if __name__ == "__main__":
    main()

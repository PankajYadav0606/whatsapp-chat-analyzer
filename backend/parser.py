import re
from collections import defaultdict
from datetime import datetime

def analyze_chat(text):
    lines = text.split("\n")

    joined = defaultdict(set)
    active = defaultdict(set)
    user_days = defaultdict(set)

    date_pattern = r"(\d{1,2}/\d{1,2}/\d{2})"

    for line in lines:
        date_match = re.search(date_pattern, line)
        if not date_match:
            continue

        date_str = date_match.group(1)

        try:
            date = datetime.strptime(date_str, "%d/%m/%y").date()
        except ValueError:
            date = datetime.strptime(date_str, "%m/%d/%y").date()

        if "joined using this group's invite link" in line:
            name = line.split("-")[1].split("joined")[0].strip()
            joined[date].add(name)

        elif ":" in line:
            try:
                name = line.split("-")[1].split(":")[0].strip()
                active[date].add(name)
                user_days[name].add(date)
            except:
                pass

    last_7_days = sorted(active.keys())[-7:]

    return {
        "days": [str(d) for d in last_7_days],
        "activeCounts": [len(active[d]) for d in last_7_days],
        "joinedCounts": [len(joined[d]) for d in last_7_days],
        "active4DaysUsers": [
            user for user, days in user_days.items()
            if len(days.intersection(set(last_7_days))) >= 4
        ]
    }

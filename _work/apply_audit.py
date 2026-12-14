# Overlay audit/patch_*.json onto a built course dict (used by make_data.py and make_data102.py).
import json, os, glob
HERE = os.path.dirname(os.path.abspath(__file__))
def merge_field(old, new):
    if isinstance(new, dict) and isinstance(old, dict) and set(new) <= {"tr", "en"}:
        out = dict(old); out.update({k: v for k, v in new.items() if isinstance(v, str) and v.strip()}); return out
    return new
def apply(course):
    by = {e["id"]: e for e in course["events"]}
    tw = {str(t["week"]): t for t in course["topics"]}
    n = 0
    for p in sorted(glob.glob(os.path.join(HERE, "audit", "patch_*.json"))):
        P = json.load(open(p, encoding="utf-8"))
        if P.get("course") != course["id"]: continue
        for i, fields in (P.get("events") or {}).items():
            if i not in by: continue
            for k, v in fields.items():
                if k == "id": continue
                if k in ("caused_by", "led_to"): v = [x for x in v if x in by and x != i]
                by[i][k] = merge_field(by[i].get(k), v); n += 1
        for w, fields in (P.get("topics") or {}).items():
            if str(w) in tw:
                for k, v in fields.items(): tw[str(w)][k] = merge_field(tw[str(w)].get(k), v); n += 1
        if P.get("overview") and course.get("overview"):
            for k, v in P["overview"].items(): course["overview"][k] = merge_field(course["overview"].get(k), v); n += 1
    course["events"].sort(key=lambda e: (e["year"], e["id"]))
    return n

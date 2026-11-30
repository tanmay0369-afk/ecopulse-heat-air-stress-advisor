#!/usr/bin/env python3
"""EcoPulse Heat-Air Stress Advisor: standalone Milestone 3 demonstration.

General safety information only; not a medical device or medical advice.
Sample scenarios are synthetic. Live mode uses Open-Meteo forecast APIs.
"""
from __future__ import annotations

import argparse
import json
import math
import sys
from datetime import datetime
from typing import Any
from urllib.parse import urlencode
from urllib.request import Request, urlopen

LEVELS = ("Low", "Moderate", "High", "Severe")
JOBS = {
    "delivery_rider": ("Delivery rider", True),
    "construction": ("Construction worker", True),
    "street_vendor": ("Street vendor", False),
    "driver": ("Auto / cab driver", False),
    "security_guard": ("Security guard", False),
    "sanitation": ("Sanitation worker", True),
}
HOURS = {
    "summer_heatwave": [
        (33.1,36,96),(31.9,38,91),(31.2,40,85),(31.0,40,78),(31.2,40,70),(31.9,38,62),
        (33.1,36,55),(34.5,34,49),(36.2,31,44),(38.0,28,41),(39.8,24,40),(41.5,21,41),
        (42.9,19,44),(44.1,17,49),(44.8,15,55),(45.0,15,62),(44.8,15,70),(44.1,17,78),
        (42.9,19,85),(41.5,21,91),(39.8,24,96),(38.0,28,99),(36.2,31,100),(34.5,34,99)],
    "winter_smog": [
        (10.8,81,215),(9.8,83,232),(9.2,84,250),(9.0,85,268),(9.2,84,285),(9.8,83,299),
        (10.8,81,311),(12.0,78,318),(13.4,74,320),(15.0,70,318),(16.6,66,311),(18.0,62,299),
        (19.2,59,285),(20.2,57,268),(20.8,56,250),(21.0,55,232),(20.8,56,215),(20.2,57,201),
        (19.2,59,189),(18.0,62,182),(16.6,66,180),(15.0,70,182),(13.4,74,189),(12.0,78,201)],
    "humid_premonsoon": [
        (30.2,75,50),(29.5,78,55),(29.1,79,60),(29.0,80,65),(29.1,79,70),(29.5,78,74),
        (30.2,75,77),(31.0,71,79),(32.0,67,80),(33.0,62,79),(34.0,58,77),(35.0,54,74),
        (35.8,50,70),(36.5,47,65),(36.9,46,60),(37.0,45,55),(36.9,46,50),(36.5,47,46),
        (35.8,50,43),(35.0,54,41),(34.0,58,40),(33.0,62,41),(32.0,67,43),(31.0,71,46)],
    "mild_day": [
        (18.5,56,32),(17.7,58,36),(17.2,60,40),(17.0,60,44),(17.2,60,48),(17.7,58,51),
        (18.5,56,53),(19.5,54,54),(20.7,51,55),(22.0,48,54),(23.3,44,53),(24.5,41,51),
        (25.5,39,48),(26.3,37,44),(26.8,35,40),(27.0,35,36),(26.8,35,32),(26.3,37,29),
        (25.5,39,27),(24.5,41,26),(23.3,44,25),(22.0,48,26),(20.7,51,27),(19.5,54,29)],
}


def heat_index_c(temp_c: float, rh: float) -> float:
    """NWS heat index (Rothfusz regression), returned in Celsius."""
    if not math.isfinite(temp_c) or not math.isfinite(rh) or not 0 <= rh <= 100:
        raise ValueError("Temperature and relative humidity must be valid; RH must be 0–100%.")
    t = temp_c * 9 / 5 + 32
    simple = 0.5 * (t + 61 + (t - 68) * 1.2 + rh * 0.094)
    if (simple + t) / 2 < 80:
        hi = simple
    else:
        hi = (-42.379 + 2.04901523*t + 10.14333127*rh - .22475541*t*rh
              - .00683783*t*t - .05481717*rh*rh + .00122874*t*t*rh
              + .00085282*t*rh*rh - .00000199*t*t*rh*rh)
        if rh < 13 and 80 <= t <= 112:
            hi -= ((13-rh)/4) * math.sqrt((17-abs(t-95))/17)
        elif rh > 85 and 80 <= t <= 87:
            hi += ((rh-85)/10) * ((87-t)/5)
    return (hi - 32) * 5 / 9


def heat_level(hi_c: float, imd_alert: str = "none") -> int:
    level = 0 if hi_c < 32 else 1 if hi_c < 39 else 2 if hi_c < 51 else 3
    if imd_alert == "orange": level = max(level, 2)
    if imd_alert == "red": level = 3
    return level


def air_level(pm25: float) -> int:
    if not math.isfinite(pm25) or pm25 < 0:
        raise ValueError("PM2.5 must be a non-negative number.")
    return 0 if pm25 <= 60 else 1 if pm25 <= 90 else 2 if pm25 <= 120 else 3


def score(temp_c: float, rh: float, pm25: float, job: str, imd_alert: str = "none") -> dict[str, Any]:
    if job not in JOBS: raise ValueError(f"Unknown job: {job}")
    if imd_alert not in {"none", "yellow", "orange", "red"}: raise ValueError("IMD alert must be none, yellow, orange, or red.")
    hi = heat_index_c(temp_c, rh)
    h, a = heat_level(hi, imd_alert), air_level(pm25)
    base = max(h, a)
    if h >= 2 and a >= 2: base = min(3, base + 1)
    if JOBS[job][1] and base >= 1: base = min(3, base + 1)
    return {"heat_index_c": round(hi, 1), "heat_level": h, "air_level": a, "score": base, "job": job}


def hourly_rows(values: list[dict[str, Any]], job: str, alert: str) -> list[dict[str, Any]]:
    # Keep a single local calendar date when a forecast response spans two days.
    dates = sorted({item["time"][:10] for item in values})
    if not dates: return []
    target_date = dates[0]
    rows = []
    for item in values:
        dt = datetime.fromisoformat(item["time"])
        if dt.date().isoformat() != target_date or not 6 <= dt.hour < 22: continue
        result = score(float(item["temp_c"]), float(item["rh"]), float(item["pm25"]), job, alert)
        rows.append({"hour": dt.hour, "temp_c": float(item["temp_c"]), "rh": float(item["rh"]), "pm25": float(item["pm25"]), **result})
    return rows


def windows(hours: list[int]) -> list[tuple[int, int]]:
    groups: list[list[int]] = []
    for hour in sorted(hours):
        if groups and hour == groups[-1][-1] + 1: groups[-1].append(hour)
        else: groups.append([hour])
    return [(group[0], group[-1] + 1) for group in groups]


def assess_day(values: list[dict[str, Any]], job: str, alert: str) -> dict[str, Any]:
    rows = hourly_rows(values, job, alert)
    if not rows: raise ValueError("No complete daytime observations from 06:00 to 22:00.")
    low, high = min(x["score"] for x in rows), max(x["score"] for x in rows)
    best = [] if low == high else windows([x["hour"] for x in rows if x["score"] == low])
    rest = windows([x["hour"] for x in rows if x["score"] == high]) if high >= 2 else []
    return {"rows": rows, "best_work_windows": best, "rest_windows": rest}


def open_meteo(lat: float, lon: float) -> list[dict[str, Any]]:
    """Fetch and join Open-Meteo weather and PM2.5 hourly forecast data."""
    if not -90 <= lat <= 90 or not -180 <= lon <= 180: raise ValueError("Latitude/longitude are outside valid ranges.")
    common = {"latitude": lat, "longitude": lon, "timezone": "Asia/Kolkata", "forecast_days": 2}
    weather_url = "https://api.open-meteo.com/v1/forecast?" + urlencode({**common, "hourly": "temperature_2m,relative_humidity_2m"})
    air_url = "https://air-quality-api.open-meteo.com/v1/air-quality?" + urlencode({**common, "hourly": "pm2_5"})
    def fetch(url: str) -> dict[str, Any]:
        req = Request(url, headers={"User-Agent": "EcoPulse-Student-Project/1.0"})
        with urlopen(req, timeout=20) as response: return json.loads(response.read().decode("utf-8"))
    weather, air = fetch(weather_url), fetch(air_url)
    wm = {t: (tval, rh) for t, tval, rh in zip(weather["hourly"]["time"], weather["hourly"]["temperature_2m"], weather["hourly"]["relative_humidity_2m"]) if tval is not None and rh is not None}
    am = {t: p for t, p in zip(air["hourly"]["time"], air["hourly"]["pm2_5"]) if p is not None}
    return [{"time": t, "temp_c": wm[t][0], "rh": wm[t][1], "pm25": am[t]} for t in sorted(wm.keys() & am.keys())]


def sample_values(name: str) -> list[dict[str, Any]]:
    if name not in HOURS: raise ValueError(f"Unknown sample scenario: {name}")
    # Sample days are synthetic reference profiles, not observed forecasts.
    return [{"time": f"2026-11-30T{hour:02d}:00", "temp_c": t, "rh": rh, "pm25": pm}
            for hour, (t, rh, pm) in enumerate(HOURS[name])]


def fmt_windows(groups: list[tuple[int, int]]) -> str:
    return ", ".join(f"{a:02d}:00–{b:02d}:00" for a, b in groups) or "None flagged"


def print_report(result: dict[str, Any], lang: str, scenario: str, alert: str) -> None:
    r = result["rows"]
    labels = LEVELS if lang == "en" else ("कम", "मध्यम", "ज़्यादा", "बहुत ज़्यादा")
    print("\nEcoPulse Heat-Air Stress Advisor")
    print("SIMULATED reference data" if scenario else "Open-Meteo forecast data (gridded model estimates)")
    print(f"Job: {JOBS[r[0]['job']][0]} | daytime hours: {len(r)} | IMD alert supplied: {alert}")
    if scenario:
        print("Source: synthetic project reference profile; not a measurement or forecast.")
    else:
        print("Source: Open-Meteo; air-quality forecast uses CAMS global data. CC BY 4.0 attribution.")
    print("Hour  Temp °C  RH %  Heat  Air  PM2.5  Score  Level")
    for x in r:
        print(f"{x['hour']:02d}:00  {x['temp_c']:7.1f}  {x['rh']:4.0f}  {x['heat_level']:4d}  {x['air_level']:3d}  {x['pm25']:5.0f}    {x['score']}    {labels[x['score']]}")
    print("Safer hours to work:", fmt_windows(result["best_work_windows"]))
    print("Highest-risk hours to prioritize for rest:", fmt_windows(result["rest_windows"]))
    if lang == "hi":
        print("सलाह: नियमित पानी पिएँ, छाया में आराम करें और भारी मेहनत के समय को जोखिम के अनुसार तय करें।")
        print("यह सामान्य सुरक्षा जानकारी है, चिकित्सा सलाह नहीं।")
    else:
        print("Advice: Drink water regularly, rest in shade, and plan heavy work around the risk pattern.")
        print("General safety information only. This is not medical advice.")


def self_check() -> None:
    assert air_level(60) == 0 and air_level(61) == 1 and air_level(91) == 2 and air_level(121) == 3
    assert heat_level(32) == 1 and heat_level(39) == 2 and heat_level(51) == 3
    assert heat_level(25, "orange") == 2 and heat_level(25, "red") == 3
    assert score(30, 50, 40, "street_vendor")["score"] == 0
    assert score(42, 25, 80, "construction")["score"] >= score(42, 25, 80, "street_vendor")["score"]
    assert windows([6, 7, 9]) == [(6, 8), (9, 10)]
    assert len(assess_day(sample_values("mild_day"), "street_vendor", "none")["rows"]) == 16
    print("Self-check passed: scoring boundaries, overrides, exertion, windows and 16-hour sample scan.")


def main() -> None:
    if hasattr(sys.stdout, 'reconfigure'):
        sys.stdout.reconfigure(encoding='utf-8', errors='replace')
    if hasattr(sys.stderr, 'reconfigure'):
        sys.stderr.reconfigure(encoding='utf-8', errors='replace')
    parser = argparse.ArgumentParser(description="EcoPulse hourly heat-air stress demo for Delhi-NCR outdoor work.")
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--sample", choices=tuple(HOURS), help="Run a clearly labelled synthetic reference day.")
    source.add_argument("--live", nargs=2, type=float, metavar=("LAT", "LON"), help="Fetch hourly forecast by coordinates.")
    source.add_argument("--self-check", action="store_true", help="Run local logic checks without network access.")
    parser.add_argument("--job", choices=tuple(JOBS), default="street_vendor")
    parser.add_argument("--alert", choices=("none", "yellow", "orange", "red"), default="none", help="Official IMD alert supplied by operator.")
    parser.add_argument("--lang", choices=("en", "hi"), default="en")
    args = parser.parse_args()
    if args.self_check: self_check(); return
    try:
        scenario = args.sample
        values = sample_values(scenario) if scenario else open_meteo(*args.live)
        result = assess_day(values, args.job, args.alert)
        print_report(result, args.lang, scenario, args.alert)
    except Exception as exc:
        print(f"Could not complete advisor run: {exc}", file=sys.stderr)
        raise SystemExit(2)


if __name__ == "__main__": main()


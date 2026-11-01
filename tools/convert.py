"""Convert certificate PDFs to WebP images for the portfolio site, newest first.

Usage: python convert.py <pdf folder> <output folder>
Prints a JS array for config.js.
"""
import json
import sys
from pathlib import Path
import pymupdf
from PIL import Image

# (file name prefix, title, organiser, date, rotate clockwise degrees)
CERTS = [
    ("October 24, 2026 ASEP WEBINAR SERIES W03", "From Hazards to Design Loads", "ASEP Webinar Series W03", "Oct 2026", 0),
    ("SEPTEMBER 19, 2026 ASEP WEBINAR SERIES W02", "Structural Dynamics: Wind and Earthquake Excitation", "ASEP Webinar Series W02", "Sep 2026", 0),
    ("AUGUST 29, 2026 ASEP WEBINAR SERIES W01", "Python and Agentic Coding for Structural Engineering", "ASEP Webinar Series W01", "Aug 2026", 0),
    ("DMPR Responder Certificate", "DMPR Volunteer Responder", "ASEP", "Jul 2026", 0),
    ("JULY 2-3, 2026 ASEP DMPR", "Disaster Mitigation, Preparedness and Response Training", "ASEP", "Jul 2026", 0),
    ("MAY 22-23, 2026 PICE MID CON", "PICE Midyear National Convention", "PICE", "May 2026", 0),
    ("APRIL 20-21, 2026 XSTRUCTURES PYTHON", "AI-Assisted Python Programming for Engineers", "XStructures", "Apr 2026", 0),
    ("APRIL 17, 2026 ASEP DESIGN WINDS", "Design Winds: Interpreting Wind Speeds", "ASEP", "Apr 2026", 0),
    ("APRIL 10, 24, MAY 1 2026 ASEP", "Structural Engineering Technical Talk", "ASEP", "Apr–May 2026", 0),
    ("MARCH 5, 2026 ASEP Performance", "Performance-Based Seismic Design", "ASEP", "Mar 2026", 90),
    ("JUNE 25-27, 2025-PICE", "PICE Midyear National Convention", "PICE", "Jun 2025", 0),
    ("MAY 29-31, 2025-ASEP-IC", "22nd ASEP International Convention", "ASEP", "May 2025", 0),
    ("APRIL 25-26, 2025 ASEP STEEL SMF", "Design of Steel Special Moment Frames", "ASEP", "Apr 2025", 0),
    ("MARCH 26, 2025-DPWH-XSTRUCTURES-SB", "Seismic Assessment and Retrofitting with Seismic Isolation", "XStructures × DPWH", "Mar 2025", 0),
    ("MARCH 25-26, 2025-DPWH-XSTRUCTURES-IS-SB", "IDEA StatiCa and SeismoBuild", "XStructures × DPWH", "Mar 2025", 0),
    ("MARCH 25, 2025-DPWH-XSTRUCTURES-IS-CERTIFICATE", "IDEA StatiCa Connection Design", "XStructures × DPWH", "Mar 2025", 0),
    ("MARCH 10-12, 2025-MIDAS", "Bridge and Building Analysis and Design Using MIDAS", "MIDAS", "Mar 2025", 0),
    ("OCTOBER 29-31, 2024-PICE", "PICE 50th National Convention", "PICE", "Oct 2024", 0),
    ("OCTOBER 12-13, 2024-XSTRUCTURES-ETABS", "RC Building Analysis and Design in ETABS", "XStructures", "Oct 2024", 0),
    ("JUNE 21, 2024-GEO STRUCTURAL", "Geo-Structural Design: Challenges, Solutions and Innovations", "ASEP", "Jun 2024", 0),
    ("JANUARY 16-17, 2023-XSTRUCTURES-MID RISE", "Mid-Rise RC (5-Storey) Building Design", "XStructures", "Jan 2023", 0),
    ("JANUARY 12-13, 2023-XSTRUCTURES-SEISMIC", "Seismic Assessment and Retrofitting of RC Buildings", "XStructures", "Jan 2023", 0),
    ("NOVEMBER 11-12, 2022-PICE", "PICE 48th National Convention", "PICE", "Nov 2022", 0),
    ("FEBRUARU 28-29, 2020 ASEP RC SMRF", "Reinforced Concrete Special Moment Frames Seminar", "ASEP", "Feb 2020", 90),
]

def main():
    src, out = Path(sys.argv[1]), Path(sys.argv[2])
    out.mkdir(parents=True, exist_ok=True)
    pdfs = list(src.glob("*.pdf"))
    items = []
    for n, (prefix, title, org, date, rot) in enumerate(CERTS, 1):
        match = [p for p in pdfs if p.name.startswith(prefix)]
        assert len(match) == 1, (prefix, match)
        page = pymupdf.open(match[0])[0]
        zoom = 1600 / max(page.rect.width, page.rect.height)   # longest side 1600 px
        pix = page.get_pixmap(matrix=pymupdf.Matrix(zoom, zoom))
        im = Image.frombytes("RGB", (pix.width, pix.height), pix.samples)
        if rot:
            im = im.rotate(-rot, expand=True)   # PIL rotates anticlockwise
        name = f"cert-{n:02d}.webp"
        im.save(out / name, "WEBP", quality=80, method=6)
        items.append({"file": name, "title": title, "org": org, "date": date})
        print(f"{name}  {im.width}x{im.height}  {(out / name).stat().st_size // 1024} KB  {match[0].name}")

    print(json.dumps(items, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()

#!/usr/bin/env python3
"""Rebuild src/data/catalog/catalog.json from the BSW category-wise Excel export."""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import zipfile
import xml.etree.ElementTree as ET
from collections import OrderedDict, defaultdict

NS = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}

CATEGORY_ORDER = [
    "Cable",
    "Cable Accessories",
    "Connectors",
    "Control & Integration",
    "Consumer Units",
    "Mining / Specialty",
    "Renewable Energy",
]

DEFAULT_IMAGE = "/assets/9bebd26e-eeae-46d3-9340-a391fba175c3.jpg"

CATEGORY_META = {
    "Cable": "Power, control, instrumentation, fire-rated, mining and rubber cables for industrial Australian installations.",
    "Cable Accessories": "Cable entry systems, grommets, IP68 conduit and fittings for industrial cable management.",
    "Connectors": "IP67 industrial plugs and sockets, Powerlock and multipole connectors for power and control.",
    "Control & Integration": "Terminals, power supplies, surge protection, governors and actuators for control panels.",
    "Consumer Units": "IP65 plastic consumer units and enclosures for industrial and outdoor distribution.",
    "Mining / Specialty": "Mining-standard enclosures, battery isolation, current transformers and specialty fusing.",
    "Renewable Energy": "Solar cable, MC4 connectors, DC protection, clips, ties, panels and harmonic filters.",
}


def slugify(value: str) -> str:
    value = (value or "").lower().replace("®", "").replace("&", "and").replace("°", "")
    value = re.sub(r"[^a-z0-9]+", "-", value)
    return re.sub(r"-+", "-", value).strip("-")


def col_row(cell_ref: str) -> tuple[str, int]:
    match = re.match(r"([A-Z]+)(\d+)", cell_ref)
    if not match:
        raise ValueError(f"Invalid cell ref: {cell_ref}")
    return match.group(1), int(match.group(2))


def read_sheet_rows(xlsx_path: str) -> dict[int, dict[str, str]]:
    with zipfile.ZipFile(xlsx_path) as archive:
        root = ET.fromstring(archive.read("xl/worksheets/sheet1.xml"))

    rows: dict[int, dict[str, str]] = defaultdict(dict)
    for cell in root.findall(".//m:c", NS):
        ref = cell.get("r")
        if not ref:
            continue
        col, row = col_row(ref)
        value_el = cell.find("m:v", NS)
        inline = cell.find("m:is", NS)
        value = ""
        if cell.get("t") == "inlineStr" and inline is not None:
            value = "".join(inline.itertext()).strip()
        elif value_el is not None:
            value = (value_el.text or "").strip()
        rows[row][col] = value
    return rows


def build_catalog(xlsx_path: str) -> dict:
    rows = read_sheet_rows(xlsx_path)
    products = []
    seen_slugs: set[str] = set()
    category_subs: OrderedDict[str, OrderedDict[str, str]] = OrderedDict(
        (name, OrderedDict()) for name in CATEGORY_ORDER
    )

    for row in range(2, max(rows) + 1):
        data = rows[row]
        category = data.get("A", "").strip()
        subcategory = data.get("B", "").strip()
        part_no = data.get("C", "").strip() or None
        name = data.get("D", "").strip()
        description = data.get("E", "").strip()
        if not category or not subcategory or not name:
            continue

        slug = slugify(part_no or name)
        if slug in seen_slugs:
            raise SystemExit(f"Duplicate product slug: {slug}")
        seen_slugs.add(slug)

        products.append(
            {
                "slug": slug,
                "partNo": part_no,
                "name": name,
                "description": description,
                "categorySlug": slugify(category),
                "subcategorySlug": slugify(subcategory),
            }
        )

        if category not in category_subs:
            category_subs[category] = OrderedDict()
        if subcategory not in category_subs[category]:
            category_subs[category][subcategory] = slugify(subcategory)

    categories = []
    for category_name, subs in category_subs.items():
        categories.append(
            {
                "slug": slugify(category_name),
                "name": category_name,
                "description": CATEGORY_META.get(
                    category_name, f"Browse {category_name} products from BSW Engineering."
                ),
                "image": DEFAULT_IMAGE,
                "subcategories": [
                    {"slug": sub_slug, "name": sub_name} for sub_name, sub_slug in subs.items()
                ],
            }
        )

    return {"categories": categories, "products": products}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("xlsx", help="Path to BSW_Product_Catalogue_Category_Wise.xlsx")
    parser.add_argument(
        "-o",
        "--output",
        default=os.path.join(
            os.path.dirname(__file__), "..", "src", "data", "catalog", "catalog.json"
        ),
    )
    args = parser.parse_args()

    catalog = build_catalog(args.xlsx)
    output = os.path.abspath(args.output)
    os.makedirs(os.path.dirname(output), exist_ok=True)
    with open(output, "w", encoding="utf-8") as handle:
        json.dump(catalog, handle, ensure_ascii=False, indent=2)
        handle.write("\n")

    print(
        f"Wrote {len(catalog['products'])} products / {len(catalog['categories'])} categories to {output}",
        file=sys.stderr,
    )


if __name__ == "__main__":
    main()

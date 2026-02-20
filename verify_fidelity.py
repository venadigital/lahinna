#!/usr/bin/env python3
from pathlib import Path
import re
import sys

REQUIRED_FIGURES = [
    "COP $ 3.720.000",
    "60%",
    "40%",
    "$ 3.400.000",
]

EXPECTED_MENU_IDS = [
    "portada",
    "contexto",
    "fases",
    "por-que",
    "alcance",
    "entregables",
    "cronograma",
    "sesiones",
    "no-incluye",
    "fase-2",
    "inversion",
    "proximos-pasos",
]

EXPECTED_SECTION_IDS = EXPECTED_MENU_IDS[1:]


def extract_strings(array_block: str) -> list[str]:
    return [match.group(1) for match in re.finditer(r'"((?:[^"\\]|\\.)*)"', array_block)]


def extract_array_block(source: str, const_name: str) -> str:
    pattern = rf"export const {const_name}\s*(?::[^=]+)?=\s*\[(.*?)\]\s*as const;"
    match = re.search(pattern, source, re.S)
    if not match:
        raise ValueError(f"No se encontró el arreglo {const_name}")
    return match.group(1)


def extract_ids(array_block: str) -> list[str]:
    return re.findall(r'id:\s*"([^"]+)"', array_block)


def main() -> int:
    canonical_txt_path = Path("canonical_content.txt")
    canonical_ts_path = Path("lib/canonical-content.ts")

    if not canonical_txt_path.exists():
        print("FALLO: no existe canonical_content.txt")
        return 1

    if not canonical_ts_path.exists():
        print("FALLO: no existe lib/canonical-content.ts")
        return 1

    canonical_txt_lines = [
        line.strip() for line in canonical_txt_path.read_text(encoding="utf-8").splitlines() if line.strip()
    ]
    canonical_ts = canonical_ts_path.read_text(encoding="utf-8")

    ok = True

    try:
        canonical_lines_block = extract_array_block(canonical_ts, "CANONICAL_LINES")
        canonical_ts_lines = extract_strings(canonical_lines_block)
    except ValueError as error:
        print(f"FALLO: {error}")
        return 1

    if canonical_txt_lines != canonical_ts_lines:
        ok = False
        print("FALLO: CANONICAL_LINES no coincide con canonical_content.txt")
        print(f"TXT: {len(canonical_txt_lines)} líneas | TS: {len(canonical_ts_lines)} líneas")
        max_len = max(len(canonical_txt_lines), len(canonical_ts_lines))
        for i in range(max_len):
            txt_line = canonical_txt_lines[i] if i < len(canonical_txt_lines) else "<faltante en TXT>"
            ts_line = canonical_ts_lines[i] if i < len(canonical_ts_lines) else "<faltante en TS>"
            if txt_line != ts_line:
                print(f"  Línea {i + 1}:")
                print(f"    TXT: {txt_line}")
                print(f"    TS:  {ts_line}")
                if i > 10:
                    break
    else:
        print("OK: CANONICAL_LINES coincide con canonical_content.txt")

    all_text = "\n".join(canonical_ts_lines)
    missing_figures = [token for token in REQUIRED_FIGURES if token not in all_text]
    if missing_figures:
        ok = False
        print("FALLO: faltan cifras requeridas")
        for token in missing_figures:
            print(f"  - {token}")
    else:
        print("OK: cifras requeridas presentes")

    try:
        menu_block = extract_array_block(canonical_ts, "LANDING_MENU_ITEMS")
        section_block = extract_array_block(canonical_ts, "LANDING_SECTIONS")
        menu_ids = extract_ids(menu_block)
        section_ids = extract_ids(section_block)
    except ValueError as error:
        print(f"FALLO: {error}")
        return 1

    if menu_ids != EXPECTED_MENU_IDS:
        ok = False
        print("FALLO: LANDING_MENU_ITEMS no tiene el orden esperado")
        print(f"  esperado: {EXPECTED_MENU_IDS}")
        print(f"  obtenido: {menu_ids}")
    else:
        print("OK: orden de menú preservado (12 anclas)")

    if section_ids != EXPECTED_SECTION_IDS:
        ok = False
        print("FALLO: LANDING_SECTIONS no tiene el orden esperado")
        print(f"  esperado: {EXPECTED_SECTION_IDS}")
        print(f"  obtenido: {section_ids}")
    else:
        print("OK: orden de secciones preservado (11 bloques + portada)")

    if ok:
        print("VALIDACIÓN COMPLETA: fidelidad textual, orden, anclas y cifras verificados.")
        return 0

    return 1


if __name__ == "__main__":
    sys.exit(main())

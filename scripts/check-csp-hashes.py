#!/usr/bin/env python3
"""Checks that the inline scripts of the pages match the script-src hashes in _headers.

The Content-Security-Policy pins every inline <script> by the SHA-256 of its exact text,
so any edit to an inline script silently blocks it until its hash is updated.
Run from anywhere: python3 scripts/check-csp-hashes.py
Exit code 1 (with the hashes to paste) when a script is not allowed or a listed hash is unused.
"""
import base64
import hashlib
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAGES = ['index.html', 'index_en.html', '404.html']
INLINE_SCRIPT = re.compile(r'<script(?![^>]*\bsrc=)([^>]*)>(.*?)</script>', re.S | re.I)


def sha256(text):
    return base64.b64encode(hashlib.sha256(text.encode('utf-8')).digest()).decode()


def main():
    headers = (ROOT / '_headers').read_text(encoding='utf-8')
    csp = re.search(r'Content-Security-Policy:[^\n]*script-src([^;\n]*)', headers)
    if not csp:
        print('ERROR: no script-src found in _headers')
        return 1
    allowed = set(re.findall(r"'sha256-([^']+)'", csp.group(1)))

    used = set()
    problems = []
    for page in PAGES:
        text = (ROOT / page).read_text(encoding='utf-8')
        for match in INLINE_SCRIPT.finditer(text):
            line = text[:match.start()].count('\n') + 1
            digest = sha256(match.group(2))
            used.add(digest)
            if digest not in allowed:
                snippet = ' '.join(match.group(2).split())[:60]
                problems.append(f"{page}:{line}: inline script is not allowed by _headers: \"{snippet}...\"\n"
                                f"    add to script-src: 'sha256-{digest}'")

    for digest in sorted(allowed - used):
        problems.append(f"_headers: 'sha256-{digest}' matches no inline script; remove it from script-src")

    if problems:
        print('CSP hash check FAILED:\n')
        print('\n'.join(problems))
        return 1
    print(f'CSP hash check OK: {len(used)} inline script hash(es) match _headers.')
    return 0


if __name__ == '__main__':
    sys.exit(main())

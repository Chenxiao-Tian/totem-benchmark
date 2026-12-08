#!/usr/bin/env python3
"""Package the reproducible demo without credentials, hosting IDs or Git data."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED

root = Path(__file__).resolve().parents[1]
items = [
    'dist/index.html', 'dist/styles.css', 'dist/app.js', 'dist/engine.js',
    'tests/engine.test.cjs', 'scripts/run-demo.cjs', 'scripts/build-bundle.py',
    'README.md', 'DEMO_GUIDE.md',
    'output/demo-report.json', 'output/summary.json', 'output/test-results.tap',
]
bundle = root / 'dist/dynamic_benchmark_demo.zip'
for name in items:
    if not (root / name).is_file():
        raise FileNotFoundError(name)
with ZipFile(bundle, 'w', ZIP_DEFLATED, compresslevel=9) as z:
    for name in items:
        z.write(root / name, 'context-lab-demo/' + name)
with ZipFile(bundle) as z:
    assert z.testzip() is None
    assert len(z.namelist()) == len(items)
print(f'Created {bundle.name}: {bundle.stat().st_size} bytes, {len(items)} files')

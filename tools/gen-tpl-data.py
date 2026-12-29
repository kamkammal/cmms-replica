#!/usr/bin/env python3
"""Regenerate tools/tpl-data.js from the client's CHECKLIST_All.xlsx.

    python tools/gen-tpl-data.py [path/to/CHECKLIST_All.xlsx]

Sheet "Checklist" layout (checked 2026-12):
  row 1  header, row 2  sub-header / format hints, rows 3+  data
  A  running number (restarts per site group — not an id)
  B  template name      (blank = same template as the row above)
  C  system sites       (blank = same as above; comma separated, forward-filled)
  D  task name
  E  task input type    "Description" | "Number Only" | "Sub-Title" | "Break Page"
                        | "Meters | <param>" | "Multiple | <OPTION SET NAME>"
  F  remark, G  dotted line, H  attachment, I  attachment option code (unused)

Output: one JS file assigning window.MCUBE_TPL, loaded before app.js.
Task names are the key the app uses, so the Task library is de-duplicated by
name; when one name appears with two different input types the first type seen
in the sheet wins (nothing is renamed) and the template rows keep their own
type, which is what actually drives the checklist.
"""
import collections
import json
import os
import re
import sys

import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'source', 'CHECKLIST_All.xlsx')
OUT = os.path.join(HERE, 'tpl-data.js')
SEED_VERSION = 'tpl-2026-12'

ID_BY_LABEL = {
    'description': 'description',
    'number only': 'number',
    'tick if done': 'tick',
    'sub-title': 'subtitle',
    'text only': 'text',
    'break page': 'break',
    'meters': 'meters',
}
LABEL_BY_ID = {
    'description': 'Description',
    'number': 'Number Only',
    'tick': 'Tick if done',
    'subtitle': 'Sub-Title',
    'text': 'Text Only',
    'break': 'Break Page',
    'meters': 'Meters',
}


def clean(v):
    if v is None:
        return ''
    return re.sub(r'\s+', ' ', str(v)).strip()


def map_type(raw):
    """sheet col E -> (type id, app label, option set name or '')"""
    e = clean(raw)
    if '|' in e:
        head, rest = e.split('|', 1)
        head, rest = clean(head).lower(), clean(rest)
        if head == 'multiple' and rest:
            return 'option', 'Multiple Options -- ' + rest, rest
        if head == 'meters':
            return 'meters', 'Meters', ''
    tid = ID_BY_LABEL.get(e.lower())
    if tid:
        return tid, LABEL_BY_ID[tid], ''
    return 'description', 'Description', ''


def slug(name, used):
    base = re.sub(r'[^A-Z0-9]+', '-', name.upper()).strip('-')[:32].strip('-') or 'TEMPLATE'
    code, n = base, 2
    while code in used:
        code = '%s-%d' % (base, n)
        n += 1
    used.add(code)
    return code


def main():
    wb = openpyxl.load_workbook(SRC, data_only=True)
    ws = wb[wb.sheetnames[0]]

    templates = collections.OrderedDict()
    name = sites = None
    rows = 0

    for r in range(3, ws.max_row + 1):
        no, tname, tsite, task, ttype = [ws.cell(row=r, column=c).value for c in range(1, 6)]
        if not any(clean(x) for x in (no, tname, tsite, task, ttype)):
            continue
        if clean(tname):
            name = clean(tname)
        if clean(tsite):
            sites = clean(tsite)
        if not name or not clean(task):
            continue
        rows += 1
        tid, label, setname = map_type(ttype)
        templates.setdefault(name, {'sites': sites or '', 'rows': []})['rows'].append(
            [clean(task), tid, label, setname]
        )

    # ---- option sets (name + mode; the option values themselves were never filled in)
    set_counts = collections.Counter()
    for t in templates.values():
        for _, tid, _, setname in t['rows']:
            if tid == 'option':
                set_counts[setname] += 1
    option_sets = [
        {'name': n, 'mode': 'Single', 'options': []}
        for n, _ in sorted(set_counts.items(), key=lambda kv: (-kv[1], kv[0].upper()))
    ]

    # ---- task library: one row per (name, type); first type seen wins per name
    first_type = {}
    pairs = collections.OrderedDict()
    for t in templates.values():
        for task, tid, label, setname in t['rows']:
            key = task.lower()
            if key not in first_type:
                first_type[key] = (task, label)
            pairs.setdefault((first_type[key][0], first_type[key][1]), 0)
            pairs[(first_type[key][0], first_type[key][1])] += 1
    tasks = [
        {'id': 'tk%d' % (i + 1), 'name': nm, 'type': label, 'attach': 'Non Required'}
        for i, (nm, label) in enumerate(pairs.keys())
    ]

    # ---- templates
    used, out_templates = set(), []
    for name, t in templates.items():
        sites = [s.strip() for s in t['sites'].split(',') if s.strip()]
        out_templates.append({
            'code': slug(name, used),
            'name': name,
            'remarks': '',
            'sites': sites,
            'site': ', '.join(sites),
            'type': 'MIS' if name.upper().startswith('MIS') else 'CA',
            'tasks': [
                dict({'t': tid, 'x': task}, **({'opt': setname} if setname else {}),
                     attach='Non Required')
                for task, tid, label, setname in t['rows']
            ],
        })

    task_types = [
        {'id': 'description', 'l': 'Description', 'hint': 'Read-only instruction line'},
        {'id': 'number', 'l': 'Number Only', 'hint': 'Numeric entry, optional unit'},
        {'id': 'subtitle', 'l': 'Sub-Title', 'hint': 'Section divider'},
        {'id': 'meters', 'l': 'Meters', 'hint': 'Humidity / Temperature / Off-Coil Temperature'},
        {'id': 'break', 'l': 'Break Page', 'hint': 'Forces a page break on the PDF'},
        {'id': 'option', 'l': 'Multiple Options', 'hint': 'Single or multi-select from an option set'},
    ]

    data = {
        'version': SEED_VERSION,
        'TASK_TYPES': task_types,
        'OPTION_SETS': option_sets,
        'TASKS': tasks,
        'TEMPLATES': out_templates,
    }

    head = (
        '/* ============================================================\n'
        '   Work Order Template master data\n'
        '   Generated from the client\'s CHECKLIST_All.xlsx (sheet "Checklist")\n'
        '   by tools/gen-tpl-data.py — do not edit by hand.\n\n'
        '   %d templates · %d checklist rows · %d tasks · %d option sets\n'
        '   ============================================================ */\n'
    ) % (len(out_templates), rows, len(tasks), len(option_sets))

    with open(OUT, 'w', encoding='utf-8') as f:
        f.write(head)
        f.write('window.MCUBE_TPL = ')
        json.dump(data, f, ensure_ascii=False, separators=(',', ':'))
        f.write(';\n')

    print('%s: %d templates, %d rows, %d tasks, %d option sets, %d types'
          % (OUT, len(out_templates), rows, len(tasks), len(option_sets), len(task_types)))


if __name__ == '__main__':
    main()

#!/usr/bin/env python3
"""Validate seed structure, not factual truth or approval."""
import collections, json, pathlib, sys
root = pathlib.Path(__file__).resolve().parents[1] / 'data'
items = json.loads((root/'questions.json').read_text(encoding='utf-8'))
errors = []
ids = set(); stems = set(); counts = collections.Counter(); states = collections.Counter()
for q in items:
    ident = q.get('id', '?'); stem = q.get('question', '').strip().casefold()
    if ident in ids or ident == '?': errors.append(f'{ident}: duplicate or missing ID')
    if not stem or stem in stems: errors.append(f'{ident}: duplicate or missing stem')
    ids.add(ident); stems.add(stem); counts[q.get('category')] += 1; states[q.get('reviewStatus')] += 1
    opts=q.get('options',[]); keys=[o.get('id') for o in opts]; texts=[o.get('text','').strip().casefold() for o in opts]
    if len(opts)!=4 or len(set(keys))!=4 or None in keys or len(set(texts))!=4 or '' in texts or q.get('correctOptionId') not in keys: errors.append(f'{ident}: invalid choices/key')
    if q.get('difficulty') not in {'easy','medium','hard'} or q.get('type')!='single_choice': errors.append(f'{ident}: invalid difficulty/type')
    if not q.get('explanation') or not q.get('sources') or not isinstance(q.get('version'),int): errors.append(f'{ident}: missing metadata')
    if q.get('reviewStatus') not in {'pending_independent_approval','approved','rejected'}: errors.append(f'{ident}: unknown review status')
if len(items)!=200 or counts != {'Liberian History':100,'General Knowledge':100}: errors.append(f'Unexpected counts {counts}')
for category, filename in [('Liberian History','liberian-history.json'),('General Knowledge','general-knowledge.json')]:
    derived=json.loads((root/filename).read_text(encoding='utf-8'))
    if derived != [q for q in items if q['category']==category]: errors.append(f'{filename}: differs from canonical data')
print('Category counts:',dict(counts)); print('Review status:',dict(states))
if errors:
    print('\n'.join(errors)); sys.exit(1)
print('Structural checks passed. This does NOT certify factual accuracy.')
if states.get('approved',0)<200: print('Public release target not met; independent content approval required.')

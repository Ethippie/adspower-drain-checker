import csv,json,collections,hashlib
r=list(csv.DictReader(open('all_window_transfers.csv')))
infra={x['recipient'] for x in r if x['role'] in ['old_primary','A','B']}|{'0xf1245ecfcb6e7962694ab4f62d0b973a4bc6c396'}
db=collections.defaultdict(list)
for x in r:
 if x['recipient'] not in infra or x['sender'] in infra or 'possible_spam_token' in x['flags']:continue
 db[hashlib.sha256(x['sender'].encode()).hexdigest()].append([x['utc'][:19].replace('T',' '),x['chain'],x['recipient'],x['kind'],x['hash']])
print(len(db))
from pathlib import Path
assert len(db)==34690
assert len(infra)==6
recipients=''
for year in ('2025','2026'):
 addresses=sorted({y[2] for l in db.values() for y in l if y[0].startswith(year)})
 recipients+='<p>'+year+'</p>'+''.join('<code>'+a+'</code>' for a in addresses)
for l in db.values():l.sort()
Path('index.html').write_text(Path('template.html').read_text().replace('RECIPIENTS',recipients).replace('DATABASE',json.dumps(db,separators=(',',':')).replace('<',r'\u003c')))

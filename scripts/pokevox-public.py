"""Validate render coverage and write the public wiki catalogue without pack paths."""
import json
import sys
from pathlib import Path
from PIL import Image

source,assets,target=map(Path,sys.argv[1:])
records=json.loads(source.read_text(encoding='utf-8-sig'))
assert len(records)==len({r['slug'] for r in records}) and records
angles=('front','right','back','left','three-quarter','top','bottom')
previews={}
for record in records:
    for variant in record['variants']:
        for angle in angles:
            path=assets/record['slug']/(variant['key']+'-'+angle+'.webp')
            with Image.open(path) as im:
                if im.getbbox() is None:raise ValueError('Empty render: '+str(path))
        variant.pop('texture')
        variant.pop('geometry')
    record.pop('icons')
    for animation in record['animations']:
        path=assets/(animation['media']+'.webp')
        if path not in previews:
            with Image.open(path) as im:
                previews[path]=im.n_frames>1
        animation['animated']=previews[path]
target.write_text(json.dumps(records,ensure_ascii=False,separators=(',',':'))+'\n',encoding='utf-8')
print('Species:',len(records),'variants:',sum(len(r['variants']) for r in records),
      'animation aliases:',sum(len(r['animations']) for r in records),
      'unique previews:',len(previews),'animated:',sum(previews.values()))

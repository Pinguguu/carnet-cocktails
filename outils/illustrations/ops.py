import json,sys
ids=sys.argv[1].split(",")
media=dict(l.split() for l in open("media.txt") if len(l.split())==2)
slots=[l.strip() for l in open("slots24.txt") if l.strip()]
print(json.dumps([{"type":"update_fill","locator_id":slots[i],"asset_type":"image","asset_id":media[x],"alt_text":x} for i,x in enumerate(ids)]))

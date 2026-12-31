from pathlib import Path
import json,gzip,zipfile,base64,re
root=Path("public/media/models/pokevox")
dest=root/"downloads"
dest.mkdir(exist_ok=True)
ids=json.loads(Path("src/data/model-packs.json").read_text(encoding="utf8"))[0]["models"]
assert len(set(ids))==218
def encode(obj):
    return json.dumps(obj,ensure_ascii=False,indent=2).encode()
def add(z,name,data):
    z.writestr(zipfile.ZipInfo(name),data,compress_type=zipfile.ZIP_DEFLATED)
with zipfile.ZipFile(dest/"PokeVox.zip","w") as full:
    for key in ids:
        desc,bones,pics,clips=json.loads(gzip.decompress((root/(key[1:]+".bin")).read_bytes()))
        name=key+"_"+re.sub("[^a-zA-Z0-9_]+","_",desc["identifier"].removeprefix("geometry."))
        files={"model.geo.json":encode({"format_version":"1.12.0","minecraft:geometry":[{"description":desc,"bones":bones}]})}
        for variant,png in zip(["normal","shiny"],pics,strict=True):
            raw=base64.b64decode(png,validate=True)
            assert raw.startswith(b"\x89PNG")
            files[variant+".png"]=raw
        animations={"animation.pokevox."+key.replace("-","_")+"."+k:{"animation_length":length,"bones":tracks} for k,(length,tracks) in clips.items()}
        if animations: files["model.animation.json"]=encode({"format_version":"1.8.0","animations":animations})
        with zipfile.ZipFile(dest/(key+".zip"),"w") as single:
            for path,data in files.items():
                add(single,path,data)
                add(full,name+"/"+path,data)
with zipfile.ZipFile(dest/"PokeVox.zip") as full:
    assert full.testzip() is None
    print(len(full.namelist()),(dest/"PokeVox.zip").stat().st_size)

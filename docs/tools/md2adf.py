import json, re, sys

SRC = sys.argv[1]
OUT = sys.argv[2]
FIG = "https://www.figma.com/design/ylwQookRI19mfptHkrJrEi/CAD-Saimon-Fase-7?node-id="
SECTIONS = {
    "SDCW-88358": "228-90278", "SDCW-88359": "228-95250", "SDCW-88360": "228-96101",
    "SDCW-88361": "228-97918", "SDCW-88362": "228-100780", "SDCW-88363": "228-100993",
    "SDCW-88364": "228-101852", "SDCW-88675": "583-103068", "SDCW-88377": "228-102111",
}

TOK = re.compile(r"(\*\*.+?\*\*|(?<![\w])_.+?_(?![\w]))")

def inline(text):
    out = []
    for part in TOK.split(text):
        if not part:
            continue
        if part.startswith("**") and part.endswith("**"):
            inner = part[2:-2]
            for sub in inline(inner):
                sub.setdefault("marks", []).append({"type": "strong"})
                out.append(sub)
        elif len(part) > 2 and part.startswith("_") and part.endswith("_"):
            inner = part[1:-1]
            for sub in inline(inner):
                sub.setdefault("marks", []).append({"type": "em"})
                out.append(sub)
        else:
            out.append({"type": "text", "text": part.replace("\\_", "_")})
    return out

def convert(md):
    content = []
    for block in [b for b in md.strip().split("\n\n") if b.strip()]:
        lines = block.split("\n")
        if all(l.startswith("* ") for l in lines):
            content.append({"type": "bulletList", "content": [
                {"type": "listItem", "content": [{"type": "paragraph", "content": inline(l[2:])}]}
                for l in lines]})
        elif all(re.match(r"^\d+\. ", l) for l in lines):
            content.append({"type": "orderedList", "attrs": {"order": 1}, "content": [
                {"type": "listItem", "content": [{"type": "paragraph", "content": inline(re.sub(r"^\d+\. ", "", l))}]}
                for l in lines]})
        else:
            para = []
            for i, l in enumerate(lines):
                if i:
                    para.append({"type": "hardBreak"})
                para.extend(inline(l))
            content.append({"type": "paragraph", "content": para})
    return content

data = json.load(open(SRC, encoding="utf-8"))
res = {}
for n in data["issues"]["nodes"]:
    key = n["key"]
    if key not in SECTIONS:
        continue
    md = n["fields"]["description"]
    doc = {"type": "doc", "version": 1, "content": convert(md) + [
        {"type": "heading", "attrs": {"level": 2}, "content": [{"type": "text", "text": "Entregables"}]},
        {"type": "paragraph", "content": [{"type": "text", "text": "Diseño en Figma:"}]},
        {"type": "embedCard", "attrs": {"url": FIG + SECTIONS[key], "layout": "wide", "width": 100}},
    ]}
    res[key] = {"md": md, "adf": doc}
json.dump(res, open(OUT, "w", encoding="utf-8"), ensure_ascii=False)
for k, v in res.items():
    print(k, len(json.dumps(v["adf"], ensure_ascii=False)))

"""Lists the glow auras (and in which cut-in and list each one is) each move's cut-in puts on its actors (command 0xC3FB5CC5 = CMD_C3FB5CC5: [actor, aura, …]), for the
src/data/auras.json (read by make_techniques.py). Reads the command lists VRFW writes to its cache for copied cut-ins (the TCSurvey test mod
copies every move's cut-in to <pre>_2NNNN, in the order of src/data/techniques.json).
Usage: python tools/survey_auras.py <folder with the copied *_eff.cfg.bin and *.cfg.bin>"""
import json, pathlib, re, struct, sys
AURA_CMD = 0xC3FB5CC5
def commands(path):   # Level-5 cfg.bin: header (entries, string table offset / size / count), entries, string table
    d = pathlib.Path(path).read_bytes(); n, so, sl, _ = struct.unpack_from('<4I', d, 0); strs = d[so:so + sl]; p = 16; out = []
    s = lambda o: strs[o:strs.index(b'\0', o)].decode('utf8', 'replace') if 0 <= o < len(strs) else None
    for _ in range(n):
        _crc, cnt = struct.unpack_from('<IB', d, p); p += 5; types = [(d[p + i // 4] >> ((i % 4) * 2)) & 3 for i in range(cnt)]
        p = (p + (cnt + 3) // 4 + 3) & ~3; vals = []
        for t in types: raw, = struct.unpack_from('<I', d, p); p += 4; vals.append(s(raw) if t == 0 else raw)
        out.append(vals)
    return out
def survey(folder):
    techs = json.loads((pathlib.Path(__file__).parent.parent / 'src' / 'data' / 'techniques.json').read_text(encoding='utf-8'))
    evs, cnt = [], {}
    for t in techs:
        for e in [t['ev']] + ([t['fail']] if t.get('fail') else []):
            if e not in evs and not e.startswith('ev74'): evs.append(e)
    copy = {}
    for e in evs: pre = e[:4]; copy[f'{pre}_{20000 + cnt.get(pre, 0)}'] = e; cnt[pre] = cnt.get(pre, 0) + 1
    found, seen = {}, 0   # scene -> {(actor, aura): {lists}}
    for f in sorted(pathlib.Path(folder).glob('*.cfg.bin')):
        m = re.match(r'(ev\d\d_2\d{4})(_eff)?\.cfg\.bin$', f.name)
        if not m or m[1] not in copy: continue
        seen += 1; cmds = commands(f)
        # the header entry (crc, …) is followed by its args entry: the aura command's args are the entry after its header
        for i, c in enumerate(cmds[:-1]):
            if len(c) >= 2 and c[1] == AURA_CMD and isinstance(cmds[i + 1][0], str) and len(cmds[i + 1]) > 1 and isinstance(cmds[i + 1][1], str):
                found.setdefault(copy[m[1]], {}).setdefault(tuple(cmds[i + 1][:2]), set()).add('eff' if m[2] else 'evt')
    # [actor, aura] in every cut-in of the move; + "main" / "fail" when only in its success / failure cut-in; + "evt" when the
    # command is in the evt list (a swap written for a cut-in or list that lacks it is skipped by VRFW with an error)
    out = {}
    for t in techs:
        scenes = [('main', t['ev'])] + ([('fail', t['fail'])] if t.get('fail') else []); got = {}
        for where, e in scenes:
            for pair, lists in found.get(e, {}).items(): g = got.setdefault(pair, [set(), set()]); g[0].add(where); g[1] |= lists
        rows = []
        for pair, (wh, lists) in got.items():
            row = list(pair) + ([next(iter(wh))] if len(wh) < len(scenes) else [''] if lists == {'evt'} else []) + (['evt'] if lists == {'evt'} else [])
            rows.append(row)
        if rows: out[t['k']] = rows
    return out, seen
if __name__ == '__main__':
    au, seen = survey(sys.argv[1])
    assert seen, 'no copied cut-in lists in that folder'
    dst = pathlib.Path(__file__).parent.parent / 'src' / 'data' / 'auras.json'
    dst.write_text(json.dumps(au, ensure_ascii=False, separators=(',', ':')), encoding='utf-8')
    print(f'{seen} lists read, {len(au)} moves with auras ->', dst, '(then run make_techniques.py)')

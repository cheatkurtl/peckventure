# Packt den Linux-Build samt install.sh in ein Installer-Archiv (mit korrekten Rechten)
import sys, tarfile, os
src, out, desk = sys.argv[1], sys.argv[2], sys.argv[3]
EXEC = {'peckventure', 'chrome-sandbox', 'chrome_crashpad_handler', 'peckventure-start.sh', 'install.sh'}
def add(tar, path, arc):
    ti = tar.gettarinfo(path, arc); base = os.path.basename(path)
    ti.mode = 0o755 if (ti.isdir() or base in EXEC or base.endswith('.so') or '.so.' in base) else 0o644
    ti.uid = ti.gid = 0; ti.uname = ti.gname = 'root'
    if ti.isfile():
        with open(path, 'rb') as f: tar.addfile(ti, f)
    else: tar.addfile(ti)
os.makedirs(os.path.dirname(out), exist_ok=True)
R = 'Peckventure-Installer'
with tarfile.open(out, 'w:gz', compresslevel=6) as tar:
    add(tar, os.path.join(desk, 'linux'), R)
    for f in ['install.sh', 'LIESMICH.txt']: add(tar, os.path.join(desk, 'linux', f), f'{R}/{f}')
    add(tar, os.path.join(desk, 'build', 'icon.png'), f'{R}/icon.png')
    for dp, dn, fn in os.walk(src):
        rel = os.path.relpath(dp, src).replace('\\', '/'); arc = f'{R}/app' + ('' if rel == '.' else '/' + rel)
        add(tar, dp, arc)
        for f in fn: add(tar, os.path.join(dp, f), arc + '/' + f)
    add(tar, os.path.join(desk, 'linux', 'peckventure-start.sh'), f'{R}/app/peckventure-start.sh')
print('Linux-Installer:', out, os.path.getsize(out) // 1048576, 'MB')

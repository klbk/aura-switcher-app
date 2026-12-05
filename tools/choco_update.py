#!/usr/bin/env python3
"""Point the Chocolatey package (windows/choco) at a published release: version, URLs, SHA-256.
Usage: python3 tools/choco_update.py <version>   (after the GitHub release v<version>-beta exists)"""
import json, re, shutil, subprocess, sys
from pathlib import Path

ver = sys.argv[1]
tag = f"v{ver}-beta"
root = Path(__file__).resolve().parent.parent / "windows/choco"
gh = shutil.which("gh") or str(Path.home() / ".local/bin/gh")
rel = json.loads(subprocess.run([gh, "api", f"repos/klbk/aura-switcher/releases/tags/{tag}"],
                                capture_output=True, text=True, check=True).stdout)
sha = {a["name"]: a["digest"].removeprefix("sha256:") for a in rel["assets"]}

def edit(path, pattern, repl):
    text, n = re.subn(pattern, repl, path.read_text())
    if not n: sys.exit(f"{path.name}: nothing matches {pattern}")
    path.write_text(text)

spec = root / "aura-switcher.nuspec"
edit(spec, r"<version>[^<]+</version>", f"<version>{ver}</version>")
edit(spec, r"releases/tag/v[\d.]+-beta", f"releases/tag/{tag}")
ps1 = root / "tools/chocolateyinstall.ps1"
edit(ps1, r"releases/download/v[\d.]+-beta", f"releases/download/{tag}")
for arch in ("arm64", "x64"):
    edit(ps1, rf"(windows-{arch}\.exe\"\n  \$sha = ')[0-9a-f]{{64}}", rf"\g<1>{sha[f'AURA-Switcher-windows-{arch}.exe']}")
print(f"windows/choco → {ver}. Commit, push, then: gh workflow run choco.yml -f push=true")

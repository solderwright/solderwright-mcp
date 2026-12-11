#!/usr/bin/env python3
"""Build the downloadable install packages into dist/.

    python3 scripts/build-packages.py

Zips are reproducible: fixed timestamps, sorted entries.
"""
import hashlib, os, re, shutil, sys, zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
P = ROOT / "packages"
OUT = ROOT / "dist"
STAMP = (2026, 12, 1, 0, 0, 0)


def zip_tree(dest: Path, base: Path, root_name: str | None = None):
    files = sorted(p for p in base.rglob("*") if p.is_file())
    with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED) as z:
        for f in files:
            rel = f.relative_to(base).as_posix()
            name = f"{root_name}/{rel}" if root_name else rel
            info = zipfile.ZipInfo(name, STAMP)
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = (0o755 if f.suffix == ".js" and "server" in rel else 0o644) << 16
            z.writestr(info, f.read_bytes())


def stage(name: str) -> Path:
    d = ROOT / ".pkg-stage" / name
    if d.exists():
        shutil.rmtree(d)
    d.mkdir(parents=True)
    return d


def copy_tree(src: Path, dst: Path):
    shutil.copytree(src, dst, dirs_exist_ok=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for old in list(OUT.glob("*.zip")) + list(OUT.glob("*.mcpb")) + list(OUT.glob("SHA256SUMS")):
        old.unlink()
    lic = ROOT / "LICENSE"
    logo_png, logo_svg = P / "assets" / "logo.png", P / "assets" / "logo.svg"

    d = stage("claude-code"); copy_tree(P / "claude-code", d); shutil.copy(lic, d / "LICENSE"); copy_tree(P / "skills", d / "skills")
    zip_tree(OUT / "circuitrecall-claude-code.zip", d, "circuitrecall")

    d = stage("grok"); copy_tree(P / "grok", d); shutil.copy(lic, d / "LICENSE"); (d / "assets").mkdir()
    shutil.copy(logo_svg, d / "assets"); shutil.copy(logo_png, d / "assets"); copy_tree(P / "skills", d / "skills")
    zip_tree(OUT / "circuitrecall-grok.zip", d, "circuitrecall")

    d = stage("chatgpt"); copy_tree(P / "chatgpt", d); shutil.copy(lic, d / "LICENSE"); (d / "assets").mkdir()
    shutil.copy(logo_png, d / "assets"); copy_tree(P / "skills", d / "skills")
    zip_tree(OUT / "circuitrecall-chatgpt.zip", d, "circuitrecall")

    d = stage("mcpb"); copy_tree(P / "mcpb", d); shutil.copy(lic, d / "LICENSE"); shutil.copy(P / "assets" / "logo-512.png", d / "icon.png")
    (d / "server").mkdir(); shutil.copy(P / "bridge" / "circuitrecall-mcp.js", d / "server")
    zip_tree(OUT / "circuitrecall.mcpb", d)

    d = stage("skills"); shutil.copy(lic, d / "LICENSE"); copy_tree(P / "skills", d / "skills")
    zip_tree(OUT / "circuitrecall-skills.zip", d, "circuitrecall-skills")

    shutil.copy(P / "bridge" / "circuitrecall-mcp.js", OUT / "circuitrecall-mcp.js")
    parts = ["# CircuitRecall instructions\n\nPaste this into your assistant's custom instructions, or the start of a chat, if your client has no skills support.\n"]
    for s in ["circuitrecall", "design-a-circuit", "check-and-review-a-board", "simulate-and-read-results", "export-for-fab"]:
        text = (P / "skills" / s / "SKILL.md").read_text()
        body = re.sub(r"\A---\n.*?\n---\n", "", text, count=1, flags=re.S)
        parts.append(body.strip() + "\n")
    (OUT / "circuitrecall-instructions.md").write_text("\n".join(parts))

    shutil.rmtree(ROOT / ".pkg-stage", ignore_errors=True)
    lines = []
    for f in sorted(OUT.iterdir()):
        if f.suffix in (".zip", ".mcpb"):
            lines.append(f"{hashlib.sha256(f.read_bytes()).hexdigest()}  {f.name}")
    (OUT / "SHA256SUMS").write_text("\n".join(lines) + "\n")
    print("\n".join(lines))
    return 0


if __name__ == "__main__":
    sys.exit(main())

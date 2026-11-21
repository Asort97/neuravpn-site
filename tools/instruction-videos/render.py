"""Render the animated instruction clips to MP4 (H.264) plus a WebP poster.

Usage: python tools/instruction-videos/render.py [out_dir] [filter]
  out_dir defaults to assets/instructions/clips; filter keeps names containing it
  (e.g. "ios-" or "happ"). Needs Python Playwright with Chrome and ffmpeg on PATH.
Frames are deterministic: the page exposes window.render(t), window.clipDuration
and window.clipCrop (the area of the stage each step is framed to).
"""
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import sync_playwright

HERE = Path(__file__).resolve().parent
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else HERE.parents[1] / "assets" / "instructions" / "clips"
FILTER = sys.argv[2] if len(sys.argv) > 2 else ""
FPS = 30
DEVICES = ["ios", "android", "windows", "macos", "linux"]
APPS = ["happ", "incy"]
STEPS = ["add", "connect"]


def render_clip(page, device, app, step, out_dir):
    page.goto((HERE / "clips.html").as_uri() + f"?app={app}&device={device}&clip={step}")
    page.wait_for_function("window.clipDuration > 0")
    page.evaluate("document.fonts.ready")
    duration = page.evaluate("window.clipDuration")
    crop = page.evaluate("window.clipCrop")
    frames = int(duration * FPS)
    name = f"{device}-{app}-{step}"
    tmp = Path(tempfile.mkdtemp(prefix=f"clip-{name}-"))
    try:
        for i in range(frames):
            page.evaluate(f"window.render({i / FPS})")
            page.screenshot(path=str(tmp / f"{i:04d}.png"), clip=crop)
        w, h = int(crop["width"]), int(crop["height"])
        subprocess.run([
            "ffmpeg", "-loglevel", "error", "-y", "-framerate", str(FPS), "-i", str(tmp / "%04d.png"),
            "-vf", f"scale={w}:{h}:flags=lanczos,format=yuv420p", "-c:v", "libx264", "-preset", "slow",
            "-crf", "24", "-movflags", "+faststart", "-an", str(out_dir / f"{name}.mp4"),
        ], check=True)
        poster = sorted(tmp.glob("*.png"))[-int(FPS * 0.8)]
        subprocess.run(["ffmpeg", "-loglevel", "error", "-y", "-i", str(poster), "-vf", f"scale={w}:{h}",
                        "-q:v", "80", str(out_dir / f"{name}.webp")], check=True)
        print(f"{name}: {frames} frames, {w}x{h}")
    finally:
        shutil.rmtree(tmp, ignore_errors=True)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(channel="chrome", headless=True)
        page = browser.new_page(viewport={"width": 1000, "height": 1000}, device_scale_factor=2)
        jobs = [(d, a, s) for d in DEVICES for a in APPS for s in STEPS]
        jobs += [("android", "neuravpn", s) for s in STEPS]
        for device, app, step in jobs:
            if FILTER in f"{device}-{app}-{step}":
                render_clip(page, device, app, step, OUT)
        browser.close()


if __name__ == "__main__":
    main()

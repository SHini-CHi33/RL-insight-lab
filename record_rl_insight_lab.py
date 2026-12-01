#!/usr/bin/env python3
"""Record RL Insight Lab from the real local site, with visible interactions.

Default output: ~/Videos/RL-Insight-Lab-real-site.mp4
Raw browser WebM is kept in the system temp directory only if conversion fails.
"""
from __future__ import annotations

import argparse
import asyncio
import os
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path
from typing import Optional

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError

LANGUAGE_KEY = "rl-insight-lab-language"
LABS = ["gridworld", "mctd", "sarsa-q", "dqn", "gae", "ppo"]


def parse_args() -> argparse.Namespace:
    default_output = Path.home() / "Videos" / "RL-Insight-Lab-real-site.mp4"
    parser = argparse.ArgumentParser(description="Record the real RL Insight Lab with visible mouse-driven interactions.")
    parser.add_argument("--root", default=".", help="Repository root (default: current directory).")
    parser.add_argument("--url", default=None, help="Optional URL. Without it, serve the local repository.")
    parser.add_argument("--port", type=int, default=8765, help="Local preview port (default: 8765).")
    parser.add_argument("--output", default=str(default_output), help="MP4 output path (default: your Videos folder).")
    parser.add_argument("--headed", action="store_true", help="Show the browser window while recording.")
    parser.add_argument("--browser", choices=("chrome", "msedge", "chromium"), default="chrome")
    parser.add_argument("--hold", type=float, default=2.5, help="Seconds to hold each lab view (default: 2.5).")
    return parser.parse_args()


def find_free_port(preferred: int) -> int:
    with socket.socket() as sock:
        try:
            sock.bind(("127.0.0.1", preferred))
            return preferred
        except OSError:
            sock.bind(("127.0.0.1", 0))
            return int(sock.getsockname()[1])


def start_server(root: Path, port: int) -> subprocess.Popen:
    cmd = [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", str(root)]
    return subprocess.Popen(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait_for_server(url: str, server: subprocess.Popen, timeout: float = 15.0) -> None:
    deadline = time.time() + timeout
    last_error: Optional[Exception] = None
    while time.time() < deadline:
        if server.poll() is not None:
            raise RuntimeError("Local preview server exited unexpectedly.")
        try:
            with urllib.request.urlopen(url, timeout=2) as response:
                if response.status < 400:
                    return
        except Exception as exc:
            last_error = exc
            time.sleep(0.25)
    raise RuntimeError(f"Could not reach local preview server: {last_error}")


def ffmpeg_candidates() -> list[Path]:
    candidates: list[Path] = []
    system = shutil.which("ffmpeg")
    if system:
        candidates.append(Path(system))
    local_app_data = os.environ.get("LOCALAPPDATA")
    if local_app_data:
        cache = Path(local_app_data) / "ms-playwright"
        candidates.extend(cache.glob("ffmpeg-*/ffmpeg-win64.exe"))
        candidates.extend(cache.glob("ffmpeg-*/ffmpeg.exe"))
    home_cache = Path.home() / ".cache" / "ms-playwright"
    if home_cache.exists():
        candidates.extend(home_cache.glob("ffmpeg-*/**/ffmpeg"))
    # De-duplicate while preserving order.
    seen: set[str] = set()
    result: list[Path] = []
    for path in candidates:
        key = str(path).lower()
        if key not in seen and path.is_file():
            seen.add(key)
            result.append(path)
    return result


def locate_ffmpeg() -> Path:
    candidates = ffmpeg_candidates()
    if not candidates:
        print("[info] Playwright FFmpeg not found; installing it for the current Python user...", flush=True)
        install = subprocess.run([sys.executable, "-m", "playwright", "install", "ffmpeg"], capture_output=True, text=True)
        if install.returncode != 0:
            raise RuntimeError("Playwright could not install FFmpeg.\n" + (install.stdout or "") + "\n" + (install.stderr or ""))
        candidates = ffmpeg_candidates()
    for candidate in candidates:
        probe = subprocess.run([str(candidate), "-version"], capture_output=True, text=True)
        if probe.returncode == 0:
            print(f"[info] FFmpeg: {candidate}", flush=True)
            return candidate
    raise RuntimeError("FFmpeg installation was reported successful, but no runnable FFmpeg executable was found.")


CURSOR_SCRIPT = r"""() => {
  if (document.getElementById('rl-recording-cursor')) return;
  const style = document.createElement('style');
  style.textContent = `
    #rl-recording-cursor{position:fixed;left:0;top:0;width:34px;height:44px;z-index:2147483647;pointer-events:none;transform:translate(-100px,-100px);filter:drop-shadow(0 2px 3px rgba(0,0,0,.35));}
    #rl-recording-cursor svg{width:34px;height:44px;display:block;overflow:visible}
    #rl-recording-cursor .ring{position:absolute;left:2px;top:2px;width:28px;height:28px;border:2px solid #df7c37;border-radius:50%;opacity:0;transform:scale(.35)}
    #rl-recording-cursor.clicked .ring{animation:rl-ring .42s ease-out}
    @keyframes rl-ring{0%{opacity:1;transform:scale(.35)}100%{opacity:0;transform:scale(1.7)}}
  `;
  document.head.appendChild(style);
  const cursor=document.createElement('div'); cursor.id='rl-recording-cursor';
  cursor.innerHTML='<span class="ring"></span><svg viewBox="0 0 30 40"><path d="M3 2 L3 31 L10.5 24.2 L16 37 L21 34.8 L15.5 22.2 L26 21 Z" fill="#fff" stroke="#172033" stroke-width="2" stroke-linejoin="round"/><path d="M5.5 6.5 L5.5 26.2 L10.9 21.3 L16.7 33.5 L18.3 32.8 L12.6 20 L21.8 20 Z" fill="#f5a45e"/></svg>';
  document.body.appendChild(cursor);
  document.addEventListener('pointermove',e=>{cursor.style.transform=`translate(${e.clientX}px,${e.clientY}px)`;},{passive:true});
  document.addEventListener('pointerdown',()=>{cursor.classList.remove('clicked');void cursor.offsetWidth;cursor.classList.add('clicked');},{passive:true});
  document.addEventListener('pointerup',()=>cursor.classList.remove('clicked'),{passive:true});
}"""


async def smooth_scroll_to(page, locator) -> None:
    if await locator.count() == 0:
        return
    await locator.evaluate("el => el.scrollIntoView({behavior:'smooth', block:'center'})")
    await page.wait_for_timeout(650)


async def move_and_click(page, locator, pause: float = 0.2) -> None:
    await smooth_scroll_to(page, locator)
    box = await locator.bounding_box()
    if not box:
        raise RuntimeError("A recording target has no visible on-screen position.")
    x, y = box["x"] + box["width"] / 2, box["y"] + box["height"] / 2
    await page.mouse.move(x, y, steps=30)
    await page.wait_for_timeout(int(pause * 1000))
    await page.mouse.down()
    await page.wait_for_timeout(100)
    await page.mouse.up()
    await page.wait_for_timeout(320)


async def drag_range(page, selector: str, target: float) -> bool:
    loc = page.locator(selector).first
    if await loc.count() == 0 or not await loc.is_visible():
        print(f"[skip] Cannot see range control {selector}", flush=True)
        return False
    await smooth_scroll_to(page, loc)
    box = await loc.bounding_box()
    if not box or box["width"] < 20:
        print(f"[skip] Range control has no usable width: {selector}", flush=True)
        return False
    bounds = await loc.evaluate("e=>({min:Number(e.min||0),max:Number(e.max||100),value:Number(e.value)})")
    low, high = bounds["min"], bounds["max"]
    target = max(low, min(high, float(target)))
    width = max(4, box["width"] - 18)
    x0 = box["x"] + 9 + (bounds["value"] - low) / (high - low) * width
    x1 = box["x"] + 9 + (target - low) / (high - low) * width
    y = box["y"] + box["height"] / 2
    await page.mouse.move(x0, y, steps=12)
    await page.mouse.down()
    steps = 28
    for i in range(1, steps + 1):
        x = x0 + (x1 - x0) * i / steps
        await page.mouse.move(x, y)
        await page.wait_for_timeout(18)
    await page.mouse.up()
    await page.wait_for_timeout(450)
    actual = float(await loc.input_value())
    if abs(actual - target) > max(0.02, (high - low) * 0.02):
        print(f"[warn] {selector} drag ended at {actual:g}, target {target:g}; leaving the real control unchanged.", flush=True)
        return False
    print(f"[drag] {selector}: {bounds['value']:g} -> {actual:g}", flush=True)
    return True


async def activate_lab(page, lab_id: str, hold: float) -> None:
    tab = page.locator(f'[data-lab-tab="{lab_id}"]').first
    await tab.wait_for(state="visible", timeout=25000)
    print(f"[scene] Opening {lab_id}", flush=True)
    await move_and_click(page, tab)
    panel = page.locator(f'[data-lab-panel="{lab_id}"]').first
    await panel.wait_for(state="visible", timeout=15000)
    active = await panel.evaluate("el=>el.classList.contains('active')")
    if not active:
        raise RuntimeError(f"Tab click did not activate lab panel: {lab_id}")
    await page.wait_for_timeout(int(max(hold, 1.0) * 1000))


async def click_grid_step(page, expected_before: str) -> str:
    button = page.locator("#gridStep").first
    await move_and_click(page, button, pause=0.12)
    await page.wait_for_timeout(520)
    current = await page.locator("#gridIter").inner_text()
    if current == expected_before:
        # A second attempt with Playwright's semantic click provides a useful recovery path.
        await button.click(timeout=5000)
        await page.wait_for_timeout(520)
        current = await page.locator("#gridIter").inner_text()
    return current


async def animate_gridworld(page, hold: float) -> None:
    await activate_lab(page, "gridworld", hold)
    method = page.locator("#gridMethod")
    if await method.count():
        await method.select_option("vi")
        await page.wait_for_timeout(300)
    reset = page.locator("#gridReset")
    if await reset.count():
        await move_and_click(page, reset, pause=0.12)
    previous = await page.locator("#gridIter").inner_text()
    changed = False
    # Deliberately perform separate visible updates. Do not use Run-to-Convergence here:
    # that button executes a synchronous JavaScript loop and only paints the final state.
    for _ in range(9):
        current = await click_grid_step(page, previous)
        changed = changed or current != previous
        previous = current
        await page.wait_for_timeout(280)
    if not changed:
        raise RuntimeError("GridWorld iteration counter did not change; the One Update control did not run.")
    if await method.count():
        await move_and_click(page, method, pause=0.1)
        await method.select_option("tpi")
        await page.wait_for_timeout(350)
    trunc = page.locator("#gridTruncSweeps")
    if await trunc.count() and await trunc.is_visible():
        await drag_range(page, "#gridTruncSweeps", 7)
    previous = await page.locator("#gridIter").inner_text()
    for _ in range(5):
        current = await click_grid_step(page, previous)
        previous = current
    await page.wait_for_timeout(1200)


async def animate_lab(page, lab_id: str, hold: float) -> None:
    await activate_lab(page, lab_id, hold)
    controls = {
        "mctd": [("#mcGamma", 0.72), ("#mcNext", 1.25), ("#mcAlpha", 0.72)],
        "sarsa-q": [("#sqGamma", 0.68), ("#sqReward", 1.4)],
        "dqn": [("#dqnOnline1", 3.4), ("#dqnTarget1", 2.2)],
        "gae": [("#gaeLambda", 0.55), ("#gd1", 1.2), ("#gd2", -0.6)],
        "ppo": [("#ppoRatio", 1.24), ("#ppoAdv", 1.1), ("#ppoEps", 0.18)],
    }
    changed = 0
    for selector, value in controls.get(lab_id, []):
        if await drag_range(page, selector, value):
            changed += 1
        await page.wait_for_timeout(260)
    if changed == 0:
        raise RuntimeError(f"None of the expected interactive controls changed in {lab_id}; check that this branch is loaded.")
    await page.wait_for_timeout(int(max(hold, 1.2) * 1000))


def convert_to_mp4(ffmpeg: Path, source: Path, output: Path) -> None:
    enc = subprocess.run([str(ffmpeg), "-hide_banner", "-encoders"], capture_output=True, text=True)
    enc_text = (enc.stdout or "") + (enc.stderr or "")
    if "libx264" in enc_text:
        codec = ["-c:v", "libx264", "-preset", "fast", "-crf", "19"]
    elif "h264_mf" in enc_text:
        codec = ["-c:v", "h264_mf", "-b:v", "8M"]
    elif "mpeg4" in enc_text:
        codec = ["-c:v", "mpeg4", "-q:v", "3"]
    else:
        raise RuntimeError("FFmpeg was found, but this build exposes no MP4-compatible H.264/MPEG-4 encoder. The WebM source will be preserved.")
    cmd = [str(ffmpeg), "-hide_banner", "-y", "-i", str(source), *codec, "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(output)]
    print("[info] Converting WebM to MP4...", flush=True)
    done = subprocess.run(cmd, capture_output=True, text=True)
    if done.returncode != 0:
        raise RuntimeError("FFmpeg conversion failed:\n" + (done.stderr[-6000:] if done.stderr else "No FFmpeg error text."))
    if not output.exists() or output.stat().st_size < 50_000:
        raise RuntimeError("FFmpeg returned success, but the MP4 output is missing or unexpectedly small.")


async def record(args: argparse.Namespace) -> Path:
    root = Path(args.root).expanduser().resolve()
    if not (root / "index.html").is_file():
        raise FileNotFoundError(f"No index.html found under {root}. Open PowerShell in the repository root or use --root.")
    output = Path(args.output).expanduser().resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    # Test that the destination is writable before launching a 40-second recording.
    test_file = output.parent / ".rlil_write_test.tmp"
    try:
        test_file.write_text("ok", encoding="utf-8")
        test_file.unlink()
    except OSError as exc:
        raise PermissionError(f"Cannot write to output folder {output.parent}: {exc}. Try --output $env:USERPROFILE\\Videos\\RL-Insight-Lab-real-site.mp4") from exc

    ffmpeg = locate_ffmpeg()
    raw_dir = Path(tempfile.mkdtemp(prefix="rlil_playwright_"))
    server = None
    url = args.url
    if not url:
        port = find_free_port(args.port)
        url = f"http://127.0.0.1:{port}/"
        server = start_server(root, port)
        wait_for_server(url, server)
    print(f"[info] Repository: {root}", flush=True)
    print(f"[info] Local page: {url}", flush=True)
    print(f"[info] MP4 destination: {output}", flush=True)

    raw_video: Optional[Path] = None
    try:
        async with async_playwright() as p:
            launch = {"headless": not args.headed, "args": ["--disable-dev-shm-usage"]}
            if args.browser == "chromium":
                browser = await p.chromium.launch(**launch)
            else:
                browser = await p.chromium.launch(channel=args.browser, **launch)
            context = await browser.new_context(
                viewport={"width": 1920, "height": 1080},
                device_scale_factor=1,
                record_video_dir=str(raw_dir),
                record_video_size={"width": 1920, "height": 1080},
            )
            page = await context.new_page()
            page_errors: list[str] = []
            page.on("pageerror", lambda error: page_errors.append(str(error)))
            await page.add_init_script(f"localStorage.setItem('{LANGUAGE_KEY}', 'en');")
            response = await page.goto(url, wait_until="domcontentloaded", timeout=45000)
            if response and response.status >= 400:
                raise RuntimeError(f"Site returned HTTP {response.status} at {url}")
            await page.wait_for_timeout(1800)
            await page.evaluate(CURSOR_SCRIPT)
            await page.mouse.move(110, 110, steps=25)
            try:
                await page.wait_for_selector('[data-lab-tab="gridworld"]', state="visible", timeout=25000)
            except PlaywrightTimeoutError as exc:
                raise RuntimeError("GridWorld tab not found. Switch the local repository to feat/bilingual-home-lab and pull the latest code.") from exc
            try:
                await page.wait_for_function("() => !!window.MathJax?.typesetPromise", timeout=15000)
                print("[info] MathJax is loaded.", flush=True)
            except PlaywrightTimeoutError:
                print("[warn] MathJax did not load; check network access to jsDelivr.", flush=True)

            print("[scene] Homepage and navigation", flush=True)
            lab_list = page.locator(".lab-experiment-list").first
            await smooth_scroll_to(page, lab_list)
            await page.wait_for_timeout(900)
            await animate_gridworld(page, args.hold)
            for lab_id in LABS[1:]:
                await animate_lab(page, lab_id, args.hold)

            print("[scene] Closing formula shot", flush=True)
            formula = page.locator(".note-equation").first
            if await formula.count():
                await smooth_scroll_to(page, formula)
                await page.wait_for_timeout(1800)
            header = page.locator(".site-header").first
            if await header.count():
                await smooth_scroll_to(page, header)
                await page.wait_for_timeout(1000)

            video = page.video
            await context.close()  # Finalizes the WebM file.
            if video:
                raw_video = Path(await video.path())
            await browser.close()
            if page_errors:
                print("[warn] Browser page errors:", flush=True)
                for err in page_errors[:10]:
                    print("  - " + err, flush=True)
    finally:
        if server is not None:
            server.terminate()
            try:
                server.wait(timeout=4)
            except subprocess.TimeoutExpired:
                server.kill()

    if not raw_video or not raw_video.is_file() or raw_video.stat().st_size < 30_000:
        raise RuntimeError(f"Browser recording was not finalized or was too small. Raw directory: {raw_dir}")
    print(f"[info] WebM captured: {raw_video} ({raw_video.stat().st_size:,} bytes)", flush=True)
    try:
        convert_to_mp4(ffmpeg, raw_video, output)
    except Exception:
        preserved = output.with_suffix(".source.webm")
        shutil.copy2(raw_video, preserved)
        raise RuntimeError(f"MP4 conversion did not complete. The source recording was preserved at: {preserved}")
    print(f"[done] MP4 created: {output} ({output.stat().st_size:,} bytes)", flush=True)
    shutil.rmtree(raw_dir, ignore_errors=True)
    return output


def main() -> int:
    args = parse_args()
    try:
        result = asyncio.run(record(args))
        print(f"\nSUCCESS: {result}", flush=True)
        return 0
    except Exception as exc:
        print(f"\n[ERROR] {exc}", file=sys.stderr, flush=True)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())

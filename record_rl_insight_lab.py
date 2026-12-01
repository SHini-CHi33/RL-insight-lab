#!/usr/bin/env python3
"""Record RL Insight Lab with real browser-rendered UI and guided interactions.

Run from the repository root. The script launches an installed Chrome/Edge,
serves the checked-out files locally, visibly moves a recording cursor, operates
the real lab controls, and converts Playwright's WebM capture to MP4 using
Playwright's bundled FFmpeg when a system FFmpeg is not on PATH.
"""
from __future__ import annotations

import argparse
import asyncio
import glob
import os
import shutil
import subprocess
import sys
import time
import urllib.request
from pathlib import Path
from typing import Optional

from playwright.async_api import async_playwright, TimeoutError as PlaywrightTimeoutError

LANGUAGE_KEY = "rl-insight-lab-language"
LABS = ["gridworld", "mctd", "sarsa-q", "dqn", "gae", "ppo"]


def parse_args() -> argparse.Namespace:
    parser = argparse.ArgumentParser(description="Record the real RL Insight Lab UI with guided interactions.")
    parser.add_argument("--root", default=".", help="Repository root (default: current directory).")
    parser.add_argument("--url", default=None, help="Optional deployed URL. Without it, a local server is started.")
    parser.add_argument("--port", type=int, default=8765, help="Local preview port (default: 8765).")
    parser.add_argument("--output", default="recordings/RL-Insight-Lab-real-site.mp4", help="Output MP4 path.")
    parser.add_argument("--audio", default=None, help="Optional narration/music file to mux into the final MP4.")
    parser.add_argument("--headed", action="store_true", help="Show the browser window while recording.")
    parser.add_argument("--browser", choices=("chrome", "msedge", "chromium"), default="chrome", help="Installed browser channel. Defaults to Google Chrome.")
    parser.add_argument("--hold", type=float, default=3.5, help="Seconds to hold each experiment view (default: 3.5).")
    return parser.parse_args()


def start_local_server(root: Path, port: int) -> subprocess.Popen:
    command = [sys.executable, "-m", "http.server", str(port), "--bind", "127.0.0.1", "--directory", str(root)]
    return subprocess.Popen(command, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)


def wait_for_server(url: str, server: subprocess.Popen, timeout: float = 15.0) -> None:
    deadline = time.time() + timeout
    last_error: Optional[Exception] = None
    while time.time() < deadline:
        if server.poll() is not None:
            raise RuntimeError("The local HTTP server exited unexpectedly.")
        try:
            with urllib.request.urlopen(url, timeout=2) as response:
                if response.status < 400:
                    return
        except Exception as exc:
            last_error = exc
            time.sleep(0.25)
    raise RuntimeError(f"Could not start the local preview server: {last_error}")


def locate_ffmpeg() -> Optional[str]:
    """Find system FFmpeg or the FFmpeg executable downloaded by Playwright."""
    system_ffmpeg = shutil.which("ffmpeg")
    if system_ffmpeg:
        return system_ffmpeg

    local_app_data = os.environ.get("LOCALAPPDATA")
    if local_app_data:
        cache = Path(local_app_data) / "ms-playwright"
        candidates = list(cache.glob("ffmpeg-*/ffmpeg-win64.exe"))
        candidates += list(cache.glob("ffmpeg-*/ffmpeg.exe"))
        if candidates:
            candidates.sort(key=lambda p: p.stat().st_mtime, reverse=True)
            return str(candidates[0])

    # Linux/macOS fallback for users running the script outside Windows.
    home_cache = Path.home() / ".cache" / "ms-playwright"
    if home_cache.exists():
        candidates = list(home_cache.glob("ffmpeg-*/**/ffmpeg"))
        if candidates:
            candidates.sort(key=lambda p: p.stat().st_mtime, reverse=True)
            return str(candidates[0])
    return None


CURSOR_SCRIPT = r"""() => {
  if (document.getElementById('rl-recording-cursor')) return;
  const style = document.createElement('style');
  style.id = 'rl-recording-cursor-style';
  style.textContent = `
    #rl-recording-cursor{position:fixed;left:0;top:0;width:30px;height:40px;z-index:2147483647;pointer-events:none;transform:translate(-80px,-80px);filter:drop-shadow(0 2px 3px rgba(0,0,0,.28));transition:opacity .12s ease;}
    #rl-recording-cursor svg{display:block;width:30px;height:40px;overflow:visible}
    #rl-recording-cursor .rl-click-ring{position:absolute;left:4px;top:4px;width:28px;height:28px;border:2px solid #e28b4f;border-radius:50%;opacity:0;transform:scale(.35);}
    #rl-recording-cursor.is-clicking .rl-click-ring{animation:rl-cursor-click .46s ease-out;}
    @keyframes rl-cursor-click{0%{opacity:.95;transform:scale(.35)}100%{opacity:0;transform:scale(1.65)}}
  `;
  document.head.appendChild(style);
  const cursor = document.createElement('div');
  cursor.id = 'rl-recording-cursor';
  cursor.innerHTML = `<span class="rl-click-ring"></span><svg viewBox="0 0 30 40" aria-hidden="true"><path d="M3 2 L3 31 L10.5 24.2 L16 37 L21 34.8 L15.5 22.2 L26 21 Z" fill="#fff" stroke="#172033" stroke-width="2" stroke-linejoin="round"/><path d="M5.5 6.5 L5.5 26.2 L10.9 21.3 L16.7 33.5 L18.3 32.8 L12.6 20 L21.8 20 Z" fill="#f5a45e"/></svg>`;
  document.body.appendChild(cursor);
  document.addEventListener('pointermove', event => {
    cursor.style.transform = `translate(${event.clientX}px,${event.clientY}px)`;
  }, {passive:true});
  document.addEventListener('pointerdown', () => {
    cursor.classList.remove('is-clicking');
    void cursor.offsetWidth;
    cursor.classList.add('is-clicking');
  }, {passive:true});
  document.addEventListener('pointerup', () => cursor.classList.remove('is-clicking'), {passive:true});
  document.addEventListener('mouseleave', () => { cursor.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { cursor.style.opacity = '1'; });
}"""


async def move_mouse_to(page, locator, *, click: bool = False, pause: float = 0.25) -> None:
    """Move the visible recording cursor over a real element; optionally click it."""
    await locator.scroll_into_view_if_needed(timeout=10000)
    box = await locator.bounding_box()
    if not box:
        raise RuntimeError(f"Element has no visible bounding box: {locator}")
    x = box["x"] + box["width"] / 2
    y = box["y"] + box["height"] / 2
    await page.mouse.move(x, y, steps=22)
    await page.wait_for_timeout(int(pause * 1000))
    if click:
        await page.mouse.down()
        await page.wait_for_timeout(90)
        await page.mouse.up()
        await page.wait_for_timeout(320)


async def click_locator(page, locator, *, pause: float = 0.25) -> None:
    await move_mouse_to(page, locator, click=True, pause=pause)


async def drag_range(page, selector: str, value: float) -> bool:
    locator = page.locator(selector).first
    if await locator.count() == 0 or not await locator.is_visible():
        print(f"[skip] Range control not visible: {selector}")
        return False
    await locator.scroll_into_view_if_needed()
    box = await locator.bounding_box()
    if not box or box["width"] < 10:
        return False
    bounds = await locator.evaluate("el => ({min:Number(el.min||0),max:Number(el.max||100),step:Number(el.step||1),value:Number(el.value)})")
    lo, hi = bounds["min"], bounds["max"]
    value = max(lo, min(hi, value))
    start_ratio = (bounds["value"] - lo) / (hi - lo) if hi > lo else 0.5
    end_ratio = (value - lo) / (hi - lo) if hi > lo else 0.5
    y = box["y"] + box["height"] / 2
    x0 = box["x"] + 8 + start_ratio * max(1, box["width"] - 16)
    x1 = box["x"] + 8 + end_ratio * max(1, box["width"] - 16)
    await page.mouse.move(x0, y, steps=10)
    await page.mouse.down()
    await page.mouse.move(x1, y, steps=26)
    await page.mouse.up()
    await page.wait_for_timeout(450)
    actual = await locator.input_value()
    try:
        if abs(float(actual) - value) > max(0.015, abs(hi - lo) * 0.015):
            await locator.evaluate("(el,v)=>{el.value=String(v);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));}", value)
            await page.wait_for_timeout(350)
    except ValueError:
        pass
    return True


async def activate_lab(page, lab_id: str, hold: float) -> None:
    menu = page.locator(f'[data-lab-tab="{lab_id}"]').first
    await menu.wait_for(state="visible", timeout=20000)
    await click_locator(page, menu)
    panel = page.locator(f'[data-lab-panel="{lab_id}"]').first
    await panel.wait_for(state="visible", timeout=15000)
    await page.wait_for_function(
        "id => { const panel = document.querySelector('[data-lab-panel=\"' + id + '\"]'); return !!panel && panel.classList.contains('active'); }",
        lab_id,
        timeout=10000,
    )
    await panel.scroll_into_view_if_needed()
    await page.wait_for_timeout(int(hold * 1000))


async def animate_gridworld(page, hold: float) -> None:
    print("[scene] GridWorld: switching VI/TPI, stepping the real solver, then running to convergence.", flush=True)
    await activate_lab(page, "gridworld", hold)
    for _ in range(5):
        step = page.locator("#gridStep").first
        if await step.count() and await step.is_visible():
            await click_locator(page, step, pause=0.18)
            await page.wait_for_timeout(520)
    method = page.locator("#gridMethod").first
    if await method.count() and await method.is_visible():
        await move_mouse_to(page, method, pause=0.18)
        await method.select_option("tpi")
        await page.wait_for_timeout(450)
    trunc = page.locator("#gridTruncSweeps").first
    if await trunc.count() and await trunc.is_visible():
        await drag_range(page, "#gridTruncSweeps", 7)
    run = page.locator("#gridRun").first
    if await run.count() and await run.is_visible():
        await click_locator(page, run, pause=0.18)
        await page.wait_for_timeout(1500)
    await page.wait_for_timeout(max(hold, 2.2) * 1000)


async def animate_other_lab(page, lab_id: str, hold: float) -> None:
    print(f"[scene] {lab_id}: opening the real lab and dragging its live controls.", flush=True)
    await activate_lab(page, lab_id, hold)
    control_sets = {
        "mctd": [("#mcGamma", 0.72), ("#mcNext", 1.25), ("#mcAlpha", 0.72)],
        "sarsa-q": [("#sqGamma", 0.68), ("#sqReward", 1.4)],
        "dqn": [("#dqnOnline1", 3.4), ("#dqnTarget1", 2.2)],
        "gae": [("#gaeLambda", 0.55), ("#gd1", 1.2), ("#gd2", -0.6)],
        "ppo": [("#ppoRatio", 1.24), ("#ppoAdv", 1.1), ("#ppoEps", 0.18)],
    }
    for selector, value in control_sets.get(lab_id, []):
        await drag_range(page, selector, value)
        await page.wait_for_timeout(300)
    await page.wait_for_timeout(max(hold, 2.0) * 1000)


async def record(args: argparse.Namespace) -> Path:
    root = Path(args.root).resolve()
    if not args.url and not (root / "index.html").exists():
        raise FileNotFoundError(f"No index.html found under {root}. Run from the RL Insight Lab repository root.")

    output = Path(args.output).resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    raw_dir = output.parent / "_playwright_raw"
    raw_dir.mkdir(parents=True, exist_ok=True)

    server = None
    url = args.url
    if not url:
        url = f"http://127.0.0.1:{args.port}/"
        server = start_local_server(root, args.port)
        wait_for_server(url, server)

    raw_video: Optional[Path] = None
    try:
        async with async_playwright() as p:
            launch_options = {"headless": not args.headed, "args": ["--disable-dev-shm-usage"]}
            if args.browser == "chromium":
                browser = await p.chromium.launch(**launch_options)
            else:
                try:
                    browser = await p.chromium.launch(channel=args.browser, **launch_options)
                except Exception as exc:
                    raise RuntimeError(
                        f"Could not launch installed browser channel '{args.browser}'. Make sure it is installed."
                    ) from exc

            context = await browser.new_context(
                viewport={"width": 1920, "height": 1080},
                device_scale_factor=1,
                record_video_dir=str(raw_dir),
                record_video_size={"width": 1920, "height": 1080},
            )
            page = await context.new_page()
            errors: list[str] = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            await page.add_init_script(f"localStorage.setItem('{LANGUAGE_KEY}', 'en');")
            response = await page.goto(url, wait_until="domcontentloaded", timeout=45000)
            await page.evaluate("() => document.fonts.ready.then(() => true)")
            if response and response.status >= 400:
                raise RuntimeError(f"The site returned HTTP {response.status}: {url}")

            # Wait for the real dynamically-created experiment controls.
            try:
                await page.wait_for_selector('[data-lab-tab="gridworld"]', state="visible", timeout=30000)
            except PlaywrightTimeoutError as exc:
                raise RuntimeError(
                    "GridWorld tab was not found. Confirm the local repository is on feat/bilingual-home-lab and has been pulled."
                ) from exc

            await page.evaluate(CURSOR_SCRIPT)
            try:
                await page.wait_for_function("() => !!window.MathJax?.typesetPromise", timeout=18000)
                await page.wait_for_timeout(1600)
            except PlaywrightTimeoutError:
                print("[warn] MathJax did not load; check CDN/network access.")

            # Establish a visible opening, then travel to the actual interactive workspace.
            print("[scene] Homepage: loading the real local site and waiting for MathJax.", flush=True)
            await page.wait_for_timeout(1800)
            lab_list = page.locator(".lab-experiment-list").first
            await page.evaluate("el => el.scrollIntoView({behavior:'smooth',block:'center'})", await lab_list.element_handle())
            await page.wait_for_timeout(1100)
            await animate_gridworld(page, args.hold)
            for lab_id in LABS[1:]:
                await animate_other_lab(page, lab_id, args.hold)

            # Close on the real learning-note formulas, then return to the site header.
            print("[scene] Closing shot: scrolling to the real handwritten-note equations.", flush=True)
            formula = page.locator(".note-equation").first
            if await formula.count():
                await page.evaluate("el => el.scrollIntoView({behavior:'smooth',block:'center'})", await formula.element_handle())
                await page.wait_for_timeout(1900)
            header = page.locator(".site-header").first
            if await header.count():
                await page.evaluate("el => el.scrollIntoView({behavior:'smooth',block:'start'})", await header.element_handle())
                await page.wait_for_timeout(1500)

            video = page.video
            await context.close()
            if video is not None:
                raw_video = Path(await video.path())
            await browser.close()

            if errors:
                print("[warn] Browser page errors were observed:")
                for item in errors[:12]:
                    print("  -", item)
    finally:
        if server is not None:
            server.terminate()
            try:
                server.wait(timeout=5)
            except subprocess.TimeoutExpired:
                server.kill()

    if not raw_video or not raw_video.exists():
        raise RuntimeError("Playwright finished, but its WebM recording was not found.")

    ffmpeg = locate_ffmpeg()
    if not ffmpeg:
        webm_output = output.with_suffix(".webm")
        shutil.copy2(raw_video, webm_output)
        raise RuntimeError(
            f"The browser recording exists as WebM ({webm_output}), but FFmpeg was not found. "
            "Run: py -m playwright install ffmpeg, then rerun this script."
        )

    encoder_check = subprocess.run(
        [ffmpeg, "-hide_banner", "-encoders"],
        capture_output=True,
        text=True,
        check=False,
    )
    available_encoders = encoder_check.stdout + encoder_check.stderr
    if "libx264" in available_encoders:
        video_codec = ["-c:v", "libx264", "-preset", "medium", "-crf", "18"]
    else:
        # The small FFmpeg build bundled with Playwright may omit x264.
        # MPEG-4 Part 2 is broadly supported inside MP4 containers.
        video_codec = ["-c:v", "mpeg4", "-q:v", "3"]

    command = [ffmpeg, "-y", "-i", str(raw_video)]
    if args.audio:
        command += ["-i", str(Path(args.audio).resolve()), "-map", "0:v:0", "-map", "1:a:0"]
    command += video_codec + ["-pix_fmt", "yuv420p"]
    if args.audio and "aac" in available_encoders:
        command += ["-c:a", "aac", "-b:a", "192k"]
    if args.audio:
        command += ["-shortest"]
    command += ["-movflags", "+faststart", str(output)]
    print(f"[info] Converting browser recording with: {ffmpeg}")
    subprocess.run(command, check=True)
    print(f"[done] MP4 saved: {output}")
    print(f"[info] Source WebM retained at: {raw_video}")
    return output


def main() -> int:
    args = parse_args()
    try:
        result = asyncio.run(record(args))
        print(f"Output: {result}")
        return 0
    except Exception as exc:
        print("[error]", exc, file=sys.stderr)
        return 1


if __name__ == "__main__":
    raise SystemExit(main())

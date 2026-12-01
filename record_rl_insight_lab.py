#!/usr/bin/env python3
"""Record the actual RL Insight Lab site with Playwright.

Recommended: run this from the repository root while checked out to
feat/bilingual-home-lab. With no --url, the script starts a local static
server and records the exact HTML/CSS/JS in the checked-out working tree.
"""
from __future__ import annotations

import argparse
import asyncio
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
    parser = argparse.ArgumentParser(description="Capture RL Insight Lab as rendered in Chromium.")
    parser.add_argument("--root", default=".", help="Repository root (default: current directory).")
    parser.add_argument("--url", default=None, help="Optional deployed URL. Without it, a local server is started.")
    parser.add_argument("--port", type=int, default=8765, help="Local preview port (default: 8765).")
    parser.add_argument("--output", default="recordings/RL-Insight-Lab-real-site.mp4", help="Output MP4 path.")
    parser.add_argument("--audio", default=None, help="Optional narration/music file to mux into the final MP4.")
    parser.add_argument("--headed", action="store_true", help="Show the browser window while recording.")
    parser.add_argument("--browser", choices=("chrome", "msedge", "chromium"), default="chrome", help="Browser channel. Defaults to installed Google Chrome; chromium uses Playwright-managed Chromium.")
    parser.add_argument("--hold", type=float, default=3.0, help="Seconds to hold each lab view (default: 3).")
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
        except Exception as exc:  # local readiness check only
            last_error = exc
            time.sleep(0.25)
    raise RuntimeError(f"Could not start the local preview server: {last_error}")


async def set_range(page, selector: str, value: float) -> None:
    locator = page.locator(selector).first
    if await locator.count() == 0:
        return
    await locator.evaluate(
        """(el, nextValue) => {
          el.value = String(nextValue);
          el.dispatchEvent(new Event('input', { bubbles: true }));
          el.dispatchEvent(new Event('change', { bubbles: true }));
        }""",
        value,
    )


async def activate_lab(page, lab_id: str, hold: float) -> None:
    menu = page.locator(f'[data-lab-tab="{lab_id}"]').first
    await menu.wait_for(state="visible", timeout=20000)
    await menu.scroll_into_view_if_needed()
    await menu.click()
    panel = page.locator(f'[data-lab-panel="{lab_id}"]').first
    await panel.wait_for(state="visible", timeout=15000)
    await panel.scroll_into_view_if_needed()
    await page.wait_for_timeout(int(hold * 1000))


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
                    # Use the user's existing desktop browser; no Playwright browser download needed.
                    browser = await p.chromium.launch(channel=args.browser, **launch_options)
                except Exception as exc:
                    raise RuntimeError(
                        f"Could not launch installed browser channel '{args.browser}'. "
                        "Make sure Google Chrome (or the selected browser) is installed. "
                        "You can also try --browser msedge if Microsoft Edge is installed. "
                        "No Playwright Chromium download is required when using a system browser."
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
            await page.add_init_script(
                f"localStorage.setItem('{LANGUAGE_KEY}', 'en');"
            )
            response = await page.goto(url, wait_until="domcontentloaded", timeout=45000)
            await page.evaluate("() => document.fonts.ready.then(() => true)")
            if response and response.status >= 400:
                raise RuntimeError(f"The site returned HTTP {response.status}: {url}")

            try:
                await page.wait_for_selector('.lab-experiment-list [data-lab-tab="gridworld"]', timeout=30000)
            except PlaywrightTimeoutError as exc:
                raise RuntimeError(
                    "The GridWorld experiment tab was not found. Make sure the local repository is on "
                    "feat/bilingual-home-lab and the site scripts loaded successfully."
                ) from exc

            # Wait for MathJax when the CDN is reachable; recording can still proceed without it.
            try:
                await page.wait_for_function("() => !!window.MathJax?.typesetPromise", timeout=18000)
                await page.wait_for_timeout(1200)
            except PlaywrightTimeoutError:
                print("[warn] MathJax did not load before timeout; check the local network/CDN access.")

            video = page.video
            await page.wait_for_timeout(2200)  # Home page and research-note overview.
            lab_list = page.locator(".lab-experiment-list").first
            await lab_list.scroll_into_view_if_needed()
            await page.wait_for_timeout(1200)

            # GridWorld: show an actual algorithm update and the convergence control.
            await activate_lab(page, "gridworld", args.hold)
            for _ in range(3):
                step = page.locator("#gridStep").first
                if await step.count() and await step.is_visible():
                    await step.click()
                    await page.wait_for_timeout(650)
            run_button = page.locator("#gridRun").first
            if await run_button.count() and await run_button.is_visible():
                await run_button.click()
                await page.wait_for_timeout(1800)
            await page.wait_for_timeout(1000)

            # Six experiment views; controls are adjusted so the recorded values visibly respond.
            for lab_id in LABS[1:]:
                await activate_lab(page, lab_id, args.hold)
                if lab_id == "mctd":
                    await set_range(page, "#mcGamma", 0.72)
                    await set_range(page, "#mcNext", 1.25)
                elif lab_id == "sarsa-q":
                    await set_range(page, "#sqGamma", 0.68)
                elif lab_id == "dqn":
                    await set_range(page, "#dqnOnline1", 3.4)
                    await set_range(page, "#dqnTarget1", 2.2)
                elif lab_id == "gae":
                    await set_range(page, "#gaeLambda", 0.55)
                    await set_range(page, "#gd1", 1.2)
                    await set_range(page, "#gd2", -0.6)
                elif lab_id == "ppo":
                    # Selector names are checked defensively to tolerate minor UI changes.
                    await set_range(page, "#ppoRatio", 1.24)
                    await set_range(page, "#ppoAdvantage", 1.1)
                await page.wait_for_timeout(1200)

            await page.locator(".site-header").first.scroll_into_view_if_needed()
            await page.wait_for_timeout(1800)
            await context.close()
            await browser.close()
            if video is not None:
                raw_video = Path(await video.path())
            if errors:
                print("[warn] Browser console errors were observed:")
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
        raise RuntimeError("Playwright finished, but its video file was not found.")

    ffmpeg = shutil.which("ffmpeg")
    if ffmpeg:
        command = [ffmpeg, "-y", "-i", str(raw_video)]
        if args.audio:
            command += ["-i", str(Path(args.audio).resolve()), "-map", "0:v:0", "-map", "1:a:0", "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", str(output)]
        else:
            command += ["-c:v", "libx264", "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(output)]
        subprocess.run(command, check=True)
        print(f"[done] MP4 saved: {output}")
        return output

    webm_output = output.with_suffix(".webm")
    shutil.copy2(raw_video, webm_output)
    print("[warn] ffmpeg was not found. Playwright video is saved as WebM:", webm_output)
    print("       Install FFmpeg and rerun to produce MP4.")
    return webm_output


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

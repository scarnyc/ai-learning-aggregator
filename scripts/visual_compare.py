#!/usr/bin/env python3
"""
Visual comparison script for Pinterest light mode validation.
Takes screenshot and compares against Pinterest reference.
"""

from playwright.sync_api import sync_playwright
from pathlib import Path

# Paths
OUTPUT_DIR = Path("/tmp/ui-validation")
OUTPUT_DIR.mkdir(exist_ok=True)

APP_SCREENSHOT = OUTPUT_DIR / "app_screenshot.png"
PINTEREST_REF = Path("/Users/scar_nyc/Documents/ai-by-design/ui-prototype/screenshots/pinterest/Screenshot 2026-01-19 at 5.27.43 PM.png")

def capture_app_screenshot():
    """Capture screenshot of the running app."""
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # Create a page with similar viewport to Pinterest screenshot (1862x2144)
        page = browser.new_page(viewport={"width": 1400, "height": 900})

        print("Navigating to localhost:3000...")
        page.goto("http://localhost:3000")

        # Wait for content to load
        page.wait_for_load_state("networkidle")
        page.wait_for_timeout(1000)  # Extra time for animations

        # Take screenshot
        print(f"Taking screenshot: {APP_SCREENSHOT}")
        page.screenshot(path=str(APP_SCREENSHOT), full_page=False)

        # Also get some DOM info for validation
        print("\n--- DOM Inspection ---")

        # Check background color
        bg_color = page.evaluate("""
            () => getComputedStyle(document.body).backgroundColor
        """)
        print(f"Body background: {bg_color}")

        # Check search bar
        search_input = page.locator("input[type='text']").first
        if search_input.count() > 0:
            search_classes = search_input.get_attribute("class")
            search_bg = page.evaluate("""
                () => {
                    const input = document.querySelector("input[type='text']");
                    return input ? getComputedStyle(input).backgroundColor : 'not found';
                }
            """)
            print(f"Search bar background: {search_bg}")
            print(f"Search bar has rounded-full: {'rounded-full' in (search_classes or '')}")

        # Check text color
        text_color = page.evaluate("""
            () => {
                const h3 = document.querySelector('h3');
                return h3 ? getComputedStyle(h3).color : 'not found';
            }
        """)
        print(f"Card title text color: {text_color}")

        # Check for card shadows
        card_shadow = page.evaluate("""
            () => {
                const card = document.querySelector('[class*="shadow"]');
                return card ? getComputedStyle(card).boxShadow : 'no shadow found';
            }
        """)
        print(f"Card shadow: {card_shadow}")

        browser.close()

    print(f"\n✅ Screenshot saved to: {APP_SCREENSHOT}")
    print(f"📌 Pinterest reference: {PINTEREST_REF}")
    print("\nOpen both images to compare visually.")

if __name__ == "__main__":
    capture_app_screenshot()

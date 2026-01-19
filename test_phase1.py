"""
Phase 1 Test Script - AI Learning Aggregator UI Prototype

Tests the foundation components:
- Layout: Header, Sidebar, PageLayout
- Feed: MasonryGrid, ContentCard
- Styling: Dark theme, design tokens
- Interactions: Card hover states
"""

from playwright.sync_api import sync_playwright
import os

# Output directory for screenshots
OUTPUT_DIR = "/tmp/phase1_tests"
os.makedirs(OUTPUT_DIR, exist_ok=True)

def test_phase1():
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={"width": 1440, "height": 900})
        page = context.new_page()

        print("=" * 60)
        print("Phase 1 Testing: AI Learning Aggregator")
        print("=" * 60)

        # Navigate to the app
        print("\n1. Loading application...")
        page.goto("http://localhost:3000")
        page.wait_for_load_state("networkidle")

        # Take initial full-page screenshot
        print("   - Taking full page screenshot")
        page.screenshot(path=f"{OUTPUT_DIR}/01_full_page.png", full_page=True)

        # Test Header Component
        print("\n2. Testing Header Component...")
        header = page.locator("header").first
        if header.is_visible():
            print("   ✓ Header is visible")
            header.screenshot(path=f"{OUTPUT_DIR}/02_header.png")
        else:
            print("   ✗ Header NOT found")

        # Check for logo
        logo = page.locator("header").get_by_text("Synapse")
        if logo.is_visible():
            print("   ✓ Logo 'Synapse' is visible")
        else:
            print("   ✗ Logo NOT found")

        # Check for search bar
        search = page.locator("input[placeholder*='Search']").or_(page.locator("[role='search']"))
        if search.count() > 0:
            print("   ✓ Search bar is present")
        else:
            print("   ? Search bar not found (may be Phase 2)")

        # Check gamification elements in header
        streak_element = page.get_by_text("day streak").or_(page.locator("[class*='streak']"))
        if streak_element.count() > 0:
            print("   ✓ Streak counter is visible")
        else:
            print("   ? Streak counter not found")

        xp_element = page.get_by_text("XP").or_(page.locator("[class*='xp']"))
        if xp_element.count() > 0:
            print("   ✓ XP display is visible")
        else:
            print("   ? XP display not found")

        # Test Sidebar Component
        print("\n3. Testing Sidebar Component...")
        sidebar = page.locator("aside, nav, [class*='sidebar']").first
        if sidebar.is_visible():
            print("   ✓ Sidebar is visible")
            sidebar.screenshot(path=f"{OUTPUT_DIR}/03_sidebar.png")
        else:
            print("   ✗ Sidebar NOT found")

        # Check for topic categories in sidebar
        topics = ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "LLMs"]
        found_topics = 0
        for topic in topics:
            if page.get_by_text(topic).count() > 0:
                found_topics += 1
        print(f"   ✓ Found {found_topics}/{len(topics)} topic categories")

        # Test MasonryGrid / Content Feed
        print("\n4. Testing MasonryGrid / Content Feed...")

        # Look for content cards
        cards = page.locator("[class*='card'], article, [class*='content-card']")
        card_count = cards.count()
        print(f"   ✓ Found {card_count} content cards")

        if card_count > 0:
            # Screenshot the grid area
            main_content = page.locator("main, [class*='grid'], [class*='masonry']").first
            if main_content.is_visible():
                main_content.screenshot(path=f"{OUTPUT_DIR}/04_content_grid.png")

        # Test individual card structure
        print("\n5. Testing ContentCard Structure...")
        first_card = cards.first
        if first_card.is_visible():
            first_card.screenshot(path=f"{OUTPUT_DIR}/05_content_card.png")

            # Check card contains expected elements
            card_html = first_card.inner_html()
            has_image = "img" in card_html or "background" in card_html
            has_title = first_card.locator("h2, h3, h4, [class*='title']").count() > 0

            print(f"   ✓ Card has image: {has_image}")
            print(f"   ✓ Card has title: {has_title}")

        # Test Card Hover States
        print("\n6. Testing Card Hover States...")
        if cards.count() > 0:
            # Take before hover screenshot
            first_card.screenshot(path=f"{OUTPUT_DIR}/06_card_before_hover.png")

            # Hover over the card
            first_card.hover()
            page.wait_for_timeout(500)  # Wait for animation

            # Take after hover screenshot
            first_card.screenshot(path=f"{OUTPUT_DIR}/07_card_after_hover.png")
            print("   ✓ Hover state screenshots captured")

        # Test Dark Theme
        print("\n7. Testing Dark Theme...")
        body_bg = page.evaluate("window.getComputedStyle(document.body).backgroundColor")
        print(f"   Body background: {body_bg}")

        # Check if dark (#0F0F0F = rgb(15, 15, 15))
        if "15, 15, 15" in body_bg or "0, 0, 0" in body_bg or "rgb(15" in body_bg:
            print("   ✓ Dark theme applied (dark background)")
        else:
            print(f"   ? Background color: {body_bg}")

        # Test Responsive Layout (resize viewport)
        print("\n8. Testing Different Viewport Sizes...")

        # Desktop wide
        page.set_viewport_size({"width": 1920, "height": 1080})
        page.wait_for_timeout(300)
        page.screenshot(path=f"{OUTPUT_DIR}/08_desktop_wide.png")
        print("   ✓ Desktop wide (1920px) captured")

        # Tablet
        page.set_viewport_size({"width": 768, "height": 1024})
        page.wait_for_timeout(300)
        page.screenshot(path=f"{OUTPUT_DIR}/09_tablet.png")
        print("   ✓ Tablet (768px) captured")

        # Mobile
        page.set_viewport_size({"width": 375, "height": 812})
        page.wait_for_timeout(300)
        page.screenshot(path=f"{OUTPUT_DIR}/10_mobile.png")
        print("   ✓ Mobile (375px) captured")

        # Return to desktop
        page.set_viewport_size({"width": 1440, "height": 900})

        # Summary
        print("\n" + "=" * 60)
        print("Phase 1 Testing Complete!")
        print("=" * 60)
        print(f"\nScreenshots saved to: {OUTPUT_DIR}")
        print("\nFiles generated:")
        for f in sorted(os.listdir(OUTPUT_DIR)):
            if f.endswith(".png"):
                print(f"  - {f}")

        browser.close()

if __name__ == "__main__":
    test_phase1()

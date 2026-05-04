import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        iphone_13 = p.devices['iPhone 13']
        browser = await p.chromium.launch()
        
        base_dir = os.path.abspath(os.path.dirname(__file__))
        
        context = await browser.new_context(**iphone_13)
        page = await context.new_page()
        
        # We need to set local storage before loading
        # Let's go to a blank page first
        await page.goto(f"file:///{base_dir}/index.html")
        
        mock_user = '{"id":"test1","name":"Test Hostel","role":"hostel","phone":"9876543210", "plan": "monthly", "rooms": 50, "status": "active"}'
        await page.evaluate(f"localStorage.setItem('ns_hostel_user', '{mock_user}');")
        
        await page.goto(f"file:///{base_dir}/hostel.html")
        await page.wait_for_timeout(2000)
        
        await page.screenshot(path=f"{base_dir}/assets/hostel_mobile_screenshot.png")
        await context.close()
        await browser.close()

asyncio.run(main())

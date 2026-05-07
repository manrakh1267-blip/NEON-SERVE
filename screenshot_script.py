import asyncio
from playwright.async_api import async_playwright

async def main():
    async with async_playwright() as p:
        browser = await p.chromium.launch(headless=True)
        page = await browser.new_page()
        
        await page.goto('http://localhost:3000/booking.html')
        
        # Step 1
        await page.click('#btype-standard')
        await page.click('#s0-next')
        
        # Step 2
        await page.wait_for_selector('[data-sid="move"]')
        await page.click('[data-sid="move"] .svc-card-inner')
        await page.click('#s1-next')
        
        # Step 2b
        await page.wait_for_selector('.issue-pick-item[data-iid="move_1"]')
        await page.click('.issue-pick-item[data-iid="move_1"]')
        await page.click('#s1b-next')
        
        # Step 3
        await page.wait_for_timeout(1000)
        
        await page.screenshot(path='screenshot.png', full_page=True)
        
        await browser.close()

asyncio.run(main())

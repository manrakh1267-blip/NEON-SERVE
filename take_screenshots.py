import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        iphone_13 = p.devices['iPhone 13']
        browser = await p.chromium.launch()
        
        base_dir = os.path.abspath(os.path.dirname(__file__))
        
        context1 = await browser.new_context(**iphone_13)
        page1 = await context1.new_page()
        await page1.goto(f"file:///{base_dir}/booking.html")
        await page1.wait_for_timeout(1000)
        await page1.screenshot(path=f"{base_dir}/assets/step1.png")
        await context1.close()

        context2 = await browser.new_context(**iphone_13)
        page2 = await context2.new_page()
        await page2.goto(f"file:///{base_dir}/booking.html")
        await page2.wait_for_timeout(1000)
        await page2.evaluate("window.scrollTo(0, document.body.scrollHeight / 2)")
        await page2.wait_for_timeout(500)
        await page2.screenshot(path=f"{base_dir}/assets/step2.png")
        await context2.close()

        context3 = await browser.new_context(**iphone_13)
        page3 = await context3.new_page()
        await page3.goto(f"file:///{base_dir}/dashboard.html")
        
        mock_user = '{"id":"test1","name":"Test User","role":"customer","phone":"9876543210"}'
        mock_store = '{"bookings":[{"id":"BK-1001","customerName":"Test User","customerPhone":"9876543210","serviceType":"cleaning","location":"Test City","pincode":"123456","date":"2026-05-01","time":"10:00 AM","status":"assigned","assignedTo":"John Doe","servicemanPhone":"9998887776","createdAt":1710000000000}]}'
        
        await page3.evaluate(f"localStorage.setItem('ns_user', '{mock_user}'); localStorage.setItem('ns_store', '{mock_store}');")
        await page3.reload()
        await page3.wait_for_timeout(1500)
        await page3.evaluate("window.scrollTo(0, 300)")
        await page3.wait_for_timeout(500)
        await page3.screenshot(path=f"{base_dir}/assets/step3.png")
        await context3.close()

        await browser.close()

asyncio.run(main())

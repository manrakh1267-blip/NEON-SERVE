import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        iphone_13 = p.devices['iPhone 13']
        browser = await p.chromium.launch()
        
        base_dir = os.path.abspath(os.path.dirname(__file__))
        
        # Capture Step 1: Service Selection
        context1 = await browser.new_context(**iphone_13)
        page1 = await context1.new_page()
        await page1.goto(f"file:///{base_dir}/booking.html")
        await page1.wait_for_timeout(1000)
        # Force Step 2 (Service Selection)
        await page1.evaluate("""
            document.querySelectorAll('.bk-step').forEach(el => el.classList.remove('active'));
            document.getElementById('step-2').classList.add('active');
            // Hide header/footer if needed, but they are fine
        """)
        await page1.wait_for_timeout(500)
        await page1.screenshot(path=f"{base_dir}/assets/step1.png")
        await context1.close()

        # Capture Step 2: Date & Time (and we can fake a pincode overlay or just show calendar)
        context2 = await browser.new_context(**iphone_13)
        page2 = await context2.new_page()
        await page2.goto(f"file:///{base_dir}/booking.html")
        await page2.wait_for_timeout(1000)
        # Force Step 4 (Date & Time)
        await page2.evaluate("""
            document.querySelectorAll('.bk-step').forEach(el => el.classList.remove('active'));
            document.getElementById('step-4').classList.add('active');
            // Scroll a bit to show time slots
            window.scrollTo(0, 50);
        """)
        await page2.wait_for_timeout(500)
        await page2.screenshot(path=f"{base_dir}/assets/step2.png")
        await context2.close()

        # Capture Step 3: Serviceman assigned in dashboard
        context3 = await browser.new_context(**iphone_13)
        page3 = await context3.new_page()
        await page3.goto(f"file:///{base_dir}/dashboard.html")
        mock_user = '{"id":"test1","name":"Test User","role":"customer","phone":"9876543210"}'
        mock_store = '{"bookings":[{"id":"BK-1001","customerName":"Test User","customerPhone":"9876543210","serviceType":"Electrical","location":"Mumbai, 400058","pincode":"400058","date":"2026-05-01","time":"10:00 AM","status":"assigned","assignedTo":"Rajesh Plumber","servicemanPhone":"9998887776","createdAt":1710000000000}]}'
        await page3.evaluate(f"localStorage.setItem('ns_user', '{mock_user}'); localStorage.setItem('ns_store', '{mock_store}');")
        await page3.reload()
        await page3.wait_for_timeout(1000)
        # Assuming dashboard shows active bookings at the top or we scroll
        await page3.evaluate("""
            window.scrollTo(0, 200);
        """)
        await page3.wait_for_timeout(500)
        await page3.screenshot(path=f"{base_dir}/assets/step3.png")
        await context3.close()

        await browser.close()

asyncio.run(main())

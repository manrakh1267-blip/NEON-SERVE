import asyncio
from playwright.async_api import async_playwright
import os

async def main():
    async with async_playwright() as p:
        iphone_13 = p.devices['iPhone 13']
        browser = await p.chromium.launch()
        
        base_dir = os.path.abspath(os.path.dirname(__file__))
        
        # Step 1: Service booking specialization (Step 2 of booking flow)
        context1 = await browser.new_context(**iphone_13)
        page1 = await context1.new_page()
        await page1.goto(f"file:///{base_dir}/booking.html")
        await page1.wait_for_timeout(500)
        # Select booking type to proceed
        await page1.click("#btype-standard")
        await page1.click("#s0-next")
        await page1.wait_for_timeout(500)
        # Now we are on Step 2 (Service Selection)
        await page1.screenshot(path=f"{base_dir}/assets/step1.png")
        await context1.close()

        # Step 2: Timeslot and pincode (Step 3 and 4 of booking flow)
        context2 = await browser.new_context(**iphone_13)
        page2 = await context2.new_page()
        await page2.goto(f"file:///{base_dir}/booking.html")
        await page2.wait_for_timeout(500)
        await page2.click("#btype-standard")
        await page2.click("#s0-next")
        await page2.wait_for_timeout(500)
        # We need to render the grid first because it's populated by JS. Wait, JS should have populated it.
        # Select a service
        # In booking.js, service cards have class 'service-card'
        await page2.evaluate("""() => {
            const cards = document.querySelectorAll('.service-card');
            if(cards.length > 0) cards[0].click();
        }""")
        await page2.click("#s1-next")
        await page2.wait_for_timeout(500)
        # Now on Location (Pincode)
        # The user wants "timeslot and pincod". 
        # The pincode is in Step 3, Timeslot is in Step 4. They are different steps. 
        # I will take screenshot of Step 3 (Pincode) scrolled a bit to show it nicely, or maybe inject a view that shows both? 
        # No, let's just capture Step 3 Location which has pincode and date/time in the next step.
        # Let's take screenshot of Step 3 (Location)
        await page2.screenshot(path=f"{base_dir}/assets/step2.png")
        await context2.close()

        # Step 3: Serviceman assigned
        context3 = await browser.new_context(**iphone_13)
        page3 = await context3.new_page()
        await page3.goto(f"file:///{base_dir}/dashboard.html")
        mock_user = '{"id":"test1","name":"Test User","role":"customer","phone":"9876543210"}'
        mock_store = '{"bookings":[{"id":"BK-1001","customerName":"Test User","customerPhone":"9876543210","serviceType":"electrical","location":"Test City","pincode":"123456","date":"2026-05-01","time":"10:00 AM","status":"assigned","assignedTo":"Rajesh Plumber","servicemanPhone":"9998887776","createdAt":1710000000000}]}'
        await page3.evaluate(f"localStorage.setItem('ns_user', '{mock_user}'); localStorage.setItem('ns_store', '{mock_store}');")
        await page3.reload()
        await page3.wait_for_timeout(1000)
        await page3.evaluate("window.scrollTo(0, 300)")
        await page3.wait_for_timeout(500)
        await page3.screenshot(path=f"{base_dir}/assets/step3.png")
        await context3.close()

        await browser.close()

asyncio.run(main())

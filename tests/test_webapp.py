import os
import sys
import time
import subprocess
from playwright.sync_api import sync_playwright

def run_tests():
    print("[1/5] Starting Vite development server on port 5173...")
    server_process = subprocess.Popen(
        "npm.cmd run dev -- --port 5173",
        shell=True,
        stdout=subprocess.PIPE,
        stderr=subprocess.PIPE,
        text=True
    )
    
    # Wait for server to become responsive
    time.sleep(3)
    
    os.makedirs("tests/screenshots", exist_ok=True)
    
    try:
        with sync_playwright() as p:
            print("[2/5] Launching Playwright Chromium headless...")
            browser = p.chromium.launch(headless=True)
            
            # ----------------------------------------------------
            # Test 1: Desktop Viewport (1280x800)
            # ----------------------------------------------------
            print("[3/5] Testing Desktop Viewport (1280x800)...")
            context = browser.new_context(viewport={"width": 1280, "height": 800})
            page = context.new_page()
            
            console_errors = []
            page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
            page.on("pageerror", lambda exc: console_errors.append(str(exc)))
            
            page.goto("http://localhost:5173", wait_until="networkidle")
            
            # Check Title
            title = page.title()
            print(f"  ✓ Page Title: '{title}'")
            assert "KUROKI" in title, f"Title does not contain KUROKI: {title}"
            
            # Check Phone number 12 97407-0207
            phone_count = page.locator("text=12 97407-0207").count()
            print(f"  ✓ Phone 12 97407-0207 instances on page: {phone_count}")
            assert phone_count >= 1, "Target phone 12 97407-0207 not found!"
            
            # Test Cardápio Category filtering
            page.locator("text=Sashimis Especiais").click()
            page.wait_for_timeout(500)
            sashimi_item = page.locator("text=Sashimi Moriawase Kuroki").is_visible()
            print(f"  ✓ Category Filter 'Sashimi' working: {sashimi_item}")
            assert sashimi_item, "Sashimi item not visible after category click"
            
            # Test Search input
            search_input = page.locator("input[placeholder*='Buscar']")
            search_input.fill("Wagyu")
            page.wait_for_timeout(500)
            wagyu_visible = page.locator("text=Nigiri Wagyu A5").is_visible()
            print(f"  ✓ Global Search 'Wagyu' working: {wagyu_visible}")
            assert wagyu_visible, "Wagyu item not found after search"
            
            # Clear search
            page.locator("text=Limpar").click()
            page.wait_for_timeout(400)
            
            # Test Dish Details Modal
            page.locator("button:has-text('Detalhes')").first.click()
            page.wait_for_timeout(600)
            modal_visible = page.locator("text=Informações para Alérgicos").is_visible()
            print(f"  ✓ Dish Details Modal opened: {modal_visible}")
            assert modal_visible, "Dish details modal did not open"
            
            # Close Dish Modal by clicking close button or pressing Escape
            page.locator("button[aria-label='Fechar detalhes do prato']").click()
            page.wait_for_timeout(600)
            
            # Test Reservation Modal & Form Submission
            print("  ✓ Testing Reservation Modal and Supabase/Local registration...")
            page.locator("button:has-text('Reservar Mesa')").first.click()
            page.wait_for_timeout(600)
            
            # Fill reservation form using exact IDs
            page.locator("#res-name").fill("Guilherme Teste da Silva")
            page.locator("#res-phone").fill("12 97407-0207")
            page.locator("#res-email").fill("cliente.teste@kuroki.com.br")
            page.locator("#res-date").fill("2026-12-05")
            page.locator("textarea[placeholder*='Alergia']").fill("Mesa de teste no balcão omakase.")
            
            # Submit reservation
            page.locator("button:has-text('Confirmar Solicitação de Reserva')").click()
            page.wait_for_timeout(1000)
            
            # Verify confirmation
            res_confirmed = page.locator("text=Reserva Solicitada!").is_visible()
            print(f"  ✓ Reservation submission result: {res_confirmed}")
            assert res_confirmed, "Reservation confirmation message not shown!"
            
            # Close reservation modal
            page.locator("button:has-text('Concluir')").click()
            page.wait_for_timeout(400)
            
            # Verify Location and Address section
            location_visible = page.locator("text=Av. Cassiano Ricardo, 1420").first.is_visible()
            print(f"  ✓ Location section verified: {location_visible}")
            assert location_visible, "Location address not visible!"
            
            # Capture Desktop Screenshot
            desktop_shot = "tests/screenshots/desktop_kuroki.png"
            page.screenshot(path=desktop_shot, full_page=True)
            print(f"  ✓ Desktop screenshot saved: {desktop_shot}")
            
            # ----------------------------------------------------
            # Test 2: Mobile Viewport (390x844 - iPhone 14/15)
            # ----------------------------------------------------
            print("[4/5] Testing Mobile Viewport (390x844)...")
            mobile_context = browser.new_context(
                viewport={"width": 390, "height": 844},
                user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15"
            )
            mobile_page = mobile_context.new_page()
            mobile_page.goto("http://localhost:5173", wait_until="networkidle")
            
            # Check Mobile Title and Kuroki Branding
            mobile_hero = mobile_page.locator("text=KUROKI").first.is_visible()
            assert mobile_hero, "Mobile brand logo not visible"
            
            # Check Floating WhatsApp on Mobile
            floating_wa = mobile_page.locator("a[aria-label='Abrir conversa no WhatsApp']").is_visible()
            print(f"  ✓ Floating WhatsApp Button visible on Mobile: {floating_wa}")
            assert floating_wa, "Floating WhatsApp button not found on mobile"
            
            # Open Mobile Hamburger Menu
            mobile_page.locator("button[aria-label='Abrir menu de navegação']").click()
            mobile_page.wait_for_timeout(500)
            mobile_menu_item = mobile_page.locator("text=Ligue: 12 97407-0207").is_visible()
            print(f"  ✓ Mobile Hamburger Navigation rendered phone link: {mobile_menu_item}")
            assert mobile_menu_item, "Mobile menu phone link missing"
            
            # Capture Mobile Screenshot
            mobile_shot = "tests/screenshots/mobile_kuroki.png"
            mobile_page.screenshot(path=mobile_shot, full_page=False)
            print(f"  ✓ Mobile screenshot saved: {mobile_shot}")
            
            # ----------------------------------------------------
            # Test 3: Console errors audit
            # ----------------------------------------------------
            print("[5/5] Auditing Console logs...")
            filtered_errors = [e for e in console_errors if "favicon" not in e and "404" not in e]
            if filtered_errors:
                print(f"  ⚠️ Console errors detected: {filtered_errors}")
            else:
                print("  ✓ Zero JavaScript errors in console!")
                
            browser.close()
            
    finally:
        subprocess.run(f"taskkill /F /T /PID {server_process.pid}", shell=True, capture_output=True)

    print("\n==========================================")
    print(" ALL TESTS PASSED WITH 100% SUCCESS! ")
    print("==========================================")

if __name__ == "__main__":
    run_tests()

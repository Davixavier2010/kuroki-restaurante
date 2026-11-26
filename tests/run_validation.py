import os
from playwright.sync_api import sync_playwright

def run_validation():
    os.makedirs("tests/screenshots", exist_ok=True)
    url = "http://localhost:5173"

    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)

        # =========================================================
        # 1. DESKTOP VALIDATION (1280x800)
        # =========================================================
        print("=== [DESKTOP 1280x800] ===")
        desktop_ctx = browser.new_context(viewport={"width": 1280, "height": 800})
        page = desktop_ctx.new_page()

        desktop_console_errors = []
        desktop_page_errors = []
        page.on("console", lambda msg: desktop_console_errors.append(msg.text) if msg.type == "error" else None)
        page.on("pageerror", lambda err: desktop_page_errors.append(str(err)))

        page.goto(url, wait_until="networkidle")
        page.wait_for_timeout(2200)

        # Visual layout check: horizontal overflow
        desktop_overflow = page.evaluate("document.documentElement.scrollWidth > window.innerWidth")
        scroll_w = page.evaluate("document.documentElement.scrollWidth")
        inner_w = page.evaluate("window.innerWidth")
        print(f"Overflow horizontal desktop: {desktop_overflow} (scrollWidth={scroll_w}, innerWidth={inner_w})")

        # Image load check
        broken_images = page.evaluate("""
            Array.from(document.querySelectorAll('img')).map(img => ({
                alt: img.alt,
                src: img.src,
                ok: img.complete && img.naturalWidth > 0
            })).filter(i => !i.ok)
        """)
        print(f"Imagens quebradas desktop: {len(broken_images)}")
        if broken_images:
            print("  Detalhes:", broken_images)

        # Test category buttons
        for cat in ["Omakase & Kaiseki", "Sashimis Especiais", "Niguiris & Akazu", "Robata & Quentes", "Coquetelaria & Bebidas", "Cardápio Completo"]:
            page.locator(f"button:has-text('{cat}')").click()
            page.wait_for_timeout(250)
        print("Botoes de categoria do cardapio: OK")

        # Test search
        search = page.locator("input[placeholder*='Buscar']")
        search.fill("Wagyu")
        page.wait_for_timeout(300)
        assert page.locator("text=Nigiri Wagyu A5").is_visible(), "Busca Wagyu falhou"
        page.locator("button:has-text('Limpar')").click()
        page.wait_for_timeout(250)
        print("Busca e limpeza de filtro: OK")

        # Test dish modal
        page.locator("button:has-text('Detalhes')").first.click()
        page.wait_for_timeout(400)
        assert page.locator("text=Informações para Alérgicos").is_visible(), "Modal de prato falhou"
        page.locator("button[aria-label='Fechar detalhes do prato']").click()
        page.wait_for_timeout(400)
        print("Modal de detalhes do prato: OK")

        # Test reservation form
        page.locator("button:has-text('Reservar Mesa')").first.click()
        page.wait_for_timeout(400)
        page.locator("#res-name").fill("Teste Automatizado Desktop")
        page.locator("#res-phone").fill("12 97407-0207")
        page.locator("#res-email").fill("teste@kuroki.com.br")
        page.locator("#res-date").fill("2026-12-10")
        page.locator("button:has-text('Confirmar Solicitação de Reserva')").click()
        page.wait_for_timeout(600)
        assert page.locator("text=Reserva Solicitada!").is_visible(), "Reserva falhou"
        page.locator("button:has-text('Concluir')").click()
        page.wait_for_timeout(400)
        print("Formulario de reserva: OK")

        # Test contact form
        page.locator("#contact-name").fill("Contato Teste")
        page.locator("#contact-phone").fill("12 97407-0207")
        page.locator("#contact-msg").fill("Mensagem de teste automatizado via Playwright.")
        page.locator("button:has-text('Enviar Mensagem ao Kuroki')").click()
        page.wait_for_timeout(600)
        assert page.locator("text=Mensagem enviada com sucesso!").is_visible(), "Formulario de contato falhou"
        print("Formulario de contato: OK")

        page.screenshot(path="tests/screenshots/validation_desktop.png", full_page=True)
        print(f"Erros de console desktop: {desktop_console_errors}")
        print(f"Page errors desktop: {desktop_page_errors}")

        # =========================================================
        # 2. MOBILE VALIDATION (390x844)
        # =========================================================
        print("\n=== [MOBILE 390x844] ===")
        mobile_ctx = browser.new_context(
            viewport={"width": 390, "height": 844},
            user_agent="Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15"
        )
        mpage = mobile_ctx.new_page()

        mobile_console_errors = []
        mobile_page_errors = []
        mpage.on("console", lambda msg: mobile_console_errors.append(msg.text) if msg.type == "error" else None)
        mpage.on("pageerror", lambda err: mobile_page_errors.append(str(err)))

        mpage.goto(url, wait_until="networkidle")
        mpage.wait_for_timeout(2200)

        # Mobile visual overflow check
        mobile_overflow = mpage.evaluate("document.documentElement.scrollWidth > window.innerWidth")
        m_scroll_w = mpage.evaluate("document.documentElement.scrollWidth")
        m_inner_w = mpage.evaluate("window.innerWidth")
        print(f"Overflow horizontal mobile: {mobile_overflow} (scrollWidth={m_scroll_w}, innerWidth={m_inner_w})")

        # Floating WhatsApp check
        wa_vis = mpage.locator("a[aria-label='Abrir conversa no WhatsApp']").is_visible()
        print(f"Botao flutuante WhatsApp visivel mobile: {wa_vis}")

        # Mobile menu toggle
        mpage.locator("button[aria-label='Abrir menu de navegação']").click()
        mpage.wait_for_timeout(400)
        assert mpage.locator("text=Ligue: 12 97407-0207").is_visible(), "Menu mobile telefone falhou"
        mpage.locator("button:has-text('Agendar Reserva')").click()
        mpage.wait_for_timeout(400)
        assert mpage.locator("text=Agendar Reserva de Mesa").is_visible(), "Modal reserva mobile falhou"
        mpage.locator("button[aria-label='Fechar janela de reserva']").click()
        mpage.wait_for_timeout(400)
        print("Menu mobile e modal de reserva mobile: OK")

        mpage.screenshot(path="tests/screenshots/validation_mobile.png", full_page=False)
        print(f"Erros de console mobile: {mobile_console_errors}")
        print(f"Page errors mobile: {mobile_page_errors}")

        browser.close()

if __name__ == "__main__":
    run_validation()

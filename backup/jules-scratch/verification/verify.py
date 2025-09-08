from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    page.goto("http://localhost:3000")
    page.screenshot(path="jules-scratch/verification/01-home.png")

    page.click('text=About Me')
    page.wait_for_load_state('networkidle')
    page.screenshot(path="jules-scratch/verification/02-about.png")

    page.click('text=Projects')
    page.wait_for_load_state('networkidle')
    page.screenshot(path="jules-scratch/verification/03-projects.png")

    page.click('text=Skills')
    page.wait_for_load_state('networkidle')
    page.screenshot(path="jules-scratch/verification/04-skills.png")

    page.click('text=Contact')
    page.wait_for_load_state('networkidle')
    page.screenshot(path="jules-scratch/verification/05-contact.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)

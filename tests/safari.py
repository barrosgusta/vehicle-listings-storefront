"""Exercise the showroom gallery with Apple's native Safari WebDriver."""

from selenium import webdriver
from selenium.webdriver.common.action_chains import ActionChains
from selenium.webdriver.common.by import By
from selenium.webdriver.common.keys import Keys
from selenium.webdriver.support import expected_conditions as until
from selenium.webdriver.support.ui import WebDriverWait


def verify_gallery(driver, label):
    wait = WebDriverWait(driver, 20)
    trigger = wait.until(until.presence_of_element_located(
        (By.CSS_SELECTOR, f'button[aria-label="{label}"]')
    ))
    driver.execute_script("arguments[0].focus()", trigger)
    wait.until(lambda browser: browser.switch_to.active_element == trigger)
    trigger.send_keys(Keys.ENTER)
    dialog = (By.CSS_SELECTOR, '[role="dialog"]')
    wait.until(until.text_to_be_present_in_element(dialog, "1 / 3"))
    close = driver.find_element(By.CSS_SELECTOR, 'button[aria-label="Fechar fotos"]')
    wait.until(lambda browser: browser.switch_to.active_element == close)
    close.send_keys(Keys.ARROW_RIGHT)
    wait.until(until.text_to_be_present_in_element(dialog, "2 / 3"))
    close.send_keys(Keys.ESCAPE)
    wait.until(until.invisibility_of_element_located(dialog))
    wait.until(lambda browser: browser.switch_to.active_element == trigger)


with webdriver.Safari() as safari:
    print("Safari", safari.capabilities["browserVersion"], flush=True)
    safari.get("http://127.0.0.1:3100/")
    verify_gallery(safari, "Ampliar fotos de BMW 330i E46")
    listing = safari.find_element(By.CSS_SELECTOR, 'a[href="/anuncio/demo-bmw-330i"]')
    safari.execute_script("arguments[0].scrollIntoView({block: 'center', behavior: 'instant'})", listing)
    ActionChains(safari).move_to_element(listing).click().perform()
    WebDriverWait(safari, 15).until(until.url_contains("/anuncio/demo-bmw-330i"))
    verify_gallery(safari, "Ampliar fotos do anúncio")

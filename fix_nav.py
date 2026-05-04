import os
import glob
import re

html_files = glob.glob('/home/rahmatjon/Desktop/Hirad/*.html')

new_bottom_nav = """    <nav class="bottom-nav" id="bottomNav">
        <a href="index.html" class="bn-item {active_home}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            <span class="bn-label">Главная</span>
        </a>
        <a href="cart.html" class="bn-item {active_cart}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
            <span class="bn-label">Корзина</span>
        </a>
        <button class="bn-item bn-center" id="mobileSearchBtn">
            <div class="bn-center-pill">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
            </div>
            <span class="bn-label">Поиск</span>
        </button>
        <a href="favorites.html" class="bn-item {active_fav}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            <span class="bn-label">Избранное</span>
        </a>
        <a href="profile.html" class="bn-item {active_prof}">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
            <span class="bn-label">Профиль</span>
        </a>
    </nav>"""

for fn in html_files:
    with open(fn, 'r', encoding='utf-8') as f:
        content = f.read()
    
    # Hide Авторы and Контакты from main-nav
    content = re.sub(r'<div class="nav-item">\s*<a href="authors\.html"[^>]*>Авторы</a>\s*</div>', '', content)
    content = re.sub(r'<div class="nav-item">\s*<a href="contacts\.html"[^>]*>Контакты</a>\s*</div>', '', content)
    
    # Hide from mobile nav
    content = re.sub(r'<a href="authors\.html" class="mobile-nav-link[^"]*">.*?Авторы</a>', '', content)
    content = re.sub(r'<a href="contacts\.html" class="mobile-nav-link[^"]*">.*?Контакты</a>', '', content)
    
    # Determine active tab
    bn_home = "active" if "index.html" in fn else ""
    bn_cart = "active" if "cart.html" in fn else ""
    bn_fav = "active" if "favorites.html" in fn else ""
    bn_prof = "active" if "profile.html" in fn else ""
    nav_to_insert = new_bottom_nav.format(active_home=bn_home, active_cart=bn_cart, active_fav=bn_fav, active_prof=bn_prof)
    
    # Replace bottom nav completely
    content = re.sub(r'<nav class="bottom-nav" id="bottomNav">.*?</nav>', nav_to_insert, content, flags=re.DOTALL)
    
    with open(fn, 'w', encoding='utf-8') as f:
        f.write(content)

print("Navigation fixed in all files!")

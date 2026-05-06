// ===== SHARED DATA =====
const bookTitles = [
    'Зима лжи', 'Серебряный лес', 'Глаз ужаса',
    'Шёпот любви', 'Путь наверх', 'Волшебный сад',
    'Тени прошлого', 'Огненный закат', 'Ночной странник',
    'Последний рассвет', 'Ледяное сердце', 'Дорога домой'
];

const bookAuthors = [
    'Екатерина Иванова', 'Елена Волкова', 'Элиза Блэквуд',
    'Клара Элиза', 'Артур Рид', 'Лили Медоубрук',
    'Андрей Петров', 'Мария Сомова', 'Дмитрий Козлов',
    'Ольга Ким', 'Степан Бирюков', 'Анна Сергеева'
];

const badges = ['new', 'hit', 'sale', '', '', ''];

const coverGradients = [
    'linear-gradient(135deg,#346156,#4a8a74)',
    'linear-gradient(135deg,#2c3e50,#3498db)',
    'linear-gradient(135deg,#8e44ad,#9b59b6)',
    'linear-gradient(135deg,#c75050,#e67700)',
    'linear-gradient(135deg,#2a4f46,#346156)',
    'linear-gradient(135deg,#1a252f,#2c3e50)',
];

const authorNames = [
    'Фёдор Достоевский', 'Лев Толстой', 'Антон Чехов',
    'Александр Пушкин', 'Михаил Булгаков', 'Анна Ахматова',
    'Борис Пастернак', 'Иван Тургенев', 'Николай Гоголь',
    'Марина Цветаева'
];

// ===== TOAST =====
function showToast(message) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.innerHTML = `<span>✅</span> ${message}`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
}

// ===== HELPER: Create book card =====
function createBookCard(index) {
    const seed = Math.abs(index);
    const titleIndex = seed % bookTitles.length;
    const authorIndex = seed % bookAuthors.length;
    const badgeType = badges[seed % badges.length];
    const gradient = coverGradients[seed % coverGradients.length];

    const oldPrice = ((seed * 13 + 50) % 50 + 50) * 1000;
    const discount = (seed * 7 + 10) % 35 + 10;
    const newPrice = Math.round(oldPrice * (1 - discount / 100) / 1000) * 1000;
    const rating = ((seed * 0.3 + 3.5) % 1.5 + 3.5).toFixed(1);
    const reviews = (seed * 17 + 42) % 300 + 20;

    const formatPrice = (p) => p.toLocaleString('ru-RU') + ' сум';

    let badgeHTML = '';
    if (badgeType === 'new') badgeHTML = '<span class="book-card-badge badge-new">Новинка</span>';
    else if (badgeType === 'hit') badgeHTML = '<span class="book-card-badge badge-hit">Хит</span>';
    else if (badgeType === 'sale') badgeHTML = `<span class="book-card-badge badge-sale">-${discount}%</span>`;

    const isAudio = (seed % 7 === 0);
    const audioBadge = isAudio ? '<div style="position:absolute; bottom:8px; left:8px; background:rgba(0,0,0,0.75); backdrop-filter:blur(4px); color:white; padding:4px 8px; border-radius:6px; display:flex; align-items:center; gap:4px; font-size:12px; font-weight:600; z-index:10;"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 18v3c0 .6.4 1 1 1h4v-8H3v4z"></path><path d="M22 18v3c0 .6-.4 1-1 1h-4v-8h4v4z"></path><path d="M12 2v2"></path><path d="M12 21v2"></path><path d="M22 10a10 10 0 1 0-20 0"></path></svg> Аудио</div>' : '';

    const starsHTML = Array.from({ length: 5 }, (_, i) => {
        const filled = i < Math.round(parseFloat(rating));
        return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${filled ? '#f5a623' : '#ddd'}" stroke="none"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`;
    }).join('');

    const imagePath = `assets/images/book${(seed % 6) + 1}.png`;

    return `
    <div class="book-card" data-book-id="${seed}" onclick="openBook(${seed})">
        <div class="book-card-image" style="position:relative;">
            <img src="${imagePath}" alt="${bookTitles[titleIndex]}" style="width:100%;height:100%;object-fit:cover;display:block;">
            ${badgeHTML}
            ${audioBadge}
            <div class="book-card-wishlist" title="В избранное" onclick="wishlistToggle(event, this)">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
            </div>
        </div>
        <div class="book-card-info">
            <div class="book-card-author">${bookAuthors[authorIndex]}</div>
            <div class="book-card-title">${bookTitles[titleIndex]}</div>
            <div class="book-card-rating">
                <div class="stars">${starsHTML}</div>
                <span class="count">(${reviews})</span>
            </div>
            <div class="book-card-prices">
                <span class="book-price-old">${formatPrice(oldPrice)}</span>
                <span class="book-price-new">${formatPrice(newPrice)}</span>
            </div>
            <button class="book-card-cart" onclick="addToCart(event, '${bookTitles[titleIndex]}', this)">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
                В корзину
            </button>
        </div>
    </div>`;
}

// ===== NAVIGATE TO BOOK PAGE =====
function openBook(id) {
    window.location.href = `book.html?id=${id}`;
}

// ===== WISHLIST TOGGLE =====
function wishlistToggle(e, btn) {
    e.stopPropagation();
    const isFilled = btn.dataset.filled === 'true';
    const svg = btn.querySelector('svg');
    if (isFilled) {
        svg.setAttribute('fill', 'none');
        btn.style.color = '';
        btn.dataset.filled = 'false';
        showToast('Удалено из избранного');
    } else {
        svg.setAttribute('fill', '#c75050');
        btn.style.color = '#c75050';
        btn.dataset.filled = 'true';
        showToast('Добавлено в избранное ❤️');
    }
}

// ===== ADD TO CART =====
function addToCart(e, title, btn) {
    e.stopPropagation();
    const orig = btn.innerHTML;
    btn.style.background = 'var(--primary-dark)';
    btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Добавлено`;
    showToast(`«${title}» добавлена в корзину`);
    // Update cart badge
    const badges = document.querySelectorAll('#cartBtn .badge, #cartBadgeBottom');
    badges.forEach(b => b.textContent = parseInt(b.textContent || 0) + 1);
    setTimeout(() => { btn.style.background = ''; btn.innerHTML = orig; }, 1500);
}

// ===== HELPER: Author card =====
function createAuthorCard(index) {
    const colors = [
        ['#c2a67a', '#8b6f4e'], ['#a68b6b', '#7a5f43'],
        ['#8fa39e', '#5c7a74'], ['#b8a090', '#8b7060'], ['#9bb0a8', '#6a8b80'],
    ];
    const colorPair = colors[index % colors.length];
    const booksCount = (index * 7 + 5) % 50 + 5;
    const emojis = ['✍', '📜', '🎭', '🖋', '🌙', '🌹', '❄', '🌿', '🎪', '🔥'];

    return `
    <div class="author-card" onclick="window.location='authors.html'">
        <div class="author-avatar" style="background:linear-gradient(135deg,${colorPair[0]},${colorPair[1]});display:flex;align-items:center;justify-content:center;font-size:2rem;">
            ${emojis[index % emojis.length]}
        </div>
        <div class="author-name">${authorNames[index % authorNames.length]}</div>
        <div class="author-books-count">${booksCount} книг</div>
    </div>`;
}

// ===== POPULATE HOME PAGE =====
function populateBooks() {
    const sections = [
        { id: 'newBooks', count: 8 },
        { id: 'bestsellers', count: 8 },
        { id: 'business', count: 8 },
        { id: 'children', count: 8 },
        { id: 'recommendations', count: 8 },
    ];

    sections.forEach(({ id, count }, si) => {
        const container = document.getElementById(id);
        if (!container) return;
        let html = '';
        for (let i = 0; i < count; i++) html += createBookCard(si * count + i);
        container.innerHTML = html;
    });

    const ourBooksEl = document.getElementById('ourBooks');
    if (ourBooksEl) {
        let html = '';
        for (let i = 0; i < 6; i++) html += createBookCard(40 + i);
        ourBooksEl.innerHTML = html;
    }

    const authorsEl = document.getElementById('authorsSlider');
    if (authorsEl) {
        let html = '';
        for (let i = 0; i < 10; i++) html += createAuthorCard(i);
        authorsEl.innerHTML = html;
    }
}

// ===== HERO SLIDER =====
function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    const prevBtn = document.getElementById('heroPrev');
    const nextBtn = document.getElementById('heroNext');
    if (!slides.length) return;
    let current = 0;
    let autoSlide;

    function goToSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        if (dots[current]) dots[current].classList.add('active');
    }
    function next() { goToSlide(current + 1); }
    function prev() { goToSlide(current - 1); }
    function startAuto() { autoSlide = setInterval(next, 5000); }
    function stopAuto() { clearInterval(autoSlide); }

    if (nextBtn) nextBtn.addEventListener('click', () => { stopAuto(); next(); startAuto(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { stopAuto(); prev(); startAuto(); });
    dots.forEach(dot => dot.addEventListener('click', () => {
        stopAuto(); goToSlide(parseInt(dot.dataset.slide)); startAuto();
    }));
    startAuto();
}

// ===== SLIDER ARROWS =====
function initSliderArrows() {
    document.querySelectorAll('.slider-arrow').forEach(btn => {
        btn.addEventListener('click', () => {
            const sliderId = btn.dataset.slider;
            const slider = document.getElementById(sliderId);
            if (!slider) return;
            const scrollAmount = 430;
            slider.scrollBy({ left: btn.classList.contains('prev') ? -scrollAmount : scrollAmount, behavior: 'smooth' });
        });
    });
}

// ===== BACK TO TOP =====
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    if (!btn) return;
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 400));
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ===== HEADER SCROLL =====
function initHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;
    window.addEventListener('scroll', () => {
        header.style.boxShadow = window.scrollY > 10 ? '0 2px 16px rgba(0,0,0,0.08)' : 'none';
    });
}

// ===== MOBILE SEARCH OVERLAY =====
function initMobileSearch() {
    const searchBtn = document.getElementById('mobileSearchBtn');
    const overlay = document.getElementById('mobileSearchOverlay');
    const closeBtn = document.getElementById('mobileSearchClose');
    const input = document.getElementById('mobileSearchInput');

    if (!searchBtn || !overlay) return;

    searchBtn.addEventListener('click', () => {
        overlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        // Auto-focus input after animation
        setTimeout(() => { if (input) input.focus(); }, 250);
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        });
    }

    // Search on Enter
    if (input) {
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && input.value.trim()) {
                window.location.href = `genres.html?genre=all&q=${encodeURIComponent(input.value.trim())}`;
            }
        });
    }

    // Close on backdrop (clicking outside the panel area)
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('open');
            document.body.style.overflow = '';
        }
    });
}

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    populateBooks();
    initHeroSlider();
    initSliderArrows();
    initBackToTop();
    initHeaderScroll();
    initMobileSearch();
    initSearch();

    if (typeof lucide !== 'undefined') lucide.createIcons();
});


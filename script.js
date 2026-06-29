// ==========================================
// ONLINE STORE - JAVASCRIPT
// Себетке товарлар кошуу жана басууларды жана башка функциялар
// ==========================================

// ==========================================
// ДАННЫЕ ТОВАРОВ / PRODUCTS DATA
// ==========================================

const products = [
    {
        id: 1,
        name: 'Премиум Наушники',
        category: 'Аудио',
        price: 5999,
        emoji: '🎧',
        description: 'Жогорку сапатта сигнал менен',
        rating: '⭐⭐⭐⭐⭐'
    },
    {
        id: 2,
        name: 'Умный Часы',
        category: 'Гаджеты',
        price: 8999,
        emoji: '⌚',
        description: 'Денемеге чейинки 7 күн',
        rating: '⭐⭐⭐⭐'
    },
    {
        id: 3,
        name: 'Камера Instax',
        category: 'Фото',
        price: 12999,
        emoji: '📷',
        description: 'Ончуу сүрөт, анда жүргүнүндө',
        rating: '⭐⭐⭐⭐⭐'
    },
    {
        id: 4,
        name: 'Портативный Динамик',
        category: 'Аудио',
        price: 3999,
        emoji: '🔊',
        description: 'Бергодожидающий, чистый звук',
        rating: '⭐⭐⭐⭐'
    },
    {
        id: 5,
        name: 'Пауэрбанк 20000mAh',
        category: 'Гаджеты',
        price: 2499,
        emoji: '🔋',
        description: 'Тез зарядка жана үч жолу',
        rating: '⭐⭐⭐⭐⭐'
    },
    {
        id: 6,
        name: 'Лазерный Указатель',
        category: 'Презентация',
        price: 899,
        emoji: '🔴',
        description: 'Идеально для презентаций',
        rating: '⭐⭐⭐⭐'
    }
];

// ==========================================
// ГЛОБАЛДЫК ПЕРЕМЕННЕЛЕР
// ==========================================

let cart = []; // Себеттин товарлары
const SHIPPING_COST = 50; // Доставка баасы

// ==========================================
// DOM ЭЛЕМЕНТТЕРИН ТАНДАП ОЛ
// ==========================================

const productsGrid = document.getElementById('productsGrid');
const cartBtn = document.getElementById('cartBtn');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartClose = document.getElementById('cartClose');
const cartOverlay = document.getElementById('cartOverlay');
const cartItems = document.getElementById('cartItems');
const subtotal = document.getElementById('subtotal');
const total = document.getElementById('total');
const continueShopping = document.getElementById('continueShopping');
const checkoutBtn = document.getElementById('checkoutBtn');
const searchInput = document.getElementById('searchInput');
const profileBtn = document.getElementById('profileBtn');

// ==========================================
// ИНИЦИАЛИЗАЦИЯ
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage(); // LocalStorage'дан себетни жүктөө
    renderProducts(); // Товарларды экранга чыгаруу
    updateCartDisplay(); // Себеттин ивентийин жаңыла
});

// ==========================================
// ФУНКЦИЯ 1: ТОВАРЛАРДЫ ЭКРАНГА ЧЫГАРУУ
// ==========================================

function renderProducts() {
    productsGrid.innerHTML = ''; // Эскиси өчүрүү

    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.style.animationDelay = `${index * 0.1}s`;

        productCard.innerHTML = `
            <!-- Товардын сүрөтү -->
            <div class="product-image">
                ${product.emoji}
            </div>

            <!-- Товардын маалымат -->
            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">${product.rating}</div>
            </div>

            <!-- Товардын түпкүлүүсү -->
            <div class="product-footer">
                <div class="product-price">${product.price.toLocaleString('ky-KG')} сом</div>
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    🛒 Кош
                </button>
            </div>
        `;

        // "Себетке кошуу" баскычын басуу
        productCard.querySelector('.add-to-cart-btn').addEventListener('click', (e) => {
            addToCart(product);
            // Анимация: баскычтын текстин өзгөртүү
            const btn = e.target;
            const originalText = btn.textContent;
            btn.textContent = '✓ Кошулду!';
            btn.style.backgroundColor = '#10b981';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
            }, 2000);
        });

        productsGrid.appendChild(productCard);
    });
}

// ==========================================
// ФУНКЦИЯ 2: ТОВАРДЫ СЕБЕТКЕ КОШУУ
// ==========================================

function addToCart(product) {
    // Товар себетте бар ма? Эгер бар болсо, санын көбөйтүү
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1; // Санын 1 ке көбөйт
    } else {
        // Жаңы товарды кошуу (quantity = 1)
        cart.push({
            ...product,
            quantity: 1
        });
    }

    saveCartToStorage(); // LocalStorage'га сактоо
    updateCartDisplay(); // Экранды жаңыла
}

// ==========================================
// ФУНКЦИЯ 3: СЕБЕТТЕН ТОВАРДЫ АЛАС
// ==========================================

function removeFromCart(productId) {
    // Filter: берилген ID'ге ээ болбогон товарларды гана сактоо
    cart = cart.filter(item => item.id !== productId);
    saveCartToStorage();
    updateCartDisplay();
}

// ==========================================
// ФУНКЦИЯ 4: ТОВАРДЫН САНЫН ӨЗГӨРТ
// ==========================================

function updateQuantity(productId, newQuantity) {
    // Санды 1 дан төмөн болбосун текшер
    if (newQuantity < 1) {
        removeFromCart(productId);
        return;
    }

    // Товарды табуу жана санын өзгөрт
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = newQuantity;
        saveCartToStorage();
        updateCartDisplay();
    }
}

// ==========================================
// ФУНКЦИЯ 5: СЕБЕТТИН СҮММАСЫН ЭСЕПТӨӨ
// ==========================================

function calculateTotals() {
    // Товарлардын жалпы баасы
    const subtotalAmount = cart.reduce((sum, item) => {
        return sum + (item.price * item.quantity);
    }, 0);

    // Жалпы баса доставка кошуу
    const totalAmount = subtotalAmount + (cart.length > 0 ? SHIPPING_COST : 0);

    return {
        subtotal: subtotalAmount,
        total: totalAmount
    };
}

// ==========================================
// ФУНКЦИЯ 6: СЕБЕТТИН ИВЕНТИЙИН ЖАҢЫЛА
// ==========================================

function updateCartDisplay() {
    // Товарлардын санын жаңыла
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;

    // Себеттин сүммасын эсептөө
    const { subtotal: subtotalAmount, total: totalAmount } = calculateTotals();

    // Сүммалык маалыматты чыгаруу
    subtotal.textContent = subtotalAmount.toLocaleString('ky-KG') + ' сом';
    total.textContent = totalAmount.toLocaleString('ky-KG') + ' сом';

    // Себеттин товарларын чыгаруу
    renderCartItems();
}

// ==========================================
// ФУНКЦИЯ 7: СЕБЕТТИН ТОВАРЛАРЫН ЧЫГАРУУ
// ==========================================

function renderCartItems() {
    cartItems.innerHTML = '';

    if (cart.length === 0) {
        // Эгер себет бош болсо
        cartItems.innerHTML = `
            <div class="empty-cart">
                <p>🛒 Себет бош</p>
                <small>Товар кошуп баштайлы!</small>
            </div>
        `;
        return;
    }

    // Ар бир товарды чыгаруу
    cart.forEach(item => {
        const cartItemDiv = document.createElement('div');
        cartItemDiv.className = 'cart-item';
        cartItemDiv.style.position = 'relative';

        cartItemDiv.innerHTML = `
            <!-- Сүрөтчөсү -->
            <div class="cart-item-image">
                ${item.emoji}
            </div>

            <!-- Детали -->
            <div class="cart-item-details">
                <div class="cart-item-name">${item.name}</div>
                <div class="cart-item-price">${item.price.toLocaleString('ky-KG')} сом</div>
                
                <!-- Санын өзгөрт -->
                <div class="cart-item-quantity">
                    <button class="qty-btn minus-btn" data-product-id="${item.id}">−</button>
                    <span style="min-width: 30px; text-align: center;">${item.quantity}</span>
                    <button class="qty-btn plus-btn" data-product-id="${item.id}">+</button>
                </div>
            </div>

            <!-- Жалпы баасы -->
            <div class="cart-item-total">
                ${(item.price * item.quantity).toLocaleString('ky-KG')} сом
            </div>

            <!-- Өчүрүү баскычы -->
            <button class="cart-item-remove" data-product-id="${item.id}">✕</button>
        `;

        // Минус баскычы
        cartItemDiv.querySelector('.minus-btn').addEventListener('click', () => {
            updateQuantity(item.id, item.quantity - 1);
        });

        // Плюс баскычы
        cartItemDiv.querySelector('.plus-btn').addEventListener('click', () => {
            updateQuantity(item.id, item.quantity + 1);
        });

        // Өчүрүү баскычы
        cartItemDiv.querySelector('.cart-item-remove').addEventListener('click', () => {
            removeFromCart(item.id);
        });

        cartItems.appendChild(cartItemDiv);
    });
}

// ==========================================
// СЕБЕТТИН САЙДБАРЫН АЧУУ / ЖАБУУ
// ==========================================

// Себеттин баскычы басуу
cartBtn.addEventListener('click', () => {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
});

// Жабуу баскычы
cartClose.addEventListener('click', () => {
    closeSidebar();
});

// Overlay'ны басуу
cartOverlay.addEventListener('click', () => {
    closeSidebar();
});

// "Сатып алууну улантуу" баскычы
continueShopping.addEventListener('click', () => {
    closeSidebar();
});

// Sidebar'ды жабуу функциясы
function closeSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
}

// ==========================================
// ТӨЛӨӨ ФУНКЦИЯСЫ
// ==========================================

checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert('⚠️ Себет бош! Товар кошуп чагылдыруу үчүн.');
        return;
    }

    const { subtotal: subtotalAmount, total: totalAmount } = calculateTotals();

    const message = `
🛒 Төлөө Подтверждения
========================
Товарлар суммасы: ${subtotalAmount.toLocaleString('ky-KG')} сом
Доставка: ${SHIPPING_COST.toLocaleString('ky-KG')} сом
────────────────────────
Жалпы: ${totalAmount.toLocaleString('ky-KG')} сом
════════════════════════
Спасибо за покупку! 🎉
    `;

    alert(message);
    // Себетти тазалоо
    cart = [];
    saveCartToStorage();
    updateCartDisplay();
    closeSidebar();
});

// ==========================================
// ИЗДӨӨ ФУНКЦИЯСЫ
// ==========================================

searchInput.addEventListener('input', (e) => {
    const searchTerm = e.target.value.toLowerCase();

    // Товарларды фильтерлөө
    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchTerm) ||
        product.category.toLowerCase().includes(searchTerm)
    );

    // Фильтерленген товарларды чыгаруу
    productsGrid.innerHTML = '';
    if (filteredProducts.length === 0) {
        productsGrid.innerHTML = `
            <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                <p style="font-size: 1.2rem; color: #6b7280;">😔 Товар табылган жок</p>
            </div>
        `;
        return;
    }

    filteredProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        productCard.innerHTML = `
            <div class="product-image">
                ${product.emoji}
            </div>

            <div class="product-info">
                <div class="product-category">${product.category}</div>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-rating">${product.rating}</div>
            </div>

            <div class="product-footer">
                <div class="product-price">${product.price.toLocaleString('ky-KG')} сом</div>
                <button class="add-to-cart-btn" data-product-id="${product.id}">
                    🛒 Кош
                </button>
            </div>
        `;

        productCard.querySelector('.add-to-cart-btn').addEventListener('click', (e) => {
            addToCart(product);
            const btn = e.target;
            const originalText = btn.textContent;
            btn.textContent = '✓ Кошулду!';
            btn.style.backgroundColor = '#10b981';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.style.backgroundColor = '';
            }, 2000);
        });

        productsGrid.appendChild(productCard);
    });
});

// ==========================================
// ПРОФИЛЬ БАСКЫЧЫ
// ==========================================

profileBtn.addEventListener('click', () => {
    alert(`
👤 Профилим
════════════════════════
Аты-жөнү: Колдонуучу Аты
Email: user@example.kg
Телефон: +996 700 123 456

📍 Адресс: Бишкек, Киргизия
────────────────────────
Жүктөмдөрүнүн Дакумент Катталуу
📦 Чейин 5 Сатындарым
🎁 Арзандатуулар: Макс 15%
💳 Сакталган Карточкалар: 2

Параметрлерине өтүү →
    `);
});

// ==========================================
// LOCAL STORAGE ФУНКЦИЯЛАРЫ
// ==========================================

// Себетти LocalStorage'га сактоо
function saveCartToStorage() {
    localStorage.setItem('onlineStoreCart', JSON.stringify(cart));
}

// Себетти LocalStorage'дан жүктөө
function loadCartFromStorage() {
    const stored = localStorage.getItem('onlineStoreCart');
    if (stored) {
        cart = JSON.parse(stored);
    }
}

// ==========================================
// ЫЛАЙЫКТЫКТЫК ФУНКЦИЯЛАР
// ==========================================

// HTML'де спецсимволдарды коопсуз кылуу (XSS атткасынан коргоо)
function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

// Консольде ишке сал
console.log('✅ Online Store App Loaded!');
console.log(`Товарлар саны: ${products.length}`);

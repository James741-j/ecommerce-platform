const products = [
    { id: 1, name: 'Quantum Pro Headphones', category: 'audio', price: 299.99, oldPrice: 399.99, rating: 4.8, reviews: 2480, icon: '🎧', badge: 'sale', tag: 'trending' },
    { id: 2, name: 'NexaWatch Ultra', category: 'wearables', price: 449.99, oldPrice: null, rating: 4.9, reviews: 1820, icon: '⌚', badge: 'new', tag: 'new' },
    { id: 3, name: 'ProPad Wireless Charger', category: 'accessories', price: 59.99, oldPrice: 79.99, rating: 4.5, reviews: 3200, icon: '🔋', badge: 'sale', tag: 'sale' },
    { id: 4, name: 'VisionX Smart Glasses', category: 'wearables', price: 899.99, oldPrice: null, rating: 4.7, reviews: 560, icon: '👓', badge: 'new', tag: 'new' },
    { id: 5, name: 'ThunderSpeaker 360', category: 'audio', price: 199.99, oldPrice: 249.99, rating: 4.6, reviews: 4100, icon: '🔊', badge: 'sale', tag: 'trending' },
    { id: 6, name: 'AeroBook Laptop Stand', category: 'accessories', price: 89.99, oldPrice: null, rating: 4.4, reviews: 1500, icon: '💻', badge: null, tag: 'all' },
    { id: 7, name: 'PixelLens 4K Camera', category: 'cameras', price: 1299.99, oldPrice: 1499.99, rating: 4.9, reviews: 890, icon: '📷', badge: 'sale', tag: 'sale' },
    { id: 8, name: 'SmartHub Controller', category: 'smart-home', price: 149.99, oldPrice: null, rating: 4.3, reviews: 2100, icon: '🏠', badge: null, tag: 'trending' },
    { id: 9, name: 'NeonKeys Mechanical KB', category: 'accessories', price: 179.99, oldPrice: 229.99, rating: 4.7, reviews: 3400, icon: '⌨️', badge: 'sale', tag: 'sale' },
    { id: 10, name: 'DroneX Explorer Pro', category: 'cameras', price: 799.99, oldPrice: null, rating: 4.8, reviews: 670, icon: '🚁', badge: 'new', tag: 'new' },
    { id: 11, name: 'EchoWave Earbuds', category: 'audio', price: 129.99, oldPrice: 169.99, rating: 4.5, reviews: 5600, icon: '🎵', badge: 'sale', tag: 'trending' },
    { id: 12, name: 'InfinityPad Tablet', category: 'devices', price: 599.99, oldPrice: null, rating: 4.6, reviews: 980, icon: '📱', badge: 'new', tag: 'new' },
];

let cart = [];
let wishlist = [];
let currentFilter = 'all';

function renderProducts(list = products) {
    const grid = document.getElementById('productsGrid');
    grid.innerHTML = list.map(p => `
        <div class="product-card" onclick="viewProduct(${p.id})">
            <div class="product-image">
                ${p.badge ? `<span class="product-badge ${p.badge}">${p.badge.toUpperCase()}</span>` : ''}
                <button class="product-wishlist ${wishlist.includes(p.id)?'active':''}" onclick="event.stopPropagation();toggleWishlistItem(${p.id})">♥</button>
                <span>${p.icon}</span>
            </div>
            <div class="product-info">
                <div class="product-category">${p.category}</div>
                <div class="product-name">${p.name}</div>
                <div class="product-rating">${'★'.repeat(Math.floor(p.rating))}${'☆'.repeat(5-Math.floor(p.rating))} ${p.rating} (${p.reviews.toLocaleString()})</div>
                <div class="product-price">
                    <span class="price-current">$${p.price.toFixed(2)}</span>
                    ${p.oldPrice ? `<span class="price-old">$${p.oldPrice.toFixed(2)}</span>` : ''}
                </div>
                <button class="btn-add-cart" onclick="event.stopPropagation();addToCart(${p.id})">Add to Cart</button>
            </div>
        </div>
    `).join('');
}

function addToCart(id) {
    const existing = cart.find(c => c.id === id);
    if (existing) { existing.qty++; }
    else { cart.push({ id, qty: 1 }); }
    updateCartUI();
    showToast('Added to cart! 🛒');
}

function removeFromCart(id) {
    cart = cart.filter(c => c.id !== id);
    updateCartUI();
}

function updateQty(id, delta) {
    const item = cart.find(c => c.id === id);
    if (item) {
        item.qty += delta;
        if (item.qty <= 0) removeFromCart(id);
        else updateCartUI();
    }
}

function updateCartUI() {
    document.getElementById('cartCount').textContent = cart.reduce((s, c) => s + c.qty, 0);
    const container = document.getElementById('cartItems');
    if (cart.length === 0) {
        container.innerHTML = '<div class="empty-cart"><div class="empty-icon">🛒</div><p>Your cart is empty</p></div>';
    } else {
        container.innerHTML = cart.map(c => {
            const p = products.find(pr => pr.id === c.id);
            return `<div class="cart-item">
                <div class="cart-item-image">${p.icon}</div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${p.name}</div>
                    <div class="cart-item-price">$${(p.price * c.qty).toFixed(2)}</div>
                </div>
                <div class="cart-item-qty">
                    <button onclick="updateQty(${c.id},-1)">−</button>
                    <span>${c.qty}</span>
                    <button onclick="updateQty(${c.id},1)">+</button>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${c.id})">✕</button>
            </div>`;
        }).join('');
    }
    const subtotal = cart.reduce((s, c) => s + products.find(p => p.id === c.id).price * c.qty, 0);
    const tax = subtotal * 0.08;
    document.getElementById('subtotal').textContent = '$' + subtotal.toFixed(2);
    document.getElementById('tax').textContent = '$' + tax.toFixed(2);
    document.getElementById('total').textContent = '$' + (subtotal + tax).toFixed(2);
}

function toggleCart() {
    document.getElementById('cartSidebar').classList.toggle('active');
    document.getElementById('cartOverlay').classList.toggle('active');
}

function toggleWishlistItem(id) {
    const idx = wishlist.indexOf(id);
    if (idx > -1) wishlist.splice(idx, 1);
    else wishlist.push(id);
    document.getElementById('wishlistCount').textContent = wishlist.length;
    renderProducts(getFilteredProducts());
    showToast(idx > -1 ? 'Removed from wishlist' : 'Added to wishlist ♥');
}

function filterProducts() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    const filtered = products.filter(p => p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q));
    renderProducts(filtered);
}

function setFilter(btn, filter) {
    document.querySelectorAll('.filter-tab').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentFilter = filter;
    renderProducts(getFilteredProducts());
}

function getFilteredProducts() {
    if (currentFilter === 'all') return products;
    return products.filter(p => p.tag === currentFilter);
}

function filterByCategory(cat) {
    renderProducts(products.filter(p => p.category === cat));
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

function viewProduct(id) { showToast(`Viewing ${products.find(p=>p.id===id).name}`); }

function checkout() {
    if (cart.length === 0) { showToast('Cart is empty!'); return; }
    showToast('Order placed successfully! 🎉');
    cart = [];
    updateCartUI();
    toggleCart();
}

function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('active');
    setTimeout(() => t.classList.remove('active'), 2500);
}

renderProducts();
updateCartUI();

/* Shared behaviour for the blog and cart pages */
(function () {
    'use strict';

    var CART_KEY = 'site-cart';
    var root = document.documentElement;

    function toFa(n) {
        var fa = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
        return String(n).replace(/\d/g, function (d) { return fa[d]; });
    }

    function formatPrice(n) {
        return toFa(Number(n || 0).toLocaleString('en-US')) + ' تومان';
    }

    function readCart() {
        var cart = {};
        try {
            var stored = JSON.parse(localStorage.getItem(CART_KEY) || '{}');
            if (stored && typeof stored === 'object' && !Array.isArray(stored)) {
                Object.keys(stored).forEach(function (id) {
                    var it = stored[id];
                    if (it && typeof it.qty === 'number' && typeof it.price === 'number') {
                        cart[id] = {
                            name: String(it.name || 'محصول'),
                            price: it.price,
                            img: String(it.img || ''),
                            qty: it.qty
                        };
                    }
                });
            }
        } catch (e) {
            cart = {};
        }
        return cart;
    }

    function saveCart(cart) {
        try { localStorage.setItem(CART_KEY, JSON.stringify(cart || {})); } catch (e) {}
    }

    function updateCartCount() {
        var el = document.getElementById('cartCount');
        if (!el) return;
        var cart = readCart();
        var count = 0;
        Object.keys(cart).forEach(function (id) { count += cart[id].qty; });
        el.textContent = toFa(count);
    }

    var toast = document.getElementById('toast');
    function showToast(msg) {
        if (!toast) return;
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
    }

    /* Theme toggle */
    var themeToggle = document.getElementById('themeToggle');
    var themeIcon = document.getElementById('themeIcon');
    var themeLabel = document.getElementById('themeLabel');

    function applyTheme(theme) {
        var night = theme === 'night';
        root.setAttribute('data-theme', theme);
        if (themeIcon) themeIcon.className = night ? 'fas fa-sun' : 'fas fa-moon';
        if (themeLabel) themeLabel.textContent = night ? 'حالت روز' : 'حالت شب';
        if (themeToggle) {
            themeToggle.setAttribute('aria-pressed', String(night));
            themeToggle.setAttribute('aria-label', night ? 'تغییر به حالت روز' : 'تغییر به حالت شب');
        }
    }

    var savedTheme = 'night';
    try {
        var storedTheme = localStorage.getItem('site-theme');
        if (storedTheme === 'day' || storedTheme === 'night') savedTheme = storedTheme;
    } catch (e) {}
    applyTheme(savedTheme);

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            var next = root.getAttribute('data-theme') === 'night' ? 'day' : 'night';
            applyTheme(next);
            try { localStorage.setItem('site-theme', next); } catch (e) {}
        });
    }

    /* Mobile menu */
    var menuToggle = document.getElementById('menuToggle');
    var mobileMenu = document.getElementById('mobileMenu');
    var menuIcon = document.getElementById('menuToggleIcon');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', function () {
            var open = mobileMenu.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(open));
            if (menuIcon) menuIcon.className = open ? 'fas fa-times' : 'fas fa-bars';
        });
    }

    /* Footer year + live cart count */
    var footerYear = document.getElementById('footerYear');
    if (footerYear) footerYear.textContent = String(new Date().getFullYear());
    updateCartCount();
    window.addEventListener('storage', function (e) {
        if (!e.key || e.key === CART_KEY) updateCartCount();
    });

    window.ShopUtils = {
        CART_KEY: CART_KEY,
        toFa: toFa,
        formatPrice: formatPrice,
        readCart: readCart,
        saveCart: saveCart,
        updateCartCount: updateCartCount,
        showToast: showToast
    };
})();

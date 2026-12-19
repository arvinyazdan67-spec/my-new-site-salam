/* Shared login state: pages stay open, purchase actions require login */
(function () {
    'use strict';

    var AUTH_KEY = 'site-auth';
    var USER_KEY = 'site-user';
    var params = new URLSearchParams(window.location.search);

    /* Carry the login state across pages even when each page is previewed in isolation. */
    if (params.get('logged') === '1') {
        try { localStorage.setItem(AUTH_KEY, 'logged-in'); } catch (e) {}
        params.delete('logged');
        var clean = window.location.pathname + (params.toString() ? '?' + params.toString() : '') + window.location.hash;
        window.history.replaceState(null, '', clean);
    }

    function isLoggedIn() {
        try { return localStorage.getItem(AUTH_KEY) === 'logged-in'; } catch (e) { return false; }
    }

    function loginUrl(next) {
        return 'login.html?next=' + encodeURIComponent(next || window.location.pathname + window.location.search + window.location.hash);
    }

    function requireLogin(next) {
        if (isLoggedIn()) return true;
        window.location.href = loginUrl(next);
        return false;
    }

    window.ShopAuth = {
        AUTH_KEY: AUTH_KEY,
        USER_KEY: USER_KEY,
        isLoggedIn: isLoggedIn,
        loginUrl: loginUrl,
        requireLogin: requireLogin
    };
})();

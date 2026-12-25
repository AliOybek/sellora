// Мобильное меню (бургер) ------------------------------------------
(function () {
    var header = document.querySelector('.header');
    var burger = document.querySelector('.burger');
    var menu = document.getElementById('menu');

    if (!header || !burger || !menu) return;

    function setOpen(open) {
        header.classList.toggle('is-open', open);
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }

    burger.addEventListener('click', function () {
        setOpen(!header.classList.contains('is-open'));
    });

    // закрываем меню после клика по ссылке
    menu.addEventListener('click', function (e) {
        if (e.target.closest('a')) setOpen(false);
    });

    // ... по клику вне шапки
    document.addEventListener('click', function (e) {
        if (!header.contains(e.target)) setOpen(false);
    });

    // ... по Escape
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') setOpen(false);
    });

    // ... и при переходе на широкий экран
    window.matchMedia('(min-width: 1025px)').addEventListener('change', function (e) {
        if (e.matches) setOpen(false);
    });
})();

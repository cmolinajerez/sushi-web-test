/**
 * Sakura Sushi - Script principal
 * Menú móvil, scroll suave y apertura del widget de chat
 */

document.addEventListener('DOMContentLoaded', () => {
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');

    // Toggle menú móvil
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            navToggle.setAttribute('aria-label',
                navMenu.classList.contains('active') ? 'Cerrar menú' : 'Abrir menú'
            );
        });
    }

    // Cerrar menú al hacer clic en un enlace (navegación móvil)
    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu?.classList.remove('active');
        });
    });

    // Cerrar menú al hacer clic fuera (excluir widget de chat)
    document.addEventListener('click', (e) => {
        const target = e.target;
        if (target?.closest?.('#cardevchat-widget')) return;
        if (navMenu?.classList.contains('active') &&
            !navToggle?.contains(target) &&
            !navMenu.contains(target)) {
            navMenu.classList.remove('active');
        }
    });

    // Abrir widget de chat desde botones "Reservar por Chat" / "Abrir Chat"
    function openChatWidget() {
        window.dispatchEvent(new CustomEvent('cardevchat-open'));
    }

    document.getElementById('openChatBtn')?.addEventListener('click', openChatWidget);
    document.getElementById('openChatBtnSection')?.addEventListener('click', openChatWidget);
});

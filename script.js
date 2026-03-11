/**
 * Sakura Sushi - Script principal
 * Menú móvil y scroll suave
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

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (e) => {
        if (navMenu?.classList.contains('active') && 
            !navToggle?.contains(e.target) && 
            !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
});

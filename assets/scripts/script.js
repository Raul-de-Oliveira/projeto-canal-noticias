const toggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

toggle.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    toggle.classList.toggle('open');

    // Troca o ícone
    if (toggle.classList.contains('open')) {
        toggle.textContent = '✕';
    } else {
        toggle.textContent = '☰';
    }
});
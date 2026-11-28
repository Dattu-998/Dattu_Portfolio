function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('hamburger-icon');
    const isHidden = menu.classList.toggle('hidden');
    icon.classList.toggle('fa-bars', isHidden);
    icon.classList.toggle('fa-xmark', !isHidden);
}

function smoothScrollTo(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const navOffset = 80;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.scrollY - navOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
}

function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    const icon = document.getElementById('hamburger-icon');
    if (menu.classList.contains('hidden')) {
        menu.style.display = 'block';
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        menu.style.display = 'none';
        icon.classList.add('fa-bars');
        icon.classList.remove('fa-xmark');
    }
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

// NEW UPDATED DOWNLOAD RESUME FUNCTION (Google Drive)
function downloadResume() {
    const link = document.createElement('a');
    link.href = "https://docs.google.com/document/d/115i-ta9pwPlHmzxCI39PyAXPv8a3uXYj/export?format=pdf";
    link.download = "Puranam_Datta_Sai_Pavan_Resume.pdf";
    link.click();
}

console.log('%c✅ Portfolio ready for Puranam Datta Sai Pavan!', 'color:#22d3ee; font-family:monospace; font-size:14px');
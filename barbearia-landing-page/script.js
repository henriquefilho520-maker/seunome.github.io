document.addEventListener('DOMContentLoaded', () => {
    const mobileMenuIcon = document.getElementById('mobile-menu-icon');
    const navUl = document.querySelector('nav ul');

    if (mobileMenuIcon && navUl) {
        mobileMenuIcon.addEventListener('click', () => {
            navUl.classList.toggle('active');
        });
    }

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });

                // Close mobile menu if open
                if (navUl.classList.contains('active')) {
                    navUl.classList.remove('active');
                }
            }
        });
    });
});

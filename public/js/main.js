document.addEventListener("DOMContentLoaded", function () {

    // FAQ Toggle
    document.querySelectorAll('.faq-item').forEach(item => {
        const question = item.querySelector('.faq-question');
        if (question) {
            question.addEventListener('click', () => {
                item.classList.toggle('active');
            });
        }
    });

    // Read More Toggle
    const expandBtn = document.getElementById('expand-btn');
    const expandableText = document.getElementById('expandable-text');

    if (expandBtn && expandableText) {
        expandBtn.addEventListener('click', () => {
            expandableText.classList.toggle('expanded');

            expandBtn.innerHTML = expandableText.classList.contains('expanded')
                ? '<span>daralt</span> <i class="fas fa-chevron-up"></i>'
                : '<span>devamını oku</span> <i class="fas fa-chevron-down"></i>';
        });
    }

    // Screenshot Slider
    const slider = document.getElementById('screenshots-slider');
    const prevBtn = document.getElementById('slider-prev');
    const nextBtn = document.getElementById('slider-next');

    if (slider && prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            slider.scrollBy({ left: -300, behavior: 'smooth' });
        });

        nextBtn.addEventListener('click', () => {
            slider.scrollBy({ left: 300, behavior: 'smooth' });
        });
    }

    // Smooth Scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

});
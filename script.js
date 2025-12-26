const cards = document.querySelectorAll('.card, .pro-card');

const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if(entry.isIntersecting){
            entry.target.classList.add('show');
        } else {
            entry.target.classList.remove('show');
        }
    });
}, { threshold: 0.2 });

cards.forEach(card => observer.observe(card));

const nextButtons = document.querySelectorAll('.next-btn a');

nextButtons.forEach(btn => {
    btn.addEventListener('click', function(e){
        e.preventDefault();
        const targetPage = this.getAttribute('href');
        window.location.href = targetPage;
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
});

const navLinks = document.querySelectorAll('.nav-links a');

navLinks.forEach(link => {
    if(link.href === window.location.href){
        link.style.color = '#FFB6C1';
        link.style.fontWeight = '700';
    }
});

const allImages = document.querySelectorAll('.card img');

allImages.forEach(img => {
    img.addEventListener('click', function() {
        const overlay = document.createElement('div');
        overlay.classList.add('img-overlay');
        document.body.appendChild(overlay);

        const popup = document.createElement('img');
        popup.src = this.src;
        popup.classList.add('popup-img');
        overlay.appendChild(popup);

        overlay.addEventListener('click', function() {
            overlay.remove();
        });
    });
});

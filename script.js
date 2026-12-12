
// 1. Smooth Scrolling
document.querySelectorAll('nav a, .btn').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const targetId = this.getAttribute('href');

        if (targetId && targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                e.preventDefault();
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// 2. Active Navigation Highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav a');

function updateActiveLink() {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;

        if (window.scrollY >= sectionTop - 150) {
            current = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');

        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

window.addEventListener('scroll', updateActiveLink);
updateActiveLink();

// 3. Email Interaction
const emailLink = document.querySelector('.email');

if (emailLink) {
    emailLink.addEventListener('click', async function () {
        try {
            await navigator.clipboard.writeText(
                'aisat.ramirez2020@gmail.com'
            );
            alert('Email address copied!');
        } catch (error) {
            alert('Opening your email application...');
        }
    });
}

// 4. Dark / Light Mode
const themeToggleBtn = document.getElementById('theme-toggle');

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', function () {
        document.body.classList.toggle('light-mode');

        if (document.body.classList.contains('light-mode')) {
            themeToggleBtn.textContent = '☀️';
        } else {
            themeToggleBtn.textContent = '🌙';
        }
    });
}

// 5. Secret Message Button
const secretBtn = document.getElementById('secret-btn');
const secretMessage = document.getElementById('secret-message');

if (secretBtn && secretMessage) {
    secretBtn.addEventListener('click', function () {
        const isHidden = getComputedStyle(secretMessage).display === 'none';

        if (isHidden) {
            secretMessage.style.display = 'block';
            secretBtn.textContent = '🙈 Hide Secret Message';
        } else {
            secretMessage.style.display = 'none';
            secretBtn.textContent = '✨ Click for a Secret Message! ✨';
        }
    });
}

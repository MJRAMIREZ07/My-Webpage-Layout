// 1. Smooth Scrolling kapag pinindot ang Navigation Links
document.querySelectorAll('nav a, .btn').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId && targetId.startsWith('#')) {
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// 2. Active Link Highlighting habang nag-i-scroll
window.addEventListener('scroll', () => {
    let current = '';
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('nav a');

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - sectionHeight / 3)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// 3. Simple Alert message kapag kinlick ang Email sa Contact Section
const emailText = document.querySelector('.email');
if (emailText) {
    emailText.style.cursor = 'pointer';
    emailText.addEventListener('click', () => {
        alert('Copied Email: aisat.ramirez2020@gmail.com');
        navigator.clipboard.writeText('aisat.ramirez2020@gmail.com');
    });
}
// --- DARK / LIGHT MODE TOGGLE ---
const themeToggleBtn = document.getElementById('theme-toggle');

if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        
        // Magpalit ng Icon (Araw o Buwan)
        if (document.body.classList.contains('light-mode')) {
            themeToggleBtn.textContent = '☀️';
        } else {
            themeToggleBtn.textContent = '🌙';
        }
    });
}

// --- SECRET MESSAGE BUTTON ---
const secretBtn = document.getElementById('secret-btn');
const secretMessage = document.getElementById('secret-message');

if (secretBtn && secretMessage) {
    secretBtn.addEventListener('click', () => {
        if (secretMessage.style.display === 'none' || secretMessage.style.display === '') {
            secretMessage.style.display = 'block';
            secretBtn.textContent = '🙈 Hide Secret Message';
        } else {
            secretMessage.style.display = 'none';
            secretBtn.textContent = '✨ Click for a Secret Message! ✨';
        }
    });
}

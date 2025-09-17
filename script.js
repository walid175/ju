const langSwitcher = document.getElementById('langSwitcher');
    const langText = document.getElementById('langText');
    const langFlag = document.getElementById('langFlag');
    const logoText = document.querySelector('.logo-text');
    const navLinks = document.querySelectorAll('.nav-links a');

    let currentLang = 'ar';

    langSwitcher.addEventListener('click', () => {
      if (currentLang === 'ar') {
        // تبديل إلى الإنجليزية
        document.documentElement.setAttribute('dir','ltr');
        document.documentElement.setAttribute('lang','en');
        currentLang = 'en';
        langText.textContent = 'English';
        langFlag.src = "https://flagcdn.com/w20/gb.png";
        logoText.textContent = 'Contracting Co.';
        navLinks[0].textContent = 'Home';
        navLinks[1].textContent = 'About Us';
        navLinks[2].textContent = 'Services';
        navLinks[3].textContent = 'Projects';
        navLinks[4].textContent = 'Articles';
        navLinks[5].textContent = 'Contact Us';
      } else {
        // العودة للعربية
        document.documentElement.setAttribute('dir','rtl');
        document.documentElement.setAttribute('lang','ar');
        currentLang = 'ar';
        langText.textContent = 'العربية';
        langFlag.src = "https://flagcdn.com/w20/sa.png";
        logoText.textContent = 'شركة المقاولات';
        navLinks[0].textContent = 'الرئيسية';
        navLinks[1].textContent = 'من نحن';
        navLinks[2].textContent = 'خدماتنا';
        navLinks[3].textContent = 'مشاريعنا';
        navLinks[4].textContent = 'مقالات';
        navLinks[5].textContent = 'اتصل بنا';
      }
    });
// hero
const slides = document.querySelectorAll('.hero-slider .slide');
let current = 0;

function nextSlide() {
  slides[current].classList.remove('active');
  current = (current + 1) % slides.length;
  slides[current].classList.add('active');
}

setInterval(nextSlide, 4000); // تغير كل 4 ثواني

/* ============================================
   CrafterKing - Minecraft YouTuber Website
   ملف JavaScript الرئيسي
   ============================================ */

// ====== DOM Content Loaded ======
document.addEventListener('DOMContentLoaded', function() {
    initNavbar();
    initSubscriberCounter();
    initSubscribeButton();
    initScrollReveal();
    initVideoFilter();
    initContactForm();
    initAboutStats();
    initSmoothScroll();
});

// ====== Navbar functionality ======
function initNavbar() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.getElementById('navLinks');
    const navLinkItems = document.querySelectorAll('.nav-link');
    const navbar = document.getElementById('navbar');

    // فتح/إغلاق القائمة في الموبايل
    mobileMenuBtn.addEventListener('click', function() {
        this.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    });

    // إغلاق القائمة عند النقر على رابط
    navLinkItems.forEach(link => {
        link.addEventListener('click', function() {
            mobileMenuBtn.classList.remove('active');
            navLinks.classList.remove('active');
            document.body.style.overflow = '';

            // تحديث الرابط النشط
            navLinkItems.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // تغيير شكل Navbar عند التمرير
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(15, 15, 26, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
        } else {
            navbar.style.background = 'rgba(15, 15, 26, 0.95)';
            navbar.style.boxShadow = 'none';
        }
    });

    // تحديث الرابط النشب بناءً على القسم المرئي
    window.addEventListener('scroll', updateActiveNavLink);
}

// تحديث الرابط النشب بناءً على القسم المرئي
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    let currentSection = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
            currentSection = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSection) {
            link.classList.add('active');
        }
    });
}

// ====== عداد المشتركين المتحرك ======
function initSubscriberCounter() {
    const counterElement = document.getElementById('subscriberCount');
    const targetNumber = 2450000; // 2.45 مليون مشترك
    const duration = 3000; // 3 ثواني
    const startTime = performance.now();

    function animateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // تسهيل الحركة (Ease Out)
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentNumber = Math.floor(easeOut * targetNumber);

        // تنسيق الرقم (2.45M)
        counterElement.textContent = formatNumber(currentNumber);

        if (progress < 1) {
            requestAnimationFrame(animateCounter);
        }
    }

    // بدء العد عند ظهور العنصر
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                requestAnimationFrame(animateCounter);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    observer.observe(counterElement);
}

// تنسيق الأرقام الكبيرة
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(2) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// ====== زر Subscribe ======
function initSubscribeButton() {
    const subscribeBtn = document.getElementById('subscribeBtn');
    let isSubscribed = false;

    subscribeBtn.addEventListener('click', function() {
        isSubscribed = !isSubscribed;

        if (isSubscribed) {
            this.classList.add('subscribed');
            this.querySelector('.btn-text').textContent = 'مشترك';
            this.querySelector('.btn-icon').textContent = '🔔';
            showToast('تم الاشتراك بنجاح!');
        } else {
            this.classList.remove('subscribed');
            this.querySelector('.btn-text').textContent = 'اشترك الآن';
            this.querySelector('.btn-icon').textContent = '🔔';
            showToast('تم إلغاء الاشتراك');
        }

        // تأثير اهتزاز
        this.style.animation = 'none';
        this.offsetHeight; // Trigger reflow
        this.style.animation = 'pickaxeSwing 0.5s ease';
    });
}

// ====== Scroll Reveal Animation ======
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.scroll-reveal');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // تأخير متدرج للعناصر
                setTimeout(() => {
                    entry.target.classList.add('revealed');
                }, index * 100);
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
}

// ====== فلترة الفيديوهات ======
function initVideoFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const videoCards = document.querySelectorAll('#videosGrid .video-card');

    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');

            // تحديث الزر النشط
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');

            // فلترة الفيديوهات مع تأثيرات
            videoCards.forEach((card, index) => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'block';
                    card.style.animation = 'none';
                    card.offsetHeight;
                    card.style.animation = `fadeInUp 0.5s ease ${index * 0.1}s both`;
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// ====== نموذج التواصل ======
function initContactForm() {
    const contactForm = document.getElementById('contactForm');

    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;

        // التحقق من البيانات
        if (!name || !email || !message) {
            showToast('يرجى ملء جميع الحقول');
            return;
        }

        if (!isValidEmail(email)) {
            showToast('يرجى إدخال بريد إلكتروني صحيح');
            return;
        }

        // محاكاة إرسال النموذج
        const submitBtn = contactForm.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('.btn-text').textContent;

        submitBtn.disabled = true;
        submitBtn.querySelector('.btn-text').textContent = 'جاري الإرسال...';
        submitBtn.querySelector('.btn-icon').textContent = '⏳';

        setTimeout(() => {
            showToast('تم إرسال رسالتك بنجاح!');
            contactForm.reset();

            submitBtn.disabled = false;
            submitBtn.querySelector('.btn-text').textContent = originalText;
            submitBtn.querySelector('.btn-icon').textContent = '📨';
        }, 1500);
    });
}

// التحقق من صحة البريد الإلكتروني
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ====== إحصائيات About ======
function initAboutStats() {
    const statNumbers = document.querySelectorAll('.stat-number');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateNumber(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

// عداد رقمي متحرك
function animateNumber(element, target) {
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(easeOut * target);

        element.textContent = current + (target >= 1000 ? '+' : '');

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ====== Smooth Scroll ======
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// ====== Toast Notification ======
function showToast(message) {
    const toast = document.getElementById('toast');
    const toastMessage = toast.querySelector('.toast-message');

    toastMessage.textContent = message;
    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// ====== إضافة أنيميشن fadeInUp للـ CSS dynamically ======
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// ====== تأثير الماوس المخصص (اختياري) ======
document.addEventListener('mousemove', function(e) {
    const blocks = document.querySelectorAll('.floating-blocks .block');
    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    blocks.forEach((block, index) => {
        const speed = (index + 1) * 10;
        const xOffset = (x - 0.5) * speed;
        const yOffset = (y - 0.5) * speed;
        block.style.transform = `translate(${xOffset}px, ${yOffset}px)`;
    });
});
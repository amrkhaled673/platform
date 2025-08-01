// Educational Platform JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Mobile Navigation Toggle
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navButtons = document.querySelector('.nav-buttons');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            navButtons.classList.toggle('active');
        });
    }
    
    // Smooth Scrolling for Navigation Links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Hero Buttons Functionality
    const btnPrimary = document.querySelector('.btn-primary');
    const btnSecondary = document.querySelector('.btn-secondary');
    
    if (btnPrimary) {
        btnPrimary.addEventListener('click', function() {
            // Scroll to courses section
            const coursesSection = document.querySelector('#courses');
            if (coursesSection) {
                const offsetTop = coursesSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    if (btnSecondary) {
        btnSecondary.addEventListener('click', function() {
            // Scroll to courses section
            const coursesSection = document.querySelector('#courses');
            if (coursesSection) {
                const offsetTop = coursesSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    }
    
    // Course Enrollment Buttons
    const enrollButtons = document.querySelectorAll('.btn-enroll');
    enrollButtons.forEach(button => {
        button.addEventListener('click', function() {
            const courseCard = this.closest('.course-card');
            const courseTitle = courseCard.querySelector('h3').textContent;
            
            // Show enrollment modal or redirect
            showEnrollmentModal(courseTitle);
        });
    });
    
    // Login and Register Buttons
    const btnLogin = document.querySelector('.btn-login');
    const btnRegister = document.querySelector('.btn-register');
    
    if (btnLogin) {
        btnLogin.addEventListener('click', function() {
            showLoginModal();
        });
    }
    
    if (btnRegister) {
        btnRegister.addEventListener('click', function() {
            showRegisterModal();
        });
    }
    
    // Animated Counter for Stats
    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 100;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            if (target >= 1000) {
                element.textContent = Math.floor(current / 1000) + ',000+';
            } else if (target >= 100) {
                element.textContent = Math.floor(current) + '+';
            } else {
                element.textContent = Math.floor(current) + '%';
            }
        }, 20);
    }
    
    // Intersection Observer for Stats Animation
    const statsSection = document.querySelector('.stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const statNumbers = entry.target.querySelectorAll('.stat-number');
                    statNumbers.forEach((stat, index) => {
                        const targets = [10000, 500, 100, 95];
                        setTimeout(() => {
                            animateCounter(stat, targets[index]);
                        }, index * 200);
                    });
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(statsSection);
    }
    
    // Modal Functions
    function showEnrollmentModal(courseTitle) {
        const modal = createModal(
            'تسجيل في الدورة',
            `هل تريد التسجيل في دورة "${courseTitle}"؟`,
            [
                {
                    text: 'تسجيل',
                    class: 'btn-primary',
                    action: () => {
                        alert(`تم تسجيلك بنجاح في دورة "${courseTitle}"!`);
                        closeModal();
                    }
                },
                {
                    text: 'إلغاء',
                    class: 'btn-secondary',
                    action: closeModal
                }
            ]
        );
        document.body.appendChild(modal);
    }
    
    function showLoginModal() {
        const modal = createModal(
            'تسجيل الدخول',
            `
            <form class="login-form">
                <input type="email" placeholder="البريد الإلكتروني" required>
                <input type="password" placeholder="كلمة المرور" required>
                <button type="submit" class="btn-primary">تسجيل الدخول</button>
            </form>
            `,
            []
        );
        
        const form = modal.querySelector('.login-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('تم تسجيل الدخول بنجاح!');
            closeModal();
        });
        
        document.body.appendChild(modal);
    }
    
    function showRegisterModal() {
        const modal = createModal(
            'إنشاء حساب جديد',
            `
            <form class="register-form">
                <input type="text" placeholder="الاسم الكامل" required>
                <input type="email" placeholder="البريد الإلكتروني" required>
                <input type="password" placeholder="كلمة المرور" required>
                <input type="password" placeholder="تأكيد كلمة المرور" required>
                <button type="submit" class="btn-primary">إنشاء حساب</button>
            </form>
            `,
            []
        );
        
        const form = modal.querySelector('.register-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('تم إنشاء الحساب بنجاح!');
            closeModal();
        });
        
        document.body.appendChild(modal);
    }
    
    function createModal(title, content, buttons) {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>${title}</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    ${content}
                </div>
                <div class="modal-footer">
                    ${buttons.map(btn => `<button class="${btn.class}" data-action="${btn.text}">${btn.text}</button>`).join('')}
                </div>
            </div>
        `;
        
        // Add modal styles
        const style = document.createElement('style');
        style.textContent = `
            .modal-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0,0,0,0.5);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 2000;
            }
            .modal-content {
                background: white;
                border-radius: 15px;
                max-width: 500px;
                width: 90%;
                max-height: 80vh;
                overflow-y: auto;
            }
            .modal-header {
                padding: 1.5rem;
                border-bottom: 1px solid #e2e8f0;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            .modal-close {
                background: none;
                border: none;
                font-size: 1.5rem;
                cursor: pointer;
                color: #64748b;
            }
            .modal-body {
                padding: 1.5rem;
            }
            .modal-footer {
                padding: 1.5rem;
                border-top: 1px solid #e2e8f0;
                display: flex;
                gap: 1rem;
                justify-content: flex-end;
            }
            .login-form, .register-form {
                display: flex;
                flex-direction: column;
                gap: 1rem;
            }
            .login-form input, .register-form input {
                padding: 0.8rem;
                border: 2px solid #e2e8f0;
                border-radius: 8px;
                font-size: 1rem;
            }
            .login-form input:focus, .register-form input:focus {
                outline: none;
                border-color: #2563eb;
            }
        `;
        document.head.appendChild(style);
        
        // Add event listeners
        const closeBtn = modal.querySelector('.modal-close');
        closeBtn.addEventListener('click', closeModal);
        
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        buttons.forEach(btn => {
            const btnElement = modal.querySelector(`[data-action="${btn.text}"]`);
            if (btnElement) {
                btnElement.addEventListener('click', btn.action);
            }
        });
        
        return modal;
    }
    
    function closeModal() {
        const modal = document.querySelector('.modal-overlay');
        if (modal) {
            modal.remove();
        }
    }
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#fff';
            header.style.backdropFilter = 'none';
        }
    });
});

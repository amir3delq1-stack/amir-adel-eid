document.addEventListener('DOMContentLoaded', () => {
    // --- Elements ---
    const portalGate = document.getElementById('portal-gate');
    const mainApp = document.getElementById('main-app');
    const loginForm = document.getElementById('login-form');
    const emailPhoneInput = document.getElementById('email-phone');
    const passwordInput = document.getElementById('password');
    const termsCheckbox = document.getElementById('terms');
    const togglePasswordBtn = document.getElementById('toggle-password-btn');
    const submitBtn = document.getElementById('submit-btn');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSpinner = submitBtn.querySelector('.spinner');
    const errorMessage = document.getElementById('error-message');
    const gateCard = document.querySelector('.gate-card');

    // Modal Elements
    const termsLink = document.getElementById('terms-link');
    const termsModal = document.getElementById('terms-modal');
    const modalClose = document.getElementById('modal-close');

    // Nav elements
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('nav-links');

    // --- Password Show/Hide Toggle ---
    if (togglePasswordBtn) {
        togglePasswordBtn.addEventListener('click', () => {
            const isPassword = passwordInput.getAttribute('type') === 'password';
            passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
            
            // Toggle eye icon (SVG content)
            if (isPassword) {
                togglePasswordBtn.innerHTML = `
                    <svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.98 8.223A10.477 10.477 0 001.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.45 10.45 0 0112 4.5c4.756 0 8.773 3.162 10.065 7.498a10.523 10.523 0 01-4.293 5.774M6.228 6.228L3 3m3.228 3.228l3.65 3.65m7.894 7.894L21 21m-3.228-3.228l-3.65-3.65m0 0a3 3 0 10-4.243-4.243m4.242 4.242L9.88 9.88" />
                    </svg>
                `;
            } else {
                togglePasswordBtn.innerHTML = `
                    <svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                      <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                `;
            }
        });
    }

    // --- Terms Modal Logic ---
    if (termsLink && termsModal && modalClose) {
        termsLink.addEventListener('click', (e) => {
            e.preventDefault();
            termsModal.classList.add('active');
        });

        modalClose.addEventListener('click', () => {
            termsModal.classList.remove('active');
        });

        termsModal.addEventListener('click', (e) => {
            if (e.target === termsModal) {
                termsModal.classList.remove('active');
            }
        });
    }

    // --- Password Verification (Gatekeeper) ---
    if (loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous errors
            errorMessage.style.display = 'none';
            gateCard.classList.remove('shake');

            const emailPhone = emailPhoneInput.value.trim();
            const password = passwordInput.value.trim();
            const termsChecked = termsCheckbox.checked;

            // Form validations
            if (!emailPhone) {
                showError('يرجى إدخال البريد الإلكتروني أو رقم الهاتف أولاً.');
                return;
            }

            if (!password) {
                showError('يرجى إدخال كلمة المرور.');
                return;
            }

            if (!termsChecked) {
                showError('يجب عليك الموافقة على الشروط والأحكام للمتابعة.');
                return;
            }

            // Verify password (Must be 1234)
            if (password !== '1234') {
                showError('كلمة المرور غير صحيحة! يرجى المحاولة مرة أخرى.');
                gateCard.classList.add('shake');
                return;
            }

            // If correct password: show loading transition
            submitBtn.disabled = true;
            btnText.style.opacity = '0.5';
            btnSpinner.style.display = 'block';

            setTimeout(() => {
                // Smoothly trigger transition
                portalGate.classList.add('unlocked');
                mainApp.style.display = 'block';
                
                setTimeout(() => {
                    mainApp.classList.add('visible');
                    portalGate.style.display = 'none';
                    // Trigger counters after main page is fully loaded
                    initCounters();
                }, 800);

            }, 1500); // Simulated delay for professional portal opening effect
        });
    }

    function showError(msg) {
        errorMessage.innerText = msg;
        errorMessage.style.display = 'block';
    }


    // --- Mobile Menu Toggle ---
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle hamburger icon between open/close
            const isActive = navLinks.classList.contains('active');
            if (isActive) {
                hamburger.innerHTML = `
                    <svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                `;
            } else {
                hamburger.innerHTML = `
                    <svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                `;
            }
        });

        // Close menu when a link is clicked
        navLinks.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = `
                    <svg fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                `;
            });
        });
    }


    // --- Interactive Stats Counter Animation ---
    function initCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const speed = 100; // The lower the slower

        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText;

                // Calculate increment
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target;
                }
            };

            updateCount();
        });
    }

    // --- Dynamic SVG Blob Animations (Optional Interactions) ---
    // Smooth moving backdrop interactive blobs based on cursor
    const blobs = document.querySelectorAll('.blob');
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX / window.innerWidth;
        const y = e.clientY / window.innerHeight;
        
        blobs.forEach((blob, index) => {
            const speed = (index + 1) * 15;
            blob.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
        });
    });
});

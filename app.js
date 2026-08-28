/* ==========================================================================
   Secret of Perfection - Premium App Logic (JavaScript)
   Includes: Theme Toggle, Mobile Menu, Before/After Slider, Filters, Form validation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    
    /* 1. Theme Toggle (Dark & Light Mode)
       ========================================================================== */
    const themeToggleBtn = document.getElementById('themeToggle');
    const htmlElement = document.documentElement;
    
    // Check saved theme or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    setTheme(initialTheme);
    
    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
    });
    
    function setTheme(theme) {
        htmlElement.setAttribute('data-theme', theme);
        localStorage.setItem('theme', theme);
        
        // Update Icon
        const icon = themeToggleBtn.querySelector('i');
        if (theme === 'dark') {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    }

    /* 2. Mobile Navigation Menu
       ========================================================================== */
    const mobileNavToggle = document.getElementById('mobileNavToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    mobileNavToggle.addEventListener('click', () => {
        const isActive = mobileNavToggle.classList.toggle('active');
        navMenu.classList.toggle('active', isActive);
    });
    
    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileNavToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* 3. Comparison Slider (Avant / Après)
       ========================================================================== */
    const sliderInput = document.querySelector('.slider-input');
    const imageAfter = document.querySelector('.image-after');
    const sliderHandle = document.querySelector('.slider-handle');
    
    if (sliderInput && imageAfter && sliderHandle) {
        sliderInput.addEventListener('input', (e) => {
            const value = e.target.value;
            // Crop the top image ("after" is crop layer in our case, but let's adjust it)
            // Wait, in index.html, before is base, after is top. So we modify after width
            // Value is 0 to 100. If value is 50, after takes 50%.
            // Since we clip from right, changing width of after image container does the trick
            // Because image inside has width: 100% and object-fit: cover, it stays centered.
            // But we must crop it or set width of the container
            // The container .image-after has position absolute, width: X%
            // This is perfect! Let's update width of image-after container.
            imageAfter.style.width = `${value}%`;
            sliderHandle.style.left = `${value}%`;
        });
    }

    /* 4. Services Filters
       ========================================================================== */
    const serviceTabBtns = document.querySelectorAll('.tab-btn');
    const serviceCards = document.querySelectorAll('.service-card');
    
    serviceTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            serviceTabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked
            btn.classList.add('active');
            
            const category = btn.getAttribute('data-category');
            
            serviceCards.forEach(card => {
                const cardCategory = card.getAttribute('data-category');
                if (category === 'all' || cardCategory === category) {
                    card.style.display = 'flex';
                    // Trigger tiny reflow/animation
                    card.style.opacity = '1';
                    card.style.transform = 'scale(1)';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* 5. Instagram Gallery Filters
       ========================================================================== */
    const galleryFilterBtns = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');
    
    galleryFilterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            galleryFilterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filterValue = btn.getAttribute('data-filter');
            
            galleryItems.forEach(item => {
                const itemCategory = item.getAttribute('data-category');
                if (filterValue === 'all' || itemCategory === filterValue) {
                    item.style.display = 'block';
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    item.style.opacity = '0';
                    item.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        item.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* 6. Booking Form - Auto Select & Scroll
       ========================================================================== */
    const bookBtns = document.querySelectorAll('.book-service-btn');
    const serviceSelect = document.getElementById('bookingService');
    const contactSection = document.getElementById('contact');
    
    bookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const serviceName = btn.getAttribute('data-service');
            
            if (serviceSelect && serviceName) {
                // Find matching option and select it
                for (let i = 0; i < serviceSelect.options.length; i++) {
                    if (serviceSelect.options[i].value === serviceName) {
                        serviceSelect.selectedIndex = i;
                        break;
                    }
                }
            }
            
            // Scroll to contact form
            if (contactSection) {
                contactSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    /* 7. Booking Form Validation & Submission
       ========================================================================== */
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModalBtn');
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Elements
            const nameInput = document.getElementById('clientName');
            const emailInput = document.getElementById('clientEmail');
            const phoneInput = document.getElementById('clientPhone');
            const dateInput = document.getElementById('bookingDate');
            const timeSelect = document.getElementById('bookingTime');
            const serviceSelectField = document.getElementById('bookingService');
            const submitBtn = document.getElementById('submitBtn');
            
            // Reset error states
            let isValid = true;
            const errorMsgs = document.querySelectorAll('.error-msg');
            errorMsgs.forEach(msg => msg.style.display = 'none');
            
            const inputs = [nameInput, emailInput, phoneInput, dateInput, timeSelect, serviceSelectField];
            inputs.forEach(input => {
                if (input) input.classList.remove('invalid');
            });
            
            // Validate Name
            if (!nameInput.value.trim()) {
                document.getElementById('nameError').style.display = 'block';
                nameInput.classList.add('invalid');
                isValid = false;
            }
            
            // Validate Email
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value.trim())) {
                document.getElementById('emailError').style.display = 'block';
                emailInput.classList.add('invalid');
                isValid = false;
            }
            
            // Validate Phone
            if (!phoneInput.value.trim() || phoneInput.value.trim().length < 8) {
                document.getElementById('phoneError').style.display = 'block';
                phoneInput.classList.add('invalid');
                isValid = false;
            }
            
            // Validate Date
            if (!dateInput.value) {
                document.getElementById('dateError').style.display = 'block';
                dateInput.classList.add('invalid');
                isValid = false;
            }
            
            // Validate Time
            if (!timeSelect.value) {
                document.getElementById('timeError').style.display = 'block';
                timeSelect.classList.add('invalid');
                isValid = false;
            }
            
            // Validate Service
            if (!serviceSelectField.value) {
                document.getElementById('serviceError').style.display = 'block';
                serviceSelectField.classList.add('invalid');
                isValid = false;
            }
            
            if (isValid) {
                // Show loading state
                const originalBtnText = submitBtn.innerHTML;
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<span>Traitement en cours...</span> <i class="fa-solid fa-spinner fa-spin"></i>';
                
                // Simulate email sending (like EmailJS or Formspree integration)
                setTimeout(() => {
                    // Populate success modal info
                    document.getElementById('modalClientName').textContent = nameInput.value;
                    document.getElementById('modalServiceName').textContent = serviceSelectField.value;
                    
                    // Format Date to French
                    const dateObj = new Date(dateInput.value);
                    const formattedDate = dateObj.toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
                    document.getElementById('modalDate').textContent = formattedDate;
                    document.getElementById('modalTime').textContent = timeSelect.value;
                    
                    // Show success modal
                    successModal.classList.add('active');
                    
                    // Reset form and button
                    bookingForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }, 1800);
            } else {
                // Scroll slightly to first error
                const firstInvalid = document.querySelector('.invalid');
                if (firstInvalid) {
                    firstInvalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
        });
    }
    
    // Close success modal
    if (closeModalBtn && successModal) {
        closeModalBtn.addEventListener('click', () => {
            successModal.classList.remove('active');
        });
        
        // Close modal when clicking backdrop
        successModal.addEventListener('click', (e) => {
            if (e.target === successModal) {
                successModal.classList.remove('active');
            }
        });
    }

    /* 8. IntersectionObserver (Animations au Scroll)
       ========================================================================== */
    const animatedElements = document.querySelectorAll('.fade-in-element');
    
    if ('IntersectionObserver' in window && animatedElements.length > 0) {
        const animationObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    // Stop observing once animated
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px' // Trigger slightly before element is fully in view
        });
        
        animatedElements.forEach(el => {
            animationObserver.observe(el);
        });
    } else {
        // Fallback for older browsers
        animatedElements.forEach(el => {
            el.classList.add('animated');
        });
    }

    /* 9. Active Link Scroll Indicator
       ========================================================================== */
    const sections = document.querySelectorAll('section');
    const headerNavLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        let currentSectionId = 'accueil';
        const scrollPosition = window.scrollY + 100; // Offset for header height
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            if (scrollPosition >= sectionTop && scrollPosition < (sectionTop + sectionHeight)) {
                currentSectionId = section.getAttribute('id');
            }
        });
        
        headerNavLinks.forEach(link => {
            link.classList.remove('active');
            const href = link.getAttribute('href');
            if (href === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});

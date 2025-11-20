document.addEventListener('DOMContentLoaded', function() {
    // Add padding to body for fixed navbar
    function updateBodyPadding() {
        document.body.style.paddingTop = document.querySelector('header').offsetHeight + 'px';
    }
    
    // Initial padding update
    updateBodyPadding();
    
    // Update padding on window resize
    window.addEventListener('resize', updateBodyPadding);

    // Navbar shrink on scroll
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            document.querySelector('header').classList.add('navbar-shrink');
        } else {
            document.querySelector('header').classList.remove('navbar-shrink');
        }
    });

    // Highlight active nav item on scroll
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', function() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

    // Form submission handler (prevent default)
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Would normally send form data to server here
            const formData = new FormData(this);
            const formElements = this.elements;
            
            // Show success message
            let successMsg = document.createElement('div');
            successMsg.className = 'alert alert-success mt-4';
            successMsg.textContent = 'Message sent successfully!';
            
            this.reset();
            this.appendChild(successMsg);
            
            // Remove success message after 3 seconds
            setTimeout(() => {
                successMsg.remove();
            }, 3000);
        });
    }
    
    // Initialize navbar toggler for mobile
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');
    
    if (navbarToggler) {
        navbarToggler.addEventListener('click', function() {
            navbarCollapse.classList.toggle('show');
        });
        
        // Close navbar when clicking outside
        document.addEventListener('click', function(event) {
            const isNavbar = event.target.closest('.navbar');
            if (!isNavbar && navbarCollapse.classList.contains('show')) {
                navbarCollapse.classList.remove('show');
            }
        });
    }
    
    // Close mobile menu when clicking on a nav link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (window.innerWidth < 992) {
                navbarCollapse.classList.remove('show');
            }
        });
    });
    
    // Smooth scroll for all anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Calculate offset based on header height
                const headerHeight = document.querySelector('header').offsetHeight;
                const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Initialize accordion in solutions section
    const accordionButtons = document.querySelectorAll('.accordion-button');
    
    if (accordionButtons.length > 0) {
        accordionButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Add subtle animation to the icon
                const icon = this.querySelector('i');
                if (icon) {
                    icon.classList.add('animate__animated', 'animate__pulse');
                    setTimeout(() => {
                        icon.classList.remove('animate__animated', 'animate__pulse');
                    }, 500);
                }
            });
        });
        
        // Open first accordion item by default
        setTimeout(() => {
            document.querySelector('#solution1').classList.add('show');
            document.querySelector('#solution1').previousElementSibling.querySelector('.accordion-button').classList.remove('collapsed');
        }, 1000);
    }
    
    // Newsletter subscription
    const newsletterForm = document.querySelector('.footer .input-group');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('button');
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        
        subscribeBtn.addEventListener('click', function() {
            if (emailInput.value.trim() !== '' && validateEmail(emailInput.value)) {
                // Would normally send to server
                const successMsg = document.createElement('div');
                successMsg.className = 'small text-success mt-2';
                successMsg.textContent = 'Thank you for subscribing!';
                
                newsletterForm.parentNode.appendChild(successMsg);
                emailInput.value = '';
                
                setTimeout(() => {
                    successMsg.remove();
                }, 3000);
            } else {
                const errorMsg = document.createElement('div');
                errorMsg.className = 'small text-danger mt-2';
                errorMsg.textContent = 'Please enter a valid email address.';
                
                newsletterForm.parentNode.appendChild(errorMsg);
                
                setTimeout(() => {
                    errorMsg.remove();
                }, 3000);
            }
        });
    }
    
    // Handle orientation change for mobile devices
    window.addEventListener('orientationchange', function() {
        // Small delay to allow the browser to complete the orientation change
        setTimeout(() => {
            updateBodyPadding();
        }, 300);
    });
    
    // Email validation helper
    function validateEmail(email) {
        const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }
}); 
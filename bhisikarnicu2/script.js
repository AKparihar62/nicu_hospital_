const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-link').forEach(n => n.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
}));

// Form validation and submission
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Clear previous errors
        document.querySelectorAll('.form-group').forEach(group => {
            group.classList.remove('error');
        });
        
        let isValid = true;

        // Validate first name
        const firstName = document.getElementById('firstName');
        if (firstName.value.trim().length < 2) {
            firstName.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate last name
        const lastName = document.getElementById('lastName');
        if (lastName.value.trim().length < 2) {
            lastName.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate email
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email.value)) {
            email.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate subject
        const subject = document.getElementById('subject');
        if (subject.value === '') {
            subject.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate message
        const message = document.getElementById('message');
        if (message.value.trim().length < 10) {
            message.closest('.form-group').classList.add('error');
            isValid = false;
        }

        // Validate consent
        const consent = document.getElementById('consent');
        if (!consent.checked) {
            alert('Please consent to the processing of your personal data.');
            isValid = false;
        }
    });

    // Phone number formatting
    const phoneInput = document.getElementById('phone');
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 3) {
                value = `+91 (${value}`;
            } else if (value.length <= 6) {
                value = `+91 (${value.slice(0, 3)}) ${value.slice(3)}`;
            } else {
                value = `+91 (${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6, 10)}`;
            }
        }
        e.target.value = value;
    });
});
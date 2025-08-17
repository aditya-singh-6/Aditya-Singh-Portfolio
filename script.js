 AOS.init({
     duration: 1000,
 });

 // Navigation Menu Toggle
 const navToggle = document.getElementById('navToggle');
 const navMenu = document.getElementById('navMenu');
 const closeNav = document.getElementById('closeNav');

 // Check if elements exist  
 if (navToggle && navMenu && closeNav) {
     navToggle.addEventListener('click', () => {
         navMenu.classList.remove('translate-x-full');
     });

     closeNav.addEventListener('click', () => {
         navMenu.classList.add('translate-x-full');
     });

     // Close menu 
     document.querySelectorAll('#navMenu a').forEach(link => {
         link.addEventListener('click', () => {
             navMenu.classList.add('translate-x-full');
         });
     });
 }

 // Contact Form Submission (EmailJS)
 const contactForm = document.getElementById('contactForm');
 if (contactForm) {
     contactForm.addEventListener('submit', function(event) {
         event.preventDefault();

         // Show a temporary "Sending..." message
         const submitButton = contactForm.querySelector('button[type="submit"]');
         submitButton.textContent = 'Sending...';

         emailjs.sendForm('service_r0o8v97', 'template_6g2k12i', this)
             .then(() => {
                 alert('Message sent successfully!');
                 contactForm.reset();
                 submitButton.textContent = 'Send Message';
             }, (error) => {
                 alert('Failed to send the message. Please try again later.');
                 console.error('EmailJS Error:', error);
                 submitButton.textContent = 'Send Message';
             });
     });
 }
// Get elements
const contactModal = document.getElementById('contact-modal');
const contactModalOverlay = document.getElementById('contact-modal-overlay');
const contactModalClose = document.getElementById('contact-modal-close');
const contactForm = document.getElementById('contact-form');
const formMessage = document.getElementById('form-message');
const submitButton = contactForm ? contactForm.querySelector('button[type="submit"]') : null;

// Initialize EmailJS
(function () {
    // https://dashboard.emailjs.com/admin/account
    emailjs.init("QXwKB7pVOKgyFxIGG");
})();

// Function to open modal
function openContactModal(e) {
    if (e) {
        e.preventDefault();
    }
    if (!contactModal || !contactForm || !formMessage) return;

    contactModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    contactForm.reset();
    formMessage.textContent = '';
    formMessage.className = 'form-message';
}

// Function to close modal
function closeContactModal() {
    if (!contactModal) return;
    contactModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event listeners
const contactOpenButtons = document.querySelectorAll('.contact-button');
contactOpenButtons.forEach(btn => {
    btn.addEventListener('click', openContactModal);
});

if (contactModalOverlay) {
    contactModalOverlay.addEventListener('click', closeContactModal);
}

if (contactModalClose) {
    contactModalClose.addEventListener('click', closeContactModal);
}

// Close modal when pressing Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && contactModal && contactModal.classList.contains('active')) {
        closeContactModal();
    }
});

// Handle Form Submission
if (contactForm && submitButton && formMessage) {
    contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    // Show loading state
    const originalBtnText = submitButton.innerText;
    submitButton.innerText = 'Sending...';
    submitButton.disabled = true;
    formMessage.textContent = '';
    formMessage.className = 'form-message';

    // These IDs from the user request
    const serviceID = 'service_a0ox3wl';
    const templateID = 'template_gw7i1dc';

    emailjs.sendForm(serviceID, templateID, this)
        .then(() => {
            submitButton.innerText = originalBtnText;
            submitButton.disabled = false;
            formMessage.textContent = 'Message sent successfully!';
            formMessage.classList.add('success');
            contactForm.reset();

            // Optional: Close modal after a delay
            setTimeout(() => {
                // closeContactModal(); 
                // Kept open so user sees the success message
            }, 2000);
        }, (err) => {
            submitButton.innerText = originalBtnText;
            submitButton.disabled = false;
            formMessage.textContent = 'Failed to send message. Please try again.';
            formMessage.classList.add('error');
            console.error('EmailJS Error:', JSON.stringify(err));
        });
});
}
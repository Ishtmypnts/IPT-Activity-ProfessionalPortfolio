(function () {
  // Initialize EmailJS (idempotent if already initialized)
  emailjs.init("QXwKB7pVOKgyFxIGG");

  const fab = document.getElementById('hire-me-fab');
  const modal = document.getElementById('hire-me-modal');
  const closeBtn = document.querySelector('.hire-me-close');
  const form = document.getElementById('hire-me-form');
  const messageDiv = document.querySelector('.hire-me-message');

  // Open Modal
  fab.addEventListener('click', function () {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  });

  // Close Modal
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore background scrolling
    messageDiv.textContent = '';
    messageDiv.classList.remove('success', 'error');
  }

  closeBtn.addEventListener('click', closeModal);

  // Close on outside click
  window.addEventListener('click', function (event) {
    if (event.target === modal) {
      closeModal();
    }
  });

  // Form Submission
  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const submitBtn = form.querySelector('.submit-btn');
    const originalBtnText = submitBtn.textContent;
    submitBtn.textContent = 'Sending...';
    submitBtn.disabled = true;

    const serviceID = 'service_a0ox3wl';
    const templateID = 'template_lw1gntf';

    emailjs.sendForm(serviceID, templateID, this)
      .then(() => {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
        messageDiv.textContent = 'Inquiry sent successfully!';
        messageDiv.classList.add('success');
        messageDiv.classList.remove('error');
        form.reset();
        setTimeout(closeModal, 3000); // Close after 3 seconds on success
      }, (err) => {
        submitBtn.textContent = originalBtnText;
        submitBtn.disabled = false;
        messageDiv.textContent = 'Failed to send inquiry. Please try again later.';
        messageDiv.classList.add('error');
        messageDiv.classList.remove('success');
        console.error('EmailJS Error:', err);
      });
  });
})();

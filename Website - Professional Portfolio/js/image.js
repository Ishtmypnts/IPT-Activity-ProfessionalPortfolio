// === Simple Image Slider + Modal Zoom ===

// 1. Slider Functionality
const track = document.getElementById('simpleTrack');
const slides = document.querySelectorAll('.slide-img');
const prevBtn = document.querySelector('.simple-prev');
const nextBtn = document.querySelector('.simple-next');

let currentIndex = 0;

function updateSlider() {
    const slideWidth = slides[0].clientWidth;
    track.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function nextSlide() {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    updateSlider();
}

function prevSlide() {
    currentIndex = (currentIndex + 1) % slides.length;
    updateSlider();
}

// Button events
nextBtn.addEventListener('click', nextSlide);
prevBtn.addEventListener('click', prevSlide);

// Optional: auto slide every 5 seconds
// setInterval(nextSlide, 5000);

// 2. Modal Zoom Functionality
function createImageModal() {
    // Create modal elements if they don't exist
    const modal = document.createElement('div');
    modal.className = 'image-zoom-modal';
    
    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';
    
    const closeBtn = document.createElement('button');
    closeBtn.className = 'modal-close';
    closeBtn.innerHTML = '&times;';
    
    const modalImg = document.createElement('img');
    modalImg.className = 'modal-image';
    
    modalContent.appendChild(closeBtn);
    modalContent.appendChild(modalImg);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Close modal events
    closeBtn.addEventListener('click', () => {
        modal.classList.remove('active');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
        }
    });

    // Keyboard: press Esc to close
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });

    return { modal, modalImg };
}

// Initialize modal
const { modal, modalImg } = createImageModal();

// Add click event to all slider images
slides.forEach(slide => {
    slide.addEventListener('click', () => {
        modalImg.src = slide.src;
        modal.classList.add('active');
    });
});
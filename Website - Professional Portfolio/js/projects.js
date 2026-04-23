// === Project Zoom Modal Functionality ===

// Create modal elements dynamically
function createProjectModal() {
    const modal = document.createElement('div');
    modal.className = 'project-zoom-modal';

    const modalContent = document.createElement('div');
    modalContent.className = 'modal-content';

    const closeBtn = document.createElement('button');
    closeBtn.className = 'modal-close';
    closeBtn.innerHTML = '&times;';

    const modalImg = document.createElement('img');
    modalImg.className = 'modal-image';

    const modalInfo = document.createElement('div');
    modalInfo.className = 'modal-info';

    const modalTitle = document.createElement('h2');
    modalTitle.className = 'modal-title';

    const modalDesc = document.createElement('p');
    modalDesc.className = 'modal-desc';

    // Container for the GitHub button, kept inside the modal
    const modalGithubWrapper = document.createElement('div');
    modalGithubWrapper.className = 'modal-github-wrapper';

    const modalGithubBtn = document.createElement('a');
    modalGithubBtn.className = 'modal-github-btn';
    modalGithubBtn.target = '_blank';
    modalGithubBtn.rel = 'noopener noreferrer';
    modalGithubBtn.innerHTML = '<i class="fab fa-github"></i><span>View Source</span>';

    // Prevent GitHub button click from closing modal or triggering card click
    modalGithubBtn.addEventListener('click', (e) => {
        e.stopPropagation();
    });

    modalGithubWrapper.appendChild(modalGithubBtn);

    modalInfo.appendChild(modalTitle);
    modalInfo.appendChild(modalDesc);
    modalInfo.appendChild(modalGithubWrapper);
    modalContent.appendChild(closeBtn);
    modalContent.appendChild(modalImg);
    modalContent.appendChild(modalInfo);
    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Close events
    closeBtn.addEventListener('click', () => modal.classList.remove('active'));
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('active');
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
        }
    });

    return { modal, modalImg, modalTitle, modalDesc, modalGithubBtn };
}

const { modal, modalImg, modalTitle, modalDesc, modalGithubBtn } = createProjectModal();

// Add hover overlay content + click events to each project card
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    const descText = card.dataset.desc || 'No description available.';
    const githubUrl = card.dataset.github || '';

    const descEl = card.querySelector('.project-desc');
    const sourceBtn = card.querySelector('.project-source-btn');

    if (descEl) {
        descEl.textContent = descText;
    }

    if (sourceBtn) {
        if (githubUrl) {
            sourceBtn.href = githubUrl;
        } else {
            sourceBtn.style.display = 'none';
        }
    }
});
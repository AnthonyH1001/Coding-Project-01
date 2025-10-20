const form = document.getElementById('contact-form');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const commentsInput = document.getElementById('comments');
const charCounter = document.getElementById('char-counter');
const feedbackDisplay = document.getElementById('feedback-display');
const mainContainer = document.getElementById('main-container');

commentsInput.addEventListener('input', (e) => {
    const length = e.target.value.length;
    const maxLength = 500;
    charCounter.textContent = `${length} / ${maxLength} characters`;
});

form.addEventListener('mouseover', (e) => {
    if (e.target.matches('input, textarea')) {
        const tooltipText = e.target.getAttribute('data-tooltip');
        const tooltipId = `tooltip-${e.target.id}`;
        const tooltip = document.getElementById(tooltipId);

        if (tooltip) {
            tooltip.classList.add('show');
        }
    }
})
form.addEventListener('mouseout', (e) => {
    if (e.target.matches('input, textarea')) {
        const tooltipId = `tooltip-${e.target.id}`;
        const tooltip = document.getElementById(tooltipId);

        if (tooltip) {
            tooltip.classList.remove('show');
        }
    }
})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation()
    if (!name || !email || !comments) {
        alert("All FIELDS REQUIRED");
        return;
    
    const usernameValid = validateField(usernameInput);
    const emailValid = validateField(emailInput);
    const commentsValid = validateField(commentsInput);

    if (usernameInput.value.trim() === '') {
        usernameInput.classList.add('error');
        document.getElementById('error-username').classList.add('show');
    }
    if (emailInput.value.trim() === '') {
        emailInput.classList.add('error');
        document.getElementById('error-email').classList.add('show');
    }else if (!emailValid) {
        emailInput.classList.add('error');
        document.getElementById('error-email').textContent = 'Please enter a valid email';
        document.getElementById('error-email').classList.add('show');
    }
    if (commentsInput.value.trim() === '') {
        commentsInput.classList.add('error');
        document.getElementById('error-comments').classList.add('show');
    }
    if (usernameValid && emailValid && commentsValid) {
        addFeedbackEntry({
            name: usernameInput.value,
            email: emailValid.value,
            comments: commentsValid.value
        });
    
    form.reset();
    charCounter.textContent = '0 / 500 characters';
    
    document.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
    document.querySelectorAll('.error-message').forEach(el => el.classList.remove('show'))
    }
}
});

function addFeedbackEntry(data) {
    const emptyState = feedbackDisplay.querySelector('.empty-state');
    if (emptyState) {
        emptyState.remove();
    }
    const entry = document.createElement('div');
    entry.className = 'feedback-entry';
    const timestamp = new Date().toLocaleString();
    entry.innerHTML = `
    <h3>${escapeHtml(data.name)}</h3>
    <p><strong>Email:</strong> ${escapeHtml(data.email)}</p>
    <p><strong>Comments:</strong> ${escapeHtml(data.comments)}</p>
    <p class="timestamp">Submitted on ${timestamp}</p>
    `;
    
}

mainContainer.addEventListener('click', (e) => {
    if (e.target === mainContainer) {
        console.log('Background clicked - event not propogated to form');
    }
});

feedbackDisplay.addEventListener('click', (e) => {
    e.stopPropagation
})
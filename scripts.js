const nameInput  = document.getElementById('fullName');
const emailInput = document.getElementById('emailAddr');
const msgInput   = document.getElementById('msgText');
const charNum    = document.getElementById('charNum');
const form       = document.getElementById('contactForm');
const submitBtn  = document.getElementById('submitBtn');
const successBox = document.getElementById('successBox');

/* ── Character counter ── */
msgInput.addEventListener('input', function () {
    charNum.textContent = this.value.length;
});

/* ── Live clear errors ── */
nameInput.addEventListener('input',  () => clearError('nameErr',  nameInput));
emailInput.addEventListener('input', () => clearError('emailErr', emailInput));
msgInput.addEventListener('input',   () => clearError('msgErr',   msgInput));

function showError(id, inputEl) {
    document.getElementById(id).classList.add('show');
    inputEl.classList.add('error');
}
function clearError(id, inputEl) {
    document.getElementById(id).classList.remove('show');
    inputEl.classList.remove('error');
}

function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/* ── Form submission ── */
form.addEventListener('submit', function (e) {
    e.preventDefault();

    /* Clear previous errors */
    clearError('nameErr',  nameInput);
    clearError('emailErr', emailInput);
    clearError('msgErr',   msgInput);

    let isValid = true;

    if (nameInput.value.trim().length < 2) {
        showError('nameErr', nameInput);
        isValid = false;
    }
    if (!validateEmail(emailInput.value.trim())) {
        showError('emailErr', emailInput);
        isValid = false;
    }
    if (msgInput.value.trim().split(/\s+/).filter(w => w).length < 2) {
        showError('msgErr', msgInput);
        isValid = false;
    }

    if (!isValid) return;

    /* Simulate sending */
    submitBtn.disabled    = true;
    submitBtn.textContent = 'Sending...';

    setTimeout(() => {
        form.style.display = 'none';
        document.getElementById('senderName').textContent =
            nameInput.value.trim().split(' ')[0];
        successBox.classList.add('show');
    }, 1200);
});

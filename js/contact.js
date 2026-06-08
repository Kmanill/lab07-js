// =============================================
// ФОРМА КОНТАКТІВ
// завдання 9: валідація + лічильник символів
// завдання 10: чернетка в localStorage + FormData submit
// бонус Б5: модальне підтвердження очищення
// =============================================
document.addEventListener('DOMContentLoaded', initContactForm);

const DRAFT_KEY = 'contactDraft';

function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  restoreDraft();
  initCharCounter();
  initDraftAutoSave();
  initSubmitHandler();
  initClearDraft();
}

// =============================================
// 10. Відновлення чернетки з localStorage
// =============================================
function restoreDraft() {
  const draft = readDraft();
  if (!Object.keys(draft).length) return;

  const fields = ['name', 'email', 'phone', 'topic', 'message'];
  fields.forEach(name => {
    const el = document.getElementById(name);
    if (el && draft[name] !== undefined) el.value = draft[name];
  });

  // відновлення radio
  if (draft.contactWay) {
    const radio = document.querySelector(`input[name="contactWay"][value="${draft.contactWay}"]`);
    if (radio) radio.checked = true;
  }

  // оновлюємо лічильник після відновлення
  updateCharCounter();
}

// =============================================
// 9б. Лічильник символів textarea
// =============================================
function initCharCounter() {
  const textarea = document.getElementById('message');
  const counter  = document.getElementById('char-counter');
  if (!textarea || !counter) return;

  textarea.addEventListener('input', updateCharCounter);
  updateCharCounter(); // початкове значення
}

function updateCharCounter() {
  const textarea = document.getElementById('message');
  const counter  = document.getElementById('char-counter');
  if (!textarea || !counter) return;

  const len = textarea.value.length;
  const max = parseInt(textarea.getAttribute('maxlength'), 10) || 500;
  counter.textContent = `${len} / ${max}`;
  // попередження при наближенні до ліміту
  counter.style.color = len > max * 0.9 ? '#ef4444' : '';
}

// =============================================
// 10. Авто-збереження чернетки при введенні
// =============================================
function initDraftAutoSave() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('input', saveDraftFromForm);
  form.addEventListener('change', saveDraftFromForm); // для select, radio
}

function saveDraftFromForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const data = {
    name:       form.querySelector('#name')?.value   || '',
    email:      form.querySelector('#email')?.value  || '',
    phone:      form.querySelector('#phone')?.value  || '',
    topic:      form.querySelector('#topic')?.value  || '',
    message:    form.querySelector('#message')?.value || '',
    contactWay: form.querySelector('input[name="contactWay"]:checked')?.value || 'email',
  };
  saveDraft(data);
}

function saveDraft(data) {
  localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
}

function readDraft() {
  try {
    return JSON.parse(localStorage.getItem(DRAFT_KEY) || '{}');
  } catch {
    return {};
  }
}

function clearDraftStorage() {
  localStorage.removeItem(DRAFT_KEY);
}

// =============================================
// 9а. Валідація полів форми
// =============================================
function validateForm(form) {
  let valid = true;

  // ім'я
  const name      = form.querySelector('#name');
  const nameError = document.getElementById('name-error');
  if (!name.value.trim() || name.value.trim().length < 2) {
    showError(name, nameError, "Ім'я має містити щонайменше 2 символи");
    valid = false;
  } else {
    clearError(name, nameError);
  }

  // email
  const email      = form.querySelector('#email');
  const emailError = document.getElementById('email-error');
  const emailRe    = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRe.test(email.value.trim())) {
    showError(email, emailError, 'Введіть коректну електронну адресу');
    valid = false;
  } else {
    clearError(email, emailError);
  }

  // повідомлення
  const message      = form.querySelector('#message');
  const messageError = document.getElementById('message-error');
  if (!message.value.trim()) {
    showError(message, messageError, 'Повідомлення не може бути порожнім');
    valid = false;
  } else {
    clearError(message, messageError);
  }

  // згода
  const agree      = form.querySelector('#agree');
  const agreeError = document.getElementById('agree-error');
  if (!agree.checked) {
    agreeError.textContent = 'Необхідно погодитись з правилами';
    agreeError.hidden = false;
    valid = false;
  } else {
    agreeError.hidden = true;
  }

  return valid;
}

function showError(input, errorEl, message) {
  input.classList.add('is-invalid');
  input.classList.remove('is-valid');
  if (errorEl) { errorEl.textContent = message; errorEl.hidden = false; }
}

function clearError(input, errorEl) {
  input.classList.remove('is-invalid');
  input.classList.add('is-valid');
  if (errorEl) errorEl.hidden = true;
}

// =============================================
// 10. Обробка submit через FormData
// =============================================
function initSubmitHandler() {
  const form        = document.getElementById('contact-form');
  const wrapper     = document.getElementById('form-wrapper');
  const successBlock = document.getElementById('success-block');
  const detailsList = document.getElementById('success-details');
  const backBtn     = document.getElementById('success-back');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault(); // не відправляємо реально

    if (!validateForm(form)) return;

    // збираємо дані через FormData
    const fd   = new FormData(form);
    const data = Object.fromEntries(fd.entries());

    // показуємо блок підтвердження
    const labels = {
      name:       "Ім'я",
      email:      'Email',
      phone:      'Телефон',
      topic:      'Тема',
      contactWay: 'Спосіб зв\'язку',
      message:    'Повідомлення',
    };

    if (detailsList) {
      detailsList.innerHTML = Object.entries(labels)
        .filter(([key]) => data[key])
        .map(([key, label]) => `<li><strong>${label}:</strong> ${escapeHtml(data[key])}</li>`)
        .join('');
    }

    wrapper?.setAttribute('hidden', '');
    if (successBlock) successBlock.hidden = false;

    // очищаємо чернетку після успішної відправки
    clearDraftStorage();
  });

  // кнопка "Надіслати ще одне" — повертає форму
  backBtn?.addEventListener('click', () => {
    form.reset();
    if (wrapper) wrapper.removeAttribute('hidden');
    if (successBlock) successBlock.hidden = true;
    // скидаємо стани валідації
    form.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
      el.classList.remove('is-valid', 'is-invalid');
    });
    form.querySelectorAll('.field-error').forEach(el => { el.hidden = true; });
    updateCharCounter();
  });
}

// =============================================
// Б5. Модальне підтвердження очищення чернетки
// =============================================
function initClearDraft() {
  const clearBtn  = document.getElementById('clear-draft-btn');
  const modal     = document.getElementById('confirm-modal');
  const yesBtn    = document.getElementById('confirm-clear-yes');
  const noBtn     = document.getElementById('confirm-clear-no');
  const form      = document.getElementById('contact-form');
  if (!clearBtn || !modal) return;

  clearBtn.addEventListener('click', () => {
    modal.hidden = false;
    yesBtn?.focus();
  });

  yesBtn?.addEventListener('click', () => {
    form?.reset();
    clearDraftStorage();
    modal.hidden = true;
    updateCharCounter();
    // скидаємо CSS-стани валідації
    form?.querySelectorAll('.is-valid, .is-invalid').forEach(el => {
      el.classList.remove('is-valid', 'is-invalid');
    });
    form?.querySelectorAll('.field-error').forEach(el => { el.hidden = true; });
  });

  noBtn?.addEventListener('click', () => { modal.hidden = true; });

  modal.addEventListener('click', e => {
    if (e.target === modal) modal.hidden = true;
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !modal.hidden) modal.hidden = true;
  });
}

// утиліта — екранує HTML щоб уникнути XSS у success-блоці
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

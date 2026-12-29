document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('custom-form');
  const output = document.getElementById('form-output');
  const badge = document.getElementById('form-status-badge');
  const callbackSection = document.getElementById('callback-section');

  if (!form) return;

  const setError = (name, message) => {
    const input = form.elements[name];
    const errorEl = form.querySelector(`.error-msg[data-for="${name}"]`);
    if (input) {
      input.classList.toggle('is-invalid', Boolean(message));
    }
    if (errorEl) {
      errorEl.textContent = message;
    }
  };

  const validateForm = () => {
    let isValid = true;

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const ageRaw = form.elements.age.value.trim();
    const age = Number(ageRaw);
    const agree = form.elements.agree.checked;

    if (name.length < 2) {
      setError('name', 'Введите имя не короче 2 символов.');
      isValid = false;
    } else {
      setError('name', '');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('email', 'Введите корректный email.');
      isValid = false;
    } else {
      setError('email', '');
    }

    if (!ageRaw || Number.isNaN(age) || age < 14 || age > 120) {
      setError('age', 'Укажите число от 14 до 120.');
      isValid = false;
    } else {
      setError('age', '');
    }

    if (!agree) {
      setError('agree', 'Необходимо подтвердить согласие.');
      isValid = false;
    } else {
      setError('agree', '');
    }

    return { isValid, values: { name, email, age, agree } };
  };


  const applyDynamicStyles = (isSuccess) => {
  
    if (badge) {
      badge.textContent = isSuccess ? 'Данные проверены' : 'Ошибка валидации';
      badge.style.backgroundColor = isSuccess ? '#1e8e3e' : '#d93025';
      badge.style.color = '#ffffff';
      badge.style.transform = isSuccess ? 'translateX(6px)' : 'translateX(0)';
    }

    if (callbackSection && isSuccess) {
      callbackSection.style.opacity = '0.75';
      callbackSection.style.borderLeft = '4px solid #1e8e3e';
    }
  };

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const { isValid, values } = validateForm();

    applyDynamicStyles(isValid);

    if (!isValid) {
      if (output) output.hidden = true;
      return;
    }

    if (output) {
      output.hidden = false;
      output.innerHTML = `
        <strong>Считанные данные:</strong>
        <ul>
          <li>Имя: ${escapeHtml(values.name)}</li>
          <li>Email: ${escapeHtml(values.email)}</li>
          <li>Возраст: ${values.age}</li>
          <li>Согласие: да</li>
        </ul>
      `;
    }
  });

  function escapeHtml(str) {
    return str
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }
});
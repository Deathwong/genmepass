const passwordDisplay = document.getElementById('passwordDisplay');
const regenerateBtn = document.getElementById('regenerateBtn');
const copyBtn = document.getElementById('copyBtn');
const lengthRange = document.getElementById('lengthRange');
const lengthValue = document.getElementById('lengthValue');
const uppercase = document.getElementById('uppercase');
const lowercase = document.getElementById('lowercase');
const numbers = document.getElementById('numbers');
const symbols = document.getElementById('symbols');
const strengthLabel = document.getElementById('strengthLabel');
const strengthFill = document.getElementById('strengthFill');

const controls = [uppercase, lowercase, numbers, symbols];

function getParams() {
  return new URLSearchParams({
    length: lengthRange.value,
    uppercase: String(uppercase.checked),
    lowercase: String(lowercase.checked),
    numbers: String(numbers.checked),
    symbols: String(symbols.checked)
  });
}

function estimateStrength(password) {
  let score = 0;

  if (password.length >= 12) score += 1;
  if (password.length >= 16) score += 1;
  if (/[A-Z]/.test(password)) score += 1;
  if (/[a-z]/.test(password)) score += 1;
  if (/[0-9]/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  if (score <= 2) {
    return { label: 'Faible', color: '#ef4444', width: '33%' };
  }

  if (score <= 4) {
    return { label: 'Moyen', color: '#f59e0b', width: '66%' };
  }

  return { label: 'Fort', color: '#16a34a', width: '100%' };
}

function applyStrength(password) {
  const strength = estimateStrength(password);
  strengthLabel.textContent = strength.label;
  strengthLabel.style.color = strength.color;
  strengthFill.style.backgroundColor = strength.color;
  strengthFill.style.width = strength.width;
}

async function refreshPassword() {
  try {
    const response = await fetch(`/generate?${getParams().toString()}`);
    const data = await response.json();
    passwordDisplay.textContent = data.password;
    applyStrength(data.password);
  } catch (error) {
    passwordDisplay.textContent = 'Erreur de generation';
    strengthLabel.textContent = 'N/A';
    strengthFill.style.width = '0%';
  }
}

lengthRange.addEventListener('input', () => {
  lengthValue.textContent = lengthRange.value;
  refreshPassword();
});

controls.forEach((control) => {
  control.addEventListener('change', refreshPassword);
});

regenerateBtn.addEventListener('click', refreshPassword);

copyBtn.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(passwordDisplay.textContent || '');
    const previousLabel = copyBtn.textContent;
    copyBtn.textContent = 'Copie';

    setTimeout(() => {
      copyBtn.textContent = previousLabel;
    }, 1200);
  } catch (error) {
    copyBtn.textContent = 'Echec copie';
    setTimeout(() => {
      copyBtn.textContent = 'Copier le mot de passe';
    }, 1200);
  }
});

lengthValue.textContent = lengthRange.value;
refreshPassword();

const express = require('express');
const crypto = require('crypto');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

const UPPERCASE = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const LOWERCASE = 'abcdefghijklmnopqrstuvwxyz';
const NUMBERS = '0123456789';
const SYMBOLS = '!@#$%^&*()_+[]{}|;:,.<>?-=';

app.use(express.static(path.join(__dirname, 'public')));

function parseBoolean(value) {
  return value === 'true';
}

function clampLength(length) {
  if (Number.isNaN(length)) return 12;
  return Math.min(64, Math.max(8, length));
}

function generatePassword(length, opts) {
  const selectedSets = [];

  if (opts.uppercase) selectedSets.push(UPPERCASE);
  if (opts.lowercase) selectedSets.push(LOWERCASE);
  if (opts.numbers) selectedSets.push(NUMBERS);
  if (opts.symbols) selectedSets.push(SYMBOLS);

  if (selectedSets.length === 0) {
    selectedSets.push(LOWERCASE);
  }

  const requiredChars = selectedSets.map((set) => {
    const index = crypto.randomInt(0, set.length);
    return set[index];
  });

  const allChars = selectedSets.join('');
  const remainingLength = Math.max(0, length - requiredChars.length);
  const randomChars = [];

  for (let i = 0; i < remainingLength; i += 1) {
    const index = crypto.randomInt(0, allChars.length);
    randomChars.push(allChars[index]);
  }

  const result = [...requiredChars, ...randomChars];

  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = crypto.randomInt(0, i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }

  return result.join('');
}

app.get('/generate', (req, res) => {
  const length = clampLength(Number.parseInt(req.query.length, 10));

  const options = {
    uppercase: parseBoolean(req.query.uppercase),
    lowercase: parseBoolean(req.query.lowercase),
    numbers: parseBoolean(req.query.numbers),
    symbols: parseBoolean(req.query.symbols)
  };

  const password = generatePassword(length, options);
  res.json({ password });
});

app.listen(PORT, () => {
  console.log(`genmepass server listening on http://localhost:${PORT}`);
});

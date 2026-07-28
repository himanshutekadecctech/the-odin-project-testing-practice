const ALPHABET_LENGTH = 26;
const LOWER_A = 97;
const UPPER_A = 65;

// Helpers are not exported: only caesarCipher needs testing.
function isLetter(character) {
  return /[a-z]/i.test(character);
}

function shiftLetter(character, shift) {
  const isUpperCase = character === character.toUpperCase();
  const base = isUpperCase ? UPPER_A : LOWER_A;
  const offset = character.charCodeAt(0) - base;

  // Adding ALPHABET_LENGTH keeps the result positive for negative shifts
  const shifted =
    (((offset + shift) % ALPHABET_LENGTH) + ALPHABET_LENGTH) % ALPHABET_LENGTH;

  return String.fromCharCode(base + shifted);
}

export default function caesarCipher(string, shift) {
  return string
    .split("")
    .map((character) =>
      isLetter(character) ? shiftLetter(character, shift) : character
    )
    .join("");
}

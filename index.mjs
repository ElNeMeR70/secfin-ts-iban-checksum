export function isValidIban(iban) {
  const s = String(iban).replace(/\s+/g, '').toUpperCase();
  if (!/^[A-Z]{2}\d{2}[A-Z0-9]{10,30}$/.test(s)) return false;
  const num = Array.from(s.slice(4) + s.slice(0, 4)).map(c => c >= 'A' && c <= 'Z' ? String(c.charCodeAt(0) - 55) : c).join('');
  return BigInt(num) % 97n === 1n;
}

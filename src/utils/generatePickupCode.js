const crypto = require('crypto');

const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

const generatePickupCode = () => {
    const bytes = crypto.randomBytes(6);
    let code = '';
    for (const byte of bytes) code += ALPHABET[byte % ALPHABET.length];
    return `MG-${code}`;
};

module.exports = generatePickupCode;
'use strict';

const banglaZero = '০'.charCodeAt(0);
const mobileNumberPattern = /^(?:0|\+?880|00880|\(\+880\))(1[0-9]{9})$/;

function normalizePhone(input) {
  if (typeof input !== 'string') {
    return null;
  }

  const compact = input
    .replace(/[০-৯]/g, (digit) => String(digit.charCodeAt(0) - banglaZero))
    .replace(/[\s-]/g, '');
  const match = mobileNumberPattern.exec(compact);

  if (!match) {
    return null;
  }

  return '+880' + match[1];
}

function isValidPhone(input) {
  return normalizePhone(input) !== null;
}

function formatPhone(input, { digits = 'english' } = {}) {
  const normalized = normalizePhone(input);

  if (normalized === null) {
    return null;
  }

  const localFormat = '0' + normalized.slice(4, 8) + '-' + normalized.slice(8);

  if (digits === 'bangla') {
    return localFormat.replace(/[0-9]/g, (digit) =>
      String.fromCharCode(banglaZero + Number(digit)),
    );
  }

  return localFormat;
}

function maskPhone(input) {
  const normalized = normalizePhone(input);

  if (normalized === null) {
    return null;
  }

  const localNumber = '0' + normalized.slice(4);

  return localNumber.slice(0, 3) + '****' + localNumber.slice(-4);
}

exports.normalizePhone = normalizePhone;
exports.isValidPhone = isValidPhone;
exports.formatPhone = formatPhone;
exports.maskPhone = maskPhone;

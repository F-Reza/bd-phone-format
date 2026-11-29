'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { normalizePhone, isValidPhone, maskPhone } = require('..');

const validInputs = [
  '01712345678',
  '01712-345678',
  '+880 1712 345678',
  '8801712345678',
  '০১৭১২-৩৪৫৬৭৮',
  '+৮৮০\u00a0১৭12-৩৪5678',
];

const invalidInputs = [
  '',
  'abc01712345678',
  '0171234567',
  '017123456789',
  '+88001712345678',
  '+9101712345678',
  '02712345678',
  '01712.345678',
  '01712345678 ext 2',
  '01712345678\u200b',
  1712345678,
  null,
  undefined,
  {},
];

test('normalizes local and international inputs with English or Bangla digits', () => {
  for (const input of validInputs) {
    assert.equal(normalizePhone(input), '+8801712345678');
    assert.equal(isValidPhone(input), true);
  }
});

test('masks both local and international inputs using the same local display', () => {
  for (const input of validInputs) {
    assert.equal(maskPhone(input), '017****5678');
  }
});

test('consistently rejects malformed and non-string inputs', () => {
  for (const input of invalidInputs) {
    assert.equal(normalizePhone(input), null);
    assert.equal(isValidPhone(input), false);
    assert.equal(maskPhone(input), null);
  }
});

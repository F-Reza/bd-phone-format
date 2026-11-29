'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { normalizePhone, isValidPhone, formatPhone, maskPhone } = require('..');

const validInputs = [
  '01712345678',
  '01712-345678',
  '+880 1712 345678',
  '8801712345678',
  '00880 1712 345678',
  '(+880) 1712-345678',
  '০১৭১২-৩৪৫৬৭৮',
  '+৮৮০\u00a0১৭12-৩৪5678',
  '(+৮৮০) ১৭১২-৩৪৫৬৭৮',
];

const invalidInputs = [
  '',
  'abc01712345678',
  '0171234567',
  '017123456789',
  '+88001712345678',
  '+9101712345678',
  '(+88) 01712345678',
  '(+880 1712-345678',
  '(+880) 01712-345678',
  '00880 01712-345678',
  '01712-(345678)',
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

test('formats accepted numbers for local display in English or Bangla digits', () => {
  for (const input of validInputs) {
    assert.equal(formatPhone(input), '01712-345678');
    assert.equal(formatPhone(input, { digits: 'english' }), '01712-345678');
    assert.equal(formatPhone(input, { digits: 'bangla' }), '০১৭১২-৩৪৫৬৭৮');
  }

  assert.equal(formatPhone('+8801910234567', { digits: 'bangla' }), '০১৯১০-২৩৪৫৬৭');
});

test('consistently rejects malformed and non-string inputs', () => {
  for (const input of invalidInputs) {
    assert.equal(normalizePhone(input), null);
    assert.equal(isValidPhone(input), false);
    assert.equal(formatPhone(input), null);
    assert.equal(formatPhone(input, { digits: 'bangla' }), null);
    assert.equal(maskPhone(input), null);
  }
});

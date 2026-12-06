import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import * as mod from '../index.mjs';

test('secfin-ts-iban-checksum', () => {
  assert.equal(mod.isValidIban('GB82WEST12345698765432'), true);
});

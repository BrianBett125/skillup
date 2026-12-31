import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const repoRoot = path.resolve(__dirname, '../..');

const read = (relPath) => readFileSync(path.join(repoRoot, relPath), 'utf8');

describe('frontend auth contract alignment', () => {
  it('api.js centralizes VITE_API_URL and token keys', () => {
    const src = read('Frontend/frontend/src/api.js');
    assert.match(src, /VITE_API_URL/);
    assert.match(src, /export const API_BASE_URL/);
    assert.match(src, /export const TOKEN_STORAGE_KEY/);
  });

  it('Login.jsx sends role, reads X-Token, and uses API_BASE_URL', () => {
    const src = read('Frontend/frontend/src/components/Login/Login.jsx');
    assert.match(src, /role:\s*"learner"/);
    assert.match(src, /\$\{API_BASE_URL\}\/login/);
    assert.match(src, /\["X-Token"\]/);
    assert.doesNotMatch(src, /http:\/\/localhost:5000/);
    assert.doesNotMatch(src, /res\.data\.status\s*===\s*"Success"/);
  });

  it('Register.jsx sends backend-expected fields and handles learner/expert responses', () => {
    const src = read('Frontend/frontend/src/components/Register/Register.jsx');
    for (const field of [
      'firstName',
      'lastName',
      'email',
      'password',
      'password2',
      'role',
      'paymentMethod',
      'mpesaNumber',
      'bankName',
      'bankAccountNumber'
    ]) {
      assert.match(src, new RegExp(`\\b${field}\\b`), `expected field ${field}`);
    }
    assert.match(src, /\$\{API_BASE_URL\}\/register/);
    assert.match(src, /res\.data\?\.learnerId\s*\|\|\s*res\.data\?\.expertId/);
    assert.doesNotMatch(src, /http:\/\/localhost:5000/);
    assert.doesNotMatch(src, /first_name|second_name/);
    assert.doesNotMatch(src, /res\.data\.status\s*===\s*"Success"/);
  });
});

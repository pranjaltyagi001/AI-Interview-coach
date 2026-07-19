import { describe, expect, it } from 'vitest';
import { validateAuthForm } from './auth';

describe('validateAuthForm', () => {
  it('returns an error when email or password is missing', () => {
    expect(validateAuthForm({ mode: 'signin', email: '', password: '' })).toEqual({
      isValid: false,
      error: 'Please enter both email and password.'
    });
  });

  it('requires a name for sign up', () => {
    expect(validateAuthForm({ mode: 'signup', name: '', email: 'user@example.com', password: '123456' })).toEqual({
      isValid: false,
      error: 'Please enter your full name.'
    });
  });

  it('accepts valid credentials', () => {
    expect(validateAuthForm({ mode: 'signin', email: 'user@example.com', password: '123456' })).toEqual({
      isValid: true,
      error: ''
    });
  });
});

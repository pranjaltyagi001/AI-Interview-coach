import { readUserProfile, saveUserProfile } from './storage';

export function validateAuthForm({ mode, name = '', email = '', password = '' }) {
  if (!email.trim() || !password.trim()) {
    return { isValid: false, error: 'Please enter both email and password.' };
  }

  if (mode === 'signup' && !name.trim()) {
    return { isValid: false, error: 'Please enter your full name.' };
  }

  return { isValid: true, error: '' };
}

export function submitAuthForm({ mode, name, email, password }) {
  const validation = validateAuthForm({ mode, name, email, password });
  if (!validation.isValid) {
    return { success: false, message: validation.error };
  }

  const profile = {
    email,
    name: mode === 'signup' ? name : readUserProfile()?.name || '',
    passwordLength: password.length,
    lastLogin: new Date().toISOString(),
    authMode: mode
  };

  saveUserProfile(profile);

  return {
    success: true,
    message: mode === 'signup'
      ? `Welcome, ${name}! Your account is ready.`
      : `Welcome back, ${email}!`
  };
}

function getStorage() {
  if (typeof window === 'undefined') return null;
  return window.localStorage;
}

export function saveUserProfile(profile) {
  const storage = getStorage();
  if (!storage) return null;
  const existing = readUserProfile();
  const next = { ...(existing || {}), ...profile };
  storage.setItem('interview-coach-profile', JSON.stringify(next));
  return next;
}

export function readUserProfile() {
  const storage = getStorage();
  if (!storage) return null;
  const raw = storage.getItem('interview-coach-profile');
  return raw ? JSON.parse(raw) : null;
}

export function saveResumeAnalysis(result) {
  const storage = getStorage();
  if (!storage) return [];
  const history = readResumeHistory();
  const next = [{ ...result, createdAt: new Date().toISOString() }, ...history].slice(0, 8);
  storage.setItem('interview-coach-resume-history', JSON.stringify(next));
  return next;
}

export function readResumeHistory() {
  const storage = getStorage();
  if (!storage) return [];
  const raw = storage.getItem('interview-coach-resume-history');
  return raw ? JSON.parse(raw) : [];
}

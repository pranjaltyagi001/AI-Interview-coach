import { analyzeResume as analyzeViaBackend } from './backend';

export async function analyzeResume(text, filename = 'resume.txt', jobDescription = '') {
  return analyzeViaBackend(text, filename, jobDescription);
}

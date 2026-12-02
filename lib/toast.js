export function showToast(msg) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent('sa-toast', { detail: msg }));
}

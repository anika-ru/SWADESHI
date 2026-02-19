const lenis = new Lenis({
  duration: 3,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Simple toast utility exposed as global `toast(msg, durationMs)`
// Usage: toast(i18n.t('misc.added_to_cart_toast'))
function toast(msg, duration = 2000) {
  try {
    const t = document.createElement('div');
    t.textContent = msg;
    t.className = 'fixed bottom-20 right-6 bg-[var(--primary)] text-white px-4 py-2 rounded shadow z-50 transition-opacity duration-300';
    t.style.opacity = '1';
    document.body.appendChild(t);
    // fade out a bit before removing
    setTimeout(() => { t.style.opacity = '0'; }, Math.max(0, duration - 300));
    setTimeout(() => { t.remove(); }, duration);
  } catch (e) { console.warn('toast failed', e); }
}

// Expose globally
window.toast = toast;
// ─── Local Bootstrap (Sign-In Gate Unlocked) ──────────────────────
// Sign-in has been removed so the app opens directly to the Dashboard
// using local browser storage until Cloudflare D1 / Firebase auth is added.

function initAuth() {
  if (typeof emailjs !== 'undefined' && typeof EMAILJS_PUBLIC_KEY !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_PUBLIC_KEY });
  }

  const overlay     = document.getElementById('authModal');
  const sidebarUser = document.getElementById('sidebarUser');
  if (overlay) {
    overlay.classList.remove('active');
    overlay.style.display = 'none';
  }
  if (sidebarUser) sidebarUser.style.display = 'none';

  if (!window._nurseBooted) {
    window._nurseBooted = true;
    init();
  }
}

function toggleAuthMode() {}
function handleLogout() {}
async function saveTeamState() {}
async function loadTeamState() {}

document.addEventListener('DOMContentLoaded', initAuth);

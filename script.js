const form = document.getElementById('lookupForm');
const usernameInput = document.getElementById('username');
const result = document.getElementById('result');
const errorBox = document.getElementById('error');
const profileUrlText = document.getElementById('profileUrl');
const openProfile = document.getElementById('openProfile');
const copyBtn = document.getElementById('copyBtn');

function showError(message) {
  errorBox.textContent = message;
  errorBox.classList.remove('hidden');
  result.classList.add('hidden');
}

form.addEventListener('submit', (event) => {
  event.preventDefault();
  errorBox.classList.add('hidden');
  result.classList.add('hidden');

  // Accept either a username or an @username, but not a full URL.
  let username = usernameInput.value.trim().replace(/^@/, '');

  if (!username) {
    showError('Please enter a TikTok username.');
    usernameInput.focus();
    return;
  }

  if (username.includes('/') || username.includes(' ') || username.includes('?') ||
      !/^[A-Za-z0-9._]{2,24}$/.test(username)) {
    showError('Enter a valid username (2–24 characters: letters, numbers, dots or underscores). Do not paste a full URL.');
    usernameInput.focus();
    return;
  }

  const profileUrl = `https://www.tiktok.com/@${encodeURIComponent(username)}`;
  profileUrlText.textContent = profileUrl;
  openProfile.href = profileUrl;
  document.getElementById('resultMessage').textContent =
    `Profile address prepared for @${username}. Public profile visibility depends on the account’s settings.`;
  result.classList.remove('hidden');
  result.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

copyBtn.addEventListener('click', async () => {
  const value = profileUrlText.textContent;
  try {
    await navigator.clipboard.writeText(value);
    copyBtn.textContent = 'Copied!';
    setTimeout(() => { copyBtn.textContent = 'Copy'; }, 1600);
  } catch {
    // Fallback for browsers that block Clipboard API on non-secure origins.
    const range = document.createRange();
    range.selectNodeContents(profileUrlText);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyBtn.textContent = 'Select & copy';
  }
});

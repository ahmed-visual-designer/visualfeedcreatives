document.getElementById('openAppBtn').addEventListener('click', () => {
  // Use production URL when deployed, or localhost for local dev
  const WEB_APP_URL = 'https://visualfeedcreatives.vercel.app/dashboard'; 
  chrome.tabs.create({ url: WEB_APP_URL });
});

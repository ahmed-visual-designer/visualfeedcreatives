const WEB_APP_URL = 'https://visualfeedcreatives.vercel.app'; // Change to production URL when deployed

let hoveredImage = null;
let buttonTimeout = null;

// Create the save button
const saveBtn = document.createElement('button');
saveBtn.className = 'visualfeed-save-btn';
saveBtn.textContent = '✦ Save to Moodboard';
document.body.appendChild(saveBtn);

// Create the iframe container (initially hidden)
const iframeContainer = document.createElement('div');
iframeContainer.className = 'visualfeed-iframe-container';
iframeContainer.style.display = 'none';

const header = document.createElement('div');
header.className = 'visualfeed-iframe-header';
header.innerHTML = `
  <span>Save to Moodboard</span>
  <button class="visualfeed-iframe-close" title="Close">✕</button>
`;
const closeBtn = header.querySelector('.visualfeed-iframe-close');
closeBtn.addEventListener('click', () => {
  iframeContainer.style.display = 'none';
  const iframe = iframeContainer.querySelector('iframe');
  if (iframe) iframe.src = '';
});

const iframeWrapper = document.createElement('div');
iframeWrapper.style.flex = '1';
iframeWrapper.style.position = 'relative';

iframeContainer.appendChild(header);
iframeContainer.appendChild(iframeWrapper);
document.body.appendChild(iframeContainer);

// Handle image hover
document.addEventListener('mouseover', (e) => {
  if (e.target.tagName && e.target.tagName.toLowerCase() === 'img') {
    // Basic filtering to avoid tiny icons
    const rect = e.target.getBoundingClientRect();
    if (rect.width < 150 || rect.height < 150) return;
    
    hoveredImage = e.target;
    
    // Position the button on the top-left of the image
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const scrollLeft = window.pageXOffset || document.documentElement.scrollLeft;
    
    saveBtn.style.top = (rect.top + scrollTop + 16) + 'px';
    saveBtn.style.left = (rect.left + scrollLeft + 16) + 'px';
    
    saveBtn.classList.add('visible');
    
    clearTimeout(buttonTimeout);
  }
});

// Hide button when leaving image or button
document.addEventListener('mouseout', (e) => {
  // If moving to the button itself, don't hide
  if (e.relatedTarget === saveBtn) return;
  // If leaving the button, hide
  if (e.target === saveBtn) {
    saveBtn.classList.remove('visible');
    hoveredImage = null;
    return;
  }
  
  if (e.target.tagName && e.target.tagName.toLowerCase() === 'img') {
    // Delay hiding to allow moving mouse to the button
    buttonTimeout = setTimeout(() => {
      saveBtn.classList.remove('visible');
      hoveredImage = null;
    }, 150);
  }
});

// Handle clicking the button
saveBtn.addEventListener('click', () => {
  if (!hoveredImage) return;
  
  const imageUrl = hoveredImage.src;
  const pageUrl = window.location.href;
  const pageTitle = document.title;
  
  // Show iframe
  iframeContainer.style.display = 'flex';
  
  // Create iframe
  const iframe = document.createElement('iframe');
  
  // Build URL with query params
  const params = new URLSearchParams({
    imageUrl: imageUrl,
    url: pageUrl,
    title: pageTitle
  });
  
  iframe.src = `${WEB_APP_URL}/extension/save?${params.toString()}`;
  
  iframeWrapper.innerHTML = '';
  iframeWrapper.appendChild(iframe);
  
  // Hide button
  saveBtn.classList.remove('visible');
});

// Listen for messages from iframe to close it
window.addEventListener('message', (event) => {
  if (event.origin !== WEB_APP_URL) return;
  
  if (event.data === 'visualfeed-close-iframe') {
    iframeContainer.style.display = 'none';
    iframeWrapper.innerHTML = '';
  }
});

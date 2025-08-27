const pages = [];
const totalPages = 21; 

for (let i = 1; i <= totalPages; i++) {
  pages.push(`assets/pages/page-${String(i).padStart(3,'0')}.jpg`);
}

let currentPage = 1;
const flipbook = document.getElementById('flipbook');

function renderPage() {
  flipbook.innerHTML = '';

  const img = document.createElement('img');
  img.src = pages[currentPage - 1];
  img.className = 'page';
  flipbook.appendChild(img);

  // Tap zones for navigation
  const leftZone = document.createElement('div');
  leftZone.className = 'tap-zone tap-left';
  leftZone.addEventListener('click', prevPage);
  flipbook.appendChild(leftZone);

  const rightZone = document.createElement('div');
  rightZone.className = 'tap-zone tap-right';
  rightZone.addEventListener('click', nextPage);
  flipbook.appendChild(rightZone);
}

function nextPage() {
  if (currentPage < pages.length) {
    currentPage++;
    renderPage();
  }
}

function prevPage() {
  if (currentPage > 1) {
    currentPage--;
    renderPage();
  }
}

// Swipe detection
let touchStartX = 0;

flipbook.addEventListener('touchstart', e => {
  touchStartX = e.changedTouches[0].screenX;
});

flipbook.addEventListener('touchend', e => {
  const diff = e.changedTouches[0].screenX - touchStartX;
  if (diff < -50) {
    nextPage();
  } else if (diff > 50) {
    prevPage();
  }
});

// Initial render
renderPage();

// Este arquivo contém a lógica da galeria.
// Os dados (imagens e prompts) vêm do arquivo data.js.

const PAGE_SIZE = 8;
let cursor = 0;
const grid = document.getElementById('grid');
const loader = document.getElementById('loader');
const endMsg = document.getElementById('endMsg');
const toast = document.getElementById('toast');

function copyIcon(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`;
}

function checkIcon(){
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
}

function showToast(msg){
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 1800);
}

async function copyPrompt(text){
  try {
    await navigator.clipboard.writeText(text);
  } catch (e) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
  }
}

/* ---------- Cards da grade ---------- */

function createCard(item){
  const card = document.createElement('div');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = item.image;
  img.alt = 'Imagem gerada por IA';
  img.loading = 'lazy';

  card.addEventListener('click', () => openLightbox(ITEMS.indexOf(item)));

  const overlay = document.createElement('div');
  overlay.className = 'overlay';

  const promptText = document.createElement('div');
  promptText.className = 'prompt-text';
  promptText.textContent = item.prompt;

  const btn = document.createElement('button');
  btn.className = 'copy-btn';
  btn.innerHTML = `${copyIcon()}<span>Copiar prompt</span>`;
  btn.addEventListener('click', async (e) => {
    e.stopPropagation();
    await copyPrompt(item.prompt);
    btn.innerHTML = `${checkIcon()}<span>Copiado</span>`;
    btn.classList.add('copied');
    showToast('Prompt copiado para a área de transferência');
    setTimeout(() => {
      btn.innerHTML = `${copyIcon()}<span>Copiar prompt</span>`;
      btn.classList.remove('copied');
    }, 1600);
  });

  overlay.appendChild(promptText);
  overlay.appendChild(btn);
  card.appendChild(img);
  card.appendChild(overlay);
  return card;
}

function loadMore(){
  if (cursor >= ITEMS.length){
    endMsg.classList.add('active');
    loader.classList.remove('active');
    return;
  }
  loader.classList.add('active');

  // simula um pequeno delay de carregamento
  setTimeout(() => {
    const next = ITEMS.slice(cursor, cursor + PAGE_SIZE);
    next.forEach(item => grid.appendChild(createCard(item)));
    cursor += PAGE_SIZE;
    loader.classList.remove('active');
    if (cursor >= ITEMS.length){
      endMsg.classList.add('active');
    }
  }, 300);
}

const sentinel = document.getElementById('sentinel');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting){
      loadMore();
    }
  });
}, { rootMargin: '400px' });

observer.observe(sentinel);
loadMore();

/* ---------- Lightbox ---------- */

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');
const lightboxCounter = document.getElementById('lightboxCounter');
const lightboxCopyBtn = document.getElementById('lightboxCopyBtn');

let currentIndex = 0;

function renderLightbox(){
  const item = ITEMS[currentIndex];
  lightboxImg.src = item.image;
  lightboxCounter.textContent = `${currentIndex + 1} / ${ITEMS.length}`;
  lightboxPrev.disabled = currentIndex === 0;
  lightboxNext.disabled = currentIndex === ITEMS.length - 1;
}

function openLightbox(index){
  currentIndex = index;
  renderLightbox();
  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox(){
  lightbox.classList.remove('active');
  document.body.style.overflow = '';
  setTimeout(() => { lightboxImg.src = ''; }, 250);
}

function showPrev(){
  if (currentIndex > 0){
    currentIndex -= 1;
    renderLightbox();
  }
}

function showNext(){
  if (currentIndex < ITEMS.length - 1){
    currentIndex += 1;
    renderLightbox();
  }
}

lightboxClose.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', showPrev);
lightboxNext.addEventListener('click', showNext);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});

lightboxCopyBtn.addEventListener('click', async () => {
  const item = ITEMS[currentIndex];
  await copyPrompt(item.prompt);
  lightboxCopyBtn.innerHTML = `${checkIcon()}<span>Copiado</span>`;
  lightboxCopyBtn.classList.add('copied');
  showToast('Prompt copiado para a área de transferência');
  setTimeout(() => {
    lightboxCopyBtn.innerHTML = `${copyIcon()}<span>Copiar prompt</span>`;
    lightboxCopyBtn.classList.remove('copied');
  }, 1600);
});

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') showPrev();
  if (e.key === 'ArrowRight') showNext();
});

/* suporte a swipe no mobile */
let touchStartX = 0;
lightboxImg.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].clientX;
}, { passive: true });

lightboxImg.addEventListener('touchend', (e) => {
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 50){
    if (dx < 0) showNext();
    else showPrev();
  }
}, { passive: true });
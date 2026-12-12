import { projects, companyProjects, stories, journey, skills, certifications } from './data.js';

const projectGrid = document.querySelector('#project-grid');
const dialog = document.querySelector('#case-dialog');
const dialogBody = document.querySelector('#dialog-body');
const lightbox = document.querySelector('#image-lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const galleryStore = new Map();
const allProjects = [...projects, ...companyProjects];
const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const externalLink = (label, url, ariaLabel = label) => `<a href="${escapeHTML(url)}" aria-label="${escapeHTML(ariaLabel)}" target="_blank" rel="noopener noreferrer">${escapeHTML(label)} <span aria-hidden="true">↗</span></a>`;
const projectActions = project => `<div class="project-card-actions">${project.live ? `<a class="project-link project-link-live" href="${escapeHTML(project.live)}" aria-label="${project.id === 'vice-reborn' ? 'Play' : 'Visit'} ${escapeHTML(project.title)} ${project.id === 'vice-reborn' ? 'live game' : 'live website'}" target="_blank" rel="noopener noreferrer">${project.id === 'vice-reborn' ? 'Play Game' : 'Live Website'} <span aria-hidden="true">↗</span></a>` : ''}${project.repo ? `<a class="project-link" href="${escapeHTML(project.repo)}" aria-label="View ${escapeHTML(project.title)} GitHub repository" target="_blank" rel="noopener noreferrer">GitHub <span aria-hidden="true">↗</span></a>` : ''}</div>`;
const storeGallery = (id, images) => galleryStore.set(id, images);

function ragGraphic(className = 'rag-card') {
  return `<span class="${className}" aria-label="RAG flow: question, retrieval and grounded answer"><span class="rag-label">RETRIEVAL-AUGMENTED GENERATION</span><span class="rag-nodes"><span>Question</span><i aria-hidden="true">→</i><span>FAISS<br /><small>retrieve context</small></span><i aria-hidden="true">→</i><span>Gemini<br /><small>grounded answer</small></span></span><span class="rag-baseline"></span></span>`;
}

function renderProjects(filter = 'all') {
  const presentationOrder = { 'vice-reborn': 0, devpilot: 1, 'bright-sparks': 2, krishna: 3 };
  const visible = projects.filter(project => filter === 'all' || project.categories.includes(filter))
    .sort((first, second) => (presentationOrder[first.id] ?? 99) - (presentationOrder[second.id] ?? 99));
  projectGrid.innerHTML = visible.map((project, index) => project.id === 'vice-reborn' ? `
    <article class="project-card project-game reveal" data-id="${escapeHTML(project.id)}">
      <button class="project-open game-feature-open" aria-label="Open ${escapeHTML(project.title)} case study">
        <span class="game-feature-image"><img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.alt)}" loading="lazy" decoding="async" /><span class="project-status">${escapeHTML(project.status)}</span><span class="game-image-caption">SUNFALL BAY <i>·</i> ORIGINAL 3D BROWSER GAME</span></span>
        <span class="game-feature-copy"><span class="project-meta"><span>${escapeHTML(project.categoryLabel)}</span><span>01 / 04</span></span><span class="project-title">${escapeHTML(project.title)}</span><span class="project-subtitle">${escapeHTML(project.subtitle)}</span><span class="game-feature-summary">${escapeHTML(project.summary)}</span><span class="tech-tags">${project.stack.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</span><span class="project-card-foot"><span>Explore the game and its systems</span><span aria-hidden="true">↗</span></span></span>
      </button>
      ${projectActions(project)}
      ${renderGallery(project.gallery.slice(1), `card-${project.id}`, 'game-shot-strip')}
    </article>` : `
    <article class="project-card reveal ${index === 0 ? 'project-featured' : ''}" data-id="${escapeHTML(project.id)}">
      <button class="project-open" aria-label="Open ${escapeHTML(project.title)} case study">
        <span class="project-image ${project.gallery.length ? '' : 'project-image-empty'}">
          ${project.gallery.length ? `<img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.alt)}" loading="lazy" decoding="async" />` : ragGraphic('project-rag-flow')}
          <span class="project-status">${escapeHTML(project.status)}</span><span class="project-arrow" aria-hidden="true">↗</span>
        </span>
        <span class="project-meta"><span>${escapeHTML(project.categoryLabel)}</span><span>0${visible.indexOf(project) + 1} / 04</span></span>
        <span class="project-title">${escapeHTML(project.title)}</span><span class="project-subtitle">${escapeHTML(project.subtitle)}</span>
        <span class="tech-tags">${project.stack.slice(0, 5).map(item => `<span>${escapeHTML(item)}</span>`).join('')}</span>
        <span class="project-card-foot"><span>Open case study</span><span aria-hidden="true">↗</span></span>
      </button>
      ${projectActions(project)}
    </article>`).join('');

  projectGrid.querySelectorAll('.project-open').forEach(button => button.addEventListener('click', () => openProject(button.closest('.project-card').dataset.id)));
  projectGrid.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => openLightbox(button.dataset.gallery, Number(button.dataset.index))));
  revealNew(projectGrid);
}

function renderExperienceProjects() {
  const mount = document.querySelector('#experience-projects');
  mount.innerHTML = `<span class="company-work-label">SELECTED COMPANY PROJECTS <span>·</span> CODEntix TECH LLP</span><div class="company-project-grid">${companyProjects.map(project => `
    <article class="company-project-card">
      <button class="company-project-open" type="button" data-id="${escapeHTML(project.id)}" aria-label="Open ${escapeHTML(project.title)} project details">
        <span class="company-project-image"><img src="${escapeHTML(project.image)}" alt="${escapeHTML(project.alt)}" loading="lazy" decoding="async" /><span class="company-project-status ${project.status === 'Completed' ? 'is-complete' : ''}">${escapeHTML(project.status)}</span></span>
        <span class="company-project-copy"><span class="mini-label">${escapeHTML(project.categoryLabel)}</span><strong>${escapeHTML(project.title)}</strong><span>${escapeHTML(project.subtitle)}</span><span class="company-project-action">View work and screenshots <i>↗</i></span></span>
      </button>
      ${projectActions(project)}
    </article>`).join('')}</div>`;
  mount.querySelectorAll('.company-project-open').forEach(button => button.addEventListener('click', () => openProject(button.dataset.id)));
  revealNew(mount);
}

function renderGallery(images, galleryId, className = 'dialog-gallery') {
  if (!images?.length) return '';
  storeGallery(galleryId, images);
  return `<div class="${className}" aria-label="Project screenshots">${images.map((photo, index) => `
    <button class="gallery-thumb" type="button" data-gallery="${escapeHTML(galleryId)}" data-index="${index}" aria-label="View image ${index + 1}: ${escapeHTML(photo.caption)}">
      <span class="gallery-thumb-image"><img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async" /></span>
      <span class="gallery-thumb-caption">${escapeHTML(photo.caption)} <i aria-hidden="true">↗</i></span>
    </button>`).join('')}</div>`;
}

function openProject(id) {
  const project = allProjects.find(item => item.id === id);
  if (!project) return;
  dialog.classList.toggle('game-case', Boolean(project.deepDive));
  const links = (project.links || []).filter(link => link.url !== project.live);
  if (project.live && !links.some(link => link.url === project.live)) links.unshift({ label: project.id === 'vice-reborn' ? 'Play live game' : 'Visit live website', url: project.live });
  const stack = project.stack.map(item => `<span>${escapeHTML(item)}</span>`).join('');
  const imageContent = project.gallery.length
    ? `<img class="dialog-image" src="${escapeHTML(project.image)}" alt="${escapeHTML(project.alt)}" />`
    : ragGraphic('dialog-rag-art');
  dialogBody.innerHTML = `
    <div class="dialog-kicker">${escapeHTML(project.categoryLabel)} <span>·</span> ${escapeHTML(project.status)}</div>
    <h2 id="dialog-title">${escapeHTML(project.title)}</h2><p class="dialog-subtitle">${escapeHTML(project.subtitle)}</p>
    ${imageContent}
    <p class="dialog-summary">${escapeHTML(project.summary)}</p>
    <div class="case-grid">${[['The problem', project.problem], ['The approach', project.solution], ['Implementation', project.implementation], ...(project.challenge ? [['Development challenges', project.challenge]] : []), ['Status & outcome', project.outcome], ...(project.limitations ? [['Scope and limitations', project.limitations]] : [])].map(([title, copy]) => `<section><h3>${escapeHTML(title)}</h3><p>${escapeHTML(copy)}</p></section>`).join('')}</div>
    ${project.featureGroups ? `<section class="game-capabilities"><div class="game-systems-heading"><span class="mini-label">AT A GLANCE</span><h3>What you can do in Sunfall Bay</h3></div><div class="game-capabilities-grid">${project.featureGroups.map(([title, copy], index) => `<article><span class="system-index">0${index + 1}</span><h4>${escapeHTML(title)}</h4><p>${escapeHTML(copy)}</p></article>`).join('')}</div></section>` : ''}
    ${project.deepDive ? `<section class="game-systems"><div class="game-systems-heading"><span class="mini-label">INSIDE THE SOURCE</span><h3>Eight connected systems</h3><p>Each breakdown maps to the checked project files.</p></div><div class="game-systems-grid">${project.deepDive.map(([title, files, copy], index) => `<article><span class="system-index">0${index + 1}</span><h4>${escapeHTML(title)}</h4><code>${escapeHTML(files)}</code><p>${escapeHTML(copy)}</p></article>`).join('')}</div></section>` : ''}
    ${project.requirements ? `<p class="game-requirements">${escapeHTML(project.requirements)}</p>` : ''}
    <div class="dialog-stack"><span class="mini-label">TECHNOLOGY</span><div class="tech-tags">${stack}</div></div>
    ${renderGallery(project.gallery, `case-${project.id}`)}
    <div class="dialog-links">${links.map(link => externalLink(link.label, link.url, `${link.label} for ${project.title}`)).join('')}</div>`;
  dialog.showModal();
  dialog.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => openLightbox(button.dataset.gallery, Number(button.dataset.index))));
}

function renderStories() {
  const mount = document.querySelector('#story-grid');
  mount.innerHTML = stories.map((story, index) => {
    const galleryId = `story-${story.id}`;
    storeGallery(galleryId, story.photos);
    const featured = story.photos[0];
    const storyGallery = story.story ? story.photos.slice(1).map((photo, photoIndex) => `
      <button class="gallery-thumb" type="button" data-gallery="${escapeHTML(galleryId)}" data-index="${photoIndex + 1}" aria-label="View image ${photoIndex + 2}: ${escapeHTML(photo.caption)}">
        <span class="gallery-thumb-image"><img src="${escapeHTML(photo.src)}" alt="${escapeHTML(photo.alt)}" loading="lazy" decoding="async" /></span><span class="gallery-thumb-caption">${escapeHTML(photo.caption)} <i aria-hidden="true">↗</i></span>
      </button>`).join('') : renderGallery(story.photos, galleryId, 'story-gallery');
    const eventStory = story.story ? `
      <button class="story-featured-photo" type="button" data-gallery="${escapeHTML(galleryId)}" data-index="0" aria-label="Open featured photograph: ${escapeHTML(featured.caption)}"><img src="${escapeHTML(featured.src)}" alt="${escapeHTML(featured.alt)}" loading="lazy" decoding="async" /><span class="finalist-stamp">FINALIST</span><span class="featured-photo-label">${escapeHTML(featured.caption)} <i>↗</i></span></button>
      <div class="story-editorial"><div class="story-editorial-copy"><span class="mini-label">THE EXPERIENCE</span><h4>Our first hackathon.<br />A place in the finals.</h4><p>${escapeHTML(story.story)}</p><div class="story-meta"><span>ORGANIZER</span><strong>${escapeHTML(story.organizer)}</strong></div><div class="story-meta"><span>SUPPORT</span><strong>${escapeHTML(story.supporter)}</strong></div><div class="story-partner-links">${story.partnerLinks.map(link => externalLink(link.label, link.url)).join('')}</div></div><div class="story-editorial-aside"><div class="story-gallery">${storyGallery}</div><div class="story-lessons"><span class="mini-label">WHAT I TOOK FROM IT</span><ul>${story.lessons.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul></div><p class="ecosystem-note"><strong>Ecosystem context</strong> · Coinbase’s broader developer ecosystem includes x402, a payment protocol. This is ecosystem context only; our project is not represented as an x402 implementation. <a href="https://www.coinbase.com/developer-platform/discover/launches/x402" target="_blank" rel="noreferrer">About x402 ↗</a></p></div></div>` : storyGallery;
    return `
    <article class="story-card story-${index + 1} reveal">
      <div class="story-copy"><span class="story-number">0${index + 1} <i>/</i> 02</span><span class="story-role">${escapeHTML(story.role)}</span>
        <h3>${escapeHTML(story.title)}</h3><p class="story-place">${escapeHTML(story.place)}</p><p class="story-description">${escapeHTML(story.description)}</p>
        <div class="story-meta"><span>TEAM</span><strong>${escapeHTML(story.team)}</strong></div><div class="story-meta"><span>WHEN</span><strong>${escapeHTML(story.dateLabel)}</strong></div>
      </div>
      ${eventStory}
    </article>`;
  }).join('');
  mount.querySelectorAll('[data-gallery]').forEach(button => button.addEventListener('click', () => openLightbox(button.dataset.gallery, Number(button.dataset.index))));
  revealNew(mount);
}

function renderJourney() {
  document.querySelector('#journey-line').innerHTML = journey.map((item, index) => `
    <article class="journey-item reveal"><span class="journey-marker" aria-hidden="true"></span><time>${escapeHTML(item.date)}</time><div><h3>${escapeHTML(item.title)}</h3><p>${escapeHTML(item.detail)}</p></div><span class="journey-index">0${index + 1}</span></article>`).join('');
  revealNew(document.querySelector('#journey-line'));
}

function renderSkills() {
  const mount = document.querySelector('#skills-grid');
  mount.innerHTML = `<div class="skill-constellation" aria-label="Interactive technology constellation">${skills.map((group, index) => `
    <article class="skill-group reveal${index === 0 ? ' is-selected' : ''}" data-skill-group="${index}">
      <button class="skill-group-head" type="button" aria-expanded="${index === 0}" aria-controls="skill-list-${index}">
        <span class="skill-index">${group.icon}</span><span class="skill-heading-copy"><span class="mini-label">TECH NODE ${group.icon}</span><strong>${escapeHTML(group.title)}</strong></span><span class="skill-toggle" aria-hidden="true">${index === 0 ? '−' : '+'}</span>
      </button>
      <div class="skill-group-content" id="skill-list-${index}"${index === 0 ? '' : ' hidden'}><p class="skill-description">${escapeHTML(group.description)}</p><div class="skill-pills">${group.items.map(item => `<span>${escapeHTML(item)}</span>`).join('')}</div></div>
    </article>`).join('')}</div><div class="skill-constellation-note"><span class="constellation-pulse"></span><span>SELECT A NODE TO EXPLORE ITS TOOLSET</span></div>`;
  mount.querySelectorAll('.skill-group-head').forEach(button => {
    const group = button.closest('.skill-group');
    button.addEventListener('click', () => {
      const wasSelected = group.classList.contains('is-selected');
      mount.querySelectorAll('.skill-group').forEach(item => {
        item.classList.remove('is-selected');
        item.querySelector('.skill-group-head').setAttribute('aria-expanded', 'false');
        item.querySelector('.skill-group-content').hidden = true;
        item.querySelector('.skill-toggle').textContent = '+';
      });
      if (!wasSelected) {
        group.classList.add('is-selected'); button.setAttribute('aria-expanded', 'true');
        group.querySelector('.skill-group-content').hidden = false;
        group.querySelector('.skill-toggle').textContent = '−';
      }
    });
    button.addEventListener('pointerenter', () => group.classList.add('is-hovered'));
    button.addEventListener('pointerleave', () => group.classList.remove('is-hovered'));
    button.addEventListener('focus', () => group.classList.add('is-hovered'));
    button.addEventListener('blur', () => group.classList.remove('is-hovered'));
  });
  revealNew(mount);
}

function renderCertifications() {
  document.querySelector('#cert-list').innerHTML = certifications.map((cert, index) => {
    const asset = cert.image || cert.attachment;
    const assetLink = asset ? `<a class="cert-link" href="${escapeHTML(asset)}" ${cert.attachment ? 'download' : 'target="_blank" rel="noopener noreferrer"'} aria-label="${cert.attachment ? 'Download' : 'View'} ${escapeHTML(cert.name)} certificate">${cert.attachment ? 'PDF ↓' : 'View ↗'}</a>` : '';
    return `<article class="cert-row"><span class="cert-number">0${index + 1}</span><div><h3>${escapeHTML(cert.name)}</h3><span>${escapeHTML(cert.issuer)} · ${escapeHTML(cert.date)}</span></div>${assetLink}</article>`;
  }).join('');
}

function revealNew(scope = document) {
  const elements = scope.querySelectorAll('.reveal:not(.is-visible)');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    elements.forEach(element => element.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  elements.forEach(element => observer.observe(element));
}

let currentGallery = [];
let currentImageIndex = 0;
function updateLightbox() {
  const photo = currentGallery[currentImageIndex];
  if (!photo) return;
  lightboxImage.src = photo.src;
  lightboxImage.alt = photo.alt;
  document.querySelector('#lightbox-caption').textContent = photo.caption;
  document.querySelector('#lightbox-count').textContent = `${String(currentImageIndex + 1).padStart(2, '0')} / ${String(currentGallery.length).padStart(2, '0')}`;
  lightbox.classList.toggle('single-image', currentGallery.length < 2);
}
function openLightbox(galleryId, index) {
  currentGallery = galleryStore.get(galleryId) || [];
  if (!currentGallery.length) return;
  currentImageIndex = Math.max(0, Math.min(index, currentGallery.length - 1));
  updateLightbox();
  lightbox.showModal();
}
function stepLightbox(direction) {
  if (currentGallery.length < 2) return;
  currentImageIndex = (currentImageIndex + direction + currentGallery.length) % currentGallery.length;
  updateLightbox();
}

renderProjects(); renderExperienceProjects(); renderStories(); renderJourney(); renderSkills(); renderCertifications(); revealNew();

document.querySelectorAll('.filter-btn').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('.filter-btn').forEach(item => { item.classList.remove('is-active'); item.setAttribute('aria-pressed', 'false'); });
  button.classList.add('is-active'); button.setAttribute('aria-pressed', 'true'); renderProjects(button.dataset.filter);
}));

const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');
menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  document.body.classList.toggle('nav-open', open);
  nav.classList.toggle('is-open', open);
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('is-open'); document.body.classList.remove('nav-open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation');
}));

const themeToggle = document.querySelector('.theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  themeIcon.textContent = theme === 'dark' ? '☼' : '◐';
  document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#070910' : '#eff4fc';
}
let savedTheme;
try { savedTheme = localStorage.getItem('ry-theme'); } catch { savedTheme = null; }
applyTheme(savedTheme || 'dark');
themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next); try { localStorage.setItem('ry-theme', next); } catch {}
});

const observedSections = [...document.querySelectorAll('main section[id]')];
if ('IntersectionObserver' in window) {
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) document.querySelectorAll('.main-nav a[href^="#"]').forEach(link => link.classList.toggle('is-current', link.hash === `#${entry.target.id}`));
  }), { rootMargin: '-30% 0px -60% 0px' });
  observedSections.forEach(section => sectionObserver.observe(section));
}

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
document.querySelector('.lightbox-prev').addEventListener('click', () => stepLightbox(-1));
document.querySelector('.lightbox-next').addEventListener('click', () => stepLightbox(1));
lightbox.addEventListener('click', event => { if (event.target === lightbox) lightbox.close(); });
document.addEventListener('keydown', event => {
  if (lightbox.open && event.key === 'ArrowRight') stepLightbox(1);
  if (lightbox.open && event.key === 'ArrowLeft') stepLightbox(-1);
  if (event.key === 'Escape') {
    nav.classList.remove('is-open'); document.body.classList.remove('nav-open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Open navigation');
    if (lightbox.open) lightbox.close();
    else if (dialog.open) dialog.close();
  }
});

const progressBar = document.querySelector('.reading-progress span');
let progressFrame = 0;
window.addEventListener('scroll', () => {
  if (progressFrame) return;
  progressFrame = requestAnimationFrame(() => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.transform = `scaleX(${scrollable > 0 ? window.scrollY / scrollable : 0})`;
    progressFrame = 0;
  });
}, { passive: true });

const heroVisual = document.querySelector('.hero-visual');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = window.matchMedia('(pointer: fine)').matches;

function initDigitalWorld() {
  const canvas = document.querySelector('.hero-world-canvas');
  const gl = canvas?.getContext('webgl', { alpha: true, antialias: true, powerPreference: 'low-power' }) || canvas?.getContext('experimental-webgl');
  if (!canvas || !gl) { heroVisual.classList.add('webgl-fallback'); return; }
  const vertexSource = 'attribute vec2 position; varying vec2 vUv; void main(){ vUv=position*.5+.5; gl_Position=vec4(position,0.,1.); }';
  const fragmentSource = `
    precision highp float;
    varying vec2 vUv;
    uniform vec2 uResolution;
    uniform vec2 uPointer;
    uniform float uTime;
    uniform float uScroll;
    float sphere(vec3 p,float r){return length(p)-r;}
    float torus(vec3 p,vec2 t){return length(vec2(length(p.xz)-t.x,p.y))-t.y;}
    mat2 rotate2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    float scene(vec3 p){
      p.xz*=rotate2(uTime*.13+uPointer.x*.2+uScroll*.035);
      p.xy*=rotate2(sin(uTime*.1)*.06-uPointer.y*.15);
      float core=sphere(p,.57);
      vec3 r1=p; r1.xy*=rotate2(1.08+uPointer.y*.09);
      vec3 r2=p; r2.yz*=rotate2(1.13+uPointer.x*.08);
      vec3 r3=p; r3.xz*=rotate2(.78-uTime*.04);
      float rings=min(torus(r1,vec2(.83,.012)),min(torus(r2,vec2(.91,.009)),torus(r3,vec2(.72,.008))));
      return min(core,rings);
    }
    vec3 normalAt(vec3 p){vec2 e=vec2(.0015,0.);return normalize(vec3(scene(p+e.xyy)-scene(p-e.xyy),scene(p+e.yxy)-scene(p-e.yxy),scene(p+e.yyx)-scene(p-e.yyx)));}
    void main(){
      vec2 uv=(vUv-.5)*2.; uv.x*=uResolution.x/uResolution.y;
      vec3 ro=vec3(0.,0.,3.15); vec3 rd=normalize(vec3(uv,-1.75));
      float t=0.; float d=0.; bool hit=false; vec3 pos;
      for(int i=0;i<72;i++){pos=ro+rd*t;d=scene(pos);if(d<.0018){hit=true;break;}t+=d*.78;if(t>5.)break;}
      if(!hit){gl_FragColor=vec4(0.);return;}
      vec3 n=normalAt(pos); vec3 view=normalize(ro-pos);
      vec3 light1=normalize(vec3(-.7,.9,1.)); vec3 light2=normalize(vec3(.8,-.45,.65));
      float diff=max(dot(n,light1),0.)*.6+max(dot(n,light2),0.)*.22;
      float fresnel=pow(1.-max(dot(n,view),0.),3.2);
      float bands=.5+.5*sin(pos.y*5.+pos.x*3.+uTime*.3);
      vec3 chrome=mix(vec3(.28,.76,.93),vec3(.68,.47,1.),bands*.53+.2);
      vec3 color=chrome*(.19+diff)+vec3(.55,.86,1.)*pow(max(dot(reflect(-light1,n),view),0.),42.)*.95;
      color+=vec3(.28,.55,1.)*pow(max(dot(reflect(-light2,n),view),0.),24.)*.55;
      color+=mix(vec3(.12,.72,.94),vec3(.64,.3,.91),bands)*fresnel*.88;
      float alpha=clamp(.44+diff*.45+fresnel*.48,0.,.94);
      gl_FragColor=vec4(color,alpha);
    }`;
  const compile = (type, source) => {
    const shader = gl.createShader(type); gl.shaderSource(shader, source); gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) { gl.deleteShader(shader); return null; }
    return shader;
  };
  const vertex = compile(gl.VERTEX_SHADER, vertexSource), fragment = compile(gl.FRAGMENT_SHADER, fragmentSource);
  if (!vertex || !fragment) { heroVisual.classList.add('webgl-fallback'); return; }
  const program = gl.createProgram(); gl.attachShader(program, vertex); gl.attachShader(program, fragment); gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) { heroVisual.classList.add('webgl-fallback'); return; }
  gl.useProgram(program);
  const buffer = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buffer); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,1,-1,-1,1,1,1]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'position'); gl.enableVertexAttribArray(position); gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  const resolution = gl.getUniformLocation(program, 'uResolution'), pointer = gl.getUniformLocation(program, 'uPointer'), time = gl.getUniformLocation(program, 'uTime'), scroll = gl.getUniformLocation(program, 'uScroll');
  let width = 0, height = 0, pointerX = 0, pointerY = 0, scrollY = 0, frame = 0, lastDraw = 0, visible = true;
  const resize = () => {
    const bounds = canvas.getBoundingClientRect(), ratio = Math.min(window.devicePixelRatio || 1, 1.1);
    width = Math.max(1, Math.round(bounds.width * ratio)); height = Math.max(1, Math.round(bounds.height * ratio));
    canvas.width = width; canvas.height = height; gl.viewport(0, 0, width, height); gl.uniform2f(resolution, width, height);
  };
  const draw = now => {
    frame = 0;
    if (!visible || document.hidden) return;
    if (!reducedMotion && now - lastDraw < 40) { frame = requestAnimationFrame(draw); return; }
    lastDraw = now; gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniform2f(pointer, pointerX, pointerY); gl.uniform1f(time, reducedMotion ? 0 : now * .001); gl.uniform1f(scroll, reducedMotion ? 0 : scrollY);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (!reducedMotion) frame = requestAnimationFrame(draw);
  };
  heroVisual.classList.add('webgl-ready');
  const observer = 'IntersectionObserver' in window ? new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(draw);
  }, { threshold: .01 }) : null;
  observer?.observe(canvas);
  if (finePointer && !reducedMotion) heroVisual.addEventListener('pointermove', event => {
    const bounds = heroVisual.getBoundingClientRect(); pointerX = ((event.clientX - bounds.left) / bounds.width - .5) * 2; pointerY = ((event.clientY - bounds.top) / bounds.height - .5) * 2;
  }, { passive: true });
  window.addEventListener('scroll', () => { scrollY = Math.min(1, Math.max(0, window.scrollY / Math.max(1, heroVisual.offsetHeight))); }, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !frame) frame = requestAnimationFrame(draw); });
  canvas.addEventListener('webglcontextlost', () => heroVisual.classList.add('webgl-fallback'));
  resize(); frame = requestAnimationFrame(draw);
}
if (finePointer && !reducedMotion) {
  heroVisual.addEventListener('pointermove', event => {
    const bounds = heroVisual.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    heroVisual.style.setProperty('--parallax-x', `${x * 9}px`);
    heroVisual.style.setProperty('--parallax-y', `${y * 9}px`);
    heroVisual.style.setProperty('--sculpture-tilt-x', `${x * 7}deg`);
    heroVisual.style.setProperty('--sculpture-tilt-y', `${-y * 7}deg`);
  });
  heroVisual.addEventListener('pointerleave', () => {
    heroVisual.style.setProperty('--parallax-x', '0px');
    heroVisual.style.setProperty('--parallax-y', '0px');
    heroVisual.style.setProperty('--sculpture-tilt-x', '0deg');
    heroVisual.style.setProperty('--sculpture-tilt-y', '0deg');
  });
}

function initAmbientField() {
  const canvas = document.querySelector('.ambient-field');
  const context = canvas?.getContext('2d', { alpha: true });
  if (!canvas || !context || reducedMotion || !finePointer) return;
  let width = 0, height = 0, frame = 0, lastPaint = 0, visible = true;
  const particles = Array.from({ length: 32 }, () => ({ x: Math.random(), y: Math.random(), phase: Math.random() * Math.PI * 2, speed: .04 + Math.random() * .09, size: .45 + Math.random() * 1.3 }));
  const resize = () => {
    const bounds = canvas.getBoundingClientRect();
    const ratio = Math.min(window.devicePixelRatio || 1, 1.35);
    width = bounds.width; height = bounds.height;
    canvas.width = Math.round(width * ratio); canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
  };
  const paint = time => {
    frame = 0;
    if (!visible || document.hidden) return;
    if (time - lastPaint < 42) { frame = requestAnimationFrame(paint); return; }
    lastPaint = time;
    context.clearRect(0, 0, width, height);
    const points = particles.map(particle => {
      const drift = Math.sin(time * .00012 + particle.phase) * 9;
      const x = particle.x * width + drift;
      const y = ((particle.y * height - time * particle.speed * .12) % height + height) % height;
      const alpha = .2 + (Math.sin(time * .001 + particle.phase) + 1) * .22;
      context.beginPath(); context.arc(x, y, particle.size, 0, Math.PI * 2);
      context.fillStyle = `rgba(166,224,255,${alpha})`; context.fill();
      return { x, y };
    });
    for (let i = 0; i < points.length; i++) for (let j = i + 1; j < points.length; j++) {
      const dx = points[i].x - points[j].x, dy = points[i].y - points[j].y;
      const distance = Math.hypot(dx, dy);
      if (distance < 78) {
        context.beginPath(); context.moveTo(points[i].x, points[i].y); context.lineTo(points[j].x, points[j].y);
        context.strokeStyle = `rgba(116,175,255,${(1 - distance / 78) * .09})`; context.lineWidth = .6; context.stroke();
      }
    }
    frame = requestAnimationFrame(paint);
  };
  const observer = new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible && !frame) frame = requestAnimationFrame(paint);
  });
  observer.observe(canvas);
  resize(); window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => { if (!document.hidden && visible && !frame) frame = requestAnimationFrame(paint); });
  frame = requestAnimationFrame(paint);
}

function initPointerDetails() {
  if (!finePointer || reducedMotion) return;
  const cursor = document.createElement('span');
  cursor.className = 'cursor-orb'; cursor.setAttribute('aria-hidden', 'true'); document.body.append(cursor);
  let cursorFrame = 0, pointerX = -20, pointerY = -20;
  document.addEventListener('pointermove', event => {
    pointerX = event.clientX; pointerY = event.clientY;
    if (cursorFrame) return;
    cursorFrame = requestAnimationFrame(() => {
      cursor.style.left = `${pointerX}px`; cursor.style.top = `${pointerY}px`; cursorFrame = 0;
    });
  }, { passive: true });
  document.addEventListener('pointerover', event => {
    if (event.target.closest('a,button,[tabindex="0"]')) cursor.classList.add('is-active');
  });
  document.addEventListener('pointerout', event => {
    if (event.target.closest('a,button,[tabindex="0"]')) cursor.classList.remove('is-active');
  });
  document.querySelectorAll('.project-card,.skill-group').forEach(card => {
    card.addEventListener('pointermove', event => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      card.style.setProperty('--pointer-x', `${x * 100}%`); card.style.setProperty('--pointer-y', `${y * 100}%`);
      if (card.classList.contains('project-game')) return;
      const tiltX = (0.5 - y) * 4, tiltY = (x - 0.5) * 4;
      card.style.transform = `perspective(1100px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-2px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });
  document.querySelectorAll('.magnetic').forEach(button => {
    button.addEventListener('pointermove', event => {
      const bounds = button.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - .5;
      const y = (event.clientY - bounds.top) / bounds.height - .5;
      button.style.setProperty('--mag-x', `${x * 5}px`); button.style.setProperty('--mag-y', `${y * 4}px`);
    });
    button.addEventListener('pointerleave', () => { button.style.setProperty('--mag-x', '0px'); button.style.setProperty('--mag-y', '0px'); });
  });
}
initDigitalWorld(); initAmbientField(); initPointerDetails();

document.querySelector('#copy-email').addEventListener('click', async event => {
  const button = event.currentTarget;
  const email = button.dataset.email;
  try {
    await navigator.clipboard.writeText(email);
    button.textContent = 'Email copied';
    window.setTimeout(() => { button.textContent = 'Copy email'; }, 1800);
  } catch {
    button.textContent = 'Use the email link above';
    window.setTimeout(() => { button.textContent = 'Copy email'; }, 2400);
  }
});

const form = document.querySelector('#contact-form');
const formNote = document.querySelector('#form-note');
form.addEventListener('submit', event => {
  event.preventDefault();
  formNote.classList.remove('form-error');
  if (!form.reportValidity()) { formNote.textContent = 'Please check the fields above and add a valid email address.'; formNote.classList.add('form-error'); return; }
  const data = new FormData(form);
  const subject = encodeURIComponent(String(data.get('subject')).trim());
  const body = encodeURIComponent(`Hi Rishav,\n\n${String(data.get('message')).trim()}\n\nFrom: ${String(data.get('name')).trim()}\nReply to: ${String(data.get('email')).trim()}`);
  formNote.textContent = 'Opening your email app with the message filled in. You can review and send it there.';
  window.location.href = `mailto:rishavyadav87421@gmail.com?subject=${subject}&body=${body}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();

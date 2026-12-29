// =========================================================
// 0. PRELOADER WITH THREE.JS LOADING MANAGER & AGE GATE
// =========================================================
window.addEventListener('DOMContentLoaded', () => {
  const preloader = document.getElementById('preloader');
  const loaderStatus = document.getElementById('loaderStatus');
  const gateModal = document.getElementById('accessGateModal');

  const canvas = document.getElementById('vyperSlitherCanvas');
  const ctx = canvas ? canvas.getContext('2d') : null;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth > 768 ? 600 : 320;
    canvas.height = window.innerHeight > 768 ? 260 : 180;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  let animFrameId;
  let waveOffset = 0;

  function drawVyperSlither() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    waveOffset += 0.04;
    const centerY = canvas.height / 2;
    const segments = 24;
    const spacing = canvas.width / segments;

    for (let i = 0; i < segments; i++) {
      const x = i * spacing + (canvas.width * 0.1);
      const y = centerY + Math.sin(waveOffset + i * 0.3) * 35 + Math.cos(waveOffset * 0.5 + i * 0.15) * 15;
      const heightFactor = 45 + Math.sin(i * 0.4) * 15;

      ctx.fillStyle = "#8c7a5b";
      for (let sy = -heightFactor; sy < heightFactor; sy += 6) {
        ctx.fillRect(x, y + sy, 4, 3);
      }
    }

    animFrameId = requestAnimationFrame(drawVyperSlither);
  }
  drawVyperSlither();

  window.vyperLoadManager = new THREE.LoadingManager();
  let isLoadedTriggered = false;

  function proceedAfterLoad() {
    if (isLoadedTriggered) return;
    isLoadedTriggered = true;
    clearInterval(fallbackTimer);
    cancelAnimationFrame(animFrameId);
    if (loaderStatus) loaderStatus.textContent = `LOADING THE WEBSITE [100%]`;

    setTimeout(() => {
      if (preloader) preloader.classList.add('fade-out');
      if (gateModal) {
        gateModal.classList.add('active', 'opened');
      }
    }, 500);
  }

  window.vyperLoadManager.onProgress = function (url, itemsLoaded, itemsTotal) {
    const progress = Math.round((itemsLoaded / itemsTotal) * 100);
    if (loaderStatus && !isLoadedTriggered) {
      loaderStatus.textContent = `LOADING THE WEBSITE [${progress}%]`;
    }
  };

  window.vyperLoadManager.onLoad = function () {
    proceedAfterLoad();
  };

  let currentProg = 0;
  const fallbackTimer = setInterval(() => {
    currentProg += 4;
    if (currentProg >= 100) {
      currentProg = 100;
      proceedAfterLoad();
    }
    if (loaderStatus && !isLoadedTriggered) {
      loaderStatus.textContent = `LOADING THE WEBSITE [${currentProg}%]`;
    }
  }, 90);

  initStarfield();

  document.querySelectorAll('.anim-reveal').forEach(el => {
    el.classList.add('is-visible');
  });
});

// =========================================================
// 1. STARFIELD & GOLD PARTICLES BACKGROUND ANIMATION
// =========================================================
function initStarfield() {
  const canvas = document.getElementById('starfieldCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const stars = [];
  const numStars = 420;

  for (let i = 0; i < numStars; i++) {
    stars.push({
      x: (Math.random() - 0.5) * width * 1.8,
      y: (Math.random() - 0.5) * height * 1.8,
      z: Math.random() * width,
      size: Math.random() * 2.0 + 0.4,
      color: Math.random() > 0.3 ? 'rgba(212, 175, 55, ' : 'rgba(255, 223, 128, '
    });
  }

  function renderStars() {
    ctx.fillStyle = '#09090b';
    ctx.fillRect(0, 0, width, height);

    const centerX = width / 2;
    const centerY = height / 2;

    stars.forEach(star => {
      star.z -= 0.35;
      if (star.z <= 0) star.z = width;

      const k = 280 / star.z;
      const px = star.x * k + centerX;
      const py = star.y * k + centerY;

      if (px >= 0 && px <= width && py >= 0 && py <= height) {
        const pSize = Math.max(0.2, (1 - star.z / width) * star.size * 2);
        const alpha = Math.min(1, (1 - star.z / width) * 0.85);
        ctx.fillStyle = star.color + alpha + ')';
        ctx.fillRect(px, py, pSize, pSize);
      }
    });

    requestAnimationFrame(renderStars);
  }
  renderStars();
}

// =========================================================
// 2. 15 FEATURED SERIES DATA
// =========================================================
const archiveItems = [
  { code: "VYPER-01", title: "GUARDED BY A QUEEN", sub: "ROYALTY // DARK FANTASY", img3d: "Photos/1.png", imgModal: "Photos/GUARDED BY A QUEEN.png", desc: "A powerful tale of loyalty, power, and protection deep within the dark queen's realm.", tgLink: "https://t.me/thisisvyper/122" },
  { code: "VYPER-02", title: "DEAR EX, CALL ME AUNTIE", sub: "ROMANCE // DRAMA", img3d: "Photos/2.png", imgModal: "Photos/DEAR EX, CALL ME AUNTIE.png", desc: "Intense emotional tension bridging the gap between past heartbreak and the present.", tgLink: "https://t.me/thisisvyper/329" },
  { code: "VYPER-03", title: "RIDE ME, MY MENTOR", sub: "EXCLUSIVE // TENSION", img3d: "Photos/3.png", imgModal: "Photos/RIDE ME, MY MENTOR.png", desc: "An exclusive series exploring power dynamics and deep emotional bonds.", tgLink: "https://t.me/thisisvyper/328" },
  { code: "VYPER-04", title: "I KISSED A VAMPIRE QUEEN", sub: "SUPERNATURAL // GOTHIC", img3d: "Photos/4.png", imgModal: "Photos/I KISSED A VAMPIRE QUEEN.png", desc: "Dark fantasy filled with mystery, danger, and forbidden passion among immortals.", tgLink: "https://t.me/thisisvyper/21" },
  { code: "VYPER-05", title: "ATHENA: MEDUSA LOVE ME ONCE MORE", sub: "MYTHOLOGY // GL", img3d: "Photos/5.png", imgModal: "Photos/ATHENA MEDUSA LOVE.png", desc: "Mythology reimagined with high-contrast visual aesthetics and moving romance.", tgLink: "https://t.me/thisisvyper/23" },
  { code: "VYPER-06", title: "CHAINED TOGETHER", sub: "THRILLER // PASSION", img3d: "Photos/6.png", imgModal: "Photos/CHAINED TOGETHER.png", desc: "Bound together by circumstance until an undeniable connection takes over.", tgLink: "https://t.me/thisisvyper/233" },
  { code: "VYPER-07", title: "SEAL OF SIN: THE ANGEL'S FORBIDDEN", sub: "ANGELS & DEMONS", img3d: "Photos/7.png", imgModal: "Photos/SEAL OF SIN.png", desc: "An angel and demon encounter leaving marks of intense devotion and transgression.", tgLink: "https://t.me/thisisvyper/262" },
  { code: "VYPER-08", title: "THE GODMOTHER'S DEADLY REVENGE", sub: "SYNDICATE // LUXURY", img3d: "Photos/8.png", imgModal: "Photos/GODMOTHER'S REVENGE.png", desc: "Unforgiving justice and absolute retribution within a luxury syndicate world.", tgLink: "https://t.me/thisisvyper/359" },
  { code: "VYPER-09", title: "MARKED BY THE ALPHA QUEEN I SWORE TO KILL", sub: "ABO // DOMINION", img3d: "Photos/9.png", imgModal: "Photos/MARKED BY THE ALPHA QUEEN.png", desc: "Exhibiting the absolute dominion of the Alpha Queen and predestined bonds.", tgLink: "https://t.me/thisisvyper/17" },
  { code: "VYPER-10", title: "SOLD TO THE ICY DRAGON QUEEN", sub: "FANTASY // REALM", img3d: "Photos/10.png", imgModal: "Photos/SOLD TO THE ICY DRAGON.png", desc: "A frozen realm ruled by ice, thawed only by unexpected destiny.", tgLink: "https://t.me/thisisvyper/201" },
  { code: "VYPER-11", title: "LACE ME UP, MY QUEEN", sub: "DARK LUXURY // GL", img3d: "Photos/11.png", imgModal: "Photos/LACE ME UP, MY QUEEN.png", desc: "A meticulously styled dark luxury narrative focusing on visual elegance.", tgLink: "https://t.me/thisisvyper/112" },
  { code: "VYPER-12", title: "REIGN ME IN, MY QUEEN", sub: "VERTICAL // SERIES", img3d: "Photos/12.png", imgModal: "Photos/REIGN ME IN, MY QUEEN.png", desc: "Short drama packed with heavy emotional resonance and commanding aura.", tgLink: "https://t.me/thisisvyper/104" },
  { code: "VYPER-13", title: "UNBLINDED: MY GIRLFRIEND AND I SLAY ALL", sub: "ACTION // THRILLER", img3d: "Photos/13.png", imgModal: "Photos/UNBLINDED MY GIRLFRIEND.png", desc: "Slaying the darkness together with unwavering loyalty and fierce action.", tgLink: "https://t.me/thisisvyper/52" },
  { code: "VYPER-14", title: "MY BLOOD ELF WIFE & OUR MOON BLOOD DAUGHTER", sub: "FANTASY // EPIC", img3d: "Photos/14.png", imgModal: "Photos/MY BLOOD ELF WIFE.png", desc: "An epic fantasy journey bridging two worlds and moonblood bloodlines.", tgLink: "https://t.me/thisisvyper" },
  { code: "VYPER-15", title: "THE EMPRESS'S SECRET ROSE", sub: "PALACE // INTRIGUE", img3d: "Photos/15.png", imgModal: "Photos/THE EMPRESS SECRET ROSE.png", desc: "Palace intrigue, hidden motives, and a delicate blooming romance.", tgLink: "https://t.me/thisisvyper/185" }
];

// =========================================================
// 3. THREE.JS 3D ARC STAGE (FEATURED SECTION)
// =========================================================
const container = document.getElementById('webgl-container');
const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(38, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 0.2, 13.5);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.0;
if (container) container.appendChild(renderer.domElement);

scene.add(new THREE.AmbientLight(0xffffff, 0.7));
const keyLight = new THREE.DirectionalLight(0xfff5e4, 1.1);
keyLight.position.set(-4, 6, 9);
scene.add(keyLight);
const rimLight = new THREE.DirectionalLight(0xd4af37, 0.6);
rimLight.position.set(6, -3, 6);
scene.add(rimLight);

const tapeGroup = new THREE.Group();
scene.add(tapeGroup);

const tapeMeshes = [];
const plasticMat = new THREE.MeshStandardMaterial({ color: 0x141417, roughness: 0.45, metalness: 0.25 });
const textureLoader = new THREE.TextureLoader(window.vyperLoadManager);

archiveItems.forEach((item, index) => {
  const coverTex = textureLoader.load(item.img3d);
  coverTex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  coverTex.colorSpace = THREE.SRGBColorSpace;

  const spineCanvas = document.createElement('canvas');
  spineCanvas.width = 128; spineCanvas.height = 768;
  const sCtx = spineCanvas.getContext('2d');
  sCtx.fillStyle = "#121215"; sCtx.fillRect(0, 0, 128, 768);
  sCtx.save();
  sCtx.translate(64, 384); sCtx.rotate(-Math.PI / 2);
  sCtx.fillStyle = "#d4af37"; sCtx.font = "bold 24px monospace"; sCtx.textAlign = "center";
  sCtx.fillText(`${item.code} // ${item.title}`, 0, 8);
  sCtx.restore();
  const spineTex = new THREE.CanvasTexture(spineCanvas);

  const materials = [
    new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.5, metalness: 0.15 }),
    new THREE.MeshStandardMaterial({ map: spineTex, roughness: 0.5, metalness: 0.15 }),
    plasticMat, plasticMat,
    new THREE.MeshStandardMaterial({ map: coverTex, roughness: 0.35, metalness: 0.05 }),
    plasticMat
  ];

  const mesh = new THREE.Mesh(new THREE.BoxGeometry(3.0, 4.24, 0.62), materials);
  mesh.userData = { index, item };
  tapeGroup.add(mesh);
  tapeMeshes.push(mesh);
});

let targetIndex = 0;
let currentIndex = 0;
let isDragging = false;
let dragStartX = 0;
let dragStartIndex = 0;
let dragDistance = 0;
let mouseX = 0, mouseY = 0;
let isHolding = false;
let autoPlaySpeed = 0.0035;
let autoDirection = 1;

window.addEventListener('mousemove', (e) => {
  mouseX = (e.clientX / window.innerWidth) * 2 - 1;
  mouseY = -(e.clientY / window.innerHeight) * 2 + 1;

  const cursor = document.getElementById('cursor');
  if (cursor) { cursor.style.left = `${e.clientX}px`; cursor.style.top = `${e.clientY}px`; }

  const coords = document.getElementById('hudCoords');
  if (coords) coords.textContent = `X:${String(e.clientX).padStart(3, '0')} Y:${String(Math.round(e.clientY + window.scrollY)).padStart(3, '0')}`;

  if (isDragging) {
    const deltaX = e.clientX - dragStartX;
    dragDistance = Math.abs(deltaX);
    targetIndex = dragStartIndex - deltaX * 0.0065;
    targetIndex = Math.max(0, Math.min(archiveItems.length - 1, targetIndex));
  }
});

if (container) {
  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    isHolding = true;
    dragStartX = e.clientX;
    dragStartIndex = targetIndex;
    dragDistance = 0;
  });
}

window.addEventListener('mouseup', (e) => {
  if (isDragging) {
    isDragging = false;
    isHolding = false;
    targetIndex = Math.round(targetIndex);
    if (dragDistance < 6) {
      mouseVec.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseVec.y = -(e.clientY / window.innerHeight) * 2 + 1;
      raycaster.setFromCamera(mouseVec, camera);
      const intersects = raycaster.intersectObjects(tapeMeshes);
      if (intersects.length > 0) {
        const hit = intersects[0].object;
        const idx = hit.userData.index;
        if (idx === Math.round(currentIndex)) {
          openTapeModal(hit.userData.item, idx);
        } else {
          targetIndex = idx;
        }
      }
    }
  }
});

const featuredSection = document.getElementById('featuredSection');

if (featuredSection) {
  featuredSection.addEventListener('wheel', (e) => {
    isHolding = true;
    setTimeout(() => { isHolding = false; }, 2000);

    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
      e.preventDefault();
      targetIndex += e.deltaX * 0.005;
      targetIndex = Math.max(0, Math.min(archiveItems.length - 1, targetIndex));
    }
  }, { passive: false });
}

document.getElementById('prevTapeBtn')?.addEventListener('click', () => {
  isHolding = true; setTimeout(() => { isHolding = false; }, 2000);
  targetIndex = Math.max(0, Math.round(targetIndex) - 1);
});

document.getElementById('nextTapeBtn')?.addEventListener('click', () => {
  isHolding = true; setTimeout(() => { isHolding = false; }, 2000);
  targetIndex = Math.min(archiveItems.length - 1, Math.round(targetIndex) + 1);
});

// =========================================================
// MODAL CONTROLLER & SCROLL LOCK
// =========================================================
const previewModal = document.getElementById('previewModal');
const modalPosterImg = document.getElementById('modalPosterImg');
let savedScrollY = 0;

function openTapeModal(item, index) {
  isHolding = true;
  savedScrollY = window.scrollY || window.pageYOffset || 0;

  document.getElementById('modalTag').textContent = `${item.code} // VOL. ${String(index + 1).padStart(2, '0')}`;
  document.getElementById('modalTitle').textContent = item.title;
  document.getElementById('modalGenre').textContent = item.sub;
  document.getElementById('modalDesc').textContent = item.desc;
  document.getElementById('modalTgBtn').href = item.tgLink;

  if (modalPosterImg) {
    modalPosterImg.src = item.imgModal;
  }

  previewModal.classList.add('active');
  document.documentElement.classList.add('modal-open');
  document.body.classList.add('modal-open');
}

function closeTapeModal() {
  previewModal.classList.remove('active');
  document.documentElement.classList.remove('modal-open');
  document.body.classList.remove('modal-open');
  isHolding = false;

  window.scrollTo({
    top: savedScrollY,
    behavior: 'instant'
  });
}

document.getElementById('closeModal')?.addEventListener('click', (e) => {
  e.preventDefault();
  closeTapeModal();
});

if (previewModal) {
  previewModal.addEventListener('click', (e) => {
    if (e.target === previewModal) {
      e.preventDefault();
      closeTapeModal();
    }
  });
  previewModal.addEventListener('touchend', (e) => {
    if (e.target === previewModal) {
      e.preventDefault();
      closeTapeModal();
    }
  }, { passive: false });
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' || e.keyCode === 27) {
    if (previewModal && previewModal.classList.contains('active')) {
      e.preventDefault();
      closeTapeModal();
    }
    document.querySelectorAll('.holiday-modal-backdrop.active').forEach(m => m.classList.remove('active'));
  }
});

const raycaster = new THREE.Raycaster();
const mouseVec = new THREE.Vector2();

let lastActiveIdx = -1;
function animate() {
  requestAnimationFrame(animate);

  if (!isHolding && previewModal && !previewModal.classList.contains('active')) {
    targetIndex += autoPlaySpeed * autoDirection;
    if (targetIndex >= archiveItems.length - 1) {
      targetIndex = archiveItems.length - 1;
      autoDirection = -1;
    } else if (targetIndex <= 0) {
      targetIndex = 0;
      autoDirection = 1;
    }
  }

  currentIndex += (targetIndex - currentIndex) * 0.05;

  const isMobileView = window.innerWidth <= 900;
  camera.position.x += (mouseX * 0.65 - camera.position.x) * 0.05;
  const baseCamY = isMobileView ? -0.55 : 0.2;
  camera.position.y += (baseCamY + mouseY * 0.35 - camera.position.y) * 0.05;
  camera.lookAt(0, isMobileView ? -0.45 : -0.15, 0);

  const arcRadius = isMobileView ? 12.5 : 11.5;
  const angleStep = isMobileView ? 0.52 : 0.36;

  tapeMeshes.forEach((mesh, i) => {
    const offset = i - currentIndex;
    const angle = offset * angleStep;
    mesh.position.x = Math.sin(angle) * arcRadius;
    mesh.position.z = (Math.cos(angle) - 1) * arcRadius * 0.85;
    mesh.position.y = -Math.pow(Math.abs(offset), 1.6) * 0.28 + (isMobileView ? 0.72 : 0.35);

    const scaleVal = isMobileView ? 0.95 : 1;
    mesh.scale.set(scaleVal, scaleVal, scaleVal);

    const baseRotationY = -angle * 1.15;
    const centerFactor = Math.max(0, 1 - Math.abs(offset));

    mesh.rotation.y = baseRotationY * (1 - centerFactor * 0.3) + (i === Math.round(currentIndex) ? mouseX * 0.14 : 0);
    mesh.rotation.x = i === Math.round(currentIndex) ? -mouseY * 0.08 : 0.04;
    mesh.rotation.z = -offset * 0.03;
  });

  const activeIdx = Math.max(0, Math.min(archiveItems.length - 1, Math.round(currentIndex)));
  if (activeIdx !== lastActiveIdx) {
    lastActiveIdx = activeIdx;
    const item = archiveItems[activeIdx];
    const codeEl = document.getElementById('activeTapeCode');
    const titleEl = document.getElementById('activeTapeTitle');
    const descEl = document.getElementById('activeTapeDesc');
    const genreEl = document.getElementById('activeTapeGenre');
    if (codeEl) codeEl.textContent = item.code;
    if (titleEl) titleEl.textContent = item.title;
    if (descEl) descEl.textContent = item.desc;
    if (genreEl) genreEl.textContent = item.sub;
  }

  renderer.render(scene, camera);
}
animate();

function updateCameraForViewport() {
  const isMobile = window.innerWidth <= 900;
  const viewHeight = featuredSection ? featuredSection.clientHeight : window.innerHeight;
  const viewWidth = featuredSection ? featuredSection.clientWidth : window.innerWidth;

  camera.aspect = viewWidth / Math.max(viewHeight, 1);
  camera.position.z = isMobile ? 15.2 : 13.5;
  camera.updateProjectionMatrix();
  renderer.setSize(viewWidth, viewHeight);
}

updateCameraForViewport();
window.addEventListener('resize', updateCameraForViewport);

// =========================================================
// 4. CINEMATIC EASING SECTION SCROLL & REVEAL TRANSITIONS
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const sections = Array.from(document.querySelectorAll(".scroll-section"));
  let currentIdx = 0;
  let isTransitioning = false;

  function smoothScrollToSection(index) {
    if (index < 0 || index >= sections.length) return;
    currentIdx = index;
    isTransitioning = true;

    const targetY = Math.max(
      0,
      sections[index].getBoundingClientRect().top + (window.scrollY || window.pageYOffset)
    );
    const startY = window.scrollY || window.pageYOffset;
    const distance = targetY - startY;
    const duration = 950;
    let startTime = null;

    function easeInOutCubic(t) {
      return t < 0.5
        ? 4 * t * t * t
        : 1 - Math.pow(-2 * t + 2, 3) / 2;
    }

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = easeInOutCubic(progress);

      window.scrollTo(0, startY + distance * eased);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setTimeout(() => {
          isTransitioning = false;
        }, 120);
      }
    }

    requestAnimationFrame(step);
  }

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const reveals = entry.target.querySelectorAll(".anim-reveal");
        if (entry.isIntersecting) {
          entry.target.classList.add("section-active");
          reveals.forEach((el, i) => {
            el.style.transitionDelay = `${i * 0.12}s`;
            el.classList.add("is-visible");
          });
          const idx = sections.indexOf(entry.target);
          if (idx !== -1 && !isTransitioning) {
            currentIdx = idx;
          }
        } else {
          entry.target.classList.remove("section-active");
          reveals.forEach((el) => {
            el.style.transitionDelay = "0s";
            el.classList.remove("is-visible");
          });
        }
      });
    },
    { threshold: 0.35 }
  );

  sections.forEach((sec) => sectionObserver.observe(sec));

  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const targetId = link.getAttribute("href");
      const targetEl = document.querySelector(targetId);
      const targetIdx = sections.indexOf(targetEl);
      if (targetIdx !== -1) {
        e.preventDefault();
        smoothScrollToSection(targetIdx);
      }
    });
  });

  window.addEventListener(
    "wheel",
    (e) => {
      const isAnyModalOpen =
        (previewModal && previewModal.classList.contains("active")) ||
        document.querySelector(".holiday-modal-backdrop.active");
      if (isAnyModalOpen) return;

      const gateModal = document.getElementById("accessGateModal");
      if (
        gateModal &&
        gateModal.classList.contains("active") &&
        !gateModal.classList.contains("fade-out")
      ) return;

      if (isTransitioning) {
        e.preventDefault();
        return;
      }

      if (Math.abs(e.deltaY) < 18) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const nextIdx = currentIdx + direction;

      if (nextIdx >= 0 && nextIdx < sections.length) {
        e.preventDefault();
        smoothScrollToSection(nextIdx);
      }
    },
    { passive: false }
  );

  let touchStartY = 0;
  let touchStartX = 0;

  window.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
        touchStartX = e.touches[0].clientX;
      }
    },
    { passive: true }
  );

  window.addEventListener(
    "touchend",
    (e) => {
      const isAnyModalOpen =
        (previewModal && previewModal.classList.contains("active")) ||
        document.querySelector(".holiday-modal-backdrop.active");
      if (isAnyModalOpen) return;

      const gateModal = document.getElementById("accessGateModal");
      if (
        gateModal &&
        gateModal.classList.contains("active") &&
        !gateModal.classList.contains("fade-out")
      ) return;

      if (isTransitioning || e.changedTouches.length === 0) return;

      const deltaY = touchStartY - e.changedTouches[0].clientY;
      const deltaX = touchStartX - e.changedTouches[0].clientX;

      if (Math.abs(deltaY) > 55 && Math.abs(deltaY) > Math.abs(deltaX) * 1.4) {
        const direction = deltaY > 0 ? 1 : -1;
        const nextIdx = currentIdx + direction;
        if (nextIdx >= 0 && nextIdx < sections.length) {
          smoothScrollToSection(nextIdx);
        }
      }
    },
    { passive: true }
  );
});

// =========================================================
// 5. CINEMATIC STARTUP AGE GATE & MOUSE PARALLAX CONTROLLER
// =========================================================
document.addEventListener("DOMContentLoaded", () => {
  const gateModal = document.getElementById("accessGateModal");
  const gateParallaxBg = document.getElementById("gateParallaxBg");
  const gateYesBtn = document.getElementById("gateYesBtn");
  const gateNoBtn = document.getElementById("gateNoBtn");
  const bodyEl = document.body;

  bodyEl.classList.add('modal-open');

  window.addEventListener('mousemove', (e) => {
    if (gateModal && gateModal.classList.contains('active') && !gateModal.classList.contains('fade-out')) {
      const x = (e.clientX / window.innerWidth - 0.5) * 25;
      const y = (e.clientY / window.innerHeight - 0.5) * 25;
      if (gateParallaxBg) {
        gateParallaxBg.style.transform = `translate(${x}px, ${y}px)`;
      }
    }
  });

  if (gateYesBtn) {
    gateYesBtn.addEventListener('click', () => {
      gateModal.classList.add('fade-out');
      bodyEl.classList.remove('modal-open');
      setTimeout(() => {
        gateModal.classList.remove('active', 'opened');
      }, 800);
    });
  }

  if (gateNoBtn) {
    gateNoBtn.addEventListener('click', () => {
      window.location.replace("about:blank");
    });
  }
});

// =========================================================
// LIVE WORLD CLOCK (MULTIPLE COUNTRIES / TIMEZONES)
// =========================================================
function updateClock() {
  const clockEl = document.getElementById('hudClock');
  if (!clockEl) return;

  const now = new Date();
  const worldTimes = [
    { name: 'PHT', zone: 'Asia/Manila' },
    { name: 'JST', zone: 'Asia/Tokyo' },
    { name: 'EST', zone: 'America/New_York' },
    { name: 'GMT', zone: 'Etc/GMT' }
  ];

  const currentIdx = Math.floor(now.getTime() / 2000) % worldTimes.length;
  const activeWorld = worldTimes[currentIdx];

  const activeTimeStr = new Intl.DateTimeFormat('en-GB', {
    timeZone: activeWorld.zone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false
  }).format(now);

  clockEl.textContent = `${activeTimeStr} ${activeWorld.name}`;
}

setInterval(updateClock, 1000);
updateClock();

// Touch Swipe Support for 3D Carousel
if (container) {
  container.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      isHolding = true;
      dragStartX = e.touches[0].clientX;
      dragStartIndex = targetIndex;
      dragDistance = 0;
    }
  }, { passive: true });

  container.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const touchX = e.touches[0].clientX;
    const deltaX = touchX - dragStartX;
    dragDistance = Math.abs(deltaX);
    targetIndex = dragStartIndex - deltaX * 0.0085;
    targetIndex = Math.max(0, Math.min(archiveItems.length - 1, targetIndex));
  }, { passive: true });

  container.addEventListener('touchend', (e) => {
    if (isDragging) {
      isDragging = false;
      isHolding = false;
      targetIndex = Math.round(targetIndex);

      if (dragDistance < 10 && e.changedTouches.length > 0) {
        const touch = e.changedTouches[0];
        mouseVec.x = (touch.clientX / window.innerWidth) * 2 - 1;
        mouseVec.y = -(touch.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouseVec, camera);
        const intersects = raycaster.intersectObjects(tapeMeshes);
        if (intersects.length > 0) {
          const hit = intersects[0].object;
          const idx = hit.userData.index;
          if (idx === Math.round(currentIndex)) {
            openTapeModal(hit.userData.item, idx);
          } else {
            targetIndex = idx;
          }
        }
      }
    }
  });
}

document.getElementById('inspectActiveBtn')?.addEventListener('click', () => {
  const activeIdx = Math.max(0, Math.min(archiveItems.length - 1, Math.round(currentIndex)));
  openTapeModal(archiveItems[activeIdx], activeIdx);
});

document.getElementById('mobileInspectBtn')?.addEventListener('click', () => {
  const activeIdx = Math.max(0, Math.min(archiveItems.length - 1, Math.round(currentIndex)));
  openTapeModal(archiveItems[activeIdx], activeIdx);
});

window.addEventListener('touchmove', (e) => {
  if (previewModal && previewModal.classList.contains('active')) {
    e.preventDefault();
  }
}, { passive: false });

window.addEventListener('wheel', (e) => {
  if (previewModal && previewModal.classList.contains('active')) {
    e.preventDefault();
  }
}, { passive: false });

// =========================================================
// 6. HOME 3D CHRISTMAS TREE, SLITHERING VYPER SNAKE & HOLIDAY MODALS
// =========================================================
window.addEventListener('DOMContentLoaded', () => {
  // Countdown to Jan 1, 2027
  const cdDays = document.getElementById('cd-days');
  const cdHours = document.getElementById('cd-hours');
  const cdMins = document.getElementById('cd-mins');
  const cdSecs = document.getElementById('cd-secs');

  function updateHolidayCountdown() {
    if (!cdDays) return;
    const diff = Math.max(0, new Date('January 1, 2027 00:00:00').getTime() - Date.now());
    cdDays.textContent = String(Math.floor(diff / 86400000)).padStart(2, '0');
    cdHours.textContent = String(Math.floor((diff / 3600000) % 24)).padStart(2, '0');
    cdMins.textContent = String(Math.floor((diff / 60000) % 60)).padStart(2, '0');
    cdSecs.textContent = String(Math.floor((diff / 1000) % 60)).padStart(2, '0');
  }
  updateHolidayCountdown();
  setInterval(updateHolidayCountdown, 1000);

  // 3D Matte Black & Gold Christmas Tree + Slithering Golden Vyper Snake
  const holidayContainer = document.getElementById('holiday-webgl-container');
  const shockwaves = [];
  let hSceneRef = null;

  if (holidayContainer && typeof THREE !== 'undefined') {
    const hScene = new THREE.Scene();
    hSceneRef = hScene;
    const hCamera = new THREE.PerspectiveCamera(45, holidayContainer.clientWidth / Math.max(holidayContainer.clientHeight, 1), 0.1, 100);

    const hRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    hRenderer.setSize(holidayContainer.clientWidth, holidayContainer.clientHeight);
    hRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    holidayContainer.appendChild(hRenderer.domElement);

    hScene.add(new THREE.AmbientLight(0xffffff, 0.55));
    const hGoldKey = new THREE.PointLight(0xf3e5ab, 2.4, 30);
    hGoldKey.position.set(5, 8, 6);
    hScene.add(hGoldKey);
    const hGoldRim = new THREE.PointLight(0xd4af37, 1.8, 30);
    hGoldRim.position.set(-6, 4, -5);
    hScene.add(hGoldRim);

    // 3D Christmas Tree (Centered & scaled to fit cleanly behind hero text)
    const treeGroup = new THREE.Group();
    treeGroup.position.set(0, -3.1, -1.5);
    hScene.add(treeGroup);

    function updateHolidayCamera() {
      const w = holidayContainer.clientWidth;
      const h = Math.max(holidayContainer.clientHeight, 1);
      const isMobile = w <= 900;
      hCamera.aspect = w / h;
      hCamera.position.set(0, isMobile ? 2.4 : 2.2, isMobile ? 18.5 : 14.5);
      hCamera.lookAt(0, isMobile ? 0.3 : 0.4, -1.5);
      treeGroup.scale.setScalar(isMobile ? 0.85 : 0.92);
      hCamera.updateProjectionMatrix();
      hRenderer.setSize(w, h);
    }
    updateHolidayCamera();
    const lightGoldMat = new THREE.MeshBasicMaterial({
      color: 0xf3e5ab,
      transparent: true,
      opacity: 0.92
    });

    const tiers = [
      { r: 2.35, h: 2.2, y: 1.4 },
      { r: 1.85, h: 2.0, y: 2.7 },
      { r: 1.35, h: 1.8, y: 3.9 },
      { r: 0.85, h: 1.5, y: 5.0 }
    ];
    tiers.forEach(t => {
      const coneGeo = new THREE.ConeGeometry(t.r, t.h, 8);
      const solidCone = new THREE.Mesh(coneGeo, obsidianMat);
      solidCone.position.y = t.y;
      treeGroup.add(solidCone);

      const wireCone = new THREE.Mesh(coneGeo, goldWireMat);
      wireCone.position.y = t.y;
      wireCone.scale.set(1.01, 1.01, 1.01);
      treeGroup.add(wireCone);
    });

    // Floating Star Topper
    const starGroup = new THREE.Group();
    starGroup.position.y = 6.2;
    starGroup.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.42, 0), lightGoldMat));
    const starHalo = new THREE.Mesh(
      new THREE.TorusGeometry(0.68, 0.025, 10, 48),
      new THREE.MeshBasicMaterial({ color: 0xd4af37, transparent: true, opacity: 0.8 })
    );
    starHalo.rotation.x = Math.PI / 2.6;
    starGroup.add(starHalo);
    treeGroup.add(starGroup);

    // 3D Slithering Golden Vyper Snake orbiting the Tree
    const viperMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      metalness: 0.9,
      roughness: 0.22,
      emissive: 0x3b2a04,
      emissiveIntensity: 0.45
    });
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xfff6d6 });

    const segCount = 24;
    const snakeSegs = [];
    for (let i = 0; i < segCount; i++) {
      const t = i / (segCount - 1);
      const r = i === 0 ? 0.26 : (0.23 * (1 - t * 0.72));
      const geo = i === 0
        ? new THREE.ConeGeometry(r * 1.15, 0.65, 8)
        : new THREE.SphereGeometry(r, 12, 10);
      if (i === 0) geo.rotateX(Math.PI / 2);

      const seg = new THREE.Mesh(geo, viperMat);
      if (i === 0) {
        const eyeGeo = new THREE.SphereGeometry(0.045, 8, 8);
        const lEye = new THREE.Mesh(eyeGeo, eyeMat);
        lEye.position.set(0.11, 0.09, 0.14);
        const rEye = new THREE.Mesh(eyeGeo, eyeMat);
        rEye.position.set(-0.11, 0.09, 0.14);
        seg.add(lEye, rEye);
      }
      hScene.add(seg);
      snakeSegs.push(seg);
    }

    const hClock = new THREE.Clock();
    function animateHolidayScene() {
      requestAnimationFrame(animateHolidayScene);
      const elapsed = hClock.getElapsedTime();

      treeGroup.rotation.y = elapsed * 0.12;
      starGroup.rotation.y = -elapsed * 0.6;
      starGroup.position.y = 6.2 + Math.sin(elapsed * 2.0) * 0.1;

      const orbitR = 3.25;
      for (let i = 0; i < snakeSegs.length; i++) {
        const phase = elapsed * 1.15 - i * 0.19;
        const r = orbitR + Math.sin(phase * 3.0) * 0.4;
        snakeSegs[i].position.set(
          Math.cos(phase) * r,
          Math.sin(phase * 2.0) * 0.18 - 2.6,
          Math.sin(phase) * r - 1.5
        );
        if (i === 0) {
          const nPhase = phase + 0.08;
          const nr = orbitR + Math.sin(nPhase * 3.0) * 0.4;
          snakeSegs[i].lookAt(
            Math.cos(nPhase) * nr,
            Math.sin(nPhase * 2.0) * 0.18 - 2.6,
            Math.sin(nPhase) * nr - 1.5
          );
        }
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        const posAttr = sw.points.geometry.attributes.position;
        for (let j = 0; j < sw.velocities.length; j++) {
          posAttr.array[j * 3] += sw.velocities[j].x;
          posAttr.array[j * 3 + 1] += sw.velocities[j].y;
          posAttr.array[j * 3 + 2] += sw.velocities[j].z;
    window.addEventListener('resize', updateHolidayCamera);
  }
        posAttr.needsUpdate = true;
        sw.life -= 0.015;
        sw.points.material.opacity = Math.max(0, sw.life);
        if (sw.life <= 0) {
          hScene.remove(sw.points);
          sw.points.geometry.dispose();
          sw.points.material.dispose();
          shockwaves.splice(i, 1);
        }
      }

      hRenderer.render(hScene, hCamera);
    }
    animateHolidayScene();

    window.addEventListener('resize', () => {
      const w = holidayContainer.clientWidth;
      const h = Math.max(holidayContainer.clientHeight, 1);
      hCamera.aspect = w / h;
      hCamera.updateProjectionMatrix();
      hRenderer.setSize(w, h);
    });
  }

  function triggerHolidaySparks() {
    if (!hSceneRef) return;
    const count = 160;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const velocities = [];
    const cGold = new THREE.Color(0xd4af37);
    const cLight = new THREE.Color(0xf3e5ab);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = 0;
      positions[i * 3 + 1] = 1.2;
      positions[i * 3 + 2] = -1.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos((Math.random() * 2) - 1);
      const speed = 0.08 + Math.random() * 0.2;
      velocities.push({
        x: Math.sin(phi) * Math.cos(theta) * speed,
        y: Math.cos(phi) * speed,
        z: Math.sin(phi) * Math.sin(theta) * speed
      });
      const c = Math.random() < 0.5 ? cLight : cGold;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    const mat = new THREE.PointsMaterial({
      size: 0.16,
      vertexColors: true,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const points = new THREE.Points(geo, mat);
    hSceneRef.add(points);
    shockwaves.push({ points, velocities, life: 1.0 });
  }

  // Modals
  const toasts = [
    'Happy Late Christmas and a golden 2027 to every Vyper member! Stay fierce and keep thriving.',
    'Cheers from Owner Vyper (@thisisvyperx), Admins Starzy (@Starzywolf) and Kairo (@Just_ST4R)! Here’s to more GL drops in 2027.',
    'System status: 2027 Protocol Primed. May your new year be filled with wins, peace, and great stories!'
  ];

  document.getElementById('btn-highlights')?.addEventListener('click', () => {
    document.getElementById('modal-highlights')?.classList.add('active');
  });
  document.getElementById('btn-ignite')?.addEventListener('click', () => {
    triggerHolidaySparks();
    const msgEl = document.getElementById('toast-message');
    if (msgEl) msgEl.textContent = toasts[Math.floor(Math.random() * toasts.length)];
    document.getElementById('modal-toast')?.classList.add('active');
  });
  document.getElementById('btn-game')?.addEventListener('click', () => {
    document.getElementById('modal-game')?.classList.add('active');
    const grid = document.getElementById('memory-grid');
    if (grid && grid.children.length === 0) initVyperMatchGame();
  });

  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.getElementById(btn.getAttribute('data-close'))?.classList.remove('active');
    });
  });

  // Golden Match Mini-Game
  const symbols = ['🐍', '🎄', '✨', '👑', '🥂', '🎆'];
  let flipped = [], pairs = 0, moves = 0, locked = false;

  function initVyperMatchGame() {
    const grid = document.getElementById('memory-grid');
    if (!grid) return;
    grid.innerHTML = '';
    flipped = []; pairs = 0; moves = 0; locked = false;
    document.getElementById('game-moves').textContent = '0';
    document.getElementById('game-pairs').textContent = '0/6';
    document.getElementById('game-win-banner').style.display = 'none';

    [...symbols, ...symbols].sort(() => Math.random() - 0.5).forEach((sym) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'hg-card';
      card.textContent = 'V';
      card.dataset.sym = sym;
      card.addEventListener('click', () => {
        if (locked || card.classList.contains('flipped') || card.classList.contains('matched')) return;
        card.classList.add('flipped');
        card.textContent = sym;
        flipped.push(card);
        if (flipped.length === 2) {
          moves++;
          document.getElementById('game-moves').textContent = moves;
          locked = true;
          const [a, b] = flipped;
          if (a.dataset.sym === b.dataset.sym) {
            a.classList.add('matched');
            b.classList.add('matched');
            pairs++;
            document.getElementById('game-pairs').textContent = `${pairs}/6`;
            flipped = []; locked = false;
            if (pairs === 6) {
              document.getElementById('game-win-moves').textContent = moves;
              document.getElementById('game-win-banner').style.display = 'block';
              triggerHolidaySparks();
            }
          } else {
            setTimeout(() => {
              a.classList.remove('flipped'); a.textContent = 'V';
              b.classList.remove('flipped'); b.textContent = 'V';
              flipped = []; locked = false;
            }, 650);
          }
        }
      });
      grid.appendChild(card);
    });
  }
  document.getElementById('game-restart-btn')?.addEventListener('click', initVyperMatchGame);
});
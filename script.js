let handle, btn, text;
let isDragging = false;
let startX = 0;
let maxTrackWidth = 0;

let customLogoUrl = "";
let customBgUrl = "";

// Variables para el Carrusel Automático
let currentSlideIndex = 0;
const totalSlides = 3;
let carouselTimer = null;

// Inicializa las físicas del Slider de Login
function initSliderPhysics() {
    handle = document.getElementById('sliderHandle');
    btn = document.getElementById('sliderBtn');
    text = document.getElementById('sliderText');
    
    if (!handle || !btn) return;

    handle.addEventListener('mousedown', dragStart);
    handle.addEventListener('touchstart', dragStart, { passive: true });
    
    updateColors();
    updateText();
}

window.addEventListener('mousemove', dragMove);
window.addEventListener('touchmove', dragMove, { passive: false });
window.addEventListener('mouseup', dragEnd);
window.addEventListener('touchend', dragEnd);

function dragStart(e) {
    if (!btn || btn.classList.contains('completed')) return;
    isDragging = true;
    startX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
    maxTrackWidth = btn.offsetWidth - handle.offsetWidth - 8; 
}

function dragMove(e) {
    if (!isDragging) return;
    if (e.cancelable) e.preventDefault();

    const currentX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
    let deltaX = currentX - startX;

    if (deltaX < 0) deltaX = 0;
    if (deltaX > maxTrackWidth) deltaX = maxTrackWidth;

    if (handle) handle.style.left = (deltaX + 4) + 'px';
    if (text) text.style.opacity = 1 - (deltaX / maxTrackWidth);
    
    if (deltaX >= maxTrackWidth) {
        isDragging = false;
        triggerSliderComplete();
    }
}

function dragEnd() {
    if (!isDragging) return;
    isDragging = false;
    if (handle) {
        handle.style.transition = 'left 0.3s ease';
        handle.style.left = '4px';
    }
    if (text) {
        text.style.transition = 'opacity 0.3s ease';
        text.style.opacity = '1';
    }
    setTimeout(() => {
        if (handle) handle.style.transition = '';
        if (text) text.style.transition = '';
    }, 300);
}

// Lanza el cambio de pantalla del Login al Home
function triggerSliderComplete() {
    if (handle) handle.style.left = '4px'; 
    if (handle) handle.style.right = '4px';
    if (btn) btn.classList.add('completed');
    
    setTimeout(() => {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('homeContainer').style.display = 'flex';
        
        // Iniciar la reproducción automática del carrusel cuando se ve el Home
        startCarouselAutoPlay();
    }, 600);
}


// Controles del Panel Lateral
function updateStyle() {
    const style = document.getElementById('loginStyle').value;
    const container = document.getElementById('loginContainer');
    const bgToggleGroup = document.getElementById('bgToggleGroup');
    const bgImageGroup = document.getElementById('bgImageGroup');
    
    if (!container) return;
    container.className = 'login-container ' + style;
    
    if (style === 'modelo-2') {
        if (bgToggleGroup) bgToggleGroup.style.display = 'none';
        if (bgImageGroup) bgImageGroup.style.display = 'none';
        if (!customLogoUrl) {
            const wrapper = document.getElementById('logoWrapper');
            if (wrapper) wrapper.innerHTML = `<h1 id="logoText" style="color:var(--primary-color); font-size:28px; letter-spacing:1px;">${document.getElementById('appName').value}</h1>`;
        }
    } else {
        if (bgToggleGroup) bgToggleGroup.style.display = 'flex';
        if (bgImageGroup && document.getElementById('bgToggle').checked) {
            bgImageGroup.style.display = 'flex';
        }
        restoreModelo1Logo();
        toggleBgImage();
    }
}

function updateText() {
    const name = document.getElementById('appName').value;
    const logoText = document.getElementById('logoText');
    if (logoText) logoText.innerText = name;
}

function updateColors() {
    const primary = document.getElementById('primaryColor').value;
    const second = document.getElementById('bgAppColor').value;
    document.documentElement.style.setProperty('--primary-color', primary);
    document.documentElement.style.setProperty('--second-color', second);
}

function loadLogo(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            customLogoUrl = e.target.result;
            document.getElementById('logoWrapper').innerHTML = `<img src="${customLogoUrl}" class="logo-img" alt="Logo">`;
        }
        reader.readAsDataURL(file);
    }
}

function restoreModelo1Logo() {
    const wrapper = document.getElementById('logoWrapper');
    const name = document.getElementById('appName').value;
    if (customLogoUrl) {
        wrapper.innerHTML = `<img src="${customLogoUrl}" class="logo-img" alt="Logo">`;
    } else {
        wrapper.innerHTML = `<div id="logoText">${name}</div>`;
    }
}

function toggleBgImage() {
    const toggle = document.getElementById('bgToggle');
    const style = document.getElementById('loginStyle').value;
    const container = document.getElementById('loginContainer');
    if (style === 'modelo-1' && container) {
        document.getElementById('bgImageGroup').style.display = toggle.checked ? 'flex' : 'none';
        if (toggle.checked) {
            container.style.backgroundImage = customBgUrl ? `url('${customBgUrl}')` : `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=400&q=80')`;
        } else {
            container.style.backgroundImage = 'none';
        }
    }
}

function loadBgImage(event) {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            customBgUrl = e.target.result;
            document.getElementById('loginContainer').style.backgroundImage = `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('${customBgUrl}')`;
        }
        reader.readAsDataURL(file);
    }
}

function toggleAppSwitch() {
    document.getElementById('appBiometriaSwitch').classList.toggle('active');
}

function toggleDrawer() {
    document.getElementById('appDrawer').classList.toggle('open');
}

function toggleAccountDataWidget() {
    const isChecked = document.getElementById('accountDataToggle').checked;
    document.getElementById('accountDataBlock').style.display = isChecked ? 'block' : 'none';
}

function toggleCarouselWidget() {
    const isChecked = document.getElementById('carouselToggle').checked;
    document.getElementById('carouselImageGroup').style.display = isChecked ? 'flex' : 'none';
    document.getElementById('carouselWrapper').style.display = isChecked ? 'flex' : 'none';
}

// Carga dinámica de imágenes al Carrusel
function loadCarouselImages(event) {
    const files = event.target.files;
    const track = document.getElementById('carouselTrack');
    if (files.length > 0 && track) {
        track.innerHTML = '';
        Array.from(files).forEach(file => {
            const reader = new FileReader();
            reader.onload = function(e) {
                const slide = document.createElement('div');
                slide.className = 'promo-slide';
                slide.style.backgroundImage = `url('${e.target.result}')`;
                track.appendChild(slide);
            };
            reader.readAsDataURL(file);
        });
    }
}

// --- LÓGICA DE AUTO-PLAY DEL CARRUSEL ---
function startCarouselAutoPlay() {
    const track = document.getElementById('carouselTrack');
    if (!track) return;

    if (carouselTimer) clearInterval(carouselTimer);

    carouselTimer = setInterval(() => {
        currentSlideIndex = (currentSlideIndex + 1) % totalSlides;
        const slideWidth = 280 + 12; // Ancho + gap definido en el CSS
        track.scrollTo({
            left: currentSlideIndex * slideWidth,
            behavior: 'smooth'
        });
    }, 4000);
}

// Pausa el Auto-Play si el usuario toca el carrusel
document.getElementById('carouselTrack').addEventListener('touchstart', () => {
    if (carouselTimer) clearInterval(carouselTimer);
});

// Actualiza los "Dots" indicadores del Carrusel
document.getElementById('carouselTrack').addEventListener('scroll', () => {
    const track = document.getElementById('carouselTrack');
    const slideWidth = 280 + 12;
    const index = Math.round(track.scrollLeft / slideWidth);
    currentSlideIndex = index;
    
    document.querySelectorAll('#carouselIndicators .dot').forEach((dot, i) => {
        dot.classList.toggle('active', i === index);
    });
});

let isBalanceHidden = false;
function toggleBalanceVisibility() {
    const balanceAmount = document.getElementById('balanceAmount');
    const eyeIcon = document.getElementById('balanceEyeIcon');
    isBalanceHidden = !isBalanceHidden;
    if (isBalanceHidden) {
        balanceAmount.innerText = '••••••';
        eyeIcon.innerHTML = `<path d="M12 7c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5zm0 8.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5zM2 12C3.73 7.61 8 4.5 12 4.5s8.27 3.11 10 7.5c-1.73 4.39-6 7.5-11 7.5S3.73 16.39 2 12zM12 19c3.31 0 6-2.69 6-6s-2.69-6-6-6-6 2.69-6 6 2.69 6 6 6z"/>`;
    } else {
        balanceAmount.innerText = '$103.060,00';
        eyeIcon.innerHTML = `<path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z"/>`;
    }
}

function logoutApp() {
    toggleDrawer();
    if (carouselTimer) clearInterval(carouselTimer); // Pausa el carrusel en background
    
    setTimeout(() => {
        document.getElementById('homeContainer').style.display = 'none';
        document.getElementById('loginContainer').style.display = 'flex';
    }, 300);
}

// Inicializar app al cargar el DOM
document.addEventListener('DOMContentLoaded', initSliderPhysics);
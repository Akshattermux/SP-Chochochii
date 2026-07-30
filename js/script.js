/* ==========================================================================
   SG CHOCOCHII & PACKERS - LUXURY INTERACTIVE JAVASCRIPT
   Designed, Created & Developed by Akshat Sharma
   Features: 3D Tilt Cards • Canvas Particles • Glass Wizard • WhatsApp & Insta Integration
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initHeroParticles();
    initCategoryFilters();
    initCatalogTabs();
    initCustomizerWizard();
    initMobileMenu();
    initTiltEffect();
    initScrollObserver();
    initChatbotWidget();
    initProductModal();
});

/* --------------------------------------------------------------------------
   1. CUSTOM CURSOR & MAGNETIC EFFECT
   -------------------------------------------------------------------------- */
function initCustomCursor() {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
    let cursor = document.querySelector('.custom-cursor');
    let follower = document.querySelector('.custom-cursor-follower');

    if (!cursor) {
        cursor = document.createElement('div');
        cursor.className = 'custom-cursor';
        document.body.appendChild(cursor);
    }
    if (!follower) {
        follower = document.createElement('div');
        follower.className = 'custom-cursor-follower';
        document.body.appendChild(follower);
    }

    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        cursor.style.left = `${mouseX}px`;
        cursor.style.top = `${mouseY}px`;
    });

    function animateFollower() {
        followerX += (mouseX - followerX) * 0.14;
        followerY += (mouseY - followerY) * 0.14;
        follower.style.left = `${followerX}px`;
        follower.style.top = `${followerY}px`;
        requestAnimationFrame(animateFollower);
    }
    animateFollower();

    const interactiveEls = document.querySelectorAll('a, button, .glass-card, .apple-card, .wizard-option-card, .insta-item');
    interactiveEls.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.width = '36px';
            cursor.style.height = '36px';
            cursor.style.background = 'rgba(212, 175, 55, 0.65)';
            follower.style.width = '64px';
            follower.style.height = '64px';
        });
        el.addEventListener('mouseleave', () => {
            cursor.style.width = '20px';
            cursor.style.height = '20px';
            cursor.style.background = 'rgba(200, 161, 90, 0.4)';
            follower.style.width = '40px';
            follower.style.height = '40px';
        });
    });
}

/* --------------------------------------------------------------------------
   2. HERO SILK PARTICLES CANVAS
   -------------------------------------------------------------------------- */
function initHeroParticles() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const particles = [];
    const particleCount = 55;

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.radius = Math.random() * 3.5 + 1;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.speedY = -(Math.random() * 0.6 + 0.2);
            this.alpha = Math.random() * 0.7 + 0.2;
            this.goldHue = Math.random() > 0.4 ? '#C8A15A' : (Math.random() > 0.5 ? '#D4AF37' : '#F9F6F1');
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.y < -10 || this.x < -10 || this.x > width + 10) {
                this.reset();
                this.y = height + 10;
            }
        }

        draw() {
            ctx.save();
            ctx.globalAlpha = this.alpha;
            ctx.shadowBlur = 14;
            ctx.shadowColor = this.goldHue;
            ctx.fillStyle = this.goldHue;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
        }
    }

    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function render() {
        ctx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(render);
    }
    render();
}

/* --------------------------------------------------------------------------
   3. 3D GLASS TILT EFFECT
   -------------------------------------------------------------------------- */
function initTiltEffect() {
    const tiltCards = document.querySelectorAll('.glass-card, .apple-card');
    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 25;
            const rotateY = (centerX - x) / 25;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)`;
        });
    });
}

/* --------------------------------------------------------------------------
   4. CATEGORY FILTERS (FEATURED COLLECTION)
   -------------------------------------------------------------------------- */
function initCategoryFilters() {
    const tabs = document.querySelectorAll('.filter-tab');
    const cards = document.querySelectorAll('.apple-card');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const filter = tab.getAttribute('data-filter');

            cards.forEach(card => {
                const category = card.getAttribute('data-category');
                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'translateY(0)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });
}

/* --------------------------------------------------------------------------
   5. BESPOKE CUSTOMIZER WIZARD & WHATSAPP GENERATOR
   -------------------------------------------------------------------------- */
const OFFICIAL_WHATSAPP_NUMBER = "917017566166";
const OFFICIAL_INSTAGRAM_URL = "https://www.instagram.com/sg_chocochii_and_packers/?hl=en";

let currentStep = 1;
const wizardData = {
    occasion: 'Wedding Gift & Trousseau',
    budget: 'Deluxe (₹3,000 - ₹7,000)',
    products: ['Artisan Chocolates', 'Decorative Ring Platter', 'Gourmet Dry Fruits'],
    boxColor: 'Royal Ivory Gold Velvet',
    personalNote: ''
};

function initCustomizerWizard() {
    const openBtns = document.querySelectorAll('.open-customizer-btn');
    const modalBackdrop = document.getElementById('customizer-modal');
    const closeBtn = document.getElementById('modal-close-btn');
    const directWaBtns = document.querySelectorAll('.direct-wa-btn');

    openBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const preProduct = btn.getAttribute('data-product-name');
            if (preProduct) {
                wizardData.occasion = `Custom ${preProduct}`;
            }
            if (modalBackdrop) modalBackdrop.classList.add('active');
            renderWizardStep(currentStep);
        });
    });

    directWaBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const prodName = btn.getAttribute('data-product-name') || 'Signature Luxury Hamper';
            const price = btn.getAttribute('data-product-price') || '';
            const msg = `Hello SG Chocochii & Packers! ✨%0A%0AI would like to inquire & order:%0A🎁 *Item:* ${prodName}${price ? ` (${price})` : ''}%0A%0APlease share design options and dispatch details.`;
            window.open(`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${msg}`, '_blank');
        });
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modalBackdrop.classList.remove('active');
        });
    }

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', (e) => {
            if (e.target === modalBackdrop) {
                modalBackdrop.classList.remove('active');
            }
        });
    }
}

function renderWizardStep(step) {
    const container = document.getElementById('modal-step-content');
    const dotsContainer = document.getElementById('modal-step-dots');
    if (!container) return;

    dotsContainer.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        const dot = document.createElement('div');
        dot.className = `dot ${i === step ? 'active' : ''}`;
        dotsContainer.appendChild(dot);
    }

    let html = '';

    if (step === 1) {
        html = `
            <div style="text-align:center;">
                <span class="badge-pill">Step 1 of 5</span>
                <h3 style="font-family:var(--font-heading); font-size:1.8rem; color:var(--dark-brown); margin-bottom:8px;">Choose Gifting Category</h3>
                <p style="color:var(--dark-brown-80); font-size:0.95rem;">Select your primary occasion or product line</p>
                
                <div class="wizard-options-grid">
                    <div class="wizard-option-card ${wizardData.occasion.includes('Wedding') ? 'selected' : ''}" onclick="selectOption('occasion', 'Wedding Gifts & Trousseau')">
                        <div class="wizard-option-icon">🎁</div>
                        <div class="wizard-option-title">Wedding Trousseau</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.occasion.includes('Ring') ? 'selected' : ''}" onclick="selectOption('occasion', 'Ring Platter & Engagement Set')">
                        <div class="wizard-option-icon">💍</div>
                        <div class="wizard-option-title">Ring Platters</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.occasion.includes('Thals') ? 'selected' : ''}" onclick="selectOption('occasion', 'Decorative Thals & Trays')">
                        <div class="wizard-option-icon">⚜️</div>
                        <div class="wizard-option-title">Thals &amp; Trays</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.occasion.includes('Chocolates') ? 'selected' : ''}" onclick="selectOption('occasion', 'Belgian Chocolate Hampers')">
                        <div class="wizard-option-icon">🍫</div>
                        <div class="wizard-option-title">Belgian Chocolates</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.occasion.includes('Dry') ? 'selected' : ''}" onclick="selectOption('occasion', 'Gourmet Dry Fruit Hampers')">
                        <div class="wizard-option-icon">🌿</div>
                        <div class="wizard-option-title">Dry Fruit Trays</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.occasion.includes('Packaging') ? 'selected' : ''}" onclick="selectOption('occasion', 'Craft & Packaging Material')">
                        <div class="wizard-option-icon">🎀</div>
                        <div class="wizard-option-title">Packaging Material</div>
                    </div>
                </div>

                <button class="btn-gold-glow" onclick="nextWizardStep()">Continue to Budget &rarr;</button>
            </div>
        `;
    } else if (step === 2) {
        html = `
            <div style="text-align:center;">
                <span class="badge-pill">Step 2 of 5</span>
                <h3 style="font-family:var(--font-heading); font-size:1.8rem; color:var(--dark-brown); margin-bottom:8px;">Select Budget Tier</h3>
                <p style="color:var(--dark-brown-80); font-size:0.95rem;">Tailored luxury options for every grand scale</p>
                
                <div class="wizard-options-grid">
                    <div class="wizard-option-card ${wizardData.budget.includes('Classic') ? 'selected' : ''}" onclick="selectOption('budget', 'Classic Tier (₹1,500 - ₹3,000)')">
                        <div class="wizard-option-icon">🏷️</div>
                        <div class="wizard-option-title">Classic Tier</div>
                        <div style="font-size:0.8rem; color:var(--primary-gold-dark); margin-top:4px;">₹1,500 - ₹3,000</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.budget.includes('Deluxe') ? 'selected' : ''}" onclick="selectOption('budget', 'Deluxe Tier (₹3,000 - ₹7,000)')">
                        <div class="wizard-option-icon">✨</div>
                        <div class="wizard-option-title">Deluxe Tier</div>
                        <div style="font-size:0.8rem; color:var(--primary-gold-dark); margin-top:4px;">₹3,000 - ₹7,000</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.budget.includes('Opulent') ? 'selected' : ''}" onclick="selectOption('budget', 'Opulent Grand (₹7,000+)')">
                        <div class="wizard-option-icon">👑</div>
                        <div class="wizard-option-title">Opulent Grand</div>
                        <div style="font-size:0.8rem; color:var(--primary-gold-dark); margin-top:4px;">₹7,000+</div>
                    </div>
                </div>

                <div style="display:flex; justify-content:center; gap:16px;">
                    <button class="btn-glass-secondary" onclick="prevWizardStep()">&larr; Back</button>
                    <button class="btn-gold-glow" onclick="nextWizardStep()">Continue to Items &rarr;</button>
                </div>
            </div>
        `;
    } else if (step === 3) {
        html = `
            <div style="text-align:center;">
                <span class="badge-pill">Step 3 of 5</span>
                <h3 style="font-family:var(--font-heading); font-size:1.8rem; color:var(--dark-brown); margin-bottom:8px;">Choose Items & Components</h3>
                <p style="color:var(--dark-brown-80); font-size:0.95rem;">Select items to include in your gift setup</p>
                
                <div class="wizard-options-grid">
                    <div class="wizard-option-card ${wizardData.products.includes('Artisan Chocolates') ? 'selected' : ''}" onclick="toggleProduct('Artisan Chocolates')">
                        <div class="wizard-option-icon">🍫</div>
                        <div class="wizard-option-title">Belgian Chocolates</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.products.includes('Gourmet Dry Fruits') ? 'selected' : ''}" onclick="toggleProduct('Gourmet Dry Fruits')">
                        <div class="wizard-option-icon">🌿</div>
                        <div class="wizard-option-title">Gourmet Dry Fruits</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.products.includes('Decorative Ring Platter') ? 'selected' : ''}" onclick="toggleProduct('Decorative Ring Platter')">
                        <div class="wizard-option-icon">💍</div>
                        <div class="wizard-option-title">Ring Platter Set</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.products.includes('Traditional Thal & Tray') ? 'selected' : ''}" onclick="toggleProduct('Traditional Thal & Tray')">
                        <div class="wizard-option-icon">⚜️</div>
                        <div class="wizard-option-title">Thals &amp; Trays</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.products.includes('Hardtop Gift Trunk') ? 'selected' : ''}" onclick="toggleProduct('Hardtop Gift Trunk')">
                        <div class="wizard-option-icon">🪵</div>
                        <div class="wizard-option-title">Gift Boxes &amp; Trunks</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.products.includes('Craft & Packaging Material') ? 'selected' : ''}" onclick="toggleProduct('Craft & Packaging Material')">
                        <div class="wizard-option-icon">🎀</div>
                        <div class="wizard-option-title">Raw Craft Material</div>
                    </div>
                </div>

                <div style="display:flex; justify-content:center; gap:16px;">
                    <button class="btn-glass-secondary" onclick="prevWizardStep()">&larr; Back</button>
                    <button class="btn-gold-glow" onclick="nextWizardStep()">Continue to Personalize &rarr;</button>
                </div>
            </div>
        `;
    } else if (step === 4) {
        html = `
            <div style="text-align:center;">
                <span class="badge-pill">Step 4 of 5</span>
                <h3 style="font-family:var(--font-heading); font-size:1.8rem; color:var(--dark-brown); margin-bottom:8px;">Personalize Packaging</h3>
                <p style="color:var(--dark-brown-80); font-size:0.95rem;">Choose velvet finishes and custom message card</p>
                
                <div class="wizard-options-grid">
                    <div class="wizard-option-card ${wizardData.boxColor.includes('Ivory') ? 'selected' : ''}" onclick="selectOption('boxColor', 'Royal Ivory Gold Velvet')">
                        <div class="wizard-option-icon">🎨</div>
                        <div class="wizard-option-title">Ivory Gold Velvet</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.boxColor.includes('Espresso') ? 'selected' : ''}" onclick="selectOption('boxColor', 'Dark Espresso Leatherette')">
                        <div class="wizard-option-icon">🪵</div>
                        <div class="wizard-option-title">Dark Espresso Trunk</div>
                    </div>
                    <div class="wizard-option-card ${wizardData.boxColor.includes('Crimson') ? 'selected' : ''}" onclick="selectOption('boxColor', 'Crimson Royal Velvet')">
                        <div class="wizard-option-icon">👑</div>
                        <div class="wizard-option-title">Crimson Royal Velvet</div>
                    </div>
                </div>

                <div style="margin-bottom:24px; text-align:left;">
                    <label style="display:block; font-weight:600; color:var(--dark-brown); margin-bottom:8px; font-size:0.9rem;">Custom Message / Monogram Text:</label>
                    <textarea id="personal-note-input" placeholder="Enter message to print on gold foil gift card..." style="width:100%; height:80px; padding:12px; border-radius:12px; border:1px solid var(--glass-border); font-family:var(--font-body); background:white; font-size:0.95rem; resize:none;">${wizardData.personalNote}</textarea>
                </div>

                <div style="display:flex; justify-content:center; gap:16px;">
                    <button class="btn-glass-secondary" onclick="prevWizardStep()">&larr; Back</button>
                    <button class="btn-gold-glow" onclick="saveNoteAndNext()">Review Order &rarr;</button>
                </div>
            </div>
        `;
    } else if (step === 5) {
        html = `
            <div style="text-align:center;">
                <span class="badge-pill">Step 5 of 5 • Final Summary</span>
                <h3 style="font-family:var(--font-heading); font-size:2rem; color:var(--dark-brown); margin-bottom:8px;">Your Signature Gift Spec</h3>
                <p style="color:var(--dark-brown-80); font-size:0.95rem; margin-bottom:24px;">Designed & Crafted by SG Chocochii artisan team</p>
                
                <div style="background:var(--white-pure); border:1px solid var(--glass-border-glow); border-radius:var(--radius-lg); padding:24px; text-align:left; margin-bottom:30px; box-shadow:0 10px 30px rgba(0,0,0,0.04);">
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid #f0f0f0;">
                        <span style="color:var(--dark-brown-50); font-weight:500;">Gifting Category:</span>
                        <strong style="color:var(--dark-brown);">${wizardData.occasion}</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid #f0f0f0;">
                        <span style="color:var(--dark-brown-50); font-weight:500;">Budget Tier:</span>
                        <strong style="color:var(--primary-gold-dark);">${wizardData.budget}</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid #f0f0f0;">
                        <span style="color:var(--dark-brown-50); font-weight:500;">Included Products:</span>
                        <strong style="color:var(--dark-brown);">${wizardData.products.join(', ')}</strong>
                    </div>
                    <div style="display:flex; justify-content:space-between; margin-bottom:12px; padding-bottom:8px; border-bottom:1px solid #f0f0f0;">
                        <span style="color:var(--dark-brown-50); font-weight:500;">Packaging Finish:</span>
                        <strong style="color:var(--dark-brown);">${wizardData.boxColor}</strong>
                    </div>
                    ${wizardData.personalNote ? `
                    <div style="margin-top:12px;">
                        <span style="color:var(--dark-brown-50); font-weight:500; display:block; margin-bottom:4px;">Custom Foil Note:</span>
                        <em style="color:var(--dark-brown); display:block; padding:8px 12px; background:var(--bg-base); border-radius:8px; font-family:var(--font-heading);">"${wizardData.personalNote}"</em>
                    </div>` : ''}
                </div>

                <div style="display:flex; justify-content:center; gap:16px;">
                    <button class="btn-glass-secondary" onclick="prevWizardStep()">&larr; Modify</button>
                    <button class="btn-gold-glow" onclick="dispatchWhatsAppOrder()" style="padding:16px 36px; font-size:1.05rem;">
                        <span>Dispatch Order via WhatsApp (7017566166)</span> 💬
                    </button>
                </div>
            </div>
        `;
    }

    container.innerHTML = html;
}

window.selectOption = function (field, val) {
    wizardData[field] = val;
    renderWizardStep(currentStep);
};

window.toggleProduct = function (prod) {
    const idx = wizardData.products.indexOf(prod);
    if (idx > -1) {
        if (wizardData.products.length > 1) wizardData.products.splice(idx, 1);
    } else {
        wizardData.products.push(prod);
    }
    renderWizardStep(currentStep);
};

window.nextWizardStep = function () {
    if (currentStep < 5) {
        currentStep++;
        renderWizardStep(currentStep);
    }
};

window.prevWizardStep = function () {
    if (currentStep > 1) {
        currentStep--;
        renderWizardStep(currentStep);
    }
};

window.saveNoteAndNext = function () {
    const noteEl = document.getElementById('personal-note-input');
    if (noteEl) {
        wizardData.personalNote = noteEl.value.trim();
    }
    nextWizardStep();
};

window.dispatchWhatsAppOrder = function () {
    try {
        const text = `Hello SG Chocochii & Packers! ✨%0A%0AI would like to place a Bespoke Order:%0A%0A🎁 *Category:* ${wizardData.occasion}%0A🏷️ *Budget Tier:* ${wizardData.budget}%0A🍫 *Products Selected:* ${wizardData.products.join(', ')}%0A🎨 *Packaging Finish:* ${wizardData.boxColor}%0A${wizardData.personalNote ? `📜 *Gold Foil Note:* "${wizardData.personalNote}"%0A` : ''}%0APlease connect with me to finalize design and dispatch details.`;
        window.open(`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${text}`, '_blank');
    } catch (err) {
        console.error('[SG Chocochii Error in dispatchWhatsAppOrder]:', err);
    }
};

/* --------------------------------------------------------------------------
   6. MOBILE NAVIGATION MENU
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    try {
        const toggle = document.getElementById('menu-toggle');
        const menu = document.getElementById('nav-menu');

        if (toggle && menu) {
            toggle.addEventListener('click', () => {
                const isActive = menu.classList.toggle('active');
                toggle.setAttribute('aria-expanded', isActive ? 'true' : 'false');
                toggle.innerHTML = isActive ? '✕' : '☰';
                document.body.style.overflow = isActive ? 'hidden' : '';
            });

            menu.querySelectorAll('a').forEach(link => {
                link.addEventListener('click', () => {
                    menu.classList.remove('active');
                    toggle.setAttribute('aria-expanded', 'false');
                    toggle.innerHTML = '☰';
                    document.body.style.overflow = '';
                });
            });
        }
    } catch (err) {
        console.error('[SG Chocochii Error in initMobileMenu]:', err);
    }
}

/* --------------------------------------------------------------------------
   7. SCROLL REVEAL OBSERVER
   -------------------------------------------------------------------------- */
function initScrollObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.glass-card, .apple-card, .section-header, .step-card, .why-card, .review-card, .catalog-preview-card, .catalog-info-card');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });
}

/* --------------------------------------------------------------------------
   8. INTERACTIVE CATALOG & LOOKBOOK PREVIEW TABS
   -------------------------------------------------------------------------- */
function initCatalogTabs() {
    const tabs = document.querySelectorAll('.catalog-tab');
    const previewImg = document.getElementById('catalog-preview-img');
    const badgeTitle = document.getElementById('catalog-badge-title');
    const badgeSub = document.getElementById('catalog-badge-sub');

    if (!tabs.length || !previewImg) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            const imgSrc = tab.getAttribute('data-catalog-img');
            const title = tab.getAttribute('data-catalog-title');
            const count = tab.getAttribute('data-catalog-count');
            const price = tab.getAttribute('data-catalog-price');

            previewImg.style.opacity = '0.3';
            previewImg.style.transform = 'scale(0.96)';

            setTimeout(() => {
                if (imgSrc) previewImg.src = imgSrc;
                if (badgeTitle && title) badgeTitle.textContent = title;
                if (badgeSub && count && price) badgeSub.textContent = `${count} • ${price}`;
                previewImg.style.opacity = '1';
                previewImg.style.transform = 'scale(1)';
            }, 300);
        });
    });
}


/* --------------------------------------------------------------------------
   9. LUXURY AI CONCIERGE CHATBOT WIDGET
   -------------------------------------------------------------------------- */
function initChatbotWidget() {
    if (document.querySelector('.chatbot-container')) return;

    const container = document.createElement('div');
    container.className = 'chatbot-container';
    container.innerHTML = `
        <button class="chatbot-toggle-btn" id="chatbot-toggle-btn" aria-label="Toggle AI Concierge">
            <span class="chatbot-toggle-icon">🤖</span>
            <span>Chocochii Concierge</span>
        </button>

        <div class="chatbot-window" id="chatbot-window">
            <div class="chatbot-header">
                <div class="chatbot-title-group">
                    <div class="chatbot-avatar">👑</div>
                    <div>
                        <div class="chatbot-name">SG Chocochii AI</div>
                        <div class="chatbot-status">Online • Luxury Concierge</div>
                    </div>
                </div>
                <button class="chatbot-close-btn" id="chatbot-close-btn">&times;</button>
            </div>

            <div class="chatbot-body" id="chatbot-body">
                <div class="chat-msg bot">
                    Hello! ✨ I am your <strong>SG Chocochii Concierge</strong>. How may I assist you with Belgian chocolates, wedding trousseaus, or custom hampers today?
                </div>
                <div class="chat-chips-wrap" id="chatbot-chips">
                    <span class="chat-chip" onclick="handleChipClick('Belgian Chocolates')">🍫 Belgian Chocolates</span>
                    <span class="chat-chip" onclick="handleChipClick('Wedding Trousseau')">🎁 Wedding Trousseau</span>
                    <span class="chat-chip" onclick="handleChipClick('Ring Platters')">💍 Ring Platters</span>
                    <span class="chat-chip" onclick="handleChipClick('Pricing Tiers')">🏷️ Price Breakdown</span>
                    <span class="chat-chip" onclick="handleChipClick('WhatsApp Concierge')">💬 WhatsApp Hotline</span>
                </div>
            </div>

            <div class="chatbot-footer">
                <input type="text" class="chatbot-input" id="chatbot-input" placeholder="Ask about chocolates, hampers, prices..." />
                <button class="chatbot-send-btn" id="chatbot-send-btn" aria-label="Send Message">&rarr;</button>
            </div>
        </div>
    `;

    document.body.appendChild(container);

    const toggleBtn = document.getElementById('chatbot-toggle-btn');
    const closeBtn = document.getElementById('chatbot-close-btn');
    const windowEl = document.getElementById('chatbot-window');
    const inputEl = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send-btn');

    toggleBtn.addEventListener('click', () => {
        windowEl.classList.toggle('active');
    });

    closeBtn.addEventListener('click', () => {
        windowEl.classList.remove('active');
    });

    function sendMessage() {
        const text = inputEl.value.trim();
        if (!text) return;

        appendUserMessage(text);
        inputEl.value = '';
        generateBotResponse(text);
    }

    sendBtn.addEventListener('click', sendMessage);
    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
}

function appendUserMessage(text) {
    const body = document.getElementById('chatbot-body');
    if (!body) return;
    const msg = document.createElement('div');
    msg.className = 'chat-msg user';
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
}

function appendBotMessage(html) {
    const body = document.getElementById('chatbot-body');
    if (!body) return;
    const msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    msg.innerHTML = html;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
}

function handleChipClick(chipText) {
    appendUserMessage(chipText);
    generateBotResponse(chipText);
}

function generateBotResponse(input) {
    const query = input.toLowerCase();
    setTimeout(() => {
        if (query.includes('chocolate') || query.includes('truffle') || query.includes('praline')) {
            appendBotMessage(`🍫 Our artisanal chocolates are crafted with <strong>100% pure single-origin Belgian cocoa butter</strong> and zero vegetable fats. Popular picks include <em>24K Gold Dark Truffles (₹1,800)</em> and <em>Hazelnut Gianduja Bonbons (₹1,650)</em>. <br><br><a href="https://wa.me/917017566166?text=Hello!%20I%20want%20to%20order%20Belgian%20Chocolates." target="_blank" style="color:var(--primary-gold-dark); font-weight:bold;">Order on WhatsApp &rarr;</a>`);
        } else if (query.includes('wedding') || query.includes('trousseau') || query.includes('hamper')) {
            appendBotMessage(`👑 Our <strong>Imperial Wedding Trousseau Trunks</strong> (starting ₹5,000) feature Italian velvet finishing, custom brass locks, fresh flowers, and gold monogram plaque personalization. <br><br><a href="https://wa.me/917017566166?text=Hello!%20I%20am%20interested%20in%20Wedding%20Trousseau." target="_blank" style="color:var(--primary-gold-dark); font-weight:bold;">Request Custom Quote &rarr;</a>`);
        } else if (query.includes('ring') || query.includes('platter') || query.includes('engagement')) {
            appendBotMessage(`💍 Our <strong>Bespoke Ring Platters</strong> (starting ₹2,800) include velvet tray bases, crystal ring holders, and laser-engraved acrylic name tags with wedding date customization.`);
        } else if (query.includes('price') || query.includes('cost') || query.includes('rate') || query.includes('tier')) {
            appendBotMessage(`🏷️ <strong>Luxury Box Pricing:</strong><br>• Box of 8 Truffles: ₹1,150<br>• Royal Box of 16: ₹2,200<br>• Imperia Chest (24 Pcs): ₹3,500<br>• Bulk Wedding Favors: ₹380 / unit`);
        } else if (query.includes('whatsapp') || query.includes('order') || query.includes('contact') || query.includes('phone')) {
            appendBotMessage(`💬 Connect directly with our master atelier concierge on WhatsApp at <strong>+91 7017566166</strong> for instant dispatch & custom quotes.<br><br><a href="https://wa.me/917017566166?text=Hello%20SG%20Chocochii%20Concierge!" target="_blank" style="color:var(--primary-gold-dark); font-weight:bold;">Chat on WhatsApp Hotline &rarr;</a>`);
        } else {
            appendBotMessage(`✨ Thank you for reaching out! We customize every box, cocoa percentage, velvet color, and gold monogram. <br><br>Would you like to speak directly with our concierge? <a href="https://wa.me/917017566166?text=Hello%20SG%20Chocochii!%20I%20need%20assistance." target="_blank" style="color:var(--primary-gold-dark); font-weight:bold;">Chat on WhatsApp (+91 7017566166) &rarr;</a>`);
        }
    }, 400);
}

/* --------------------------------------------------------------------------
   10. PRODUCT PHOTO CARD LIGHTBOX MODAL WITH WHATSAPP INTEGRATION 
   -------------------------------------------------------------------------- */
function initProductModal() {
    try {
        let modalBackdrop = document.getElementById('product-photo-modal');
    if (!modalBackdrop) {
        modalBackdrop = document.createElement('div');
        modalBackdrop.id = 'product-photo-modal';
        modalBackdrop.className = 'product-modal-backdrop';
        modalBackdrop.innerHTML = `
            <div class="product-modal-card">
                <button class="product-modal-close" id="product-modal-close-btn" aria-label="Close modal">&times;</button>
                <div class="product-modal-grid">
                    <!-- LEFT: UNCROPPED WHOLE PHOTO VIEW -->
                    <div class="product-modal-img-col">
                        <div class="product-modal-img-wrapper" id="product-modal-img-wrapper">
                            <img id="product-modal-img" src="" alt="Whole Product Photo" class="product-modal-img">
                        </div>
                        <span id="product-modal-price" class="product-modal-price-badge"></span>
                        <span class="full-photo-hint" id="photo-zoom-toggle">🔍 Click Image to Zoom Photo</span>
                    </div>

                    <!-- RIGHT: FULL PRODUCT INFORMATION PANEL -->
                    <div class="product-modal-info-col">
                        <div class="product-modal-header">
                            <span id="product-modal-category" class="product-modal-cat-tag">✨ SG CHOCOCHII MASTER CATALOG</span>
                            <div id="product-modal-badge" class="product-modal-suggestion-badge"></div>
                        </div>

                        <h2 id="product-modal-title" class="product-modal-title">Product Title</h2>
                        <p id="product-modal-desc" class="product-modal-desc">Full product description...</p>

                        <!-- FULL SPECIFICATIONS & HIGHLIGHTS -->
                        <div class="product-modal-specs-box">
                            <div class="specs-box-title">👑 Atelier Details & Specs</div>
                            <span id="product-modal-specs" class="product-modal-specs"></span>
                            <div class="specs-matrix">
                                <span class="spec-chip">🍫 100% Belgian Cocoa</span>
                                <span class="spec-chip">👑 Italian Velvet &amp; Brass</span>
                                <span class="spec-chip">✨ Custom Monogram Foil</span>
                                <span class="spec-chip">🚚 Express Cold Shipping</span>
                            </div>
                        </div>

                        <!-- ACTION BUTTONS -->
                        <div class="product-modal-actions">
                            <a id="product-modal-wa-btn" href="#" target="_blank" class="product-modal-btn-wa">
                                <span>Contact &amp; Order on WhatsApp</span> 💬
                            </a>
                            <button id="product-modal-customize-btn" class="product-modal-btn-cust">
                                <span>Customize This Item in Wizard</span> ✨
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        document.body.appendChild(modalBackdrop);
    }

    const closeBtn = document.getElementById('product-modal-close-btn');
    const modalImg = document.getElementById('product-modal-img');
    const imgWrapper = document.getElementById('product-modal-img-wrapper');
    const photoZoomToggle = document.getElementById('photo-zoom-toggle');
    const modalPrice = document.getElementById('product-modal-price');
    const modalCategory = document.getElementById('product-modal-category');
    const modalBadge = document.getElementById('product-modal-badge');
    const modalTitle = document.getElementById('product-modal-title');
    const modalDesc = document.getElementById('product-modal-desc');
    const modalSpecs = document.getElementById('product-modal-specs');
    const modalWaBtn = document.getElementById('product-modal-wa-btn');
    const modalCustBtn = document.getElementById('product-modal-customize-btn');

    function closeModal() {
        modalBackdrop.classList.remove('active');
        if (imgWrapper) imgWrapper.classList.remove('zoomed');
    }

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modalBackdrop.addEventListener('click', (e) => {
        if (e.target === modalBackdrop) closeModal();
    });
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });

    if (modalImg && imgWrapper) {
        const toggleZoom = () => {
            imgWrapper.classList.toggle('zoomed');
            if (photoZoomToggle) {
                photoZoomToggle.textContent = imgWrapper.classList.contains('zoomed')
                    ? '🔍 Click to Shrink View'
                    : '🔍 Click Image to Zoom Photo';
            }
        };
        modalImg.addEventListener('click', toggleZoom);
        if (photoZoomToggle) photoZoomToggle.addEventListener('click', toggleZoom);
    }

    const cards = document.querySelectorAll('.catalog-card, .apple-card');
    cards.forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.closest('button, a, .direct-wa-btn, .open-customizer-btn')) {
                return;
            }

            const imgEl = card.querySelector('img');
            const imgSrc = imgEl ? imgEl.src : '';
            const title = card.getAttribute('data-product') ||
                card.getAttribute('data-product-name') ||
                card.querySelector('.card-title')?.textContent ||
                card.querySelector('.product-title')?.textContent ||
                'SG Chocochii Luxury Confectionery';

            const price = card.getAttribute('data-price') ||
                card.querySelector('.card-price-tag')?.textContent ||
                card.querySelector('.price-badge')?.textContent ||
                'Starting ₹2,500';

            const categoryAttr = card.getAttribute('data-category') || 'Master Collection';
            const catTag = card.querySelector('.product-category-tag')?.textContent ||
                `✨ COLLECTION: ${categoryAttr.toUpperCase()}`;

            const badgeText = card.querySelector('.suggestion-badge')?.textContent || '';

            const desc = card.querySelector('.card-desc')?.textContent ||
                card.querySelector('.product-desc')?.textContent ||
                'Handcrafted with pure Belgian couverture chocolate, grade-A dry fruits, and bespoke Italian velvet packaging.';

            const specs = card.querySelector('.card-specs')?.textContent ||
                '👑 Includes: Handcrafted Luxury Packaging, Artisanal Delights, Gold Plaque & Custom Foil Note';

            if (modalImg && imgSrc) modalImg.src = imgSrc;
            if (modalTitle) modalTitle.textContent = title;
            if (modalPrice) modalPrice.textContent = price;
            if (modalCategory) modalCategory.textContent = catTag;
            if (modalBadge) {
                if (badgeText) {
                    modalBadge.textContent = badgeText;
                    modalBadge.style.display = 'inline-block';
                } else {
                    modalBadge.style.display = 'none';
                }
            }
            if (modalDesc) modalDesc.textContent = desc;
            if (modalSpecs) modalSpecs.textContent = specs;

            const waNumber = "917017566166";
            const waMsg = encodeURIComponent(`Hello SG Chocochii & Packers! ✨\n\nI am interested in ordering:\n🎁 *Product:* ${title}\n🏷️ *Price:* ${price}\n\nPlease share design options, velvet swatches, and dispatch details.`);
            if (modalWaBtn) {
                modalWaBtn.href = `https://wa.me/${waNumber}?text=${waMsg}`;
            }

            if (modalCustBtn) {
                modalCustBtn.onclick = () => {
                    closeModal();
                    const customizerModal = document.getElementById('customizer-modal');
                    if (customizerModal) {
                        wizardData.occasion = `Custom ${title}`;
                        customizerModal.classList.add('active');
                        renderWizardStep(1);
                    } else {
                        window.location.href = `index.html#customization`;
                    }
                };
            }

            if (imgWrapper) imgWrapper.classList.remove('zoomed');
            if (photoZoomToggle) photoZoomToggle.textContent = '🔍 Click Image to Zoom Photo';

            modalBackdrop.classList.add('active');
        });
    });
    } catch (err) {
        console.error('[SG Chocochii Error in initProductModal]:', err);
    }
}

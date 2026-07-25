/* ==========================================================================
   SG CHOCOCHII & PACKERS - LUXURY INTERACTIVE JAVASCRIPT
   Designed, Created & Developed by Akshat Sharma
   Features: 3D Tilt Cards • Canvas Particles • Glass Wizard • WhatsApp & Insta Integration
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    initCustomCursor();
    initHeroParticles();
    initCategoryFilters();
    initCustomizerWizard();
    initMobileMenu();
    initTiltEffect();
    initScrollObserver();
});

/* --------------------------------------------------------------------------
   1. CUSTOM CURSOR & MAGNETIC EFFECT
   -------------------------------------------------------------------------- */
function initCustomCursor() {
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

window.selectOption = function(field, val) {
    wizardData[field] = val;
    renderWizardStep(currentStep);
};

window.toggleProduct = function(prod) {
    const idx = wizardData.products.indexOf(prod);
    if (idx > -1) {
        if (wizardData.products.length > 1) wizardData.products.splice(idx, 1);
    } else {
        wizardData.products.push(prod);
    }
    renderWizardStep(currentStep);
};

window.nextWizardStep = function() {
    if (currentStep < 5) {
        currentStep++;
        renderWizardStep(currentStep);
    }
};

window.prevWizardStep = function() {
    if (currentStep > 1) {
        currentStep--;
        renderWizardStep(currentStep);
    }
};

window.saveNoteAndNext = function() {
    const noteEl = document.getElementById('personal-note-input');
    if (noteEl) {
        wizardData.personalNote = noteEl.value.trim();
    }
    nextWizardStep();
};

window.dispatchWhatsAppOrder = function() {
    const text = `Hello SG Chocochii & Packers! ✨%0A%0AI would like to place a Bespoke Order:%0A%0A🎁 *Category:* ${wizardData.occasion}%0A🏷️ *Budget Tier:* ${wizardData.budget}%0A🍫 *Products Selected:* ${wizardData.products.join(', ')}%0A🎨 *Packaging Finish:* ${wizardData.boxColor}%0A${wizardData.personalNote ? `📜 *Gold Foil Note:* "${wizardData.personalNote}"%0A` : ''}%0APlease connect with me to finalize design and dispatch details.`;
    window.open(`https://wa.me/${OFFICIAL_WHATSAPP_NUMBER}?text=${text}`, '_blank');
};

/* --------------------------------------------------------------------------
   6. MOBILE NAVIGATION MENU
   -------------------------------------------------------------------------- */
function initMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const menu = document.getElementById('nav-menu');

    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            menu.classList.toggle('active');
        });

        menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                menu.classList.remove('active');
            });
        });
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

    const revealElements = document.querySelectorAll('.glass-card, .apple-card, .section-header, .step-card, .why-card, .review-card');
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
        observer.observe(el);
    });
}
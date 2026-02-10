/* ========================================
   Gold Investment Explorer - JavaScript
   Interactive Features & i18n
   ======================================== */

// Language System
const translations = {
    th: {
        // Navigation
        'ราคาทอง': 'ราคาทอง',
        'แนวโน้ม': 'แนวโน้ม',
        'สัญญาณ': 'สัญญาณ',
        'บทความ': 'บทความ',
        'คำนวณ': 'คำนวณ',

        // Hero
        'ราคาทองคำวันนี้': 'ราคาทองคำวันนี้',
        'อัปเดต: กุมภาพันธ์ 2026': 'อัปเดต: กุมภาพันธ์ 2026',

        // Price Cards
        'ราคาทองโลก': 'ราคาทองโลก',
        'ราคาทองไทย': 'ราคาทองไทย',
        'คาดการณ์ปี 2026': 'คาดการณ์ปี 2026',
        '/ออนซ์': '/ออนซ์',
        '/บาททองคำ': '/บาททองคำ',
        '+8.65% จากปลายปี 2025': '+8.65% จากปลายปี 2025',
        '+8,000-9,000 บาท ตั้งแต่ต้นปี': '+8,000-9,000 บาท ตั้งแต่ต้นปี',
        'เป้าหมายโลก': 'เป้าหมายโลก',
        'เป้าหมายไทย': 'เป้าหมายไทย',

        // Calculator
        'งบประมาณทั้งหมด (บาท)': 'งบประมาณทั้งหมด (บาท)',
        'ระดับความเสี่ยง': 'ระดับความเสี่ยง',
        'เสี่ยงต่ำ': 'เสี่ยงต่ำ',
        'สมดุล': 'สมดุล',
        'เสี่ยงสูง': 'เสี่ยงสูง',
        'ลงทุนทองคำ': 'ลงทุนทองคำ',
        'สินทรัพย์อื่น': 'สินทรัพย์อื่น',
        'ทองคำ': 'ทองคำ',
        'คำแนะนำ:': 'คำแนะนำ:',

        // Recommendations
        'conservative_rec': 'เหมาะกับคนที่ต้องการรักษามูลค่าเงิน ลงทุนทองคำ 15-20% ของพอร์ต',
        'balanced_rec': 'เหมาะกับนักลงทุนทั่วไป ลงทุนทองคำ 10-15% ของพอร์ต',
        'aggressive_rec': 'เหมาะกับคนที่เน้นหุ้น/คริปโต ลงทุนทองคำ 5-10% ของพอร์ต'
    },
    en: {
        // Navigation
        'ราคาทอง': 'Prices',
        'แนวโน้ม': 'Trends',
        'สัญญาณ': 'Signals',
        'บทความ': 'Articles',
        'คำนวณ': 'Calculator',

        // Hero
        'ราคาทองคำวันนี้': 'Gold Price Today',
        'อัปเดต: กุมภาพันธ์ 2026': 'Updated: February 2026',

        // Price Cards
        'ราคาทองโลก': 'World Price',
        'ราคาทองไทย': 'Thai Price',
        'คาดการณ์ปี 2026': '2026 Forecast',
        '/ออนซ์': '/oz',
        '/บาททองคำ': '/baht gold',
        '+8.65% จากปลายปี 2025': '+8.65% from end of 2025',
        '+8,000-9,000 บาท ตั้งแต่ต้นปี': '+8,000-9,000 THB since start of year',
        'เป้าหมายโลก': 'World Target',
        'เป้าหมายไทย': 'Thai Target',

        // Calculator
        'งบประมาณทั้งหมด (บาท)': 'Total Budget (THB)',
        'ระดับความเสี่ยง': 'Risk Level',
        'เสี่ยงต่ำ': 'Conservative',
        'สมดุล': 'Balanced',
        'เสี่ยงสูง': 'Aggressive',
        'ลงทุนทองคำ': 'Gold Investment',
        'สินทรัพย์อื่น': 'Other Assets',
        'ทองคำ': 'Gold',
        'คำแนะนำ:': 'Recommendation:',

        // Recommendations
        'conservative_rec': 'Suitable for wealth preservation. Invest 15-20% of portfolio in gold.',
        'balanced_rec': 'Suitable for general investors. Invest 10-15% of portfolio in gold.',
        'aggressive_rec': 'Suitable for those focusing on stocks/crypto. Invest 5-10% in gold.'
    }
};

// Current Language State
let currentLang = 'th';

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    initNavigation();
    initLanguageToggle();
    initCalculator();
    initAnimations();
});

// ========================================
// Navigation
// ========================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navLinks = document.querySelector('.nav-links');

    // Scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('mobile-open');
            mobileMenuBtn.classList.toggle('active');
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
                // Close mobile menu
                if (navLinks.classList.contains('mobile-open')) {
                    navLinks.classList.remove('mobile-open');
                    mobileMenuBtn.classList.remove('active');
                }
            }
        });
    });
}

// ========================================
// Language Toggle
// ========================================
function initLanguageToggle() {
    const langToggle = document.getElementById('langToggle');

    if (langToggle) {
        langToggle.addEventListener('click', () => {
            currentLang = currentLang === 'th' ? 'en' : 'th';
            updateLanguage();
            updateLangToggleBtn();
        });
    }
}

function updateLangToggleBtn() {
    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        const thSpan = langToggle.querySelector('.lang-active');
        const enSpan = langToggle.querySelector('.lang-inactive');

        if (currentLang === 'th') {
            thSpan.className = 'lang-active';
            thSpan.textContent = 'TH';
            enSpan.className = 'lang-inactive';
            enSpan.textContent = 'EN';
        } else {
            thSpan.className = 'lang-inactive';
            thSpan.textContent = 'TH';
            enSpan.className = 'lang-active';
            enSpan.textContent = 'EN';
        }
    }
}

function updateLanguage() {
    // Update all elements with data-th and data-en attributes
    document.querySelectorAll('[data-th][data-en]').forEach(el => {
        const text = el.getAttribute(`data-${currentLang}`);
        if (text) {
            el.textContent = text;
        }
    });

    // Update HTML lang attribute
    document.documentElement.lang = currentLang;
    document.documentElement.setAttribute('data-lang', currentLang);

    // Update calculator recommendation
    updateCalculatorRecommendation();
}

// ========================================
// Portfolio Calculator
// ========================================
const riskProfiles = {
    conservative: { goldPct: 17.5, label: 'conservative_rec' },
    balanced: { goldPct: 12.5, label: 'balanced_rec' },
    aggressive: { goldPct: 7.5, label: 'aggressive_rec' }
};

let currentRisk = 'conservative';

function initCalculator() {
    const budgetInput = document.getElementById('totalBudget');
    const riskBtns = document.querySelectorAll('.risk-btn');

    if (budgetInput) {
        budgetInput.addEventListener('input', calculatePortfolio);
    }

    riskBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Update active state
            riskBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Update current risk
            currentRisk = btn.dataset.risk;
            calculatePortfolio();
        });
    });

    // Initial calculation
    calculatePortfolio();
}

function calculatePortfolio() {
    const budgetInput = document.getElementById('totalBudget');
    const goldPctDisplay = document.getElementById('goldPctDisplay');
    const goldAmount = document.getElementById('goldAmount');
    const otherAmount = document.getElementById('otherAmount');
    const pieChart = document.querySelector('.pie-chart');

    const budget = parseFloat(budgetInput?.value) || 100000;
    const profile = riskProfiles[currentRisk];
    const goldPct = profile.goldPct;
    const otherPct = 100 - goldPct;

    const goldValue = Math.round(budget * goldPct / 100);
    const otherValue = budget - goldValue;

    // Update display
    if (goldPctDisplay) goldPctDisplay.textContent = `${goldPct}%`;
    if (goldAmount) goldAmount.textContent = `฿${goldValue.toLocaleString()}`;
    if (otherAmount) otherAmount.textContent = `฿${otherValue.toLocaleString()}`;

    // Update pie chart
    if (pieChart) {
        pieChart.style.setProperty('--gold-pct', goldPct);
        pieChart.style.setProperty('--other-pct', otherPct);
    }

    updateCalculatorRecommendation();
}

function updateCalculatorRecommendation() {
    const recommendation = document.getElementById('recommendation');
    const profile = riskProfiles[currentRisk];

    if (recommendation && profile) {
        const text = translations[currentLang][profile.label];
        recommendation.textContent = text;
    }
}

// ========================================
// Animations
// ========================================
function initAnimations() {
    // Intersection Observer for scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.glass-card, .price-card, .section-title').forEach(el => {
        el.classList.add('animate-target');
        observer.observe(el);
    });

    // Animate price values
    animatePriceCounter();

    // Animate gauge pointer
    setTimeout(() => {
        const gaugePointer = document.querySelector('.gauge-pointer');
        if (gaugePointer) {
            gaugePointer.style.setProperty('--rotation', '135deg');
        }
    }, 500);
}

function animatePriceCounter() {
    const worldPrice = document.getElementById('worldPrice');
    const thaiPrice = document.getElementById('thaiPrice');

    if (worldPrice) {
        animateValue(worldPrice, 0, 4733, 2000, true);
    }

    if (thaiPrice) {
        animateValue(thaiPrice, 0, 75000, 2000, true);
    }
}

function animateValue(element, start, end, duration, format = false) {
    const range = end - start;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Easing function
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const current = Math.round(start + range * easeOutQuart);

        element.textContent = format ? current.toLocaleString() : current;

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

// ========================================
// Add CSS for animations
// ========================================
const animationStyles = document.createElement('style');
animationStyles.textContent = `
    .animate-target {
        opacity: 0;
        transform: translateY(20px);
        transition: opacity 0.6s ease, transform 0.6s ease;
    }
    
    .animate-target.animate-in {
        opacity: 1;
        transform: translateY(0);
    }
    
    /* Mobile Menu Styles */
    @media (max-width: 768px) {
        .nav-links.mobile-open {
            display: flex !important;
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: rgba(19, 23, 34, 0.98);
            flex-direction: column;
            padding: 1rem;
            gap: 0.5rem;
            border-top: 1px solid rgba(255, 255, 255, 0.05);
        }
        
        .nav-links.mobile-open a {
            padding: 0.75rem 1rem;
            border-radius: 8px;
            transition: background 0.2s;
        }
        
        .nav-links.mobile-open a:hover {
            background: rgba(255, 255, 255, 0.05);
        }
        
        .mobile-menu-btn.active span:nth-child(1) {
            transform: rotate(45deg) translate(5px, 5px);
        }
        
        .mobile-menu-btn.active span:nth-child(2) {
            opacity: 0;
        }
        
        .mobile-menu-btn.active span:nth-child(3) {
            transform: rotate(-45deg) translate(7px, -6px);
        }
    }
`;
document.head.appendChild(animationStyles);

// ========================================
// Export for testing
// ========================================
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        translations,
        riskProfiles,
        calculatePortfolio
    };
}

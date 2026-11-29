// --- 0. LANGUAGE SETUP & RENDER DATA ---
let currentLanguage = 'en';
let allExpanded = false;

function renderResume(language = currentLanguage) {
    const languageData = CV_DATA[language];

    const {
        header,
        experiences,
        education,
        skills,
        footer,
        ui
    } = languageData;

    // Traduction des libellés statiques de l'UI
    document.getElementById('ui-click-hint').textContent = ui.clickHint;
    document.getElementById('ui-exp-title').textContent = ui.expTitle;
    document.getElementById('ui-edu-title').textContent = ui.eduTitle;
    document.getElementById('ui-skills-title').textContent = ui.skillsTitle;

    const toggleBtn = document.getElementById('toggle-all-btn');
    toggleBtn.textContent = allExpanded ? ui.collapseBtn : ui.expandBtn;

    // Document title & Top bar
    document.title = `${header.name} | Interactive Finance Resume`;

    // Header & Contacts
    document.getElementById('cv-name').textContent = header.name;
    document.getElementById('cv-title').textContent = header.title;
    document.getElementById('cv-summary').textContent = header.summary;

    const encodedHeaderSubject = encodeURIComponent(header.emailSubject);
    const headerEmailEl = document.getElementById('header-email-link');
    headerEmailEl.href = `mailto:${header.email}?subject=${encodedHeaderSubject}`;
    document.getElementById('header-email-text').textContent = header.email;

    const headerPhoneEl = document.getElementById('header-phone-link');
    headerPhoneEl.href = `tel:${header.phoneRaw}`;
    document.getElementById('header-phone-text').textContent = header.phoneDisplay;

    document.getElementById('header-location').textContent = header.location;

    // Experiences
    const expContainer = document.getElementById('experiences-list');
    expContainer.innerHTML = experiences.map(exp => `
        <div class="cv-card rounded-2xl bg-white/85 dark:bg-navy-900/85 border border-slate-200/90 dark:border-navy-700/80 hover:border-emerald-500/50 overflow-hidden shadow-sm">
            <button onclick="toggleDrawer('${exp.id}')" class="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer">
                <div class="space-y-1">
                    <div class="flex flex-wrap items-center gap-2">
                        <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${exp.role}</h3>
                        <span class="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-medium">${exp.durationBadge}</span>
                    </div>
                    <p class="text-sm font-medium text-slate-600 dark:text-slate-300">${exp.company}</p>
                </div>
                <div class="flex items-center space-x-3 shrink-0">
                    <span class="hidden sm:inline font-mono text-xs text-slate-400">${exp.period}</span>
                    <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 flex items-center justify-center text-slate-500 dark:text-slate-300">
                        <i id="icon-${exp.id}" class="ph ph-caret-down chevron-icon"></i>
                    </div>
                </div>
            </button>
            <div id="drawer-${exp.id}" class="drawer-content ${allExpanded ? 'open' : ''}">
                <div class="drawer-inner">
                    <div class="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 dark:border-navy-800/80 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                        <p class="sm:hidden font-mono text-xs text-slate-400">${exp.period}</p>
                        <ul class="space-y-2">
                            ${exp.bullets.map(b => `
                                <li class="flex items-start space-x-2.5">
                                    <span class="text-emerald-500 font-bold mt-0.5">•</span>
                                    <span>${b}</span>
                                </li>
                            `).join('')}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Education
    const eduContainer = document.getElementById('education-list');
    eduContainer.innerHTML = education.map(edu => `
        <div class="cv-card rounded-2xl bg-white/85 dark:bg-navy-900/85 border border-slate-200/90 dark:border-navy-700/80 hover:border-emerald-500/50 overflow-hidden shadow-sm">
            <button onclick="toggleDrawer('${edu.id}')" class="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 cursor-pointer">
                <div class="space-y-1">
                    <h3 class="text-base sm:text-lg font-bold text-slate-900 dark:text-white">${edu.degree}</h3>
                    <p class="text-sm font-medium text-slate-600 dark:text-slate-300">${edu.institution}</p>
                </div>
                <div class="flex items-center space-x-3 shrink-0">
                    <span class="hidden sm:inline font-mono text-xs text-slate-400">${edu.period}</span>
                    <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 flex items-center justify-center text-slate-500 dark:text-slate-300">
                        <i id="icon-${edu.id}" class="ph ph-caret-down chevron-icon"></i>
                    </div>
                </div>
            </button>
            <div id="drawer-${edu.id}" class="drawer-content ${allExpanded ? 'open' : ''}">
                <div class="drawer-inner">
                    <div class="px-5 sm:px-6 pb-6 pt-2 border-t border-slate-100 dark:border-navy-800/80 text-sm text-slate-600 dark:text-slate-300 space-y-2">
                        <p class="sm:hidden font-mono text-xs text-slate-400">${edu.period}</p>
                        ${edu.details.map(d => `<p>${d}</p>`).join('')}
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Skills
    const skillsContainer = document.getElementById('skills-list');
    const tagStyles = {
        emerald: "px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 font-medium",
        neutral: "px-2.5 py-1 rounded-md bg-slate-100 dark:bg-navy-800 font-medium",
        amber: "px-2.5 py-1 rounded-md bg-amber-500/15 text-amber-700 dark:text-amber-300 font-medium"
    };

    skillsContainer.innerHTML = skills.map(skill => `
        <div class="cv-card rounded-2xl bg-white/85 dark:bg-navy-900/85 border border-slate-200/90 dark:border-navy-700/80 hover:border-emerald-500/50 overflow-hidden shadow-sm">
            <button onclick="toggleDrawer('${skill.id}')" class="w-full text-left p-5 flex items-center justify-between gap-3 cursor-pointer">
                <div>
                    <h3 class="font-bold text-slate-900 dark:text-white">${skill.category}</h3>
                    <p class="text-xs text-slate-500 dark:text-slate-400 mt-0.5">${skill.subtitle}</p>
                </div>
                <div class="w-8 h-8 rounded-full bg-slate-100 dark:bg-navy-800 flex items-center justify-center text-slate-500 dark:text-slate-300 shrink-0">
                    <i id="icon-${skill.id}" class="ph ph-caret-down chevron-icon"></i>
                </div>
            </button>
            <div id="drawer-${skill.id}" class="drawer-content ${allExpanded ? 'open' : ''}">
                <div class="drawer-inner">
                    <div class="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-navy-800/80 space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                        <div class="flex flex-wrap gap-1.5">
                            ${skill.tags.map(t => `<span class="${tagStyles[t.style] || tagStyles.neutral}">${t.label}</span>`).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `).join('');

    // Footer & Personal Project
    document.getElementById('footer-cta-title').textContent = footer.ctaTitle;
    document.getElementById('footer-cta-subtitle').textContent = footer.ctaSubtitle;

    const pdfFrBtn = document.getElementById('footer-pdf-fr-btn');
    pdfFrBtn.href = footer.pdfPathFR;
    pdfFrBtn.setAttribute('download', footer.pdfDownloadNameFR);
    document.getElementById('footer-pdf-fr-text').textContent = footer.pdfButtonTextFR;

    const pdfEnBtn = document.getElementById('footer-pdf-en-btn');
    pdfEnBtn.href = footer.pdfPathEN;
    pdfEnBtn.setAttribute('download', footer.pdfDownloadNameEN);
    document.getElementById('footer-pdf-en-text').textContent = footer.pdfButtonTextEN;

    const encodedFooterSubject = encodeURIComponent(footer.emailButtonSubject);
    const footerEmailBtn = document.getElementById('footer-email-btn');
    footerEmailBtn.href = `mailto:${header.email}?subject=${encodedFooterSubject}`;
    document.getElementById('footer-email-text').textContent = footer.emailButtonText;

    document.getElementById('project-badge').textContent = footer.projectBadge;
    document.getElementById('project-title').textContent = footer.projectTitle;
    document.getElementById('project-description').textContent = footer.projectDescription;
    document.getElementById('project-link').href = footer.projectUrl;
    document.getElementById('project-btn-text').textContent = footer.projectButtonText;

    // Pop-ups translation (avec sécurités anti-null)
    if (ui.popups) {
        const setIfExists = (id, text) => {
            const el = document.getElementById(id);
            if (el) el.textContent = text;
        };

        setIfExists('popup-tip-title', ui.popups.tipTitle);
        setIfExists('popup-text', ui.popups.tipText);
        setIfExists('popup-dl-title', ui.popups.dlTitle);
        setIfExists('popup-dl-subtitle', ui.popups.dlSubtitle);
        setIfExists('popup-text-fr', ui.popups.btnFr);
        setIfExists('popup-text-en', ui.popups.btnEn);

        const popupBtnFr = document.getElementById('popup-btn-fr');
        if (popupBtnFr) {
            popupBtnFr.href = footer.pdfPathFR;
            popupBtnFr.setAttribute('download', footer.pdfDownloadNameFR);
        }

        const popupBtnEn = document.getElementById('popup-btn-en');
        if (popupBtnEn) {
            popupBtnEn.href = footer.pdfPathEN;
            popupBtnEn.setAttribute('download', footer.pdfDownloadNameEN);
        }
    }
}

renderResume();

// --- 1. INTERACTIVE DRAWERS (ACCORDIONS) ---
function toggleDrawer(id) {
    const drawer = document.getElementById(`drawer-${id}`);
    const icon = document.getElementById(`icon-${id}`);
    drawer.classList.toggle('open');
    icon.classList.toggle('rotated');
}

function toggleAllDrawers() {
    allExpanded = !allExpanded;
    const drawers = document.querySelectorAll('.drawer-content');
    const icons = document.querySelectorAll('.chevron-icon');
    const btn = document.getElementById('toggle-all-btn');
    const ui = CV_DATA[currentLanguage].ui;

    drawers.forEach(d => {
        if (allExpanded) d.classList.add('open');
        else d.classList.remove('open');
    });

    icons.forEach(i => {
        if (allExpanded) i.classList.add('rotated');
        else i.classList.remove('rotated');
    });

    btn.textContent = allExpanded ? ui.collapseBtn : ui.expandBtn;
}

// --- 2. LIGHT / DARK THEME TOGGLE ---
function toggleTheme() {
    const html = document.documentElement;
    const icon = document.getElementById('theme-icon');
    if (html.classList.contains('dark')) {
        html.classList.remove('dark');
        icon.classList.replace('ph-sun', 'ph-moon');
    } else {
        html.classList.add('dark');
        icon.classList.replace('ph-moon', 'ph-sun');
    }
}

// --- 3. JAPANESE CANDLESTICK BACKGROUND ANIMATION ---
const canvas = document.getElementById('candlestick-bg');
const ctx = canvas.getContext('2d');

let width, height;
let candles = [];
const candleSpacing = 22;
const candleBodyWidth = 11;
let trend = 0.08;
let lastTickTime = 0;

const tickInterval = 110;
const ticksPerCandle = 18;
let currentCandleTicks = 0;

function createCandle(openPrice) {
    const initialMove = (Math.random() - 0.5) * 3;
    const closePrice = openPrice + initialMove;
    const high = Math.max(openPrice, closePrice) + Math.random() * 2.5;
    const low = Math.min(openPrice, closePrice) - Math.random() * 2.5;
    return { open: openPrice, close: closePrice, high, low };
}

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    const targetCount = Math.ceil(width / candleSpacing) + 2;
    if (candles.length === 0) {
        let price = 100;
        for (let i = 0; i < targetCount; i++) {
            if (Math.random() < 0.14) {
                trend = (Math.random() - 0.48) * 1.1;
            }
            const change = (Math.random() - 0.5) * 7 + trend;
            const open = price;
            const close = Math.max(25, Math.min(185, open + change));
            const high = Math.max(open, close) + Math.random() * 6 + 1;
            const low = Math.min(open, close) - Math.random() * 6 - 1;
            candles.push({ open, close, high, low });
            price = close;
        }
    } else {
        while (candles.length < targetCount) {
            const first = candles[0];
            const open = first.open - (Math.random() - 0.5) * 5;
            candles.unshift(createCandle(open));
        }
    }
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

function updateMarket() {
    const active = candles[candles.length - 1];

    if (Math.random() < 0.04) {
        trend = (Math.random() - 0.48) * 0.9;
    }

    const delta = (Math.random() - 0.5) * 2.2 + trend * 0.35;
    active.close = Math.max(25, Math.min(185, active.close + delta));

    if (active.close > active.high) active.high = active.close + Math.random() * 1.2;
    if (active.close < active.low) active.low = active.close - Math.random() * 1.2;

    currentCandleTicks++;

    if (currentCandleTicks >= ticksPerCandle) {
        currentCandleTicks = 0;
        const nextOpen = active.close;
        candles.push(createCandle(nextOpen));

        const maxCandles = Math.ceil(width / candleSpacing) + 2;
        if (candles.length > maxCandles) {
            candles.shift();
        }
    }
}

function toggleLanguage() {
    currentLanguage = currentLanguage === 'en' ? 'fr' : 'en';
    document.documentElement.lang = currentLanguage;
    document.getElementById('language-btn').textContent =
        currentLanguage === 'en' ? 'FR' : 'EN';
    renderResume(currentLanguage);
}

function drawCandlesticks(timestamp) {
    if (!lastTickTime) lastTickTime = timestamp;

    if (timestamp - lastTickTime >= tickInterval) {
        updateMarket();
        lastTickTime = timestamp;
    }

    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.classList.contains('dark');

    ctx.strokeStyle = isDark ? 'rgba(255, 255, 255, 0.035)' : 'rgba(15, 23, 42, 0.045)';
    ctx.lineWidth = 1;
    const gridSize = 80;
    for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    let minPrice = Infinity;
    let maxPrice = -Infinity;
    for (const c of candles) {
        if (c.low < minPrice) minPrice = c.low;
        if (c.high > maxPrice) maxPrice = c.high;
    }
    const padding = Math.max(10, (maxPrice - minPrice) * 0.25);
    minPrice -= padding;
    maxPrice += padding;
    const priceRange = maxPrice - minPrice || 1;

    const priceToY = (p) => height - ((p - minPrice) / priceRange) * height;
    const subPixelOffset = (currentCandleTicks / ticksPerCandle) * candleSpacing;

    for (let i = 0; i < candles.length; i++) {
        const c = candles[i];
        const centerX = width - (candles.length - 1 - i) * candleSpacing - subPixelOffset - candleSpacing * 0.5;

        const isBullish = c.close >= c.open;
        const wickColor = isBullish
            ? (isDark ? 'rgba(16, 185, 129, 0.55)' : 'rgba(5, 150, 105, 0.45)')
            : (isDark ? 'rgba(244, 63, 94, 0.55)' : 'rgba(225, 29, 72, 0.45)');

        const bodyFill = isBullish
            ? (isDark ? 'rgba(16, 185, 129, 0.35)' : 'rgba(16, 185, 129, 0.28)')
            : (isDark ? 'rgba(244, 63, 94, 0.35)' : 'rgba(244, 63, 94, 0.28)');

        const yHigh = priceToY(c.high);
        const yLow = priceToY(c.low);
        const yOpen = priceToY(c.open);
        const yClose = priceToY(c.close);

        ctx.beginPath();
        ctx.strokeStyle = wickColor;
        ctx.lineWidth = 1.4;
        ctx.moveTo(centerX, yHigh);
        ctx.lineTo(centerX, yLow);
        ctx.stroke();

        const bodyTop = Math.min(yOpen, yClose);
        const bodyHeight = Math.max(2.5, Math.abs(yClose - yOpen));

        ctx.fillStyle = bodyFill;
        ctx.strokeStyle = wickColor;
        ctx.lineWidth = 1.2;

        ctx.beginPath();
        ctx.roundRect(centerX - candleBodyWidth / 2, bodyTop, candleBodyWidth, bodyHeight, 2);
        ctx.fill();
        ctx.stroke();
    }

    requestAnimationFrame(drawCandlesticks);
}

window.onload = function() {
    requestAnimationFrame(drawCandlesticks);
};

// --- 4. GESTION DES POP-UPS ---
setTimeout(() => {
    const popup1 = document.getElementById('cv-popup');
    const popup2 = document.getElementById('download-popup');
    if (popup1) popup1.classList.add('show');
    setTimeout(() => {
        if (popup2) popup2.classList.add('show');
    }, 1500);
}, 4000);

function closePopup(id) {
    const popup = document.getElementById(id);
    if (popup) {
        popup.classList.remove('show');
    }
}
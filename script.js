const hamburgerBtn = document.getElementById('hamburger-btn');
const navLinks = document.getElementById('nav-links');

hamburgerBtn.addEventListener('click', function () {
    navLinks.classList.toggle('active');
});

const allNavLinks = document.querySelectorAll('.nav-item');
allNavLinks.forEach(function (link) {
    link.addEventListener('click', function () {
        navLinks.classList.remove('active');
    });
});

const hangingSpidey = document.getElementById('hanging-spidey-container');
const spideyWebLine = hangingSpidey ? hangingSpidey.querySelector('.web-line') : null;

window.addEventListener('scroll', function () {
    const scrollPosition = window.scrollY;

    const maxExtend = Math.min(scrollPosition * 0.45, 480);
    const smoothTilt = Math.sin(scrollPosition * 0.008) * 8;

    if (hangingSpidey) {
        hangingSpidey.style.transform = `rotate(${smoothTilt}deg)`;
    }

    if (spideyWebLine) {
        spideyWebLine.style.height = `${100 + maxExtend}px`;
    }
});

const heroSuitUpBtn = document.getElementById('hero-suit-up-btn');
const navSuitUpBtn = document.getElementById('nav-suit-up-btn');
const heroStatusBadge = document.getElementById('hero-status-badge');

function activateSuitUpHero() {
    heroStatusBadge.textContent = "SUIT ONLINE — SPIDER-MAN READY FOR BATTLE";
    heroStatusBadge.style.background = "rgba(255, 0, 27, 0.4)";
    heroStatusBadge.style.color = "#FFFFFF";

    alert("SUIT ONLINE! Spider-Man is suited up and defending the nation.");
}

if (heroSuitUpBtn) {
    heroSuitUpBtn.addEventListener('click', activateSuitUpHero);
}
if (navSuitUpBtn) {
    navSuitUpBtn.addEventListener('click', activateSuitUpHero);
}

const revealHeroBtn = document.getElementById('reveal-hero-btn');
const heroIdentityTag = document.getElementById('identity-tag');
const heroIdentityText = document.getElementById('hero-identity-text');
const heroPortraitGraphic = document.getElementById('hero-portrait-graphic');

const spideyMaskSVG = `
<svg viewBox="0 0 200 240" class="mask-svg">
  <path d="M 100 15 C 165 15 190 75 185 150 C 180 210 130 235 100 238 C 70 235 20 210 15 150 C 10 75 35 15 100 15 Z" fill="#FF001B" stroke="#05070D" stroke-width="5"/>
  <path d="M 100 15 L 100 238 M 15 150 Q 100 165 185 150 M 25 95 Q 100 115 175 95 M 40 55 Q 100 75 160 55 M 30 185 Q 100 205 170 185" stroke="#05070D" stroke-width="2.5" fill="none" opacity="0.7"/>
  <path d="M 40 100 Q 88 90 95 135 Q 60 160 35 120 Z" fill="#FFFFFF" stroke="#05070D" stroke-width="7"/>
  <path d="M 160 100 Q 112 90 105 135 Q 140 160 165 120 Z" fill="#FFFFFF" stroke="#05070D" stroke-width="7"/>
</svg>`;

const peterParkerHumanSVG = `
<svg viewBox="0 0 200 240" class="mask-svg">
  <!-- Skin Head -->
  <ellipse cx="100" cy="115" rx="65" ry="80" fill="#FFDBAC" stroke="#05070D" stroke-width="4"/>
  <!-- Brown Hair -->
  <path d="M 35 100 C 30 50 70 20 100 20 C 130 20 170 50 165 100 C 150 75 120 70 100 75 C 70 70 45 80 35 100 Z" fill="#4B2506" stroke="#05070D" stroke-width="4"/>
  <!-- Eyebrows -->
  <path d="M 55 95 Q 70 85 85 95" stroke="#331800" stroke-width="4" fill="none" stroke-linecap="round"/>
  <path d="M 115 95 Q 130 85 145 95" stroke="#331800" stroke-width="4" fill="none" stroke-linecap="round"/>
  <!-- Eyes -->
  <ellipse cx="70" cy="110" rx="8" ry="6" fill="#4B2506"/>
  <ellipse cx="130" cy="110" rx="8" ry="6" fill="#4B2506"/>
  <!-- Glasses -->
  <rect x="52" y="98" width="36" height="24" rx="4" fill="none" stroke="#05070D" stroke-width="3.5"/>
  <rect x="112" y="98" width="36" height="24" rx="4" fill="none" stroke="#05070D" stroke-width="3.5"/>
  <line x1="88" y1="110" x2="112" y2="110" stroke="#05070D" stroke-width="3.5"/>
  <!-- Nose -->
  <path d="M 100 115 L 96 130 L 104 130" stroke="#D8A070" stroke-width="3" fill="none" stroke-linecap="round"/>
  <!-- Heroic Smile -->
  <path d="M 75 155 Q 100 175 125 155" stroke="#05070D" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;

revealHeroBtn.addEventListener('click', function () {
    if (heroIdentityText.textContent.includes("MASK ACTIVE")) {
        heroPortraitGraphic.innerHTML = peterParkerHumanSVG;
        heroIdentityTag.textContent = "PETER PARKER — UNMASKED";
        heroIdentityTag.style.background = "var(--spidey-blue-primary)";
        heroIdentityText.textContent = "PETER PARKER — HIGH SCHOOL SCIENCE ENTHUSIAST, PHOTOGRAPHER & SPIDER-MAN.";
        revealHeroBtn.textContent = "PUT MASK BACK ON";
    } else {
        heroPortraitGraphic.innerHTML = spideyMaskSVG;
        heroIdentityTag.textContent = "MASK ON — SPIDER-MAN";
        heroIdentityTag.style.background = "var(--spidey-red-primary)";
        heroIdentityText.textContent = "SPIDER-MAN MASK ACTIVE";
        revealHeroBtn.textContent = "REVEAL PETER PARKER";
    }
});

const powerCards = document.querySelectorAll('.power-card');

powerCards.forEach(function (card) {
    const activateBtn = card.querySelector('.power-activate-btn');
    const statusBadge = card.querySelector('.power-status-badge');

    activateBtn.addEventListener('click', function () {
        card.classList.toggle('active');

        if (card.classList.contains('active')) {
            statusBadge.textContent = "STATUS: ACTIVE";
            activateBtn.textContent = "DEACTIVATE";
        } else {
            statusBadge.textContent = "STATUS: OFFLINE";
            activateBtn.textContent = "ACTIVATE";
        }
    });
});

const thwipBtn = document.getElementById('thwip-btn');
const shooterArena = document.getElementById('shooter-arena');
const shooterTarget = document.getElementById('shooter-target');
const targetStatusText = document.getElementById('target-status-text');

thwipBtn.addEventListener('click', function () {
    thwipBtn.disabled = true;
    thwipBtn.textContent = "THWIP!";
    targetStatusText.textContent = "INCOMING WEB...";

    const webProjectile = document.createElement('div');
    webProjectile.classList.add('web-projectile');

    webProjectile.style.left = "90px";
    webProjectile.style.width = "0px";

    shooterArena.appendChild(webProjectile);

    setTimeout(function () {
        webProjectile.style.width = "calc(100% - 250px)";
    }, 50);

    setTimeout(function () {
        targetStatusText.textContent = "TARGET CAUGHT! 🎯";
        shooterTarget.style.transform = "scale(1.2)";

        setTimeout(function () {
            shooterTarget.style.transform = "scale(1)";
        }, 200);

        setTimeout(function () {
            webProjectile.remove();
            thwipBtn.disabled = false;
            thwipBtn.textContent = "THWIP!";
        }, 1200);

    }, 450);
});

const villainsDatabase = [
    {
        name: "GREEN GOBLIN",
        icon: "🎃",
        location: "TIMES SQUARE, NYC",
        desc: "Glider assault & pumpkin bomb barrage targeting civilian square!",
        level: "CRITICAL THREAT"
    },
    {
        name: "DOCTOR OCTOPUS",
        icon: "🐙",
        location: "BROOKLYN POWER GRID",
        desc: "Mechanical arm siege threatening citywide blackout!",
        level: "EXTREME THREAT"
    },
    {
        name: "ELECTRO",
        icon: "⚡",
        location: "MANHATTAN POWER STATION",
        desc: "High-voltage surge overloading national grid transformers!",
        level: "CRITICAL THREAT"
    },
    {
        name: "VULTURE",
        icon: "🦅",
        location: "FINANCIAL DISTRICT AIRSPACE",
        desc: "Mid-air high-altitude heist on military cargo transport!",
        level: "HIGH THREAT"
    },
    {
        name: "VENOM",
        icon: "🕷️",
        location: "CENTRAL PARK WEST",
        desc: "Symbiote rampage tearing through downtown infrastructure!",
        level: "MAXIMUM THREAT"
    },
    {
        name: "MYSTERIO",
        icon: "🔮",
        location: "WASHINGTON MONUMENT",
        desc: "Drones & holographic illusion matrix confusing national defense grids!",
        level: "HIGH THREAT"
    },
    {
        name: "SANDMAN",
        icon: "⏳",
        location: "QUEENS HIGHWAY HUB",
        desc: "Massive sandstorm wall obstructing emergency response routes!",
        level: "EXTREME THREAT"
    }
];

let currentVillainIndex = 0;
let neutralizedCount = 0;

const senseSwitch = document.getElementById('spider-sense-switch');
const senseStatusBox = document.getElementById('sense-status-box');
const senseStatusText = document.getElementById('sense-status-text');
const senseOffLabel = document.getElementById('sense-off-label');
const senseOnLabel = document.getElementById('sense-on-label');

const villainThreatPanel = document.getElementById('villain-threat-panel');
const villainNameEl = document.getElementById('villain-name');
const villainIconEl = document.getElementById('villain-icon');
const villainLocationEl = document.getElementById('villain-location');
const villainDescEl = document.getElementById('villain-desc');
const villainThreatLevelEl = document.getElementById('villain-threat-level');
const threatScoreCountEl = document.getElementById('threat-score-count');
const interceptVillainBtn = document.getElementById('intercept-villain-btn');

function updateVillainDisplay() {
    const villain = villainsDatabase[currentVillainIndex];
    villainNameEl.textContent = villain.name;
    villainIconEl.textContent = villain.icon;
    villainLocationEl.textContent = `LOCATION: ${villain.location}`;
    villainDescEl.textContent = villain.desc;
    villainThreatLevelEl.textContent = villain.level;
    threatScoreCountEl.textContent = `THREATS NEUTRALIZED: ${neutralizedCount}`;
}

senseSwitch.addEventListener('click', function () {
    senseSwitch.classList.toggle('active');
    senseStatusBox.classList.toggle('active');
    document.body.classList.toggle('spider-sense-active');

    if (senseSwitch.classList.contains('active')) {
        senseStatusText.textContent = "⚡ SPIDER-SENSE ACTIVATED — NATIONAL VILLAIN RADAR LIVE!";
        senseOnLabel.classList.add('active');
        senseOffLabel.classList.remove('active');

        villainThreatPanel.classList.remove('hidden');
        updateVillainDisplay();
    } else {
        senseStatusText.textContent = "SPIDER-SENSE RADAR STANDBY";
        senseOnLabel.classList.remove('active');
        senseOffLabel.classList.add('active');

        villainThreatPanel.classList.add('hidden');
    }
});

interceptVillainBtn.addEventListener('click', function () {
    interceptVillainBtn.disabled = true;
    interceptVillainBtn.textContent = "LAUNCHING WEB ATTACK... 🕸️";

    setTimeout(function () {
        neutralizedCount++;
        interceptVillainBtn.textContent = "VILLAIN NEUTRALIZED & SECURED ✓";
        threatScoreCountEl.textContent = `THREATS NEUTRALIZED: ${neutralizedCount}`;

        setTimeout(function () {
            currentVillainIndex = (currentVillainIndex + 1) % villainsDatabase.length;
            updateVillainDisplay();
            interceptVillainBtn.disabled = false;
            interceptVillainBtn.textContent = "INTERCEPT & NEUTRALIZE NEXT VILLAIN 🕸️";
        }, 1200);

    }, 600);
});

const missionBtns = document.querySelectorAll('.mission-btn');

missionBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
        const missionId = btn.getAttribute('data-mission');
        const statusBadge = document.getElementById('mission-status-' + missionId);
        const missionCard = btn.closest('.mission-card');

        if (!missionCard.classList.contains('accepted')) {
            missionCard.classList.add('accepted');
            statusBadge.textContent = "STATUS: IN PROGRESS";
            btn.textContent = "MISSION ACCEPTED ✓";
            btn.style.background = "var(--spidey-red-primary)";
            btn.style.color = "#FFFFFF";
        } else {
            missionCard.classList.remove('accepted');
            statusBadge.textContent = "STATUS: WAITING";
            btn.textContent = "ACCEPT MISSION";
            btn.style.background = "";
            btn.style.color = "";
        }
    });
});

const suitCards = document.querySelectorAll('.suit-card');
const suitDisplayTitle = document.getElementById('suit-display-title');
const suitDisplayDesc = document.getElementById('suit-display-desc');
const suitEmblem = document.getElementById('suit-emblem');
const suitBadgeActive = document.getElementById('suit-badge-active');
const suitPreviewGraphic = document.getElementById('suit-preview-graphic');

const suitData = {
    classic: {
        title: "CLASSIC RED & BLUE",
        desc: "The timeless neighborhood suit built with flexible web-fibers, classic emblem, and integrated web-shooters.",
        emblem: "🕷️",
        badge: "CLASSIC SUIT ACTIVE",
        bg: "radial-gradient(circle, #FF001B 0%, #0038A8 100%)"
    },
    stealth: {
        title: "STEALTH DARK MODE SUIT",
        desc: "Built for night operations with sound-dampening fabric, light distortion, and tactical shadow armor.",
        emblem: "🦇",
        badge: "STEALTH SUIT ACTIVE",
        bg: "radial-gradient(circle, #2A2F3D 0%, #04060A 100%)"
    },
    future: {
        title: "ADVANCED NANO-SUIT",
        desc: "High-tech armor powered by Stark nanotech with automated web-wings and neural threat analytics.",
        emblem: "⚡",
        badge: "ADVANCED SUIT ACTIVE",
        bg: "radial-gradient(circle, #FF001B 0%, #FFD700 100%)"
    }
};

suitCards.forEach(function (card) {
    card.addEventListener('click', function () {
        suitCards.forEach(c => c.classList.remove('active'));

        card.classList.add('active');

        const suitKey = card.getAttribute('data-suit');
        const selectedSuit = suitData[suitKey];

        suitDisplayTitle.textContent = selectedSuit.title;
        suitDisplayDesc.textContent = selectedSuit.desc;
        suitEmblem.textContent = selectedSuit.emblem;
        suitBadgeActive.textContent = selectedSuit.badge;
        suitPreviewGraphic.style.background = selectedSuit.bg;
    });
});

const startSwingBtn = document.getElementById('start-swing-btn');
const swingingHero = document.getElementById('swinging-hero');
const swingStatusText = document.getElementById('swing-status-text');

startSwingBtn.addEventListener('click', function () {
    startSwingBtn.disabled = true;
    swingStatusText.textContent = "PATROLLING CITY...";

    swingingHero.classList.add('swung');

    setTimeout(function () {
        swingStatusText.textContent = "PATROL COMPLETE — SECTOR SECURE 🏙️";

        setTimeout(function () {
            swingingHero.classList.remove('swung');
            swingStatusText.textContent = "PATROL READY";
            startSwingBtn.disabled = false;
        }, 2000);

    }, 1500);
});

const adviceQuotes = [
    "Stay alert. The city needs you.",
    "With great power comes great responsibility.",
    "Sometimes the hardest part is getting back up.",
    "No matter how many times I get knocked down, I always get back up to protect the country.",
    "You can't think about saving the world until you take care of your neighborhood.",
    "Anyone can wear the mask. You could wear the mask.",
    "Keep moving forward, hero."
];

const getAdviceBtn = document.getElementById('get-advice-btn');
const adviceQuoteText = document.getElementById('advice-quote-text');

getAdviceBtn.addEventListener('click', function () {
    const randomIndex = Math.floor(Math.random() * adviceQuotes.length);
    const randomQuote = adviceQuotes[randomIndex];

    adviceQuoteText.style.opacity = '0';

    setTimeout(function () {
        adviceQuoteText.textContent = randomQuote;
        adviceQuoteText.style.opacity = '1';
    }, 200);
});

const finalSuitUpBtn = document.getElementById('final-suit-up-btn');
const ctaResponseMsg = document.getElementById('cta-response-msg');

finalSuitUpBtn.addEventListener('click', function () {
    ctaResponseMsg.textContent = "SPIDER-MAN DISPATCHED — DEFENDING THE NATION! 🕸️🚀";
    finalSuitUpBtn.textContent = "HERO IN ACTION ✓";
    finalSuitUpBtn.style.background = "var(--spidey-red-dark)";
});

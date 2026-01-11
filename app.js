// Retro Decision Maker - PWA Version
// 40 Retro Quotes - 20 Positive, 20 Negative

const POSITIVE_QUOTES = [
    "LOAD SUCCESS, 1, 1 ✓",
    "POKE 53280,1: YES!",
    "Ready. RUN DECISION: GO!",
    "Turbo mode activated! 🚀",
    "Guru Meditation avoided!",
    "10 PRINT 'YES!' 20 GOTO 10",
    "640K of good vibes!",
    "Insert Disk 2: SUCCESS",
    "No Error. Proceed!",
    "BASIC approves this!",
    "Checksum: POSITIVE ✓",
    "Loading complete: 100%",
    "Commodore says: DO IT!",
    "Amiga power engaged!",
    "SYNTAX OK - Execute!",
    "Floppy disk agrees!",
    "Modem connected: YES",
    "CLS: Clear for takeoff!",
    "Defragmented destiny!",
    "Sprite collision: WIN!"
];

const NEGATIVE_QUOTES = [
    "SYNTAX ERROR IN 10",
    "?REDO FROM START",
    "404 - Good idea not found",
    "Abort, Retry, FAIL?",
    "Guru Meditation #00000004",
    "POKE 53280,0: NOPE",
    "10 PRINT 'NO' 20 GOTO 10",
    "Insert Disk 3: MISSING",
    "?OUT OF MEMORY ERROR",
    "Checksum: NEGATIVE ✗",
    "Loading failed: 0%",
    "Atari disagrees strongly!",
    "Buffer overflow of doubt",
    "BREAK in line 42",
    "Disk read error: STOP",
    "Modem timeout: NO",
    "Turbo mode: DENIED",
    "Stack overflow detected",
    "?TYPE MISMATCH ERROR",
    "General Protection Fault!"
];

// DOM-Elemente
const decisionButton = document.getElementById('decision-button');
const resultImage = document.getElementById('result-image');
const quoteLabel = document.getElementById('quote-label');
const imageWrapper = document.querySelector('.image-wrapper');

// Blink-Animation State
let blinkInterval = null;
let blinkCount = 0;
const MAX_BLINKS = 6;
const BLINK_DURATION = 150;

/**
 * Startet die Blink-Animation für das Ergebnisbild
 */
function startBlinking() {
    blinkCount = 0;
    resultImage.classList.remove('hidden');
    resultImage.style.opacity = '1';
    
    blinkInterval = setInterval(() => {
        blinkCount++;
        const isVisible = blinkCount % 2 === 1;
        resultImage.style.opacity = isVisible ? '1' : '0';
        
        if (blinkCount >= MAX_BLINKS) {
            clearInterval(blinkInterval);
            resultImage.style.opacity = '1';
        }
    }, BLINK_DURATION);
}

/**
 * Zeigt das Entscheidungsergebnis an
 */
function showResult(isPositive) {
    // Bild setzen
    const imagePath = isPositive ? 'top.jpg' : 'flop.jpg';
    resultImage.src = imagePath;
    resultImage.alt = isPositive ? 'Positive Decision' : 'Negative Decision';
    
    // Quote setzen
    const quote = isPositive 
        ? POSITIVE_QUOTES[Math.floor(Math.random() * POSITIVE_QUOTES.length)]
        : NEGATIVE_QUOTES[Math.floor(Math.random() * NEGATIVE_QUOTES.length)];
    
    quoteLabel.textContent = quote;
    
    // Farben basierend auf Entscheidung
    quoteLabel.classList.remove('positive', 'negative');
    quoteLabel.classList.add(isPositive ? 'positive' : 'negative');
    
    // Elemente anzeigen
    imageWrapper.classList.add('visible');
    quoteLabel.classList.remove('hidden');
    
    // Blink-Animation starten
    startBlinking();
}

/**
 * Führt eine zufällige Entscheidung durch
 */
function makeDecision() {
    // Button während Animation deaktivieren
    decisionButton.disabled = true;
    
    // Aktuelles Ergebnis verstecken
    imageWrapper.classList.remove('visible');
    resultImage.classList.add('hidden');
    quoteLabel.classList.add('hidden');
    
    // Zufällige Entscheidung (true = YES/Positive, false = NO/Negative)
    const decision = Math.random() < 0.5;
    
    // Kurze Verzögerung für Spannung, dann Ergebnis anzeigen
    setTimeout(() => {
        showResult(decision);
        
        // Button nach Animation wieder aktivieren
        setTimeout(() => {
            decisionButton.disabled = false;
        }, 1000);
    }, 300);
}

// Event Listener
decisionButton.addEventListener('click', makeDecision);

// Touch-Optimierung: Verhindert doppelte Auslösung auf iOS
let lastTouchTime = 0;
decisionButton.addEventListener('touchend', (e) => {
    const currentTime = Date.now();
    if (currentTime - lastTouchTime < 300) {
        e.preventDefault();
        return;
    }
    lastTouchTime = currentTime;
    makeDecision();
});

// Keyboard-Support (Enter/Space)
decisionButton.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        if (!decisionButton.disabled) {
            makeDecision();
        }
    }
});

// Fehlerbehandlung für Bilder
resultImage.addEventListener('error', () => {
    // Fallback wenn Bild nicht geladen werden kann
    imageWrapper.innerHTML = '<div style="font-size: 48px; display: flex; align-items: center; justify-content: center; height: 100%;">📸</div>';
});

// Verhindert Kontextmenü auf langem Touch (iOS)
document.addEventListener('contextmenu', (e) => {
    e.preventDefault();
});

// Verhindert Text-Selektion beim Touch (iOS)
document.addEventListener('selectstart', (e) => {
    e.preventDefault();
});

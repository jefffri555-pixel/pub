// Game state
let currentStage = 0;
const stages = ['intro', 'gallery', 'valentine', 'celebration'];
let audioPlaying = false;

// DOM Elements
const musicBtn = document.getElementById('music-toggle');
const musicIcon = musicBtn.querySelector('span');
const audio = document.getElementById('bg-music');
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const yesText = document.getElementById('yes-text');

// "No" button funny texts
const noTexts = [
    "Are you sure?",
    "Think again!",
    "Ipadi panatha! 🥺",
    "Pretty please?",
    "Ahhan Aprm!!",
    "Have a heart! 💔",
    "Aluthiruven Naa...",
    "Epadi Thano",
    "Enaku vera option illa!"
];
let noClickCount = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    // Start background roses
    setInterval(createRose, 500);

    // Initial positioning for photo stack (random scattering)
    resetPhotoStack();

    // --- NEW: Overlay "Click to Enter" Logic ---
    const overlay = document.getElementById('welcome-overlay');

    // Function to start the experience
    if (overlay) {
        const startExperience = () => {
            // 1. Play Music
            audio.play().then(() => {
                audioPlaying = true;
                musicIcon.textContent = '⏸️';
                musicBtn.classList.add('animate-pulse');
            }).catch(e => {
                console.log("Audio play failed initially", e);
            });

            // 2. Hide Overlay
            overlay.style.opacity = '0';
            overlay.style.pointerEvents = 'none'; // Prevent further clicks

            // 3. Remove from DOM after fade out
            setTimeout(() => {
                overlay.remove();
            }, 1000);
        };

        // Listen for click/touch on the overlay
        overlay.addEventListener('click', startExperience);
        overlay.addEventListener('touchstart', startExperience, { passive: false });
    }
});

// Photo Stack Logic
let currentPhotoIndex = 1; // Start from p1
const totalPhotos = 5;

function nextPhoto() {
    // Current top photo
    const currentPhoto = document.getElementById(`p${currentPhotoIndex}`);

    // Animate it flying away (random direction)
    const randomX = Math.random() * 200 - 100; // -100 to 100
    const randomRotate = Math.random() * 60 - 30; // -30 to 30deg

    currentPhoto.style.transform = `translate(${randomX}px, 100vh) rotate(${randomRotate}deg)`;
    currentPhoto.style.opacity = '0';
    currentPhoto.style.zIndex = '0'; // Move to bottom effectively

    // Increment index
    currentPhotoIndex++;

    // Check if we went through all photos
    if (currentPhotoIndex > totalPhotos) {
        // Reset stack after short delay
        setTimeout(() => {
            resetPhotoStack();
            currentPhotoIndex = 1;
        }, 1000);
    }
}

function resetPhotoStack() {
    const zIndices = [50, 40, 30, 20, 10];

    for (let i = 1; i <= totalPhotos; i++) {
        const photo = document.getElementById(`p${i}`);

        // Reset properties
        if (photo) {
            photo.style.opacity = '1';
            photo.style.zIndex = zIndices[i - 1];

            // Small random rotation for "messy pile" look
            const randomRot = Math.random() * 10 - 5; // -5 to 5deg
            photo.style.transform = `translate(0, 0) rotate(${randomRot}deg) scale(1)`;
        }
    }
}

// Music Toggle
function toggleMusic() {
    if (audio.paused) {
        audio.play().then(() => {
            audioPlaying = true;
            musicIcon.textContent = '⏸️';
            musicBtn.classList.add('animate-pulse');
        }).catch(e => {
            console.error("Audio play failed", e);
            alert("Please interact with the document first to play audio!");
        });
    } else {
        audio.pause();
        audioPlaying = false;
        musicIcon.textContent = '🎵';
        musicBtn.classList.remove('animate-pulse');
    }
}

// Navigation
function nextStage() {
    // Try to auto-play music on first interaction
    if (!audioPlaying) {
        toggleMusic();
    }

    const currentId = stages[currentStage];
    const nextId = stages[currentStage + 1];

    if (nextId) {
        document.getElementById(currentId).classList.remove('visible');
        document.getElementById(currentId).classList.add('hidden');

        document.getElementById(nextId).classList.remove('hidden');

        setTimeout(() => {
            document.getElementById(nextId).classList.add('visible');
        }, 50);

        currentStage++;
    }
}

// Valentine Logic
function handleNo() {
    noClickCount++;

    // Make Yes button bigger
    const currentSize = parseFloat(window.getComputedStyle(yesBtn).fontSize);
    const newSize = currentSize * 1.3; // Grow by 30%
    yesBtn.style.fontSize = `${newSize}px`;

    // Ensure button stays visible
    setTimeout(() => {
        yesBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 100);

    // Update No button text
    if (noClickCount < noTexts.length) {
        noBtn.textContent = noTexts[noClickCount];
    } else {
        noBtn.textContent = "Okay fine...";
        if (noClickCount > 8) {
            noBtn.style.display = 'none';
        }
    }
}

function handleYes() {
    createExplosion(window.innerWidth / 2, window.innerHeight / 2);
    nextStage(); // Go to celebration
}

// Visual Effects
function createRose() {
    const rose = document.createElement('div');
    rose.classList.add('bg-rose');
    rose.innerHTML = Math.random() < 0.5 ? '🌹' : '✨';
    rose.style.left = Math.random() * 100 + 'vw';
    rose.style.animationDuration = Math.random() * 5 + 8 + 's';
    rose.style.fontSize = Math.random() * 20 + 20 + 'px';

    // Random gold variation
    const goldShades = ['#D4AF37', '#FFD700', '#C5A028'];
    rose.style.color = goldShades[Math.floor(Math.random() * goldShades.length)];

    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 12000);
}

function createExplosion(x, y) {
    // Confetti explosion (Gold, Burgundy, Cream)
    const colors = ['#D4AF37', '#800020', '#F5E6CC', '#FFD700', '#ffffff'];

    for (let i = 0; i < 100; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        particle.style.width = '10px';
        particle.style.height = '10px';
        particle.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        particle.style.borderRadius = '50%';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '9999';

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 200 + 50;
        const tx = Math.cos(angle) * velocity;
        const ty = Math.sin(angle) * velocity;

        document.body.appendChild(particle);

        const animation = particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
        ], {
            duration: 1000 + Math.random() * 500,
            easing: 'cubic-bezier(0, .9, .57, 1)'
        });

        animation.onfinish = () => particle.remove();
    }
}

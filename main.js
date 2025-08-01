// Birthday Webpage JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initializeSlideshow();
    initializeConfetti();
    initializeAudio();
    initializeFloatingElements();
    createWelcomeMessage();
    addMusicVisualizer();
});

// Slideshow functionality
let currentSlideIndex = 0;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
let slideInterval;

function initializeSlideshow() {
    // Auto-advance slides every 4 seconds
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 4000);
    
    // Pause auto-advance on hover
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        slideshowContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(() => {
                changeSlide(1);
            }, 4000);
        });
    }
}

function changeSlide(direction) {
    // Hide current slide
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Calculate new slide index
    currentSlideIndex += direction;
    
    if (currentSlideIndex >= slides.length) {
        currentSlideIndex = 0;
    } else if (currentSlideIndex < 0) {
        currentSlideIndex = slides.length - 1;
    }
    
    // Show new slide
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
}

function currentSlide(slideNumber) {
    // Hide current slide
    slides[currentSlideIndex].classList.remove('active');
    indicators[currentSlideIndex].classList.remove('active');
    
    // Set new slide
    currentSlideIndex = slideNumber - 1;
    
    // Show new slide
    slides[currentSlideIndex].classList.add('active');
    indicators[currentSlideIndex].classList.add('active');
    
    // Reset auto-advance timer
    clearInterval(slideInterval);
    slideInterval = setInterval(() => {
        changeSlide(1);
    }, 4000);
}

// Confetti Animation
function initializeConfetti() {
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Confetti particles
    const confettiPieces = [];
    const confettiColors = ['#FF6B6B', '#4ECDC4', '#45B7D1', '#96CEB4', '#FFEAA7', '#DDA0DD', '#98D8C8'];
    
    // Create confetti piece
    function createConfetti() {
        return {
            x: Math.random() * canvas.width,
            y: -10,
            width: Math.random() * 6 + 4,
            height: Math.random() * 6 + 4,
            color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
            speed: Math.random() * 3 + 2,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 5 + 2
        };
    }
    
    // Add initial confetti
    for (let i = 0; i < 50; i++) {
        confettiPieces.push(createConfetti());
    }
    
    // Update confetti
    function updateConfetti() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        for (let i = confettiPieces.length - 1; i >= 0; i--) {
            const piece = confettiPieces[i];
            
            // Update position
            piece.y += piece.speed;
            piece.rotation += piece.rotationSpeed;
            
            // Draw confetti piece
            ctx.save();
            ctx.translate(piece.x + piece.width / 2, piece.y + piece.height / 2);
            ctx.rotate(piece.rotation * Math.PI / 180);
            ctx.fillStyle = piece.color;
            ctx.fillRect(-piece.width / 2, -piece.height / 2, piece.width, piece.height);
            ctx.restore();
            
            // Remove if off screen and add new one
            if (piece.y > canvas.height) {
                confettiPieces.splice(i, 1);
                confettiPieces.push(createConfetti());
            }
        }
        
        requestAnimationFrame(updateConfetti);
    }
    
    updateConfetti();
    
    // Add extra burst of confetti every 10 seconds
    setInterval(() => {
        for (let i = 0; i < 20; i++) {
            confettiPieces.push(createConfetti());
        }
    }, 10000);
}

// Audio Controls with Autoplay
function initializeAudio() {
    const audioToggle = document.getElementById('audio-toggle');
    const audio = document.getElementById('birthday-song');
    const volumeSlider = document.getElementById('volume-slider');
    let isPlaying = false;
    let autoplayAttempted = false;
    
    if (audioToggle && audio) {
        // Set initial volume
        audio.volume = 0.7;
        
        // Volume control
        if (volumeSlider) {
            volumeSlider.addEventListener('input', function() {
                audio.volume = this.value;
            });
        }
        
        // Try autoplay on page load
        setTimeout(() => {
            tryAutoplay();
        }, 1000);
        
        function tryAutoplay() {
            if (!autoplayAttempted) {
                autoplayAttempted = true;
                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        audioToggle.textContent = '⏸️';
                        audioToggle.classList.add('playing');
                        isPlaying = true;
                        console.log('Autoplay successful! 🎵');
                    }).catch(error => {
                        console.log('Autoplay blocked by browser. User interaction required.');
                        audioToggle.textContent = '▶️';
                        // Show a subtle notification
                        showAutoplayNotification();
                    });
                }
            }
        }
        
        // Manual play/pause toggle
        audioToggle.addEventListener('click', function() {
            if (isPlaying) {
                audio.pause();
                audioToggle.textContent = '▶️';
                audioToggle.classList.remove('playing');
                isPlaying = false;
            } else {
                const playPromise = audio.play();
                if (playPromise !== undefined) {
                    playPromise.then(() => {
                        audioToggle.textContent = '⏸️';
                        audioToggle.classList.add('playing');
                        isPlaying = true;
                    }).catch(error => {
                        console.log('Audio play failed:', error);
                        audioToggle.textContent = '❌';
                        setTimeout(() => {
                            audioToggle.textContent = '▶️';
                        }, 2000);
                    });
                }
            }
        });
        
        // Handle audio ended (restart because of loop)
        audio.addEventListener('ended', function() {
            audioToggle.textContent = '🎵';
            audioToggle.classList.remove('playing');
            isPlaying = false;
        });
        
        // Handle successful load
        audio.addEventListener('loadeddata', function() {
            console.log('Audio loaded successfully!');
        });
        
        // Handle audio errors
        audio.addEventListener('error', function(e) {
            console.log('Audio error:', e);
            audioToggle.textContent = '🚫';
            setTimeout(() => {
                audioToggle.style.opacity = '0.5';
            }, 1000);
        });
        
        // Try autoplay on any user interaction
        document.addEventListener('click', function() {
            if (!isPlaying && !autoplayAttempted) {
                tryAutoplay();
            }
        }, { once: true });
        
        document.addEventListener('keydown', function() {
            if (!isPlaying && !autoplayAttempted) {
                tryAutoplay();
            }
        }, { once: true });
    }
}

// Enhanced floating elements
function initializeFloatingElements() {
    const floatingElements = document.querySelectorAll('.floating-emoji');
    
    floatingElements.forEach((element, index) => {
        // Add random movement
        setInterval(() => {
            const randomX = Math.random() * 20 - 10; // -10 to 10px
            const randomY = Math.random() * 20 - 10; // -10 to 10px
            element.style.transform = `translate(${randomX}px, ${randomY}px) scale(${0.8 + Math.random() * 0.4})`;
        }, 3000 + index * 500);
        
        // Add click interaction
        element.addEventListener('click', function() {
            this.style.animation = 'none';
            this.style.transform = 'scale(1.5) rotate(360deg)';
            this.style.transition = 'all 0.5s ease';
            
            setTimeout(() => {
                this.style.animation = '';
                this.style.transform = '';
                this.style.transition = '';
            }, 500);
        });
    });
}

// Add smooth scrolling for better UX
function smoothScroll() {
    document.documentElement.style.scrollBehavior = 'smooth';
}

// Birthday surprise effects
function triggerBirthdayBurst() {
    // Create extra confetti burst
    const canvas = document.getElementById('confetti-canvas');
    const ctx = canvas.getContext('2d');
    
    // Add 50 extra confetti pieces
    for (let i = 0; i < 50; i++) {
        const confetti = {
            x: Math.random() * canvas.width,
            y: -10,
            width: Math.random() * 8 + 6,
            height: Math.random() * 8 + 6,
            color: '#FFD700', // Gold color for special effect
            speed: Math.random() * 4 + 3,
            rotation: Math.random() * 360,
            rotationSpeed: Math.random() * 8 + 4
        };
        // Add to global confetti array if it exists
        if (window.confettiPieces) {
            window.confettiPieces.push(confetti);
        }
    }
    
    // Add glowing effect to title
    const title = document.querySelector('.glowing-text');
    if (title) {
        title.style.animation = 'glow 0.5s ease-in-out infinite alternate';
    }
}

// Trigger special effects on page load
setTimeout(() => {
    triggerBirthdayBurst();
}, 2000);

// Add easter egg - click on title for extra effects
document.addEventListener('DOMContentLoaded', function() {
    const title = document.querySelector('.glowing-text');
    if (title) {
        title.addEventListener('click', function() {
            triggerBirthdayBurst();
            
            // Add heart animation
            const heart = document.createElement('div');
            heart.innerHTML = '❤️';
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = '3rem';
            heart.style.zIndex = '1001';
            heart.style.pointerEvents = 'none';
            heart.style.animation = 'heartBeat 1s ease-in-out';
            document.body.appendChild(heart);
            
            setTimeout(() => {
                document.body.removeChild(heart);
            }, 1000);
        });
    }
});

// Add heart beat animation
const style = document.createElement('style');
style.textContent = `
    @keyframes heartBeat {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        50% { transform: translate(-50%, -50%) scale(1.2); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(1.5); opacity: 0; }
    }
`;
document.head.appendChild(style);

// Performance optimization - reduce animations on slower devices
if (navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4) {
    document.body.classList.add('reduced-motion');
    
    const reducedMotionStyle = document.createElement('style');
    reducedMotionStyle.textContent = `
        .reduced-motion * {
            animation-duration: 0.5s !important;
            transition-duration: 0.2s !important;
        }
    `;
    document.head.appendChild(reducedMotionStyle);
}

// Accessibility improvements
document.addEventListener('keydown', function(e) {
    // Allow keyboard navigation for slideshow
    if (e.key === 'ArrowLeft') {
        changeSlide(-1);
    } else if (e.key === 'ArrowRight') {
        changeSlide(1);
    } else if (e.key === ' ') {
        // Spacebar to pause/play audio
        e.preventDefault();
        document.getElementById('audio-toggle').click();
    }
});

// Preload images for smoother experience
function preloadImages() {
    const images = [
        'assets/1.jpg',
        'assets/photo_2025-08-01_21-48-19.jpg'
    ];
    
    images.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

preloadImages();

// Show autoplay notification
function showAutoplayNotification() {
    const notification = document.createElement('div');
    notification.innerHTML = '🎵 Click anywhere to play birthday music!';
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: rgba(255, 107, 107, 0.95);
        color: white;
        padding: 15px 20px;
        border-radius: 25px;
        font-size: 14px;
        font-weight: 500;
        z-index: 1000;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        animation: slideInNotification 0.5s ease-out;
        cursor: pointer;
        backdrop-filter: blur(10px);
    `;
    
    document.body.appendChild(notification);
    
    // Auto-remove after 8 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutNotification 0.5s ease-in forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 500);
    }, 8000);
    
    // Remove on click
    notification.addEventListener('click', () => {
        notification.style.animation = 'slideOutNotification 0.3s ease-in forwards';
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    });
}

// Create welcome message animation
function createWelcomeMessage() {
    setTimeout(() => {
        const welcomeMsg = document.createElement('div');
        welcomeMsg.innerHTML = '🎂 Welcome to Victor Sir\'s Birthday Celebration! 🎉';
        welcomeMsg.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px 40px;
            border-radius: 50px;
            font-size: 18px;
            font-weight: 600;
            z-index: 1001;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
            animation: welcomePulse 3s ease-in-out;
            text-align: center;
            backdrop-filter: blur(15px);
            border: 2px solid rgba(255, 255, 255, 0.2);
        `;
        
        document.body.appendChild(welcomeMsg);
        
        setTimeout(() => {
            welcomeMsg.style.animation = 'fadeOut 1s ease-in forwards';
            setTimeout(() => {
                document.body.removeChild(welcomeMsg);
            }, 1000);
        }, 4000);
    }, 500);
}

// Add music visualizer effect
function addMusicVisualizer() {
    const audioControls = document.querySelector('.audio-controls');
    if (audioControls) {
        // Create visualizer bars
        const visualizer = document.createElement('div');
        visualizer.className = 'music-visualizer';
        visualizer.style.cssText = `
            display: flex;
            align-items: end;
            height: 30px;
            gap: 2px;
            margin-top: 5px;
            opacity: 0;
            transition: opacity 0.3s ease;
        `;
        
        // Create 5 bars
        for (let i = 0; i < 5; i++) {
            const bar = document.createElement('div');
            bar.style.cssText = `
                width: 3px;
                background: linear-gradient(to top, #667eea, #764ba2);
                border-radius: 2px;
                animation: musicBar 0.8s ease-in-out infinite alternate;
                animation-delay: ${i * 0.1}s;
            `;
            visualizer.appendChild(bar);
        }
        
        audioControls.appendChild(visualizer);
        
        // Show visualizer when music is playing
        const audio = document.getElementById('birthday-song');
        const audioToggle = document.getElementById('audio-toggle');
        
        if (audio && audioToggle) {
            audio.addEventListener('play', () => {
                visualizer.style.opacity = '1';
            });
            
            audio.addEventListener('pause', () => {
                visualizer.style.opacity = '0';
            });
        }
    }
}

// Add more animation keyframes
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideInNotification {
        from {
            transform: translateX(300px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutNotification {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(300px);
            opacity: 0;
        }
    }
    
    @keyframes welcomePulse {
        0% {
            transform: translate(-50%, -50%) scale(0);
            opacity: 0;
        }
        20% {
            transform: translate(-50%, -50%) scale(1.1);
            opacity: 1;
        }
        80% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
        100% {
            transform: translate(-50%, -50%) scale(1);
            opacity: 1;
        }
    }
    
    @keyframes musicBar {
        from {
            height: 5px;
        }
        to {
            height: 25px;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%) scale(1);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -50%) scale(0.5);
        }
    }
`;
document.head.appendChild(additionalStyles);

// Enhanced confetti burst for special occasions
function createSpecialConfettiBurst() {
    const canvas = document.getElementById('confetti-canvas');
    if (canvas) {
        const specialColors = ['#FFD700', '#FF69B4', '#00CED1', '#FF6347', '#9370DB'];
        
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const confetti = {
                    x: Math.random() * canvas.width,
                    y: -20,
                    width: Math.random() * 10 + 8,
                    height: Math.random() * 10 + 8,
                    color: specialColors[Math.floor(Math.random() * specialColors.length)],
                    speed: Math.random() * 5 + 4,
                    rotation: Math.random() * 360,
                    rotationSpeed: Math.random() * 10 + 5
                };
                
                if (window.confettiPieces) {
                    window.confettiPieces.push(confetti);
                }
            }, i * 50);
        }
    }
}

// Trigger special burst every 30 seconds
setInterval(createSpecialConfettiBurst, 30000);

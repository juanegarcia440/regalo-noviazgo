/* ==========================================================================
   INTERACTIVE SCRIPT - ANIVERSARIO LA BONITA & EL GRASSHOPPER
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // ----------------------------------------------------------------------
    // PARTICLE BACKGROUND CANVAS
    // ----------------------------------------------------------------------
    const canvas = document.getElementById("particles-canvas");
    const ctx = canvas.getContext("2d");
    let particles = [];

    // Resize canvas
    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    // Particle Class (Hearts & Stars)
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 100;
            this.type = Math.random() > 0.6 ? 'heart' : 'star';
            this.size = Math.random() * 12 + 6;
            this.speedY = Math.random() * 0.8 + 0.3;
            this.speedX = Math.random() * 0.4 - 0.2;
            this.opacity = Math.random() * 0.5 + 0.2;
            this.color = this.type === 'heart' 
                ? `rgba(255, ${Math.floor(Math.random() * 80 + 50)}, ${Math.floor(Math.random() * 120 + 100)}, ${this.opacity})` // Pinkish red
                : `rgba(255, 230, ${Math.floor(Math.random() * 100 + 155)}, ${this.opacity})`; // Golden warm star
            this.angle = Math.random() * Math.PI;
            this.spinSpeed = Math.random() * 0.02 - 0.01;
        }

        update() {
            this.y -= this.speedY;
            this.x += this.speedX + Math.sin(this.y / 30) * 0.2; // Wavy drift
            this.angle += this.spinSpeed;

            // Recycle particle when it goes off screen
            if (this.y < -30) {
                this.y = canvas.height + 20;
                this.x = Math.random() * canvas.width;
                this.opacity = Math.random() * 0.5 + 0.2;
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.angle);
            ctx.fillStyle = this.color;

            if (this.type === 'heart') {
                // Draw heart
                ctx.beginPath();
                const d = this.size;
                ctx.moveTo(0, d / 4);
                ctx.quadraticCurveTo(0, 0, d / 2, 0);
                ctx.quadraticCurveTo(d, 0, d, d / 4);
                ctx.quadraticCurveTo(d, d / 2, d / 2, d * 0.8);
                ctx.quadraticCurveTo(0, d / 2, 0, d / 4);
                ctx.closePath();
                ctx.fill();
            } else {
                // Draw soft glowing star (4-point cross star)
                ctx.beginPath();
                const r = this.size / 2;
                ctx.moveTo(0, -r);
                ctx.quadraticCurveTo(0, 0, r, 0);
                ctx.quadraticCurveTo(0, 0, 0, r);
                ctx.quadraticCurveTo(0, 0, -r, 0);
                ctx.quadraticCurveTo(0, 0, 0, -r);
                ctx.closePath();
                ctx.fill();
            }
            ctx.restore();
        }
    }

    // Initialize particles
    const particleCount = 45;
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
        // Stagger their initial heights so they don't all rise from the bottom at once
        particles[i].y = Math.random() * canvas.height;
    }

    // Animation Loop
    function animateParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateParticles);
    }
    animateParticles();

    // ----------------------------------------------------------------------
    // BOX SPARKLE DUST GENERATOR
    // ----------------------------------------------------------------------
    const sparklesContainer = document.querySelector(".sparkles-container");
    function createBoxSparkle() {
        if (!sparklesContainer) return;
        const sparkle = document.createElement("div");
        sparkle.classList.add("sparkle");
        
        // Random relative offsets
        const x = Math.random() * 200 - 100;
        const y = Math.random() * 200 - 100;
        
        sparkle.style.setProperty('--x', `${x}px`);
        sparkle.style.setProperty('--y', `${y}px`);
        
        // Random start position within container
        sparkle.style.left = `${Math.random() * 100}%`;
        sparkle.style.top = `${Math.random() * 100}%`;
        
        sparkle.style.animationDuration = `${Math.random() * 1 + 1}s`;
        
        sparklesContainer.appendChild(sparkle);
        
        setTimeout(() => {
            sparkle.remove();
        }, 1500);
    }

    // Emit box sparkles periodically
    let boxSparkleTimer = setInterval(createBoxSparkle, 300);

    // ----------------------------------------------------------------------
    // CONFETTI BURST (ON BOX OPEN)
    // ----------------------------------------------------------------------
    function burstConfetti() {
        const hearts = ["❤️", "💖", "💝", "💛", "✨", "🌸", "💕"];
        const count = 75;
        
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement("div");
            confetti.classList.add("confetti-heart");
            confetti.innerText = hearts[Math.floor(Math.random() * hearts.length)];
            
            // Start at box position
            const triggerRect = document.getElementById("gift-trigger").getBoundingClientRect();
            confetti.style.left = `${triggerRect.left + triggerRect.width / 2}px`;
            confetti.style.top = `${triggerRect.top + window.scrollY + 50}px`;
            
            // Random horizontal trajectory and delays
            const xOffset = Math.random() * 300 - 150; // Random drift
            confetti.style.setProperty('--x-drift', `${xOffset}px`);
            
            // Set styles dynamically
            confetti.style.left = `${triggerRect.left + triggerRect.width / 2 + (Math.random() * 40 - 20)}px`;
            
            const speed = Math.random() * 1.5 + 1.5;
            confetti.style.animation = `fall ${speed}s cubic-bezier(0.1, 0.8, 0.3, 1) forwards`;
            
            // Random size & rotation
            confetti.style.transform = `rotate(${Math.random() * 360}deg) scale(${Math.random() * 0.8 + 0.6})`;
            
            document.body.appendChild(confetti);
            
            setTimeout(() => {
                confetti.remove();
            }, speed * 1000);
        }
    }

    // ----------------------------------------------------------------------
    // GIFT BOX CLICKS / EVENTS
    // ----------------------------------------------------------------------
    const giftTrigger = document.getElementById("gift-trigger");
    const giftBox = document.getElementById("gift-box");
    const giftContent = document.getElementById("gift-content");
    const instruction = document.querySelector(".scenario-instruction");
    const closeBtn = document.getElementById("close-gift-btn");

    const audio = document.getElementById("romantic-audio");
    const playBtn = document.getElementById("play-btn");
    const playIcon = playBtn.querySelector(".play-icon");
    const pauseIcon = playBtn.querySelector(".pause-icon");
    const vinylRecord = document.getElementById("vinyl-record");
    const vinylArm = document.getElementById("vinyl-arm");

    giftTrigger.addEventListener("click", () => {
        if (!giftTrigger.classList.contains("opened")) {
            // Mark as opened
            giftTrigger.classList.add("opened");
            
            // Erupt confetti and hearts
            burstConfetti();
            
            // Stop box sparkles to focus on open state
            clearInterval(boxSparkleTimer);
            
            // Play audio immediately (guarantees autoplay policy compliance!)
            playAudio();
            
            // Soft slide out of instruction text
            if (instruction) {
                instruction.style.opacity = "0";
                setTimeout(() => instruction.classList.add("hidden"), 500);
            }
            
            // Reveal inner content card with delay
            setTimeout(() => {
                giftContent.classList.remove("hidden");
                giftContent.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 600);
        }
    });

    closeBtn.addEventListener("click", (e) => {
        e.stopPropagation(); // Avoid triggering wrapper click
        
        // Hide card
        giftContent.classList.add("hidden");
        
        // Return box to normal state
        giftTrigger.classList.remove("opened");
        
        // Restart sparkles
        clearInterval(boxSparkleTimer);
        boxSparkleTimer = setInterval(createBoxSparkle, 300);
        
        // Show instruction again
        if (instruction) {
            instruction.classList.remove("hidden");
            setTimeout(() => instruction.style.opacity = "1", 50);
        }
        
        // Pause audio
        pauseAudio();
    });

    // ----------------------------------------------------------------------
    // AUDIO PLAYER LOGIC
    // ----------------------------------------------------------------------
    const progressContainer = document.getElementById("progress-container");
    const progressBar = document.getElementById("progress-bar");
    const trackTime = document.getElementById("track-time");
    const volumeSlider = document.getElementById("volume-slider");

    // Play Audio Helper
    function playAudio() {
        audio.play().then(() => {
            // Update UI elements
            playIcon.classList.add("hidden");
            pauseIcon.classList.remove("hidden");
            vinylRecord.classList.add("playing");
            vinylArm.classList.add("playing");
        }).catch(err => {
            console.log("Autoplay was blocked or audio failed to load: ", err);
        });
    }

    // Pause Audio Helper
    function pauseAudio() {
        audio.pause();
        playIcon.classList.remove("hidden");
        pauseIcon.classList.add("hidden");
        vinylRecord.classList.remove("playing");
        vinylArm.classList.remove("playing");
    }

    // Toggle Play/Pause button click
    playBtn.addEventListener("click", () => {
        if (audio.paused) {
            playAudio();
        } else {
            pauseAudio();
        }
    });

    // Format seconds into MM:SS
    function formatTime(secs) {
        const minutes = Math.floor(secs / 60) || 0;
        const seconds = Math.floor(secs % 60) || 0;
        return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
    }

    // Audio progress updates
    audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
            const percent = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = `${percent}%`;
            trackTime.innerText = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        }
    });

    // Load track duration once metadata is available
    audio.addEventListener("loadedmetadata", () => {
        trackTime.innerText = `0:00 / ${formatTime(audio.duration)}`;
    });

    // Handle progress seeking
    progressContainer.addEventListener("click", (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        if (duration) {
            audio.currentTime = (clickX / width) * duration;
        }
    });

    // Volume Adjustment
    volumeSlider.addEventListener("input", () => {
        audio.volume = volumeSlider.value;
    });

    // ----------------------------------------------------------------------
    // MP3 FILE UPLOAD & IN-MEMORY PLAYER CARRIER
    // ----------------------------------------------------------------------
    const fileInput = document.getElementById("mp3-file-input");
    const fileNameDisplay = document.getElementById("file-name-display");
    const trackNameElement = document.getElementById("current-track-name");

    fileInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            // Check file type
            if (file.type === "audio/mp3" || file.type === "audio/mpeg") {
                // Revoke old object URL if exists to clear memory
                if (audio.src && audio.src.startsWith("blob:")) {
                    URL.revokeObjectURL(audio.src);
                }

                // Create blob URL for local file
                const fileURL = URL.createObjectURL(file);
                
                // Load song into audio tag
                audio.src = fileURL;
                audio.load();

                // Display file information
                fileNameDisplay.innerText = `Cargado: ${file.name}`;
                trackNameElement.innerText = file.name.replace(/\.[^/.]+$/, ""); // Strip extension
                
                // Play immediately
                playAudio();
            } else {
                alert("Por favor, selecciona un archivo MP3 válido.");
            }
        }
    });

    // ----------------------------------------------------------------------
    // LOCAL STORAGE FOR CITY MEMORIES
    // ----------------------------------------------------------------------
    const memoryInputs = document.querySelectorAll(".memory-input");

    // Load stored memories on boot
    memoryInputs.forEach(input => {
        const cityKey = input.getAttribute("data-city");
        const storedMemory = localStorage.getItem(`memory_${cityKey}`);
        if (storedMemory) {
            input.value = storedMemory;
        }

        // Save memory on type/change
        input.addEventListener("input", (e) => {
            localStorage.setItem(`memory_${cityKey}`, e.target.value);
        });
    });

    // Add a simple animation effect on scroll for timeline items
    const timelineItems = document.querySelectorAll(".city-card-wrapper");
    const observerOptions = {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                // Animate the node scale-up
                const node = entry.target.querySelector(".city-node");
                if (node) {
                    node.style.transform = "scale(1.15)";
                    setTimeout(() => node.style.transform = "", 400);
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    timelineItems.forEach(item => {
        observer.observe(item);
    });
});

// Force scroll to top on load to prevent jumping issues with Lenis/GSAP
window.history.scrollRestoration = 'manual';
window.scrollTo(0, 0);

// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis (Smooth Scrolling)
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
});

function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});
gsap.ticker.lagSmoothing(0, 0);

// Ensure we are at the top when starting
lenis.scrollTo(0, { immediate: true });

// --- Custom Cursor ---
const cursor = document.querySelector('.cursor');
const cursorFollower = document.querySelector('.cursor-follower');
const magneticLinks = document.querySelectorAll('.magnetic-link, .btn, .program-card');

document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0.1 });
    gsap.to(cursorFollower, { x: e.clientX, y: e.clientY, duration: 0.3 });
});

magneticLinks.forEach(link => {
    link.addEventListener('mouseenter', () => {
        cursorFollower.classList.add('hover-active');
    });
    link.addEventListener('mouseleave', () => {
        cursorFollower.classList.remove('hover-active');
        gsap.to(link, { x: 0, y: 0, duration: 0.5, ease: "power2.out" });
    });
    
    if(link.classList.contains('btn') || link.classList.contains('magnetic-link')) {
        link.addEventListener('mousemove', (e) => {
            const rect = link.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            gsap.to(link, { x: x * 0.3, y: y * 0.3, duration: 0.5, ease: "power2.out" });
        });
    }
});

// --- Loader Animation ---
window.addEventListener('load', () => {
    window.scrollTo(0, 0);
    lenis.scrollTo(0, { immediate: true });
    
    const tl = gsap.timeline();
    
    tl.to('.loader-progress', { width: '100%', duration: 1.5, ease: "power2.inOut" })
      .to('.loader', { yPercent: -100, duration: 1, ease: "expo.inOut" })
      .from('.hero-title', { y: 100, opacity: 0, duration: 1, ease: "power3.out" }, "-=0.5")
      .from('.hero-subtitle', { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6")
      .from('.hero-btns', { y: 50, opacity: 0, duration: 0.8, ease: "power3.out" }, "-=0.6");
});

// --- Animated Text Replacement in Hero ---
const words = ["Health", "Strength", "Discipline", "Fitness", "Endurance"];
let i = 0;
setInterval(() => {
    i = (i + 1) % words.length;
    const animatedText = document.querySelector('.animated-text');
    if(animatedText) {
        gsap.to(animatedText, {
            opacity: 0,
            y: 20,
            duration: 0.4,
            onComplete: () => {
                animatedText.textContent = words[i];
                gsap.to(animatedText, { opacity: 1, y: 0, duration: 0.4 });
            }
        });
    }
}, 3000);

// --- Navbar Scroll Effect ---
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// --- Parallax Backgrounds ---
gsap.to('.hero-bg', {
    yPercent: 30,
    ease: "none",
    scrollTrigger: {
        trigger: '.hero',
        start: "top top",
        end: "bottom top",
        scrub: true
    }
});

gsap.to('.about-image', {
    yPercent: 20,
    ease: "none",
    scrollTrigger: {
        trigger: '.about',
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});

gsap.to('.cta-bg', {
    yPercent: -20,
    ease: "none",
    scrollTrigger: {
        trigger: '.cta-section',
        start: "top bottom",
        end: "bottom top",
        scrub: true
    }
});

// --- Text Split Animation ---
setTimeout(() => {
    const splitTexts = document.querySelectorAll('.split-text');
    splitTexts.forEach(text => {
        if(typeof SplitType !== 'undefined') {
            const split = new SplitType(text, { types: 'words, chars' });
            
            gsap.from(split.chars, {
                opacity: 0,
                y: 50,
                rotateX: -90,
                stagger: 0.02,
                duration: 0.8,
                ease: "back.out(1.7)",
                scrollTrigger: {
                    trigger: text,
                    start: "top 85%",
                }
            });
        }
    });
}, 100);

// --- Infinite Marquee ---
const marqueeInner = document.querySelector('.marquee-inner');
if(marqueeInner) {
    gsap.to(marqueeInner, {
        xPercent: -50,
        ease: "none",
        duration: 10,
        repeat: -1
    });
}

// --- Counter Animation ---
const counters = document.querySelectorAll('.stat-number .counter');
counters.forEach(counter => {
    ScrollTrigger.create({
        trigger: counter,
        start: "top 90%",
        once: true,
        onEnter: () => {
            const target = parseFloat(counter.getAttribute('data-target'));
            const isDecimal = counter.getAttribute('data-decimal') === 'true';
            
            gsap.to({ val: 0 }, {
                val: target,
                duration: 2,
                ease: "power2.out",
                onUpdate: function() {
                    counter.innerText = isDecimal ? this.targets()[0].val.toFixed(1) : Math.floor(this.targets()[0].val);
                }
            });
        }
    });
});

// --- 3D Tilt Card Effect ---
const cards = document.querySelectorAll('.tilt-card');
cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -10; 
        const rotateY = ((x - centerX) / centerX) * 10;
        
        gsap.to(card, {
            rotateX: rotateX,
            rotateY: rotateY,
            duration: 0.5,
            ease: "power2.out"
        });
    });
    
    card.addEventListener('mouseleave', () => {
        gsap.to(card, {
            rotateX: 0,
            rotateY: 0,
            duration: 0.5,
            ease: "power2.out"
        });
    });
});

// --- Timeline Reveal ---
gsap.from('.timeline-item', {
    y: 50,
    opacity: 0,
    stagger: 0.2,
    duration: 0.8,
    ease: "power3.out",
    scrollTrigger: {
        trigger: '.wcu-timeline',
        start: "top 80%"
    }
});

// --- Testimonial Carousel ---
const track = document.querySelector('.carousel-track');
if(track) {
    gsap.to(track, {
        xPercent: -50,
        ease: "none",
        duration: 20,
        repeat: -1
    });
}

// --- AI Chatbot Logic ---
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');
const chatbotSend = document.getElementById('chatbotSend');

if(chatbotToggle) {
    chatbotToggle.addEventListener('click', () => {
        chatbotWindow.classList.toggle('active');
    });

    chatbotClose.addEventListener('click', () => {
        chatbotWindow.classList.remove('active');
    });

    function appendMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message');
        msgDiv.classList.add(isUser ? 'user-message' : 'ai-message');
        msgDiv.textContent = text;
        chatbotMessages.appendChild(msgDiv);
        chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
    }

    function getAIResponse(input) {
        const lowerInput = input.toLowerCase();
        
        if (lowerInput.includes('bulk') || lowerInput.includes('gain mass')) {
            return "To bulk up, you need a caloric surplus (eating more calories than you burn). Focus on high-protein foods like chicken, beef, eggs, and whey. Eat complex carbs like oats, rice, and potatoes for energy. Train heavy with compound movements (squats, deadlifts, bench press).";
        }
        if (lowerInput.includes('cut') || lowerInput.includes('lose weight') || lowerInput.includes('fat') || lowerInput.includes('shred')) {
            return "To lose fat, you must be in a caloric deficit. Focus on high-volume, low-calorie foods like vegetables, lean meats, and egg whites. Keep your protein intake high to preserve muscle, and include 3-4 days of cardio in your routine.";
        }
        if (lowerInput.includes('nutrient') || lowerInput.includes('nutrition') || lowerInput.includes('protein')) {
            return "The 3 main macronutrients are Protein (for muscle building), Carbohydrates (for energy), and Fats (for hormones and joints). Aim for at least 1.6g to 2.2g of protein per kg of your body weight daily!";
        }
        if (lowerInput.includes('hi') || lowerInput.includes('hello')) {
            return "Hello! I am your Fulbari Gym AI. How can I help you with your fitness journey today?";
        }
        if (lowerInput.includes('price') || lowerInput.includes('cost') || lowerInput.includes('fee')) {
            return "Our gym packages start at Rs 2800 for 1 month, Rs 5000 for 3 months, Rs 9300 for 6 months, and Rs 17600 for 1 year. Check our Pricing section for more details!";
        }
        
        return "I'm a simple Gym AI! Try asking me about 'bulking', 'losing weight', 'nutrients', or 'pricing'!";
    }

    function handleSend() {
        const text = chatbotInput.value.trim();
        if (text === '') return;
        
        appendMessage(text, true);
        chatbotInput.value = '';
        
        // Simulate AI thinking delay
        setTimeout(() => {
            const response = getAIResponse(text);
            appendMessage(response, false);
        }, 600);
    }

    chatbotSend.addEventListener('click', handleSend);
    chatbotInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleSend();
    });

    // For global access from quick prompt buttons
    window.sendPrompt = function(text) {
        chatbotInput.value = text;
        handleSend();
    };
}
// ============================================
// PORTFOLIO SCRIPT - All functionality
// ============================================

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', () => {
    initializePortfolio();
});

// ============================================
// INITIALIZATION
// ============================================
function initializePortfolio() {
    // Hide loader after page loads
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.classList.add('hidden');
    }, 1000);

    // Initialize all features
    renderContent();
    initNavigation();
    initScrollAnimations();
    initParticleSystem();
    initTypingEffect();
    initSmoothScrolling();
    initContactForm();
    initModal();
    updateCurrentYear();
}

// ============================================
// CONTENT RENDERING FROM DATA.JS
// ============================================
function renderContent() {
    const data = portfolioData;

    // Render Hero Section
    renderHero(data.profile);
    
    // Render Skills
    renderSkills(data.skills);
    
    // Render Experience
    renderExperience(data.experience);
    
    // Render Projects
    renderProjects(data.projects);
    
    // Render Contact
    renderContact(data.contact);
}

function renderHero(profile) {
    const typingText = document.getElementById('typingText');
    const heroSubtitle = document.getElementById('heroSubtitle');
    const heroStats = document.getElementById('heroStats');
    const heroAvatar = document.getElementById('heroAvatar');

    // Set typing text (will be animated)
    typingText.dataset.text = `Hi, I'm ${profile.name}`;
    
    // Set subtitle
    heroSubtitle.textContent = profile.title;
    
    // Render stats
    heroStats.innerHTML = `
        <div class="stat-item">
            <span class="stat-number">${profile.stats.experience}</span>
            <span class="stat-label">Years Experience</span>
        </div>
        <div class="stat-item">
            <span class="stat-number">${profile.stats.projects}</span>
            <span class="stat-label">Projects</span>
        </div>
        <div class="stat-item">
            <span class="stat-number">${profile.stats.technologies}</span>
            <span class="stat-label">Technologies</span>
        </div>
    `;

    // Set avatar
    if (profile.avatar.startsWith('http')) {
        heroAvatar.style.backgroundImage = `url(${profile.avatar})`;
        heroAvatar.style.backgroundSize = 'cover';
        heroAvatar.style.backgroundPosition = 'center';
    } else {
        heroAvatar.textContent = profile.avatar;
    }
}

function renderSkills(skills) {
    const skillsGrid = document.getElementById('skillsGrid');
    skillsGrid.innerHTML = skills.map((category, index) => `
        <div class="skill-category" style="animation-delay: ${index * 0.1}s">
            <div class="category-header" style="background: ${category.color}">
                <h3>${category.category}</h3>
            </div>
            <div class="skills-list">
                ${category.items.map(skill => `
                    <div class="skill-item">${skill}</div>
                `).join('')}
            </div>
        </div>
    `).join('');
}

function renderExperience(experiences) {
    const timeline = document.getElementById('experienceTimeline');
    timeline.innerHTML = experiences.map((exp, index) => `
        <div class="experience-card" style="animation-delay: ${index * 0.2}s">
            <div class="experience-header">
                <div class="experience-company">
                    <h3>${exp.company}</h3>
                    <span class="experience-period">${exp.period}</span>
                </div>
                <div class="experience-role">${exp.role}</div>
            </div>
            <p class="experience-description">${exp.description}</p>
            <div class="experience-achievements">
                <h4>Key Achievements:</h4>
                <ul>
                    ${exp.achievements.map(achievement => `
                        <li>${achievement}</li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `).join('');
}

function renderProjects(projects) {
    const projectsGrid = document.getElementById('projectsGrid');
    projectsGrid.innerHTML = projects.map((project, index) => `
        <div class="project-card ${project.featured ? 'featured' : ''}" 
             data-project-index="${index}"
             style="animation-delay: ${index * 0.1}s">
            <div class="project-image">
                ${project.image.startsWith('http') 
                    ? `<img src="${project.image}" alt="${project.title}" style="width: 100%; height: 100%; object-fit: cover;">`
                    : `<span class="project-emoji">${project.image}</span>`
                }
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-technologies">
                    ${project.technologies.map(tech => `
                        <span class="tech-tag">${tech}</span>
                    `).join('')}
                </div>
                <a href="${project.link}" class="project-link" data-project-index="${index}">
                    View Project →
                </a>
            </div>
        </div>
    `).join('');

    // Add click handlers for project cards
    document.querySelectorAll('.project-card, .project-link').forEach(element => {
        element.addEventListener('click', (e) => {
            e.preventDefault();
            const index = element.dataset.projectIndex;
            if (index !== undefined) {
                showProjectModal(projects[index]);
            }
        });
    });
}

function renderContact(contact) {
    const contactMessage = document.getElementById('contactMessage');
    const socialLinks = document.getElementById('socialLinks');

    contactMessage.textContent = contact.message;

    socialLinks.innerHTML = contact.socialLinks.map((social, index) => `
        <a href="${social.url}" 
           class="social-link" 
           target="_blank" 
           rel="noopener noreferrer"
           style="animation-delay: ${index * 0.1}s">
            <span class="social-icon">${social.icon}</span>
            <span class="social-name">${social.name}</span>
        </a>
    `).join('');
}

// ============================================
// TYPING EFFECT
// ============================================
function initTypingEffect() {
    const typingElement = document.getElementById('typingText');
    const text = typingElement.dataset.text || "Hi, I'm Developer";
    let index = 0;
    
    function type() {
        if (index < text.length) {
            typingElement.textContent = text.substring(0, index + 1);
            index++;
            setTimeout(type, 100);
        }
    }
    
    // Start typing after a short delay
    setTimeout(type, 500);
}

// ============================================
// PARTICLE SYSTEM
// ============================================
function initParticleSystem() {
    const canvas = document.getElementById('particleCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((particle, i) => {
            particles.slice(i + 1).forEach(otherParticle => {
                const dx = particle.x - otherParticle.x;
                const dy = particle.y - otherParticle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(otherParticle.x, otherParticle.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });
}

// ============================================
// SCROLL ANIMATIONS (Intersection Observer)
// ============================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all animatable elements
    document.querySelectorAll('.skill-category, .experience-card, .project-card').forEach(el => {
        observer.observe(el);
    });
}

// ============================================
// NAVIGATION
// ============================================
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Update active nav link
        updateActiveNavLink();
    });

    // Mobile menu toggle
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navToggle.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.pageYOffset;

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');

        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('data-section') === sectionId) {
                    link.classList.add('active');
                }
            });
        }
    });
}

// ============================================
// SMOOTH SCROLLING
// ============================================
function initSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');
    
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                message: document.getElementById('message').value
            };

            // Here you would typically send the data to a server
            console.log('Form submitted:', formData);
            
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            form.reset();
        });
    }
}

// ============================================
// PROJECT MODAL
// ============================================
function initModal() {
    const modal = document.getElementById('projectModal');
    const closeBtn = document.querySelector('.modal-close');

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('show');
        });
    }

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
        }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('show')) {
            modal.classList.remove('show');
        }
    });
}

function showProjectModal(project) {
    const modal = document.getElementById('projectModal');
    const modalBody = document.getElementById('modalBody');

    modalBody.innerHTML = `
        <h2>${project.title}</h2>
        <div class="project-image" style="margin: 1rem 0;">
            ${project.image.startsWith('http') 
                ? `<img src="${project.image}" alt="${project.title}" style="width: 100%; border-radius: 8px;">`
                : `<span style="font-size: 80px;">${project.image}</span>`
            }
        </div>
        <p style="color: var(--text-secondary); margin: 1rem 0;">${project.description}</p>
        <div style="margin: 1rem 0;">
            <h3 style="margin-bottom: 0.5rem;">Technologies Used:</h3>
            <div class="project-technologies">
                ${project.technologies.map(tech => `
                    <span class="tech-tag">${tech}</span>
                `).join('')}
            </div>
        </div>
        <a href="${project.link}" class="btn btn-primary" target="_blank" style="margin-top: 1rem; display: inline-block;">
            View Project →
        </a>
    `;

    modal.classList.add('show');
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function updateCurrentYear() {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ============================================
// PARALLAX EFFECT (Optional enhancement)
// ============================================
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroSection = document.getElementById('hero');
    
    if (heroSection) {
        const heroContent = heroSection.querySelector('.hero-content');
        if (heroContent) {
            heroContent.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.opacity = 1 - scrolled / 500;
        }
    }
});


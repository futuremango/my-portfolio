document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded');
    
    // Initialize loading screen
    initLoadingScreen();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize typing effect
    initTypingEffect();
    
    // Initialize content from CV
    initContentFromCV();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize smooth scrolling for nav links
    initSmoothScroll();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize scroll progress
    initScrollProgress();
});

function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 1500);
    }
}

function initNavigation() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const nav = document.querySelector('.nav');
    
    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            if (navMenu) navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (mobileToggle) mobileToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
}

function initTypingEffect() {
    const text = "MERN Stack & Python Developer";
    const typingElement = document.getElementById('typing-text');
    const cursor = document.querySelector('.cursor');
    
    if (!typingElement || !cursor) return;
    
    let index = 0;
    let isDeleting = false;
    let speed = 100;
    
    function typeEffect() {
        const currentText = typingElement.textContent;
        
        if (!isDeleting && index < text.length) {
            typingElement.textContent = text.substring(0, index + 1);
            index++;
            speed = 100;
        } else if (isDeleting && index > 0) {
            typingElement.textContent = text.substring(0, index - 1);
            index--;
            speed = 50;
        }
        
        if (index === text.length) {
            isDeleting = true;
            speed = 2000;
            cursor.style.animation = 'none';
            setTimeout(() => {
                cursor.style.animation = 'blink 1s infinite';
            }, 100);
        } else if (index === 0 && isDeleting) {
            isDeleting = false;
            speed = 1000;
        }
        
        setTimeout(typeEffect, speed);
    }
    
    setTimeout(typeEffect, 2000);
}

function initContentFromCV() {
    console.log('Loading CV content...');
    
    // Check if cvData exists
    if (!window.cvData) {
        console.error('cvData not found! Creating sample data...');
        
        // Create sample data if cv-content.js is not loaded
        window.cvData = {
            experience: [
                {
                    title: "Junior AI / Machine Learning Developer",
                    company: "Tesseract Technologies",
                    duration: "Apr 2024 - Dec 2024 (8 Months)",
                    badge: "AI/ML",
                    description: "Developed machine learning and backend-focused projects using Python. Integrated APIs and worked on backend logic to support scalable ML-driven features.",
                    technologies: ["Python", "Machine Learning", "REST APIs", "HTML/CSS", "AWS"]
                },
                {
                    title: "MERN Stack Developer Intern",
                    company: "IT Extremes",
                    duration: "Jul 2024 - Oct 2024 (3 Months)",
                    badge: "MERN",
                    description: "Worked on full-stack MERN applications, contributing to backend APIs, frontend components, and database integration.",
                    technologies: ["ReactJS", "Node.js", "MongoDB", "Express.js", "Bootstrap"]
                },
                {
                    title: "Web Developer (MERN)",
                    company: "Devisiom Technologies",
                    duration: "Jun 2024 - Sept 2024 (3 Months)",
                    badge: "MERN",
                    description: "Collaborated on real-world web application replicas using React and Node.js. Built responsive UI components and integrated them with backend services.",
                    technologies: ["ReactJS", "Express", "Website Clone", "Full-Stack", "MySQL", "Bootstrap"]
                }
            ],
            projects: [
                {
                    title: "Munch Restaurant & Food Delivery Website",
                    description: "Dynamic food delivery web app with MERN stack featuring multi-role dashboards for users, restaurant owners, and delivery personnel.",
                    technologies: ["ReactJS", "Node.js", "MongoDB", "Redux", "Stripe", "Geolocation", "Firebase", "DigitalOcean"],
                    liveLink: "http://159.65.157.100/munch/",
                    githubLink: "https://github.com/futuremango/MUNCH-Full-Food-Delivery-MERN-Stack-Website",
                    image: "project5.PNG",
                    badge: "Featured"
                },
                {
                    title: "PawTect Animal Adoption & Rescue Website",
                    description: "Full-stack pet care app for adoption, vet appointments, and health tracking. Built with MERN stack and includes multi-role dashboards.",
                    technologies: ["React", "Node.js", "MongoDB", "Python", "REST APIs"],
                    liveLink: "https://pawtect-fyp.vercel.app/",
                    githubLink: "https://github.com/futuremango/Pawtect-FYP",
                    image: "project1.PNG",
                    badge: "FYP"
                },
                {
                    title: "Newsium News Website",
                    description: "Dynamic news web app with MERN stack & NewsAPI, featuring real-time headlines, category-based filtering, and search functionality.",
                    technologies: ["React", "Node.js", "MongoDB", "NewsAPI", "Bootstrap"],
                    liveLink: "http://159.65.157.100/newsium/",
                    githubLink: "#",
                    image: "project2.jpg",
                    badge: "Featured"
                }
            ],
            additionalExperience: [
                {
                    title: "Virtual Tutor (Remote)",
                    company: "Preply",
                    duration: "Dec 2022 - Apr 2024",
                    icon: "fas fa-chalkboard-teacher",
                    description: "Delivered one-on-one and group online tutoring sessions to international students across multiple time zones."
                },
                {
                    title: "Freelance Content Writer",
                    company: "Fiverr",
                    duration: "May 2018 - Mar 2019",
                    icon: "fas fa-pen-fancy",
                    description: "Created written content for international clients based on specific requirements and deadlines."
                }
            ]
        };
    }
    
    // Populate experience timeline
    const timeline = document.querySelector('.timeline');
    if (timeline && window.cvData.experience) {
        window.cvData.experience.forEach((exp) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-header">
                        <div class="timeline-duration">${exp.duration}</div>
                        <div class="timeline-badge">${exp.badge}</div>
                    </div>
                    <h3 class="timeline-title">${exp.title}</h3>
                    <div class="timeline-company">${exp.company}</div>
                    <p class="timeline-description">${exp.description}</p>
                    <div class="timeline-tech">
                        ${exp.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                </div>
            `;
            timeline.appendChild(timelineItem);
        });
    }
    
    // Populate projects
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid && window.cvData.projects) {
        window.cvData.projects.forEach((project) => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <div class="project-image">
                    ${project.badge ? `<div class="project-badge">${project.badge}</div>` : ''}
                    <img src="${project.image}" alt="${project.title}" onerror="this.src='https://via.placeholder.com/400x200/1a1a2e/a6b8a9?text=${encodeURIComponent(project.title)}'">
                </div>
                <div class="project-content">
                    <h3 class="project-title">${project.title}</h3>
                    <p class="project-description">${project.description}</p>
                    <div class="project-tech">
                        ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                    <div class="project-links">
                        <a href="${project.liveLink}" target="_blank" class="project-link">
                            <i class="fas fa-external-link-alt"></i>
                            <span>Live Demo</span>
                        </a>
                        <a href="${project.githubLink}" target="_blank" class="project-link" ${project.githubLink === '#' ? 'style="opacity: 0.5; pointer-events: none;"' : ''}>
                            <i class="fab fa-github"></i>
                            <span>GitHub</span>
                        </a>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(projectCard);
        });
    }
    
    // Populate additional experience
    const additionalCards = document.querySelector('.additional-cards');
    if (additionalCards && window.cvData.additionalExperience) {
        window.cvData.additionalExperience.forEach((exp) => {
            const additionalCard = document.createElement('div');
            additionalCard.className = 'additional-card';
            additionalCard.innerHTML = `
                <div class="additional-icon">
                    <i class="${exp.icon}"></i>
                </div>
                <h3 class="additional-title">${exp.title}</h3>
                <div class="additional-duration">${exp.company} • ${exp.duration}</div>
                <p class="additional-description">${exp.description}</p>
            `;
            additionalCards.appendChild(additionalCard);
        });
    }
    
    // Set up CV download
    const downloadBtn = document.getElementById('download-cv');
    if (downloadBtn) {
        downloadBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            this.innerHTML = `
                <i class="fas fa-spinner fa-spin"></i>
                <span>Preparing CV...</span>
            `;
            
            setTimeout(() => {
                this.innerHTML = `
                    <i class="fas fa-check"></i>
                    <span>CV Downloaded!</span>
                `;
                
                setTimeout(() => {
                    this.innerHTML = `
                        <i class="fas fa-download"></i>
                        <span>Download CV</span>
                    `;
                }, 2000);
            }, 1500);
        });
    }
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('.btn-submit');
        const originalContent = submitBtn.innerHTML;
        
        // Loading state
        submitBtn.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            <span>Sending...</span>
        `;
        submitBtn.disabled = true;
        
        // Simulate API call
        setTimeout(() => {
            // Success animation
            if (successMessage) successMessage.classList.add('show');
            
            // Reset form
            this.reset();
            
            // Reset button
            submitBtn.innerHTML = originalContent;
            submitBtn.disabled = false;
            
            // Remove success message after 5s
            setTimeout(() => {
                if (successMessage) successMessage.classList.remove('show');
            }, 5000);
        }, 2000);
    });
}

function initSmoothScroll() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Scroll to target
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate section header
                const sectionHeader = entry.target.querySelector('.section-header');
                if (sectionHeader) {
                    sectionHeader.style.opacity = '1';
                    sectionHeader.style.transform = 'translateY(0)';
                }

                // Animate timeline items
                const timelineItems = entry.target.querySelectorAll('.timeline-item');
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                });

                // Animate project cards
                const projectCards = entry.target.querySelectorAll('.project-card');
                projectCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, index * 100);
                });

                // Animate additional cards
                const additionalCards = entry.target.querySelectorAll('.additional-card');
                additionalCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, index * 100);
                });

                // Animate contact items
                const contactItems = entry.target.querySelectorAll('.contact-item');
                contactItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                });

                // Animate contact form
                const contactForm = entry.target.querySelector('.contact-form');
                if (contactForm) {
                    setTimeout(() => {
                        contactForm.classList.add('visible');
                    }, 400);
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function initScrollProgress() {
    const progressBar = document.querySelector('.progress-bar');
    
    if (!progressBar) return;
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        
        if (progressBar) {
            progressBar.style.height = scrolled + '%';
        }
    });
}

// Initialize stats counter
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const increment = target / 50;
        let current = 0;
        
        const updateCount = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current) + '+';
                setTimeout(updateCount, 30);
            } else {
                stat.textContent = target + '+';
            }
        };
        
        // Start counting when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
}

// Initialize stats counter
setTimeout(initStatsCounter, 1000);
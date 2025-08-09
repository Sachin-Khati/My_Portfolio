const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Form validation
const contactForm = document.getElementById('contactForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');

function validateForm() {
    let isValid = true;

    // Clear previous errors
    document.querySelectorAll('.error-message').forEach(error => {
        error.textContent = '';
    });

    // Name validation
    if (nameInput.value.trim().length < 2) {
        document.getElementById('nameError').textContent = 'Name must be at least 2 characters long';
        isValid = false;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput.value.trim())) {
        document.getElementById('emailError').textContent = 'Please enter a valid email address';
        isValid = false;
    }

    // Message validation
    if (messageInput.value.trim().length < 10) {
        document.getElementById('messageError').textContent = 'Message must be at least 10 characters long';
        isValid = false;
    }

    return isValid;
}

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (validateForm()) {
        alert('Thank you for your message! I\'ll get back to you soon.');
        contactForm.reset();
    }
});

// Resume download functionality
document.getElementById('downloadBtn').addEventListener('click', (e) => {
    e.preventDefault();

    try {
        // Create a temporary link element to trigger download
        const link = document.createElement('a');
        link.href = 'assets/Sachin-Khati-1.pdf';
        link.download = 'Sachin-Khati-Resume.pdf';
        link.target = '_blank';

        // Append to body, click, and remove
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Show success feedback
        const originalText = document.getElementById('downloadBtn').innerHTML;
        document.getElementById('downloadBtn').innerHTML = '<span class="icon">✅</span> Downloading...';

        setTimeout(() => {
            document.getElementById('downloadBtn').innerHTML = originalText;
        }, 2000);

    } catch (error) {
        console.error('Download failed:', error);
        alert('Download failed. Please try again or contact me directly.');
    }
});

// Smooth scrolling for older browsers
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Optimized scroll effects with throttling
let scrollTimeout;
function throttleScroll(func, delay) {
    let timeoutId;
    let lastExecTime = 0;
    return function (...args) {
        const currentTime = Date.now();

        if (currentTime - lastExecTime > delay) {
            func.apply(this, args);
            lastExecTime = currentTime;
        } else {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => {
                func.apply(this, args);
                lastExecTime = Date.now();
            }, delay - (currentTime - lastExecTime));
        }
    };
}

const optimizedScrollHandler = throttleScroll(() => {
    const scrollY = window.scrollY;
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');
    const navbar = document.querySelector('.navbar');

    // Add scrolled class to navbar
    if (scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }

    // Optimize section detection
    let current = '';
    for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
            current = section.getAttribute('id');
            break;
        }
    }

    // Update nav links only if current section changed
    if (current !== window.lastCurrentSection) {
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
        window.lastCurrentSection = current;
    }

    // Optimized parallax effect (only for visible elements)
    requestAnimationFrame(() => {
        const floatingElements = document.querySelectorAll('.floating-element');
        floatingElements.forEach((element, index) => {
            if (element.getBoundingClientRect().top < window.innerHeight && element.getBoundingClientRect().bottom > 0) {
                const speed = 0.3 + (index * 0.05);
                const yPos = -(scrollY * speed);
                element.style.transform = `translate3d(0, ${yPos}px, 0)`;
            }
        });
    });
}, 16); // 60fps throttling

window.addEventListener('scroll', optimizedScrollHandler, { passive: true });

// Certificate data
const certificates = [
    {
        id: 1,
        title: "Soft Skill",
        platform: "NPTEL",
        year: "2024",
        issuer: "Graphic Era Hill University",
        description: "Comprehensive course covering communication, teamwork, leadership, time management, and workplace etiquette to enhance professional effectiveness.",
        skills: ["Communication", "Teamwork", "Leadership", "Time Management", "Emotional Intelligence"],
        image: "assets/soft skill.jpg"
    },
    {
        id: 2,
        title: "C++ Programming ",
        platform: "Saylor",
        year: "2024",
        issuer: "saylor.org",
        description: "Comprehensive course covering C++ programming, object-oriented design, data structures, algorithms, and efficient memory management for real-world problem solving.",
        skills: ["C++ Syntax", "OOP", "STL (Standard Template Library)", "Pointers", "Memory Management", "File Handling", "Recursion", "Data Structures", "Algorithms", "Problem-Solving"],
        image: "assets/C++ .jpg"
    },
    {
        id: 3,
        title: "Web_devloper_intern",
        platform: "Logic Labs",
        year: "2025",
        issuer: "Logic Lab Digital Solution ",
        description: "Gained hands-on experience in front-end and back-end web development, including HTML, CSS, JavaScript, React, REST APIs, and responsive design practices.",
        skills: ["HTML", "CSS", "JavaScript", "Node.js", "MongoDB"],
        image: "assets/web_devloper_intern.jpg"
    },
    {
        id: 4,
        title: "CodeCraft2025",
        platform: "WeCode",
        year: "2025",
        issuer: "GEHU",
        description: "Participated in CodeCraft, a college-level coding event involving aptitude-based screening and hands-on problem-solving to test logical thinking and programming skills.",
        skills: ["Aptitude", "Logical Reasoning", "Problem Solving", "Coding under Time Constraints", "Competitive Programming"],
        image: "assets/CodeCraft2025.jpg"
    },
    {
        id: 5,
        title: "Hackathon 1",
        platform: "WECode",
        year: "2025",
        issuer: "Build For Gehu",
        description: "Participated in a hackathon to develop innovative tech solutions within a limited timeframe, enhancing my skills in teamwork, problem-solving, rapid prototyping, and time-bound project development.",
        skills: ["Team Collaboration", "Problem-Solving", "Project Planning", "Time Management", "Rapid Prototyping", "Presentation Skills", "Debugging under Pressure"],
        image: "assets/Buil For Gehu.jpg"
    },
    {
        id: 6,
        title: "Pytohn_Intern",
        platform: "Eduscient ",
        year: "2023",
        issuer: "EDUCIENT PRIVATE LIMITED",
        description: "Completed a Python internship focused on basic programming concepts, including variables, loops, functions, conditionals, and file handling.",
        skills: ["Python Basics", "Loops", "Functions", "Conditionals", "File Handling", "Debugging", "Problem Solving"],
        image: "assets/internship_on_pytohn.jpg"
    },

    {
        id: 7,
        title: "Enhancing soft skill and personality",
        platform: "NPTEL",
        year: "2024",
        issuer: "Graphic Era Hill Unviversity",
        description: "Successfully completed a course on soft skills and personality development, focusing on communication, confidence, leadership, teamwork, and professional etiquette.",
        skills: ["Effective Communication", "Confidence Building", "Team Collaboration", "Leadership", "Time Management", "Professional Etiquette", "Interpersonal Skills"],
        image: "assets/Enhancing soft skill and personality.jpg"
    },
    {
        id: 8,
        title: "Git And Github Workshop",
        platform: "Workshop",
        year: "2024",
        issuer: "TBI-GEU",
        description: "Successfully completed a course on soft skills and personality development, focusing on communication, confidence, leadership, teamwork, and professional etiquette.",
        skills: ["Effective Communication", "Confidence Building", "Team Collaboration", "Leadership", "Time Management", "Professional Etiquette", "Interpersonal Skills"],
        image: "assets/github.jpg"
    }
];

let filteredCertificates = [...certificates];

// DOM elements
const certificatesGrid = document.getElementById('certificatesGrid');
const platformFilter = document.getElementById('platformFilter');
const yearFilter = document.getElementById('yearFilter');
const searchFilter = document.getElementById('searchFilter');
const modal = document.getElementById('certificateModal');
const modalTitle = document.getElementById('modalTitle');
const modalInfo = document.getElementById('modalInfo');
const closeModal = document.querySelector('.close');

// Platform colors
const platformColors = {
    'Coursera': '#0056D3',
    'Workshop': '#A435F0',
    'Saylor': '#4285F4',
    'Microsoft': '#00BCF2',
    'Amazon': '#FF9900',
    'NPTEL': '#FF6B35',
    'Logic Labs': '#28a745',
    'WeCode': '#6f42c1',
    'WECode': '#6f42c1',
    'Eduscient': '#17a2b8',
    'TBI-GEU': '#fd7e14'
};

// Helper function to adjust color brightness
function adjustColor(color, amount) {
    const usePound = color[0] === '#';
    color = color.slice(usePound ? 1 : 0);
    const num = parseInt(color, 16);
    let r = (num >> 16) + amount;
    let b = (num >> 8 & 0x00FF) + amount;
    let g = (num & 0x0000FF) + amount;
    r = r > 255 ? 255 : r < 0 ? 0 : r;
    b = b > 255 ? 255 : b < 0 ? 0 : b;
    g = g > 255 ? 255 : g < 0 ? 0 : g;
    return (usePound ? '#' : '') + String(r.toString(16).padStart(2, '0') + b.toString(16).padStart(2, '0') + g.toString(16).padStart(2, '0'));
}

// Render certificates with proper image handling
function renderCertificates(certs) {
    if (certs.length === 0) {
        certificatesGrid.innerHTML = '<div class="no-results">No certificates found matching your criteria.</div>';
        return;
    }

    certificatesGrid.innerHTML = certs.map(cert => `
        <div class="certificate-card" onclick="openModal(${cert.id})">
            <div class="certificate-thumbnail">
                <img src="${cert.image}" 
                     alt="${cert.title}" 
                     class="certificate-image"
                     loading="lazy"
                     decoding="async"
                     width="350"
                     height="220"
                     onerror="this.onerror=null; this.style.display='none'; this.nextElementSibling.style.display='flex';"
                     onload="this.style.display='block'; if(this.nextElementSibling) this.nextElementSibling.style.display='none';" />
                <div class="certificate-placeholder" style="display: none; background: linear-gradient(135deg, ${platformColors[cert.platform] || '#667eea'} 0%, ${adjustColor(platformColors[cert.platform] || '#667eea', -20)} 100%); color: white; font-size: 14px; text-align: center; padding: 20px; border-radius: 8px;">
                    <i class="fas fa-certificate" style="font-size: 24px; margin-bottom: 8px;"></i>
                    <div>${cert.title}</div>
                </div>
            </div>
            <div class="certificate-info">
                <h3 class="certificate-title">${cert.title}</h3>
                <div class="certificate-platform" style="background: ${platformColors[cert.platform] || '#3498db'};">
                    ${cert.platform}
                </div>
                <div class="certificate-year">${cert.year}</div>
            </div>
        </div>
    `).join('');
}

// Filter certificates
function filterCertificates() {
    const platform = platformFilter.value;
    const year = yearFilter.value;
    const search = searchFilter.value.toLowerCase();

    filteredCertificates = certificates.filter(cert => {
        const matchesPlatform = !platform || cert.platform === platform;
        const matchesYear = !year || cert.year === year;
        const matchesSearch = !search ||
            cert.title.toLowerCase().includes(search) ||
            cert.platform.toLowerCase().includes(search) ||
            cert.skills.some(skill => skill.toLowerCase().includes(search));

        return matchesPlatform && matchesYear && matchesSearch;
    });

    renderCertificates(filteredCertificates);
}

// Enhanced modal with certificate image display
function openModal(certId) {
    const cert = certificates.find(c => c.id === certId);
    if (!cert) return;

    modalTitle.textContent = cert.title;

    // Create certificate image element for modal
    const certificateImageHtml = cert.image ? `
        <div class="modal-certificate-image" style="text-align: center; margin-bottom: 20px;">
            <img src="${cert.image}" 
                 alt="${cert.title} Certificate" 
                 style="max-width: 100%; max-height: 400px; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.15); cursor: pointer;"
                 onclick="viewFullImage('${cert.image}', '${cert.title}')"
                 onerror="this.parentElement.style.display='none';" />
            <p style="margin-top: 10px; font-size: 12px; color: #666;">Click image to view full size</p>
        </div>
    ` : '';

    // Inject certificate image into modalCertificate div
    document.getElementById('modalCertificate').innerHTML = certificateImageHtml;

    modalInfo.innerHTML = `
        <div class="info-grid" style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
            <div class="info-item">
                <div class="info-label" style="font-weight: bold; color: #333; margin-bottom: 5px;">Platform</div>
                <div class="info-value" style="color: #666;">${cert.platform}</div>
            </div>
            <div class="info-item">
                <div class="info-label" style="font-weight: bold; color: #333; margin-bottom: 5px;">Year</div>
                <div class="info-value" style="color: #666;">${cert.year}</div>
            </div>
            <div class="info-item">
                <div class="info-label" style="font-weight: bold; color: #333; margin-bottom: 5px;">Issuer</div>
                <div class="info-value" style="color: #666;">${cert.issuer}</div>
            </div>
            <div class="info-item">
                <div class="info-label" style="font-weight: bold; color: #333; margin-bottom: 5px;">Certificate ID</div>
                <div class="info-value" style="color: #666;">#${cert.id.toString().padStart(3, '0')}</div>
            </div>
        </div>
        <div class="info-item" style="margin-top: 20px;">
            <div class="info-label" style="font-weight: bold; color: #333; margin-bottom: 10px;">Description</div>
            <div class="info-value" style="color: #666; line-height: 1.6;">${cert.description}</div>
        </div>
        <div class="info-item" style="margin-top: 20px;">
            <div class="info-label" style="font-weight: bold; color: #333; margin-bottom: 10px;">Skills Learned</div>
            <div class="skills-container" style="display: flex; flex-wrap: wrap; gap: 8px;">
                ${cert.skills.map(skill => `
                    <span style="background: ${platformColors[cert.platform] || '#3498db'}; color: white; padding: 4px 12px; border-radius: 20px; font-size: 12px;">${skill}</span>
                `).join('')}
            </div>
        </div>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// Function to view full-size image
function viewFullImage(imageSrc, title) {
    // Create full-screen image overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.9);
        z-index: 10000;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
    `;

    const img = document.createElement('img');
    img.src = imageSrc;
    img.alt = title;
    img.style.cssText = `
        max-width: 95%;
        max-height: 95%;
        object-fit: contain;
        border-radius: 8px;
        box-shadow: 0 8px 32px rgba(0,0,0,0.3);
        transition: transform 0.3s ease;
    `;

    const closeBtn = document.createElement('button');
    closeBtn.innerHTML = '×';
    closeBtn.style.cssText = `
        position: absolute;
        top: 20px;
        right: 30px;
        background: rgba(255,255,255,0.9);
        border: none;
        border-radius: 50%;
        width: 40px;
        height: 40px;
        font-size: 24px;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        transition: background 0.3s ease;
    `;

    closeBtn.onmouseover = () => closeBtn.style.background = 'rgba(255,255,255,1)';
    closeBtn.onmouseout = () => closeBtn.style.background = 'rgba(255,255,255,0.9)';

    overlay.appendChild(img);
    overlay.appendChild(closeBtn);
    document.body.appendChild(overlay);

    // Close on click or escape
    const closeFullImage = () => {
        document.body.removeChild(overlay);
        document.body.style.overflow = 'hidden'; // Keep modal scroll locked
    };

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay || e.target === closeBtn) {
            closeFullImage();
        }
    });

    document.addEventListener('keydown', function escapeHandler(e) {
        if (e.key === 'Escape') {
            closeFullImage();
            document.removeEventListener('keydown', escapeHandler);
        }
    });
}

// Close modal function
function closeModalFunc() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Event listeners
if (platformFilter) platformFilter.addEventListener('change', filterCertificates);
if (yearFilter) yearFilter.addEventListener('change', filterCertificates);
if (searchFilter) searchFilter.addEventListener('input', filterCertificates);
if (closeModal) closeModal.addEventListener('click', closeModalFunc);

// Close modal when clicking outside
if (modal) {
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            closeModalFunc();
        }
    });
}

// Close modal with Escape key
document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modal && modal.style.display === 'block') {
        closeModalFunc();
    }
});

// Initialize certificates display
document.addEventListener('DOMContentLoaded', function () {
    if (certificatesGrid) {
        renderCertificates(certificates);
    }
});

// Initial render for immediate execution
if (certificatesGrid) {
    renderCertificates(certificates);
}

// Intersection Observer for smooth reveal animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for reveal animation
document.addEventListener('DOMContentLoaded', () => {
    const elementsToReveal = document.querySelectorAll('.project-card, .skill-category, .certificate-card, .feature-item');

    elementsToReveal.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(element);
    });
});

// Skills Section Enhancements
document.addEventListener('DOMContentLoaded', function () {
    // Animate skill items on scroll
    const skillItems = document.querySelectorAll('.skill-item');
    const skillCategories = document.querySelectorAll('.skill-category');

    // Intersection Observer for skill animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';

                // Animate skill items with delay
                const skillItems = entry.target.querySelectorAll('.skill-item');
                skillItems.forEach((item, itemIndex) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0) scale(1)';
                    }, itemIndex * 100);
                });

                // Animate progress bars
                const progressFill = entry.target.querySelector('.skill-progress-fill');
                if (progressFill) {
                    setTimeout(() => {
                        progressFill.style.width = progressFill.style.width || '0%';
                    }, 500);
                }
            }
        });
    }, observerOptions);

    // Observe skill categories
    skillCategories.forEach(category => {
        category.style.opacity = '0';
        category.style.transform = 'translateY(30px)';
        category.style.transition = 'opacity 0.6s ease, transform 0.6s ease';

        const skillItems = category.querySelectorAll('.skill-item');
        skillItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateY(20px) scale(0.9)';
            item.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        });

        skillObserver.observe(category);
    });

    // Add hover effects for skill items
    skillItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-3px) scale(1.05)';
            this.style.boxShadow = '0 8px 20px rgba(0, 0, 0, 0.2)';
        });

        item.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
            this.style.boxShadow = 'none';
        });
    });

    // Add click effect for skill items
    skillItems.forEach(item => {
        item.addEventListener('click', function () {
            // Create ripple effect
            const ripple = document.createElement('span');
            ripple.style.cssText = `
                position: absolute;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple 0.6s linear;
                pointer-events: none;
            `;

            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = event.clientX - rect.left - size / 2;
            const y = event.clientY - rect.top - size / 2;

            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';

            this.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
});

// Add enhanced CSS animations
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideInLeft {
        from {
            opacity: 0;
            transform: translateX(-50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(50px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }
    
    .loading {
        opacity: 0;
        transform: translateY(20px);
    }
    
    .loaded {
        opacity: 1;
        transform: translateY(0);
        transition: all 0.6s ease;
    }
    
    .hero-text h1,
    .hero-text .subtitle,
    .hero-text .description,
    .hero-buttons {
        animation-fill-mode: both;
    }
    
    .hero-text h1 {
        animation: slideInLeft 1s ease;
    }
    
    .hero-text .subtitle {
        animation: slideInLeft 1s ease 0.2s;
    }
    
    .hero-text .description {
        animation: slideInLeft 1s ease 0.4s;
    }
    
    .hero-buttons {
        animation: slideInLeft 1s ease 0.6s;
    }
    
    .hero-image {
        animation: slideInRight 1s ease 0.8s;
    }
`;
document.head.appendChild(style);

// Add loading animation
document.addEventListener('DOMContentLoaded', () => {
    // Add loading class to elements
    const loadingElements = document.querySelectorAll('.project-card, .skill-category, .certificate-card, .feature-item');
    loadingElements.forEach(element => {
        element.classList.add('loading');
    });

    // Remove loading class after a short delay
    setTimeout(() => {
        loadingElements.forEach(element => {
            element.classList.remove('loading');
            element.classList.add('loaded');
        });
    }, 100);

    // Scroll to top functionality
    const scrollToTopBtn = document.getElementById('scrollToTop');

    // Optimized scroll to top button visibility
    const scrollToTopHandler = throttleScroll(() => {
        const scrollTop = window.scrollY;
        if (scrollTop > 300 && !scrollToTopBtn.classList.contains('visible')) {
            scrollToTopBtn.classList.add('visible');
        } else if (scrollTop <= 300 && scrollToTopBtn.classList.contains('visible')) {
            scrollToTopBtn.classList.remove('visible');
        }
    }, 100);

    window.addEventListener('scroll', scrollToTopHandler, { passive: true });

    // Scroll to top when button is clicked
    scrollToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
});
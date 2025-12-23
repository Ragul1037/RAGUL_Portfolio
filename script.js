document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            // Close mobile menu if open
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
            }

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Offset for fixed header
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });

    // Active Link Highlighting on Scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(a => {
            a.classList.remove('active');
            if (a.getAttribute('href').includes(current)) {
                a.classList.add('active');
            }
        });
    });

    // Typewriter Effect
    const typingTextElement = document.querySelector('.typing-text');
    const texts = ["Web Developer", "Full Stack Developer"];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 100;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            typingTextElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 50; // Faster when deleting
        } else {
            typingTextElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 150; // Normal typing speed
        }

        if (!isDeleting && charIndex === currentText.length) {
            // Finished typing word
            isDeleting = true;
            typeSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            // Finished deleting word
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length; // Switch to next word
            typeSpeed = 500; // Pause before typing new word
        }

        setTimeout(type, typeSpeed);
    }

    if (typingTextElement) {
        type();
    }

    // Skills Orbit Interaction
    const orbitItems = document.querySelectorAll('.orbit-item');
    const orbitCenter = document.querySelector('.orbit-center');

    if (orbitItems.length > 0 && orbitCenter) {
        const centerIcon = orbitCenter.querySelector('i');
        const centerText = orbitCenter.querySelector('span');

        orbitItems.forEach(item => {
            item.addEventListener('click', () => {
                // Get data from clicked item
                const newIconClass = item.getAttribute('data-icon');
                const newName = item.getAttribute('data-name');

                // Update center content with animation
                orbitCenter.style.transform = "scale(0.9)";
                setTimeout(() => {
                    centerIcon.className = newIconClass;
                    centerText.textContent = newName;
                    orbitCenter.style.transform = "scale(1)";
                }, 200);
            });

            // Optional: Hover effect (if preferred over click)
            item.addEventListener('mouseenter', () => {
                const newIconClass = item.getAttribute('data-icon');
                const newName = item.getAttribute('data-name');
                centerIcon.className = newIconClass;
                centerText.textContent = newName;
            });
        });

        // Skills Toggle Logic
        const skillsToggleBtn = document.getElementById('skills-toggle');
        let isTech = true;

        const techSkills = [
            { name: "HTML", icon: "fab fa-html5" },
            { name: "CSS", icon: "fab fa-css3-alt" },
            { name: "JavaScript", icon: "fab fa-js" },
            { name: "MySQL", icon: "fas fa-database" },
            { name: "Git", icon: "fab fa-git-alt" },
            { name: "React", icon: "fab fa-react" },
            { name: "Spring", icon: "fas fa-leaf" }
        ];

        const profSkills = [
            { name: "Creativity", icon: "fas fa-lightbulb" },
            { name: "Communication", icon: "fas fa-comments" },
            { name: "Problem Solving", icon: "fas fa-puzzle-piece" },
            { name: "Teamwork", icon: "fas fa-users" },
            { name: "Self-Motivation", icon: "fas fa-user-check" },
            { name: "Adaptability", icon: "fas fa-sync" },
            { name: "Professional Ethics", icon: "fas fa-handshake" }
        ];

        if (skillsToggleBtn) {
            skillsToggleBtn.addEventListener('click', () => {
                isTech = !isTech;
                const currentSkills = isTech ? techSkills : profSkills;

                // Update Button Text
                skillsToggleBtn.textContent = isTech ? "Show Professional Skills" : "Show Technical Skills";

                // Update Orbit Items
                orbitItems.forEach((item, index) => {
                    if (index < currentSkills.length) {
                        const skill = currentSkills[index];
                        item.style.display = 'flex'; // Ensure visible
                        item.setAttribute('data-name', skill.name);
                        item.setAttribute('data-icon', skill.icon);
                        item.querySelector('i').className = skill.icon;
                    } else {
                        item.style.display = 'none'; // Hide extra items (e.g. 5 & 6 for Prof)
                    }
                });

                // Reset Center
                centerIcon.className = isTech ? "fab fa-java" : "fas fa-user-tie";
                centerText.textContent = isTech ? "Java" : "Skills";

                // Update Description
                const skillsDesc = document.querySelector('.skills-description');
                const techDesc = "I specialize in building scalable web applications using the Java ecosystem. My expertise spans from backend logic with Spring Boot to frontend interfaces with HTML/CSS/JS. I am constantly exploring new technologies to enhance my development workflow.";
                const profDesc = "In addition to my technical expertise, I possess strong professional skills such as effective communication, creative problem-solving, and adaptability. I thrive in collaborative environments and am highly motivated to maintain professional ethics while achieving team goals.";

                if (skillsDesc) {
                    skillsDesc.textContent = isTech ? techDesc : profDesc;
                }
            });
        }
    }


    // Contact Form Submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Create notification element
            const notification = document.createElement('div');
            notification.className = 'notification-toast';
            notification.innerHTML = '<i class="fas fa-check-circle"></i> Message Sent Successfully!';

            document.body.appendChild(notification);

            // Show notification
            setTimeout(() => notification.classList.add('show'), 100);

            // Remove notification after 3 seconds
            setTimeout(() => {
                notification.classList.remove('show');
                setTimeout(() => notification.remove(), 300);
            }, 3000);

            // Reset form
            contactForm.reset();
        });
    }
});

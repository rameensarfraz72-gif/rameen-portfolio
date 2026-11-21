
const contactForm = document.getElementById("contactForm");

if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
        alert("Thank you! Your message has been received.");
        contactForm.reset();
    });
}

// Active Navigation

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav a");

window.addEventListener("scroll", function() {
    let current = "";

    sections.forEach(function(section) {
        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(function(link) {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// Typing Animation

(function() {
    const typing = document.getElementById("typing");

    if (!typing) return;

    const words = [
        "Software Engineer",
        "Web Developer",
        "Creative Learner"
    ];

    let wordIndex = 0;
    let letterIndex = 0;
    let deleting = false;

    function typeEffect() {
        const word = words[wordIndex];

        if (deleting) {
            letterIndex--;
        } else {
            letterIndex++;
        }

        typing.textContent = word.substring(0, letterIndex);

        let speed = deleting ? 60 : 120;

        if (!deleting && letterIndex === word.length) {
            deleting = true;
            speed = 1200;
        } else if (deleting && letterIndex === 0) {
            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(typeEffect, speed);
    }

    typeEffect();
})();

// Theme Toggle

const themeButton = document.getElementById("themeToggle");

if (themeButton) {
    themeButton.textContent = "☀️ Light Mode";

    themeButton.addEventListener("click", function() {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            themeButton.textContent = "🌙 Dark Mode";
        } else {
            themeButton.textContent = "☀️ Light Mode";
        }
    });
}

// Scroll Reveal Animation

const revealSections = document.querySelectorAll(
    "#about, #skills, #projects, #education, #contact"
);

revealSections.forEach(function(section) {
    section.classList.add("reveal");
});

const revealObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(entry) {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.15
});

revealSections.forEach(function(section) {
    revealObserver.observe(section);
});

// Skills Animation

const skillSection = document.getElementById("skills");

if (skillSection) {
    const skillObserver = new IntersectionObserver(function(entries) {
        entries.forEach(function(entry) {
            if (entry.isIntersecting) {
                document.querySelectorAll(".skill-progress").forEach(function(bar) {
                    bar.style.width = bar.dataset.width;
                });

                skillObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.2
    });

    skillObserver.observe(skillSection);
}

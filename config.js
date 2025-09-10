// Portfolio Configuration File
// Update the values below to customize your portfolio

const PORTFOLIO_CONFIG = {
    // Personal Information
    personal: {
        name: "FELLAH A",
        role: "B. TECH ARTIFICIAL INTELLIGENCE AND DATA SCIENCE",
        tagline: "Passionate about leveraging my expertise to contribute to cutting-edge engineering and design solutions",
        email: "fellahhakeem@gmail.com",
        phone: "+91 (Contact for details)",
        location: "Erode, Tamil Nadu, India",
        graduationYear: "2026",
        university: "Nandha Engineering College",
        resumeUrl: "resume.png"
    },

    // About Section
    about: {
        description: "I am a B-Tech AI & DS student with a strong interest in web development, data science, AI and deep learning. Skilled in tech research, IoT solutions, and innovation. Passionate about leveraging my expertise to contribute to your company's cutting-edge engineering and design solutions.",
        careerGoals: "I aspire to become a leading AI researcher and data scientist, contributing to cutting-edge technologies that can make a positive impact on society. My goal is to work on projects that combine innovation with social responsibility.",
        achievements: [
            "NATIONAL INNOVATION RECOGNITION – SMART INDIA HACKATHON: Shortlisted for innovative solution on Tours and Travel Management System",
            "INTELLECTUAL PROPERTY MILESTONE – PATENT FILING: Filed patent for Smart AI + IoT-based Pet Feeding Machine",
            "Best Technical Support Award for outstanding contributions in technical coordination",
            "Student Secretary, Department of Artificial Intelligence and Data Science (2025-2026)",
            "Secretary, College Trekking Club (2023-2024) – Organized 3+ events, boosting club participation by 40%"
        ]
    },

    // Skills Section
    skills: {
        technical: [
            { name: "Python", percentage: 90 },
            { name: "Java", percentage: 80 },
            { name: "C Programming", percentage: 85 },
            { name: "SQL", percentage: 88 },
            { name: "TensorFlow", percentage: 85 },
            { name: "PyTorch", percentage: 80 },
            { name: "Data Analytics", percentage: 90 },
            { name: "Machine Learning", percentage: 88 },
            { name: "Deep Learning", percentage: 85 },
            { name: "IoT & Arduino", percentage: 85 }
        ],
        soft: [
            { name: "Problem Solving", percentage: 95 },
            { name: "Troubleshooting", percentage: 90 },
            { name: "Accountability", percentage: 92 },
            { name: "Independent Thinking", percentage: 88 },
            { name: "Team Collaboration", percentage: 90 },
            { name: "Customer Service", percentage: 85 },
            { name: "Accuracy", percentage: 92 },
            { name: "Efficiency", percentage: 90 }
        ]
    },

    // Projects Section
    projects: [
        {
            title: "REAL-TIME INVENTORY MANAGEMENT FOR VISION AND MISSION",
            description: "Designed and implemented an object detection system using Raspberry Pi, Python, and TensorFlow for real-time inventory management. Trained and deployed a model to accurately identify and track objects",
            icon: "fas fa-eye",
            techStack: ["Python", "TensorFlow", "Raspberry Pi"],
            projectUrl: "#",
            githubUrl: "#"
        },
        {
            title: "SMART PET FEEDER MACHINE",
            description: "Developed an IoT and AI-enabled Smart Pet Feeder using ESP8266 and the Blynk platform for automated feeding, health monitoring, and post-meal activity support",
            icon: "fas fa-paw",
            techStack: ["ESP8266", "Blynk", "HX711", "DS18B20", "Arduino IDE"],
            projectUrl: "#",
            githubUrl: "#"
        },
        {
            title: "E-LEARNING WEBSITE",
            description: "Developed a full-stack E-Learning Website enabling interactive online courses, user authentication, and content management with responsive UI",
            icon: "fas fa-graduation-cap",
            techStack: ["HTML", "CSS", "JavaScript", "React.js", "Node.js", "MongoDB"],
            projectUrl: "#",
            githubUrl: "#"
        },
        {
            title: "NUTRIENT DEFICIENCY DETECTION IN CROPS",
            description: "Developed a Deep Learning-based system to detect nutrient deficiencies in crops through image analysis, enabling early diagnosis and supporting precision agriculture",
            icon: "fas fa-seedling",
            techStack: ["Python", "TensorFlow", "Keras", "OpenCV", "CNN"],
            projectUrl: "#",
            githubUrl: "#"
        },
        {
            title: "PHOTO CHAIN - SECURE PHOTO SHARING FRAMEWORK",
            description: "Developed PhotoChain, a Blockchain-based secure photo sharing framework enabling encrypted cross-platform image transfers with tamper-proof validation",
            icon: "fas fa-link",
            techStack: ["Blockchain", "IPFS", "Smart Contracts", "Solidity", "MetaMask"],
            projectUrl: "#",
            githubUrl: "#"
        }
    ],

    // Certifications Section
    certifications: [
        {
            name: "Python Level III",
            organization: "Digilabs",
            year: "2023",
            icon: "fas fa-certificate",
            certificateUrl: "#"
        },
        {
            name: "Blockchain Basics",
            organization: "Infosys Springboard",
            year: "2023",
            icon: "fas fa-award",
            certificateUrl: "#"
        },
        {
            name: "Artificial Intelligence Primer",
            organization: "Infosys Springboard",
            year: "2023",
            icon: "fas fa-medal",
            certificateUrl: "#"
        },
        {
            name: "Data Science Foundation",
            organization: "Infosys Springboard",
            year: "2023",
            icon: "fas fa-trophy",
            certificateUrl: "#"
        },
        {
            name: "Cloud Computing",
            organization: "NPTEL",
            year: "2023",
            icon: "fas fa-cloud",
            certificateUrl: "#"
        }
    ],

    // Coding Platforms Section
    codingPlatforms: [
        {
            name: "LeetCode",
            icon: "fas fa-code",
            problemsSolved: "200+ Problems Solved",
            rating: "4.5★",
            profileUrl: "#"
        },
        {
            name: "GeeksforGeeks",
            icon: "fas fa-laptop-code",
            problemsSolved: "150+ Problems Solved",
            rating: "4.3★",
            profileUrl: "#"
        },
        {
            name: "HackerRank",
            icon: "fas fa-terminal",
            problemsSolved: "100+ Problems Solved",
            rating: "4.7★",
            profileUrl: "#"
        },
        {
            name: "Codeforces",
            icon: "fas fa-chess",
            problemsSolved: "80+ Problems Solved",
            rating: "4.2★",
            profileUrl: "#"
        }
    ],

    // Social Media Links
    socialMedia: {
        linkedin: "https://linkedin.com/in/fellah004",
        github: "https://github.com/Fellah004",
        twitter: "#",
        instagram: "#"
    },

    // Theme Colors (optional - you can customize these)
    theme: {
        primary: "#667eea",
        secondary: "#764ba2",
        accent: "#fbbf24",
        text: "#2d3748",
        lightBg: "#f7fafc"
    }
};

// Function to update portfolio content
function updatePortfolio() {
    // Update personal information
    document.querySelector('.hero-title .highlight').textContent = PORTFOLIO_CONFIG.personal.name;
    document.querySelector('.hero-subtitle').textContent = PORTFOLIO_CONFIG.personal.role;
    document.querySelector('.hero-tagline').textContent = PORTFOLIO_CONFIG.personal.tagline;
    
    // Update resume button link
    const resumeBtn = document.querySelector('.btn-resume');
    if (resumeBtn && PORTFOLIO_CONFIG.personal.resumeUrl) {
        resumeBtn.setAttribute('href', PORTFOLIO_CONFIG.personal.resumeUrl);
    }
    
    // Update contact information
    document.querySelector('.footer-section p:nth-child(2)').innerHTML = 
        `<i class="fas fa-envelope"></i> ${PORTFOLIO_CONFIG.personal.email}`;
    document.querySelector('.footer-section p:nth-child(3)').innerHTML = 
        `<i class="fas fa-phone"></i> ${PORTFOLIO_CONFIG.personal.phone}`;
    document.querySelector('.footer-section p:nth-child(4)').innerHTML = 
        `<i class="fas fa-map-marker-alt"></i> ${PORTFOLIO_CONFIG.personal.location}`;
    
    // Update about section
    document.querySelector('.about-text p').textContent = PORTFOLIO_CONFIG.about.description;
    document.querySelector('.about-text h3:nth-of-type(2) + p').textContent = PORTFOLIO_CONFIG.about.careerGoals;
    
    // Update education
    document.querySelector('.education-item h4').textContent = 
        `Bachelor of Science in Computer Science`;
    document.querySelector('.education-item p:nth-child(2)').textContent = 
        `${PORTFOLIO_CONFIG.personal.university} • Expected Graduation: ${PORTFOLIO_CONFIG.personal.graduationYear}`;
    
    // Update achievements
    const achievementsList = document.querySelector('.achievements-list');
    achievementsList.innerHTML = '';
    PORTFOLIO_CONFIG.about.achievements.forEach(achievement => {
        const li = document.createElement('li');
        li.textContent = achievement;
        achievementsList.appendChild(li);
    });
    
    // Update skills
    updateSkills();
    
    // Update projects
    updateProjects();
    
    // Update certifications
    updateCertifications();
    
    // Update coding platforms
    updateCodingPlatforms();
    
    // Update social media links
    updateSocialMedia();
}

// Helper function to update skills
function updateSkills() {
    // Update technical skills
    const technicalSkills = document.querySelector('.skill-category:first-child .skill-items');
    technicalSkills.innerHTML = '';
    
    PORTFOLIO_CONFIG.skills.technical.forEach(skill => {
        const skillItem = createSkillItem(skill.name, skill.percentage);
        technicalSkills.appendChild(skillItem);
    });
    
    // Update soft skills
    const softSkills = document.querySelector('.skill-category:last-child .skill-items');
    softSkills.innerHTML = '';
    
    PORTFOLIO_CONFIG.skills.soft.forEach(skill => {
        const skillItem = createSkillItem(skill.name, skill.percentage);
        softSkills.appendChild(skillItem);
    });
}

// Helper function to create skill item
function createSkillItem(name, percentage) {
    const skillItem = document.createElement('div');
    skillItem.className = 'skill-item';
    skillItem.innerHTML = `
        <div class="skill-info">
            <span class="skill-name">${name}</span>
            <span class="skill-percentage">${percentage}%</span>
        </div>
        <div class="skill-bar">
            <div class="skill-progress" style="width: ${percentage}%"></div>
        </div>
    `;
    return skillItem;
}

// Helper function to update projects
function updateProjects() {
    const projectsGrid = document.querySelector('.projects-grid');
    projectsGrid.innerHTML = '';
    
    PORTFOLIO_CONFIG.projects.forEach(project => {
        const projectCard = createProjectCard(project);
        projectsGrid.appendChild(projectCard);
    });
}

// Helper function to create project card
function createProjectCard(project) {
    const projectCard = document.createElement('div');
    projectCard.className = 'project-card';
    projectCard.innerHTML = `
        <div class="project-image">
            <i class="${project.icon}"></i>
        </div>
        <div class="project-content">
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-tech">
                ${project.techStack.map(tech => `<span class="tech-tag">${tech}</span>`).join('')}
            </div>
            <div class="project-links">
                <a href="${project.projectUrl}" class="btn btn-outline">View Project</a>
                <a href="${project.githubUrl}" class="btn btn-outline">GitHub</a>
            </div>
        </div>
    `;
    return projectCard;
}

// Helper function to update certifications
function updateCertifications() {
    const certsGrid = document.querySelector('.certifications-grid');
    certsGrid.innerHTML = '';
    
    PORTFOLIO_CONFIG.certifications.forEach(cert => {
        const certCard = createCertificationCard(cert);
        certsGrid.appendChild(certCard);
    });
}

// Helper function to create certification card
function createCertificationCard(cert) {
    const certCard = document.createElement('div');
    certCard.className = 'certification-card';
    certCard.innerHTML = `
        <div class="cert-icon">
            <i class="${cert.icon}"></i>
        </div>
        <h3>${cert.name}</h3>
        <p>${cert.organization}</p>
        <span class="cert-date">${cert.year}</span>
        <a href="${cert.certificateUrl}" class="btn btn-outline">View Certificate</a>
    `;
    return certCard;
}

// Helper function to update coding platforms
function updateCodingPlatforms() {
    const platformsGrid = document.querySelector('.platforms-grid');
    platformsGrid.innerHTML = '';
    
    PORTFOLIO_CONFIG.codingPlatforms.forEach(platform => {
        const platformCard = createPlatformCard(platform);
        platformsGrid.appendChild(platformCard);
    });
}

// Helper function to create platform card
function createPlatformCard(platform) {
    const platformCard = document.createElement('a');
    platformCard.className = 'platform-card';
    platformCard.href = platform.profileUrl;
    platformCard.innerHTML = `
        <div class="platform-icon">
            <i class="${platform.icon}"></i>
        </div>
        <h3>${platform.name}</h3>
        <p>${platform.problemsSolved}</p>
        <span class="rating">${platform.rating}</span>
    `;
    return platformCard;
}

// Helper function to update social media
function updateSocialMedia() {
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks[0].href = PORTFOLIO_CONFIG.socialMedia.linkedin;
    socialLinks[1].href = PORTFOLIO_CONFIG.socialMedia.github;
    socialLinks[2].href = PORTFOLIO_CONFIG.socialMedia.twitter;
    socialLinks[3].href = PORTFOLIO_CONFIG.socialMedia.instagram;
}

// Auto-update portfolio when config is loaded
document.addEventListener('DOMContentLoaded', function() {
    updatePortfolio();
});

// Export configuration for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_CONFIG;
}

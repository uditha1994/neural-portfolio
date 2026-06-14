export const personalInfo = {
    name: "Uditha Landekumbura",
    title: "Software Engineer | Lecturer | Full Stack Developer",
    tagline: "Crafting Digital Experiences Through Code",
    email: "uditha@programmer.net",
    phone: "+94 78 660 3236",
    location: "Colombo, Sri Lanka",
    about: {
        image: "/images/profile.png",
        description: `I'm a passionate Software Engineer with 5+ years of experience in building 
    scalable web applications and teaching the next generation of developers. My journey in 
    tech started with curiosity and has evolved into a career dedicated to innovation and 
    continuous learning.`,

        shortBio: `Transforming complex problems into elegant solutions through code. 
    I believe in writing clean, maintainable code that makes a difference.`,

        highlights: [
            "5+ Years of Professional Experience",
            "Full Stack Development Expertise",
            "University Lecturer & Mentor",
            "Open Source Contributor",
        ],

        interests: [
            "Artificial Intelligence",
            "Cloud Architecture",
            "System Design",
            "Teaching & Mentoring",
            "Open Source"
        ],

        languages: [
            { name: "English", level: "Fluent" },
            { name: "Sinhala", level: "Native" },
        ],

        funFacts: [
            "☕ Powered by Sri Lankan Tea - 3+ cups daily",
            "🎧 Music Lover in free time",
            "📚 Read 20+ books yearly",
            "🌍 Love exploring new technologies"
        ]
    },
    social: {
        github: "https://github.com/uditha1994",
        linkedin: "https://linkedin.com/in/uditha94",
        twitter: "https://twitter.com/yourusername",
    }
}

export const projects = [
    {
        id: 1,
        title: "AI-Powered Learning Platform",
        description: "An intelligent e-learning platform with adaptive learning paths, AI-driven content recommendations, and real-time progress analytics.",
        technologies: ["React", "Node.js", "TensorFlow", "MongoDB", "AWS"],
        image: "/projects/project1.jpg",
        github: "https://github.com/yourusername/project1",
        live: "https://project1.live",
        category: "Full Stack",
        year: 2024,
        featured: true
    },
    {
        id: 2,
        title: "Blockchain Supply Chain",
        description: "Decentralized supply chain management system using blockchain technology for transparency and traceability.",
        technologies: ["Solidity", "Web3.js", "React", "Node.js", "Ethereum"],
        image: "/projects/project2.jpg",
        github: "https://github.com/yourusername/project2",
        live: "https://project2.live",
        category: "Blockchain",
        year: 2024,
        featured: true
    },
    {
        id: 3,
        title: "Real-time Collaboration Tool",
        description: "A modern collaboration platform with real-time editing, video conferencing, and project management features.",
        technologies: ["Next.js", "Socket.io", "PostgreSQL", "Redis", "WebRTC"],
        image: "/projects/project3.jpg",
        github: "https://github.com/yourusername/project3",
        live: "https://project3.live",
        category: "Full Stack",
        year: 2023,
        featured: true
    },
    {
        id: 4,
        title: "IoT Smart Home System",
        description: "Complete IoT solution for home automation with mobile app control and AI-powered energy optimization.",
        technologies: ["Python", "React Native", "MQTT", "TensorFlow Lite", "Firebase"],
        image: "/projects/project4.jpg",
        github: "https://github.com/yourusername/project4",
        live: "https://project4.live",
        category: "IoT",
        year: 2023,
        featured: false
    },
    {
        id: 5,
        title: "Healthcare Management System",
        description: "Comprehensive healthcare platform with appointment scheduling, electronic health records, and telemedicine features.",
        technologies: ["Vue.js", "Django", "PostgreSQL", "Docker", "AWS"],
        image: "/projects/project5.jpg",
        github: "https://github.com/yourusername/project5",
        live: "https://project5.live",
        category: "Full Stack",
        year: 2023,
        featured: false
    },
    {
        id: 6,
        title: "E-commerce Microservices",
        description: "Scalable e-commerce platform built with microservices architecture, handling millions of transactions.",
        technologies: ["Spring Boot", "React", "Kubernetes", "Apache Kafka", "MongoDB"],
        image: "/projects/project6.jpg",
        github: "https://github.com/yourusername/project6",
        live: "https://project6.live",
        category: "Backend",
        year: 2022,
        featured: false
    }
]

export const academics = [
    {
        id: 1,
        degree: "Master of Science in Computer Science",
        institution: "University of Colombo",
        period: "2022 - 2024",
        gpa: "3.8/4.0",
        specialization: "Artificial Intelligence & Machine Learning",
        achievements: [
            "Research Publication in IEEE Conference",
            "Dean's List - All Semesters",
            "Best Research Paper Award"
        ],
        thesis: "Deep Learning Approaches for Natural Language Understanding"
    },
    {
        id: 2,
        degree: "Bachelor of Science in Software Engineering",
        institution: "University of Moratuwa",
        period: "2017 - 2021",
        gpa: "3.75/4.0",
        specialization: "Software Architecture & Design",
        achievements: [
            "First Class Honours",
            "Best Final Year Project",
            "Google Developer Student Club Lead"
        ],
        thesis: "Scalable Microservices Architecture for Enterprise Applications"
    },
    {
        id: 3,
        degree: "Professional Certifications",
        institution: "Various Platforms",
        period: "2019 - Present",
        gpa: null,
        specialization: "Cloud & DevOps",
        achievements: [
            "AWS Solutions Architect Professional",
            "Google Cloud Professional Developer",
            "Kubernetes Administrator (CKA)",
            "MongoDB Professional Developer"
        ],
        thesis: null
    }
]

export const experiences = [
    {
        id: 1,
        role: "Senior Software Engineer",
        company: "Tech Innovation Labs",
        period: "2023 - Present",
        type: "Full-time",
        location: "Colombo, Sri Lanka",
        description: "Leading a team of developers in building enterprise-grade applications using modern technologies.",
        responsibilities: [
            "Architecting scalable microservices solutions",
            "Mentoring junior developers and conducting code reviews",
            "Implementing CI/CD pipelines and DevOps practices",
            "Collaborating with stakeholders for requirement analysis"
        ],
        technologies: ["React", "Node.js", "AWS", "Docker", "Kubernetes"]
    },
    {
        id: 2,
        role: "Lecturer",
        company: "Sri Lanka Institute of Information Technology",
        period: "2022 - Present",
        type: "Part-time",
        location: "Malabe, Sri Lanka",
        description: "Teaching undergraduate courses in software engineering and web development.",
        responsibilities: [
            "Conducting lectures on Full Stack Development",
            "Designing curriculum and course materials",
            "Supervising student research projects",
            "Industry collaboration for internship programs"
        ],
        technologies: ["Java", "Python", "JavaScript", "React", "Spring Boot"]
    },
    {
        id: 3,
        role: "Full Stack Developer",
        company: "Digital Solutions Inc",
        period: "2021 - 2023",
        type: "Full-time",
        location: "Colombo, Sri Lanka",
        description: "Developed and maintained multiple client projects using various technology stacks.",
        responsibilities: [
            "Building responsive web applications",
            "RESTful API development and integration",
            "Database design and optimization",
            "Agile development and sprint planning"
        ],
        technologies: ["Vue.js", "Django", "PostgreSQL", "Redis", "Docker"]
    },
    {
        id: 4,
        role: "Software Engineering Intern",
        company: "StartUp Hub",
        period: "2020 - 2021",
        type: "Internship",
        location: "Colombo, Sri Lanka",
        description: "Contributed to the development of innovative startup products.",
        responsibilities: [
            "Feature development for mobile applications",
            "Writing unit and integration tests",
            "Participating in daily standups and sprint reviews",
            "Documentation and technical writing"
        ],
        technologies: ["React Native", "Firebase", "Node.js", "MongoDB"]
    }
]

export const skills = {
    languages: ["JavaScript", "TypeScript", "Python", "Java", "C++", "PHP"],
    frontend: ["React", "Vue.js", "Next.js", "Angular", "Three.js", "GSAP"],
    backend: ["Node.js", "Spring Boot", "Express", "FastAPI", "GraphQL"],
    database: ["MySQL", "MongoDB", "Redis", "Elasticsearch"],
    cloud: ["AWS", "Google Cloud", "Azure", "Vercel", "Netlify"],
    devops: ["Docker", "Kubernetes", "Jenkins", "GitHub Actions", "Terraform"],
    tools: ["Git", "Figma", "Postman", "VS Code", "IntelliJ IDEA"]
}
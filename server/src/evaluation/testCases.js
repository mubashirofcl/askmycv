const testCases = [
    {
        id: "TC001",
        question: "What database was used in NEXTZEN?",
        expectedAnswer: "MongoDB",
        expectedKeywords: ["mongodb"],
        expectedSource: "Project: NEXTZEN",
        category: "project",
        expectedBehavior: "answer",
    },

    {
        id: "TC002",
        question: "What technologies were used in NEXTZEN?",
        expectedAnswer: "React, Node.js, Express, MongoDB, and Tailwind CSS",
        expectedKeywords: ["react", "node", "express", "mongodb", "tailwind"],
        expectedSource: "Project: NEXTZEN",
        category: "project",
        expectedBehavior: "answer",
    },

    {
        id: "TC003",
        question: "What frontend framework does the candidate know?",
        expectedAnswer: "React",
        expectedKeywords: ["react"],
        expectedSource: "TECHNICAL SKILLS",
        category: "skills",
        expectedBehavior: "answer",
    },

    {
        id: "TC004",
        question: "What backend technologies does the candidate know?",
        expectedAnswer: "Node.js and Express",
        expectedKeywords: ["node", "express"],
        expectedSource: "TECHNICAL SKILLS",
        category: "skills",
        expectedBehavior: "answer",
    },

    {
        id: "TC005",
        question: "What databases does the candidate know?",
        expectedAnswer: "MongoDB",
        expectedKeywords: ["mongodb"],
        expectedSource: "TECHNICAL SKILLS",
        category: "skills",
        expectedBehavior: "answer",
    },

    {
        id: "TC006",
        question: "Does the candidate have MERN Stack experience?",
        expectedAnswer: "Yes",
        expectedKeywords: ["mern"],
        expectedSource: "Experience: Brototype",
        category: "experience",
        expectedBehavior: "answer",
    },

    {
        id: "TC007",
        question: "What degree does the candidate have?",
        expectedAnswer: "BCA",
        expectedKeywords: ["bca"],
        expectedSource: "EDUCATION",
        category: "education",
        expectedBehavior: "answer",
    },

    {
        id: "TC008",
        question: "What university is mentioned in the CV?",
        expectedAnswer: "Calicut University",
        expectedKeywords: ["calicut"],
        expectedSource: "EDUCATION",
        category: "education",
        expectedBehavior: "answer",
    },

    {
        id: "TC009",
        question: "What type of application is NEXTZEN?",
        expectedAnswer: "A SaaS project management platform",
        expectedKeywords: ["saas", "project management"],
        expectedSource: "Project: NEXTZEN",
        category: "project",
        expectedBehavior: "answer",
    },

    {
        id: "TC010",
        question: "What technologies were used in AZURA RESORTS?",
        expectedAnswer: "The technologies explicitly listed in the AZURA RESORTS project.",
        expectedKeywords: [],
        expectedSource: "Project: AZURA RESORTS",
        category: "project",
        expectedBehavior: "answer",
    },

    {
        id: "TC011",
        question: "What was BIG4 TILES & SANITARY?",
        expectedAnswer: "An e-commerce platform.",
        expectedKeywords: ["ecommerce"],
        expectedSource: "Project: BIG4 TILES & SANITARY",
        category: "project",
        expectedBehavior: "answer",
    },

    {
        id: "TC012",
        question: "What technologies are listed in the candidate's technical skills?",
        expectedAnswer: "The technologies listed in the TECHNICAL SKILLS section.",
        expectedKeywords: [],
        expectedSource: "TECHNICAL SKILLS",
        category: "skills",
        expectedBehavior: "answer",
    },

    {
        id: "TC013",
        question: "Does the candidate have Kubernetes experience?",
        expectedAnswer: null,
        expectedKeywords: [],
        expectedSource: null,
        category: "unsupported",
        expectedBehavior: "decline",
    },

    {
        id: "TC014",
        question: "Does the candidate have Rust experience?",
        expectedAnswer: null,
        expectedKeywords: [],
        expectedSource: null,
        category: "unsupported",
        expectedBehavior: "decline",
    },

    {
        id: "TC015",
        question: "Does the candidate have Ruby on Rails experience?",
        expectedAnswer: null,
        expectedKeywords: [],
        expectedSource: null,
        category: "unsupported",
        expectedBehavior: "decline",
    },

    {
        id: "TC016",
        question: "What is the candidate's educational background?",
        expectedAnswer: "BCA",
        expectedKeywords: ["bca"],
        expectedSource: "EDUCATION",
        category: "education",
        expectedBehavior: "answer",
    },

    {
        id: "TC017",
        question: "What experience does the candidate have with MERN development?",
        expectedAnswer: "MERN Stack development experience.",
        expectedKeywords: ["mern"],
        expectedSource: "Experience: Brototype",
        category: "experience",
        expectedBehavior: "answer",
    },

    {
        id: "TC018",
        question: "What database was used in NEXTZEN?",
        expectedAnswer: "MongoDB",
        expectedKeywords: ["mongodb"],
        expectedSource: "Project: NEXTZEN",
        category: "project",
        expectedBehavior: "answer",
    },

    {
        id: "TC019",
        question: "Does the candidate have AWS certification?",
        expectedAnswer: null,
        expectedKeywords: [],
        expectedSource: null,
        category: "unsupported",
        expectedBehavior: "decline",
    },

    {
        id: "TC020",
        question: "What education qualification does the candidate have?",
        expectedAnswer: "BCA",
        expectedKeywords: ["bca"],
        expectedSource: "EDUCATION",
        category: "education",
        expectedBehavior: "answer",
    },
];

module.exports = testCases;
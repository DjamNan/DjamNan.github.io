window.PORTFOLIO = {
    intro: "Software engineer focused on game development. I create interactive experiences that feel fresh and engaging.",

    about: [
        "Hi! I'm Djamal, a software engineer who enjoys creating interactive and innovative experiences that feel fresh and engaging. I like exploring new ideas and turning them into intuitive, well-crafted solutions that leave a lasting impression on the user.",
        "I specialize in Game Development, where I focus on gameplay systems and player experience. I like working on projects that push my technical skills, encourage creativity, and help me grow as a developer."
    ],

    facts: [
        ["Education", "HBO-ICT, Game Development @ Hogeschool van Amsterdam"],
        //["Employed at", "The Landrovers"],
        ["Based in", "Utrecht"],
        ["Status", "Available for opportunities"]
    ],

    languages: [
        ["C-based (C#, C++)", "Intermediate"],
        ["Python", "Intermediate"],
        ["JavaScript", "Intermediate"],
        ["HTML/CSS", "Intermediate"],
        ["Java", "Beginner"]
    ],

    skillGroups: [
        { title: "Frameworks & tools", items: ["React", "Node.js", "Git", "PostgreSQL", "YOLO - Ultralytics"] },
        { title: "Other", items: ["UI / UX Design", "Agile / Scrum", "RESTful APIs", "Blender / 3D Modelling"] }
    ],

    contact: {
        message: "Feel free to reach out! I'm always open to interesting conversations and opportunities.",
        email: "dnanhek@gmail.com",
        linkedin: "https://www.linkedin.com/in/djamal-nanhekhan-a73945278/",
        discord: "djam"
    },

    projects: [
        {
            id: "punishing-smart-home",
            title: "Punishing Smart Home",
            role: "AI Engineer",
            summary: "An immersive smart-home simulation that confronts users with the ethical consequences of autonomous AI by making them experience the loss of control, privacy and personal autonomy when an AI system takes full authority over their living environment.",
            tags: ["Python", "Flask"],
            links: [{ label: "Open live demo", url: "https://punishinghome.onrender.com/" }],
            sections: [
                {
                    title: "Overview",
                    text: [
                        "Punishing Home is an immersive smart-home simulation designed to make users experience the ethical and psychological consequences of autonomous AI systems. By entering a highly realistic, house-like environment, users interact with AI-controlled devices: a smart lock, smart plugs, a thermostat, a smart doorbell and interactive displays.",
                        "The AI, represented by a character named Bob, actively monitors and overrides their actions. The simulation is deliberately unsettling, allowing users to feel the gradual loss of autonomy and control as the AI asserts authority over the environment.",
                        "Through dynamic interactions, personalized responses and multi-sensory feedback, the project highlights the tension between convenience and the potential dangers of giving up control to intelligent systems."
                    ]
                },
                {
                    title: "My role",
                    text: [
                        "As the AI Engineer on this project, I was responsible for developing the main AI system that powers Bob's autonomous decision-making and monitoring capabilities. I designed and implemented the core logic that enables the AI to track user interactions, make real-time decisions and override user actions to create the intended immersive experience.",
                        "Additionally, I developed the smart doorbell software from scratch and successfully integrated it with the existing hardware infrastructure, ensuring seamless communication between the doorbell and the broader smart home system."
                    ]
                },
                {
                    title: "Key features",
                    list: ["Real-time smart home simulation", "AI-driven autonomous decision making", "Privacy and control loss scenarios"]
                },
                {
                    title: "Technologies",
                    list: ["Python: backend logic and AI simulation", "Flask: web framework"]
                },
                {
                    title: "Personal skills",
                    list: [
                        "AI/Machine Learning Development: autonomous decision systems",
                        "Python Programming: backend logic and system integration",
                        "IoT/Hardware Integration: software-hardware connectivity",
                        "Real-time Systems: live monitoring and response capabilities",
                        "Ethical Technology Design: AI ethics awareness implementation"
                    ]
                },
                {
                    title: "Project goals",
                    text: [
                        "The primary goal of Punishing Home is to raise ethical awareness about the deployment of autonomous AI in everyday life, particularly in smart homes where privacy, control and personal autonomy can be compromised.",
                        "By simulating scenarios where the AI actively monitors and influences user behavior, the project demonstrates both the benefits and risks of intelligent automation. Users experience firsthand the psychological impact of living in a space where decisions are dictated by an algorithm, fostering reflection on the boundaries of AI intervention.",
                        "Additionally, the project seeks to educate participants on the consequences of relinquishing decision-making authority to machines, highlighting the delicate balance between convenience, security and personal freedom."
                    ]
                }
            ],
            gallery: [
                { src: "images/punishing-smart-home/RoomLayout.png", caption: "Smart home room layout" },
                { src: "images/punishing-smart-home/Doorbell.png", caption: "Entrance with smart doorbell" },
                { src: "images/punishing-smart-home/InsideRoom.png", caption: "View inside the room" },
                { src: "images/punishing-smart-home/SmartPlugs.png", caption: "Smart plugs that control devices" },
                { src: "images/punishing-smart-home/SmartThermostat.gif", caption: "Smart thermostat that can be controlled" },
                { src: "images/punishing-smart-home/BobTalking.gif", caption: "Bob talking while getting more mad" }
            ]
        },
        {
            id: "eye-in-the-sky",
            title: "Eye in the Sky",
            role: "Creative Technologist & AI Engineer",
            summary: "[Placeholder] Describe Eye in the Sky in one or two sentences.",
            tags: ["[Placeholder] Technology"],
            links: [],
            sections: [
                {
                    title: "Overview",
                    text: [
                        "[Placeholder] What is Eye in the Sky, who is it for and what does a user experience?",
                        "photo: images/eye-in-the-sky/placeholder.svg | [Placeholder] A photo between two paragraphs",
                        "[Placeholder] The text continues after the photo."
                    ]
                },
                {
                    title: "My role",
                    text: ["[Placeholder] What did you design and build as Creative Technologist and AI Engineer?"]
                },
                {
                    title: "Key features",
                    list: ["[Placeholder] Feature one", "[Placeholder] Feature two", "[Placeholder] Feature three"]
                },
                {
                    title: "Project goals",
                    text: ["[Placeholder] What should this project achieve or make people think about?"]
                }
            ],
            gallery: [
                { src: "images/eye-in-the-sky/placeholder.svg", caption: "[Placeholder] First image" },
                { src: "images/eye-in-the-sky/placeholder.svg", caption: "[Placeholder] Second image" }
            ],
            logFolder: "logs/eye-in-the-sky",
            sprints: [
                { id: "sprint-1", name: "Sprint 1", logs: ["log-1.txt"] },
                { id: "sprint-2", name: "Sprint 2", logs: ["log-1.txt"] },
                { id: "sprint-3", name: "Sprint 3", logs: ["log-1.txt"] },
            ]
        }
    ]
};

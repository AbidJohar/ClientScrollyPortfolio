export interface ExperienceItem {
    id: string;
    company: string;
    role: string;
    period: string;
    description: string;
    skills: string[];
}

export const experiences: ExperienceItem[] = [
    {
        id: "micro-web-solution",
        company: "Micro Web Solution (PVT) LTD",
        role: "Flutter Developer (Internship)",
        period: "Apr 2025 - July 2025",
        description: "Developed and maintained cross-platform mobile applications using Flutter. Implemented responsive UI components, integrated REST APIs, and optimized app performance and state management for a smooth user experience.",
        skills: ["Flutter", "Dart", "REST APIs", "Firebase", "State Management (Provider/GetX)"],
    },

    {
        id: "code-cilex",
        company: `CodeCilex 
        (NASTP Rawalpindi) `,
        role: "Flutter Developer (Full-time job | Type: Hybrid)",
        period: "Nov 2025 - Present",
        description: "Working on the ECO-See accessibility project, a mobile application integrated with a hardware device that converts real-time voice into text to assist deaf and hearing-impaired users. Responsible for building cross-platform Flutter UI, integrating Bluetooth/IoT device communication, implementing speech-to-text features, and ensuring reliable real-time data synchronization between the device and the app.",
        skills: [
            "Flutter",
            "Dart",
            "Bluetooth / IoT Integration",
            "Speech-to-Text APIs",
            "REST APIs",
            "Firebase",
            "State Management"
        ],
    },

];

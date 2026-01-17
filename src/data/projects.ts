import { StaticImageData } from 'next/image';
import project4 from '../../public/assests/project (4).png'
import project1 from '../../public/assests/project (1).png'
import project3 from '../../public/assests/project (3).png'
import project2 from '../../public/assests/project (2).png'
import project5 from '../../public/assests/project (5).png'
import project6 from '../../public/assests/project (6).png'
import project7 from '../../public/assests/project (7).png'
import project8 from '../../public/assests/project (8).png'
import project9 from '../../public/assests/project (9).png'

import newsApp1 from '../../public/assests/new2.png'
import newsApp2 from '../../public/assests/news (1).jpg'
import newsApp3 from '../../public/assests/news (3).jpg'
import newsApp4 from '../../public/assests/news (4).jpg'
import newsApp5 from '../../public/assests/news (5).jpg'

import echoSee1 from '../../public/assests/echosee4.png'
import echoSee2 from '../../public/assests/ echosee (2).jpg'
import echoSee4 from '../../public/assests/ echosee (1).jpg'
import echoSee5 from '../../public/assests/ echosee (5).jpg'
import echoSee6 from '../../public/assests/ echosee (6).jpg'
import echoSee7 from '../../public/assests/ echosee (7).jpg'
import echoSee8 from '../../public/assests/ echosee (8).jpg'
import echoSee9 from '../../public/assests/ echosee (9).jpg'
import echoSee10 from '../../public/assests/ echosee (10).jpg'


export interface Project {
    id: string;
    title: string;
    description: string;
    longDescription: string;
    image: StaticImageData[]; // Placeholder for now
    link: string; // External link or demo
    type: string;
    year: string;
    tech_stack: string[];
}

export const projects: Project[] = [


    {
        id: "news-application",
        title: "News Application (Flutter)",
        description: "A cross-platform mobile app that delivers real-time news from multiple international sources.",
        longDescription:
            `This project is a small yet meaningful Flutter-based news application designed to deliver reliable and up-to-date information from multiple trusted international and local sources. It integrates live news APIs from platforms such as ARY News, BBC, Al Jazeera, and several others, allowing users to access a wide range of news within a single application.

            The app focuses on simplicity, usability, and performance. It features a clean, modern, and well-categorized interface that enables users to quickly browse through different news categories such as world news, technology, business, sports, and headlines. The UI is fully responsive and optimized for both Android and iOS, ensuring a smooth and consistent experience across devices.`,
        image: [newsApp1, newsApp2, newsApp3, newsApp4, newsApp5],
        link: "https://github.com/Aqeel-hussain/New_App",
        type: "mobile-app",
        year: "2024",
        tech_stack: ["Flutter", "Dart", "GetX", "REST APIs"]
    },
    {
        id: "space-application",
        title: "Space Application",
        description: "A space application with UI/UX design.",
        longDescription: `This space-themed application was developed during my internship, where I was responsible for building and maintaining multiple screens using Flutter. My work focused on implementing responsive UI layouts and converting Figma designs into functional pages.

        I collaborated with senior developers to follow clean code practices, improve performance, and ensure smooth navigation and a consistent user experience across different devices.`,

        image: [project4, project1, project2, project3, project5, project6, project7, project8, project9],
        link: " https://lnkd.in/d6aa4_WU",
        type: "Internship Tasks",
        year: "2025",
        tech_stack: ["Flutter", "Dart", "UI/UX"]
    },
    {
        id: "echo-see",
        title: "ECO-See (Accessibility Application)",
        description: "A smart assistive application that converts real-time voice into text for deaf and hearing-impaired users.",
        longDescription:
            `ECO-See is an accessibility-focused application designed to assist deaf and hearing-impaired individuals by converting spoken language into real-time text. The system connects with smart hardware glasses, allowing users to view transcribed speech directly in their field of vision, enabling natural and independent communication in daily life.

             The application integrates with the hardware device via wireless connectivity to receive audio input, processes speech using speech-to-text technology, and displays accurate, low-latency text output through the connected smart glasses. It is built with a strong focus on reliability, performance, and user comfort, ensuring smooth operation in real-world environments such as conversations, public spaces, and workplaces.`,
        image: [echoSee1, echoSee2, echoSee4, echoSee5, echoSee6, echoSee7, echoSee8, echoSee9, echoSee10],
        link: "#",
        type: "Private Project",
        year: "2024",
        tech_stack: [
            "Flutter",
            "Dart",
            "Bluetooth / IoT Integration",
            "Speech-to-Text APIs",
            "Real-time Data Processing"
        ]
    },



];

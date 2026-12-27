import type { Project } from "../types/Project";
//import placeholder from "../assets/placeholder-project.jpg";
import chatify from "../assets/chatify.png"
import weather from "../assets/ReactWeatherApp.png"
import topstyle from "../assets/topstyle.png"
export const projects: Project[] = [
  {
    id: 1,
    title: "Chatify Client",
    description:
      "Chatify Client is a modern React chat application that features automatically refreshing conversations, secure authentication, user profile management, and dynamic conversation handling. Built with best practices in mind, it uses React Context for state management, Axios for API integration, and DOMPurify for security. The project demonstrates advanced frontend skills, including modular architecture, responsive UI, error handling with Sentry, and clean code organization—making it an ideal showcase of professional web development expertise.",
    image: chatify,

    url: "https://chatifyclient.netlify.app/login",
    tech: [
      "React",
      "Axios",
      "Vite",
      "DOMPurify",
      "Sentry",
      "CSS modules",
      "JavaScript (ES6+)",
      "React Context",
    ],
  },
  {
    id: 2,
    title: "Weather App with Location-Based Time Detection",
    description:
      "Built a modern, responsive React weather application that dynamically displays beautiful background images based on both the searched location's actual weather conditions and local time zone. The app features a sophisticated glass morphism design with a split-panel layout, integrating real-time weather data from the OpenWeatherMap API. Key technical achievements include implementing location-aware day/night detection using timezone calculations, creating a favorites system with localStorage persistence, and developing a fully responsive design that works seamlessly across all devices. The application includes a 5-day forecast, detailed weather metrics, and an integrated dark mode toggle. Deployed on Netlify with optimized build processes and SPA routing configuration.",
    image: weather,
    url: "https://weatherbymel.netlify.app/",
    tech: [
      "React 18",
      "Vite",
      "OpenWeatherMap API",
      "CSS3 Glass Morphism",
      "Responsive Design",
      "Timezone Calculations",
      "Local Storage",
    ],
  },
  {
    id: 3,
    title: "TopStyle Webshop",
    description:
      "A full-stack e-commerce platform built with the MERN stack featuring user authentication, shopping cart functionality, size selection, mobile-responsive design, and secure checkout process. Includes product catalog management, real-time cart updates, protected routes, and professional UI/UX with modern CSS styling and animations.",
    image: topstyle,
    url: "https://topstyleshop.netlify.app/",
    tech: [
      "MongoDB",
      "Express",
      "React",
      "Node.js",
      "Redux Toolkit",
      "JWT",
      "Vite",
      "Netlify",
    ],
  },
];

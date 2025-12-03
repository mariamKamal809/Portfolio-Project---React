// src/App.jsx
import { useEffect } from "react";
import "./app.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Draggable } from "gsap/Draggable";

gsap.registerPlugin(ScrollTrigger, Draggable);

export default function App() {
    useEffect(() => {
        gsap.to(".box", {
            rotation: 360,
            duration: 150,
            repeat: -1,
        });

        gsap.from("#hero-title", {
            opacity: 0,
            y: 50,
            duration: 2,
            ease: "power3.out",
        });

        gsap.from("#about", {
            scrollTrigger: {
                trigger: "#about",
                start: "top 80%",
            },
            opacity: 0,
            y: 100,
            duration: 1.5,
            ease: "power3.out",
        });

        gsap.to(".lucide", {
            y: -10,
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // ✨ TWINKLE (fast brightness flicker)
        gsap.to(".sparkle", {
            opacity: 0.4,
            duration: 0.4,
            repeat: -1,
            yoyo: true,
            ease: "power1.inOut",
        });

        // ✨ PULSE (scale in/out softly)
        gsap.to(".sparkle", {
            scale: 1.25,
            transformOrigin: "center",
            duration: 2,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // ✨ FLOAT (move slightly around)
        gsap.to(".sparkle", {
            x: "+=10",
            y: "-=8",
            duration: 6,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
        });

        // gsap.from(".Project", {
        //     opacity: 0,
        //     y: 40,
        //     duration: 6,
        //     stagger: 0.2,
        //     ease: "power3.out",
        //     scrollTrigger: {
        //         trigger: ".ppp",
        //         start: "top 50%",
        //     },
        // });
        gsap.to(".Project", {
            y: -3,
            duration: 5,
            stagger: 0.2,
            ease: "ease-in",
            repeat: -1,
            yoyo: true,
        });
    }, []);

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 bg-black/20 backdrop-blur-md text-white px-10 py-4 flex justify-between items-center">
                <div className="text-2xl font-bold">Mariam</div>

                <ul className="flex gap-8 text-lg">
                    <li>
                        <a href="#home" className="hover:text-gray-300">
                            Home
                        </a>
                    </li>
                    <li>
                        <a href="#about" className="hover:text-gray-300">
                            About
                        </a>
                    </li>
                    <li>
                        <a href="#projects" className="hover:text-gray-300">
                            Projects
                        </a>
                    </li>
                    <li>
                        <a href="#experience" className="hover:text-gray-300">
                            Experience
                        </a>
                    </li>
                    <li>
                        <a href="#skills" className="hover:text-gray-300">
                            Skills
                        </a>
                    </li>
                    <li>
                        <a href="#contact" className="hover:text-gray-300">
                            Contact
                        </a>
                    </li>
                </ul>
            </nav>

            <div className="bg-animation fixed inset-0 -z-10 pointer-events-none"></div>

            <main
                id="home"
                className="flex flex-col items-center justify-center"
            >
                <div className="flex flex-col items-center justify-center mb-10 ">
                    <div className="portfolio">portfolio</div>
                    <div className="name">Mariam Kamal</div>

                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="100"
                        height="100"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-sparkle-icon lucide-sparkle"
                    >
                        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                    </svg>
                </div>

                {/* About me */}
                <p id="about"></p>
                <div>
                    <div className="flex items-center justify-center mt-40 mb-40 px-35 gap-4">
                        <div className="flex flex-col gap-4">
                            <div id="hero-title" className="text-6xl font-bold">
                                Hello, I'm Mariam Kamal
                            </div>
                            <div className="text-3xl w-200">
                                A passionate web developer specializing in
                                front-end development and UI design. I create
                                beautiful and functional websites that provide
                                an exceptional user experience.
                            </div>
                        </div>
                        <div className="relative">
                            <div className="circle bg-white/30 w-130 h-130 x-0 rounded-full blur-2xl absolute -bottom-11 -left-13"></div>

                            <svg
                                className="sparkle absolute"
                                fill="white"
                                width="70px"
                                height="70px"
                                viewBox="0 0 56 56"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M 26.6875 12.6602 C 26.9687 12.6602 27.1094 12.4961 27.1797 12.2383 C 27.9062 8.3242 27.8594 8.2305 31.9375 7.4570 C 32.2187 7.4102 32.3828 7.2461 32.3828 6.9648 C 32.3828 6.6836 32.2187 6.5195 31.9375 6.4726 C 27.8828 5.6524 28.0000 5.5586 27.1797 1.6914 C 27.1094 1.4336 26.9687 1.2695 26.6875 1.2695 C 26.4062 1.2695 26.2656 1.4336 26.1953 1.6914 C 25.3750 5.5586 25.5156 5.6524 21.4375 6.4726 C 21.1797 6.5195 20.9922 6.6836 20.9922 6.9648 C 20.9922 7.2461 21.1797 7.4102 21.4375 7.4570 C 25.5156 8.2774 25.4687 8.3242 26.1953 12.2383 C 26.2656 12.4961 26.4062 12.6602 26.6875 12.6602 Z M 15.3438 28.7852 C 15.7891 28.7852 16.0938 28.5039 16.1406 28.0821 C 16.9844 21.8242 17.1953 21.8242 23.6641 20.5821 C 24.0860 20.5117 24.3906 20.2305 24.3906 19.7852 C 24.3906 19.3633 24.0860 19.0586 23.6641 18.9883 C 17.1953 18.0977 16.9609 17.8867 16.1406 11.5117 C 16.0938 11.0899 15.7891 10.7852 15.3438 10.7852 C 14.9219 10.7852 14.6172 11.0899 14.5703 11.5352 C 13.7969 17.8164 13.4687 17.7930 7.0469 18.9883 C 6.6250 19.0821 6.3203 19.3633 6.3203 19.7852 C 6.3203 20.2539 6.6250 20.5117 7.1406 20.5821 C 13.5156 21.6133 13.7969 21.7774 14.5703 28.0352 C 14.6172 28.5039 14.9219 28.7852 15.3438 28.7852 Z M 31.2344 54.7305 C 31.8438 54.7305 32.2891 54.2852 32.4062 53.6524 C 34.0703 40.8086 35.8750 38.8633 48.5781 37.4570 C 49.2344 37.3867 49.6797 36.8945 49.6797 36.2852 C 49.6797 35.6758 49.2344 35.2070 48.5781 35.1133 C 35.8750 33.7070 34.0703 31.7617 32.4062 18.9180 C 32.2891 18.2852 31.8438 17.8633 31.2344 17.8633 C 30.6250 17.8633 30.1797 18.2852 30.0860 18.9180 C 28.4219 31.7617 26.5938 33.7070 13.9140 35.1133 C 13.2344 35.2070 12.7891 35.6758 12.7891 36.2852 C 12.7891 36.8945 13.2344 37.3867 13.9140 37.4570 C 26.5703 39.1211 28.3281 40.8321 30.0860 53.6524 C 30.1797 54.2852 30.6250 54.7305 31.2344 54.7305 Z" />
                            </svg>

                            <svg
                                className="sparkle absolute top-15 -left-15"
                                fill="white"
                                width="120px"
                                height="120px"
                                viewBox="0 0 56 56"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M 26.6875 12.6602 C 26.9687 12.6602 27.1094 12.4961 27.1797 12.2383 C 27.9062 8.3242 27.8594 8.2305 31.9375 7.4570 C 32.2187 7.4102 32.3828 7.2461 32.3828 6.9648 C 32.3828 6.6836 32.2187 6.5195 31.9375 6.4726 C 27.8828 5.6524 28.0000 5.5586 27.1797 1.6914 C 27.1094 1.4336 26.9687 1.2695 26.6875 1.2695 C 26.4062 1.2695 26.2656 1.4336 26.1953 1.6914 C 25.3750 5.5586 25.5156 5.6524 21.4375 6.4726 C 21.1797 6.5195 20.9922 6.6836 20.9922 6.9648 C 20.9922 7.2461 21.1797 7.4102 21.4375 7.4570 C 25.5156 8.2774 25.4687 8.3242 26.1953 12.2383 C 26.2656 12.4961 26.4062 12.6602 26.6875 12.6602 Z M 15.3438 28.7852 C 15.7891 28.7852 16.0938 28.5039 16.1406 28.0821 C 16.9844 21.8242 17.1953 21.8242 23.6641 20.5821 C 24.0860 20.5117 24.3906 20.2305 24.3906 19.7852 C 24.3906 19.3633 24.0860 19.0586 23.6641 18.9883 C 17.1953 18.0977 16.9609 17.8867 16.1406 11.5117 C 16.0938 11.0899 15.7891 10.7852 15.3438 10.7852 C 14.9219 10.7852 14.6172 11.0899 14.5703 11.5352 C 13.7969 17.8164 13.4687 17.7930 7.0469 18.9883 C 6.6250 19.0821 6.3203 19.3633 6.3203 19.7852 C 6.3203 20.2539 6.6250 20.5117 7.1406 20.5821 C 13.5156 21.6133 13.7969 21.7774 14.5703 28.0352 C 14.6172 28.5039 14.9219 28.7852 15.3438 28.7852 Z M 31.2344 54.7305 C 31.8438 54.7305 32.2891 54.2852 32.4062 53.6524 C 34.0703 40.8086 35.8750 38.8633 48.5781 37.4570 C 49.2344 37.3867 49.6797 36.8945 49.6797 36.2852 C 49.6797 35.6758 49.2344 35.2070 48.5781 35.1133 C 35.8750 33.7070 34.0703 31.7617 32.4062 18.9180 C 32.2891 18.2852 31.8438 17.8633 31.2344 17.8633 C 30.6250 17.8633 30.1797 18.2852 30.0860 18.9180 C 28.4219 31.7617 26.5938 33.7070 13.9140 35.1133 C 13.2344 35.2070 12.7891 35.6758 12.7891 36.2852 C 12.7891 36.8945 13.2344 37.3867 13.9140 37.4570 C 26.5703 39.1211 28.3281 40.8321 30.0860 53.6524 C 30.1797 54.2852 30.6250 54.7305 31.2344 54.7305 Z" />
                            </svg>

                            <svg
                                className="sparkle absolute bottom-3 -right-2"
                                fill="white"
                                width="100px"
                                height="100px"
                                viewBox="0 0 56 56"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path d="M 26.6875 12.6602 C 26.9687 12.6602 27.1094 12.4961 27.1797 12.2383 C 27.9062 8.3242 27.8594 8.2305 31.9375 7.4570 C 32.2187 7.4102 32.3828 7.2461 32.3828 6.9648 C 32.3828 6.6836 32.2187 6.5195 31.9375 6.4726 C 27.8828 5.6524 28.0000 5.5586 27.1797 1.6914 C 27.1094 1.4336 26.9687 1.2695 26.6875 1.2695 C 26.4062 1.2695 26.2656 1.4336 26.1953 1.6914 C 25.3750 5.5586 25.5156 5.6524 21.4375 6.4726 C 21.1797 6.5195 20.9922 6.6836 20.9922 6.9648 C 20.9922 7.2461 21.1797 7.4102 21.4375 7.4570 C 25.5156 8.2774 25.4687 8.3242 26.1953 12.2383 C 26.2656 12.4961 26.4062 12.6602 26.6875 12.6602 Z M 15.3438 28.7852 C 15.7891 28.7852 16.0938 28.5039 16.1406 28.0821 C 16.9844 21.8242 17.1953 21.8242 23.6641 20.5821 C 24.0860 20.5117 24.3906 20.2305 24.3906 19.7852 C 24.3906 19.3633 24.0860 19.0586 23.6641 18.9883 C 17.1953 18.0977 16.9609 17.8867 16.1406 11.5117 C 16.0938 11.0899 15.7891 10.7852 15.3438 10.7852 C 14.9219 10.7852 14.6172 11.0899 14.5703 11.5352 C 13.7969 17.8164 13.4687 17.7930 7.0469 18.9883 C 6.6250 19.0821 6.3203 19.3633 6.3203 19.7852 C 6.3203 20.2539 6.6250 20.5117 7.1406 20.5821 C 13.5156 21.6133 13.7969 21.7774 14.5703 28.0352 C 14.6172 28.5039 14.9219 28.7852 15.3438 28.7852 Z M 31.2344 54.7305 C 31.8438 54.7305 32.2891 54.2852 32.4062 53.6524 C 34.0703 40.8086 35.8750 38.8633 48.5781 37.4570 C 49.2344 37.3867 49.6797 36.8945 49.6797 36.2852 C 49.6797 35.6758 49.2344 35.2070 48.5781 35.1133 C 35.8750 33.7070 34.0703 31.7617 32.4062 18.9180 C 32.2891 18.2852 31.8438 17.8633 31.2344 17.8633 C 30.6250 17.8633 30.1797 18.2852 30.0860 18.9180 C 28.4219 31.7617 26.5938 33.7070 13.9140 35.1133 C 13.2344 35.2070 12.7891 35.6758 12.7891 36.2852 C 12.7891 36.8945 13.2344 37.3867 13.9140 37.4570 C 26.5703 39.1211 28.3281 40.8321 30.0860 53.6524 C 30.1797 54.2852 30.6250 54.7305 31.2344 54.7305 Z" />
                            </svg>

                            <div className="photo saturate-40">
                                <img
                                    src="/src/assets/pic.png"
                                    alt="Mariam Kamal"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Projects */}
                <p id="projects"></p>
                <div className="mb-40 mt-40">
                    <h2 className="text-4xl font-bold mb-4">My Projects</h2>
                    <div className="ppp grid grid-cols-3 gap-4">
                        {/* Project 1 */}
                        <div className="Project group bg-white/20 p-4 rounded-lg hover:shadow-md/20  hover:scale-105 transition-transform duration-300 relative">
                            <img
                                src="https://cdn.dribbble.com/userupload/19342836/file/original-9afb78b6b7b06b63252ed27c522e57da.png?resize=1504x1128&vertical=center"
                                alt="Project 1"
                                className="h-80 mb-2"
                            />
                            <h3 className="text-2xl font-semibold group-hover:opacity-0">
                                Easy Trip
                            </h3>
                            <p className="text-base group-hover:opacity-0">
                                Brief description of Project 1.
                            </p>
                            <div className="opacity-0 bg-white/80 absolute bottom-0 left-0 right-0 h-60 p-4 group-hover:opacity-100 translate-y-4 md:translate-y-0 transition-all duration-700 rounded-lg">
                                <h3 className="text-2xl font-semibold">
                                    Easy Trip
                                </h3>
                                <p className="">
                                    Lorem ipsum dolor sit amet consectetur
                                    adipisicing elit. Iusto labore praesentium
                                    culpa necessitatibus? Inventore error
                                    reiciendis repellat, illum esse ut enim
                                    voluptatem quos veritatis tenetur eius fugit
                                    ratione sapiente ullam odit fuga ea beatae
                                    accusantium culpa, id cupiditate assumenda
                                    quaerat?
                                </p>
                            </div>
                        </div>

                        {/* Project 2 */}
                        <div className="Project group bg-white/20 p-4 rounded-lg hover:shadow-md/20  hover:scale-105 transition-transform duration-300 relative">
                            <img
                                src="https://cdn.dribbble.com/userupload/10974021/file/original-c7911444f07f3a1d6733010c3200f6d8.png?resize=1504x1128&vertical=center"
                                alt="Project 2"
                                className="h-80 mb-2"
                            />
                            <h3 className="text-2xl font-semibold group-hover:opacity-0">
                                Taxi Services
                            </h3>
                            <p className="text-base group-hover:opacity-0">
                                Brief description of Project 2.
                            </p>
                            <div className="opacity-0 bg-white/80 absolute bottom-0 left-0 right-0 h-60 p-4 group-hover:opacity-100 translate-y-4 md:translate-y-0 transition-all duration-700 rounded-lg">
                                <h3 className="text-2xl font-semibold">
                                    Taxi Services
                                </h3>
                                <p className="text-base">
                                    Lorem ipsum dolor sit amet consectetur
                                    adipisicing elit. Adipisci officiis
                                    similique molestias recusandae distinctio
                                    minima explicabo nemo nostrum, fugiat
                                    obcaecati placeat eaque doloribus
                                    voluptatibus quia iste nisi corrupti
                                    pariatur. Modi magnam eum molestiae
                                    repudiandae beatae assumenda, laudantium
                                    eveniet! Amet, itaque.
                                </p>
                            </div>
                        </div>

                        {/* Project 3 */}
                        <div className="Project group bg-white/20 p-4 rounded-lg hover:shadow-md/20  hover:scale-105 transition-transform duration-300 relative">
                            <img
                                src="https://cdn.dribbble.com/userupload/3983501/file/original-2373c6ffda64e8fa11501912ada8f76c.jpg?resize=1504x1128&vertical=center"
                                alt="Project 3"
                                className="h-80 mb-2"
                            />
                            <h3 className="text-2xl font-semibold group-hover:opacity-0">
                                Dashboard
                            </h3>
                            <p className="text-base group-hover:opacity-0">
                                Brief description of Project 3.
                            </p>
                            <div className="opacity-0 bg-white/80 absolute bottom-0 left-0 right-0 h-60 p-4 group-hover:opacity-100 translate-y-4 md:translate-y-0 transition-all duration-700 rounded-lg">
                                <h3 className="text-2xl font-semibold">
                                    Dashboard
                                </h3>
                                <p className="text-base">
                                    Lorem ipsum dolor sit, amet consectetur
                                    adipisicing elit. Illo rem magnam,
                                    doloremque quam dicta delectus error,
                                    quaerat earum architecto eum repellendus!
                                    Ipsum, delectus consequuntur, nisi
                                    distinctio a minima fuga possimus molestiae
                                    praesentium odit iure, minus totam quis odio
                                    atque maiores.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                <p id="experience"></p>
                <div className="flex mt-50 mb-50">
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="100"
                        height="100"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-sparkles-icon lucide-sparkles"
                    >
                        <path d="M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z" />
                        <path d="M20 2v4" />
                        <path d="M22 4h-4" />
                        <circle cx="4" cy="20" r="2" />
                    </svg>

                    <div className="mb-40 px-35">
                        <h2 className="text-6xl font-bold mb-4">Experience</h2>
                        <ul className="list-disc list-inside text-lg">
                            <li>
                                Front-end Developer Intern - Tech Solutions
                                (June 2023 - August 2023)
                            </li>
                            <li>
                                Freelance Web Developer - Various Clients (2022
                                - Present)
                            </li>
                        </ul>
                    </div>

                    <div className="mb-40">
                        <h2 className="text-6xl font-bold mb-4">
                            Certifications
                        </h2>
                        <ul className="list-disc list-inside text-lg">
                            <li>
                                Certified Front-End Developer - FreeCodeCamp
                                (2023)
                            </li>
                            <li>
                                Responsive Web Design Certification - Coursera
                                (2022)
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Skills */}
                <p id="skills"></p>
                <div className="mt-42 mb-40">
                    <h2 className="text-4xl font-bold mb-10">Skills</h2>

                    <div className="w-250 flex">
                        <div className="cardGroup flex justify-center items-center gap-5 flex-wrap">
                            <div className="skill bg-white/20 p-2 flex flex-row justify-center items-center gap-5 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/html.png"
                                    alt="HTML"
                                />
                                <p className="font-bold text-xl">HTML</p>
                            </div>

                            <div className="skill bg-white/20 p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/css-3.png"
                                    alt="CSS"
                                />
                                <p className="font-bold text-xl">CSS</p>
                            </div>

                            <div className="skill bg-white/20 p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/js.png"
                                    alt="JS"
                                />
                                <p className="font-bold text-xl">JavaScript</p>
                            </div>

                            <div className="skill bg-white/20  p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/python.png"
                                    alt="Python"
                                />
                                <p className="font-bold text-xl">Python</p>
                            </div>

                            <div className="skill bg-white/20  p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/Tailwind CSS.png"
                                    alt="Tailwind"
                                />
                                <p className="font-bold text-xl">tailwindcss</p>
                            </div>

                            <div className="skill bg-white/20  p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/FastAPI.png"
                                    alt="FastAPI"
                                />
                                <p className="font-bold text-xl">FastAPI</p>
                            </div>

                            <div className="skill bg-white/20  p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/Svelte.png"
                                    alt="Svelte"
                                />
                                <p className="font-bold text-xl">Svelte</p>
                            </div>

                            <div className="skill bg-white/20  p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/Git.png"
                                    alt="Git"
                                />
                                <p className="font-bold text-xl">Git</p>
                            </div>

                            <div className="skill bg-white/20  p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/CSharp.png"
                                    alt="C#"
                                />
                                <p className="font-bold text-xl">C#</p>
                            </div>

                            <div className="skill bg-white/20  p-2 flex flex-row justify-center items-center gap-2 rounded-xl shadow-md">
                                <img
                                    className="h-10"
                                    src="/src/assets/SQLite.png"
                                    alt="SQLite"
                                />
                                <p className="font-bold text-xl">SQLite</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Contact Me */}
                <div id="contact" className="mb-10 mt-40">
                    <h2 className="text-4xl font-bold mb-4">Contact Me</h2>
                    <form className="flex flex-col gap-4 w-96">
                        <input
                            type="text"
                            placeholder="Your Name"
                            className="p-2 rounded border border-gray-300"
                        />
                        <input
                            type="email"
                            placeholder="Your Email"
                            className="p-2 rounded border border-gray-300"
                        />
                        <textarea
                            placeholder="Your Message"
                            className="p-2 rounded border border-gray-300"
                        ></textarea>
                        <button
                            type="submit"
                            className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600"
                        >
                            Send Message
                        </button>
                    </form>
                </div>

                <div className="mb-10 text-center text-gray-500">
                    &copy; 2024 Mariam Kamal. All rights reserved.
                </div>

                <div className="fixed bottom-4 right-4">
                    <a
                        href="#top"
                        className="bg-gray-800 text-white p-3 rounded-full hover:bg-gray-700"
                    >
                        ↑
                    </a>
                </div>
            </main>
        </>
    );
}

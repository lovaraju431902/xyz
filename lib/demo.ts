    interface ImageItem {
    title: string;
    description: string;
    tags: string[];
    category: string;
    thumbnail: string;
    duration: string;
    backlinkurl: string;
    
    }

    const demoData: ImageItem[] = [
    {
        title: "Getting Started with TypeScript",
        description: "Beginner-friendly introduction to TypeScript, covering setup, basic types, and why you should use it in modern projects.",
        backlinkurl:"https://google.com",
        tags: ["typescript", "beginner", "programming", "web-development"],
        category: "Programming",
        thumbnail: "https://www.newline.co/_next/image?url=https%3A%2F%2Fs3.amazonaws.com%2Fassets.fullstack.io%2Fn%2F20221019030035118_guide-to-typescript-v1.png&w=1080&q=75",
        duration: "38:45"
    },

    {
        title: "JavaScript for Beginners",
        description: "Learn the fundamentals of JavaScript: variables, control flow, functions, and more.",
        backlinkurl:"https://google.com",
        tags: ["javascript", "beginner", "programming", "web-development"],
        category: "Programming",
        thumbnail: "https://www.newline.co/_next/image?url=https%3A%2F%2Fs3.amazonaws.com%2Fassets.fullstack.io%2Fn%2F20221019030035118_guide-to-javascript-v1.png&w=1080&q=75",
        duration: "1:20:00"
    },


    {
        title: "TypeScript Tutorial for Beginners",
        description: "Complete guide to installing and running TypeScript for the first time.",
        backlinkurl:"https://google.com",
        tags: ["typescript", "beginner", "setup", "javascript"],
        category: "Programming",
        thumbnail: "https://i.ytimg.com/vi/ed74MbbYNmY/maxresdefault.jpg",
        duration: "22:10"
    },

    {
        title: "TypeScript Tutorial for Beginners",
        description: "Complete guide to installing and running TypeScript for the first time.",
        backlinkurl:"https://google.com",
        tags: ["typescript", "beginner", "setup", "javascript"],
        category: "Programming",
        thumbnail: "https://i.ytimg.com/vi/ed74MbbYNmY/maxresdefault.jpg",
        duration: "22:10"
    },


    {
        title: "Advanced TypeScript Techniques",
        description: "Explore generics, utility types, and advanced patterns in TypeScript.",
        backlinkurl:"https://google.com",
        tags: ["typescript", "advanced", "generics", "types"],
        category: "Programming",
        thumbnail: "https://static.skillshare.com/uploads/video/thumbnails/684c8ee1423aa4ce4a598d31e67e344d/original",
        duration: "1:15:30"
    },



    {
        title: "React JS Crash Course",
        description: "Learn React from scratch: components, state, props, and hooks in one comprehensive tutorial.",
        backlinkurl:"https://google.com",
        tags: ["react", "javascript", "frontend", "hooks"],
        category: "Frontend",
        thumbnail: "https://i.ytimg.com/vi/Dorf8i6lCuk/maxresdefault.jpg",
        duration: "2:30:00"
    },



    {
        title: "Building Apps with React Hooks",
        description: "Deep dive into useState, useEffect, custom hooks, and context API.",
        backlinkurl:"https://google.com",
        tags: ["react", "hooks", "state-management", "advanced"],
        category: "Frontend",
        thumbnail: "https://miro.medium.com/v2/resize:fit:1400/1*-KcEjo_kTcNSC6LHyt9edg.jpeg",
        duration: "55:20"
    },



    {
        title: "Next.js Full Tutorial",
        description: "Server-side rendering, static generation, and API routes with Next.js.",
        backlinkurl:"https://google.com",
        tags: ["nextjs", "react", "ssr", "fullstack"],
        category: "Frontend",
        thumbnail: "https://www.pragimtech.com/wp-content/uploads/2020/04/react-js-tutorial-for-beginners.png",
        duration: "1:45:15"
    },



    {
        title: "Node.js Backend Development",
        description: "Build scalable backend applications using Node.js and Express.",
        backlinkurl:"https://google.com",
        tags: ["nodejs", "express", "backend", "api"],
        category: "Backend",
        thumbnail: "https://media2.dev.to/dynamic/image/width=800%2Cheight=%2Cfit=scale-down%2Cgravity=auto%2Cformat=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fgn7dn1smslewtc7szd39.jpg",
        duration: "1:20:40"
    },



    {
        title: "REST API with Node & MongoDB",
        description: "Create a full CRUD API using Node.js, Express, and MongoDB.",
        backlinkurl:"https://google.com",
        tags: ["mongodb", "nodejs", "mongoose", "rest"],
        category: "Backend",
        thumbnail: "https://images.ctfassets.net/aq13lwl6616q/7cS8gBoWulxkWNWEm0FspJ/c7eb42dd82e27279307f8b9fc9b136fa/nodejs_cover_photo_smaller_size.png",
        duration: "58:55"
    },



    {
        title: "Authentication in Node.js",
        description: "Implement JWT authentication and secure routes in Express.",
        backlinkurl:"https://google.com",
        tags: ["nodejs", "jwt", "security", "auth"],
        category: "Backend",
        thumbnail: "https://miro.medium.com/1*1bux_a_rU8tiC6A1sZdjIg.png",
        duration: "45:25"
    },



    {
        title: "Machine Learning with Python",
        description: "Introduction to ML concepts, scikit-learn, and building your first model.",
        backlinkurl:"https://google.com",
        tags: ["python", "machine-learning", "scikit-learn", "data-science"],
        category: "Data Science",
        thumbnail: "https://pyimagesearch.com/wp-content/uploads/2019/01/python_ml_header.png",
        duration: "1:10:00"
    },



    {
        title: "Deep Learning Basics",
        description: "Neural networks, TensorFlow/Keras, and image classification from scratch.",
        backlinkurl:"https://google.com",
        tags: ["deep-learning", "tensorflow", "python", "ai"],
        category: "Data Science",
        thumbnail: "https://i.ytimg.com/vi/Gz_PsRRxrHM/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLB2_vBXP-Ebp4WguPfJXeqWt19bPA",
        duration: "2:05:45"
    },



    {
        title: "Data Analysis with Pandas",
        description: "Master Pandas for data manipulation, cleaning, and visualization.",
        backlinkurl:"https://google.com",
        tags: ["pandas", "python", "data-analysis", "numpy"],
        category: "Data Science",
        thumbnail: "https://miro.medium.com/0*REpnGpMBXuU_b31A.jpg",
        duration: "50:30"
    },



    {
        title: "UI/UX Design in Figma",
        description: "From wireframe to high-fidelity mockup – complete design process in Figma.",
        backlinkurl:"https://google.com",
        tags: ["figma", "ui", "ux", "design"],
        category: "Design",
        thumbnail: "https://i.ytimg.com/vi/c9Wg6Cb_YlU/maxresdefault.jpg",
        duration: "1:28:10"
    },



    {
        title: "UI/UX Fundamentals",
        description: "Core principles of user interface and experience design for beginners.",
        backlinkurl:"https://google.com",
        tags: ["ui", "ux", "principles", "beginner"],
        category: "Design",
        thumbnail: "https://blog-frontend.envato.com/cdn-cgi/image/width=2400,quality=75,format=auto/uploads/sites/2/2022/08/Tuts_Roundup_UXDesigner.jpeg",
        duration: "42:15"
    },



    {
        title: "Responsive Design Tutorial",
        description: "Build mobile-first responsive layouts with CSS Grid and Flexbox.",
        backlinkurl:"https://google.com",
        tags: ["css", "responsive", "web-design", "frontend"],
        category: "Frontend",
        thumbnail: "https://www.hostinger.com/in/tutorials/wp-content/uploads/sites/52/2025/12/website-development-illustration.jpg",
        duration: "35:50"
    },



    {
        title: "Full Stack Web Development",
        description: "Complete MERN stack project: MongoDB, Express, React, Node.js.",
        backlinkurl:"https://google.com",
        tags: ["mern", "fullstack", "project", "javascript"],
        category: "Full Stack",
        thumbnail: "https://i.ytimg.com/vi/tVzUXW6siu0/hq720.jpg?sqp=-oaymwEXCK4FEIIDSFryq4qpAwkIARUAAIhCGAE=&rs=AOn4CLDqUUqoILmYE56tYIbVV69kpUqSTA",
        duration: "3:15:20"
    },



    {
        title: "HTML & CSS for Beginners",
        description: "Start from zero: semantic HTML and modern CSS techniques.",
        backlinkurl:"https://google.com",
        tags: ["html", "css", "beginner", "web-development"],
        category: "Frontend",
        thumbnail: "https://marketplace.canva.com/EAGpS_VrEck/1/0/1600w/canva-black-and-teal-modern-web-developer-presentation-iyUPvzInWD8.jpg",
        duration: "48:00"
    },



    {
        title: "JavaScript ES6+ Features",
        description: "Modern JavaScript: arrows, destructuring, async/await, and more.",
        backlinkurl:"https://google.com",
        tags: ["javascript", "es6", "modern", "programming"],
        category: "Programming",
        thumbnail: "https://img.youtube.com/vi/-s3InudNIrM/maxresdefault.jpg",
        duration: "1:05:35"
    },



    {
        title: "GraphQL API Development",
        description: "Build flexible APIs with GraphQL, Apollo Server, and client queries.",
        backlinkurl:"https://google.com",
        tags: ["graphql", "api", "apollo", "backend"],
        category: "Backend",
        thumbnail: "https://media.licdn.com/dms/image/v2/D5612AQFgIXxukUfUlA/article-cover_image-shrink_720_1280/B56ZcVtdMfGQAI-/0/1748415927800?e=2147483647&v=beta&t=hbL69JoCHPRdHqsEnWpNrmIAUVTrmHALXh6yBamCycM",
        duration: "1:12:45"
    },



    {
        title: "Docker for Developers",
        description: "Containerize your applications and streamline development workflow with Docker.",
        backlinkurl:"https://google.com",
        tags: ["docker", "devops", "containers", "deployment"],
        category: "DevOps",
        thumbnail: "https://cdn.dribbble.com/userupload/45016408/file/410faff4c6405a0bd166920a23bab75c.png?resize=400x0",
        duration: "52:20"
    }


    ];

    export default demoData;
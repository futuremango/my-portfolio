// CV Content Data
window.cvData = {
    experience: [
        {
            title: "Junior AI / Machine Learning Developer",
            company: "Tesseract Technologies",
            duration: "Apr 2024 - Dec 2024 (8 Months)",
            badge: "AI/ML",
            description: "Developed machine learning and backend-focused projects using Python. Integrated APIs and worked on backend logic to support scalable ML-driven features. Gained strong analytical skills and experience in building efficient, data-driven solutions.",
            technologies: ["Python", "Machine Learning", "REST APIs", "HTML/CSS", "AWS"]
        },
        {
            title: "MERN Stack Developer Intern",
            company: "IT Extremes",
            duration: "Jul 2024 - Oct 2024 (3 Months)",
            badge: "MERN",
            description: "Worked on full-stack MERN applications, contributing to backend APIs, frontend components, and database integration. Translated client and internal requirements into functional features and endpoints. Assisted in debugging production issues and improving application stability and performance.",
            technologies: ["ReactJS", "Node.js", "MongoDB", "Express.js", "Bootstrap"]
        },
        {
            title: "Web Developer (MERN)",
            company: "Devisiom Technologies",
            duration: "Jun 2024 - Sept 2024 (3 Months)",
            badge: "MERN",
            description: "Collaborated on real-world web application replicas using React and Node.js. Built responsive UI components and integrated them with backend services. Strengthened understanding of full-stack workflows, clean code practices, and team-based development.",
            technologies: ["ReactJS", "Express", "Website Clone", "Full-Stack", "MySQL", "Bootstrap"]
        }
    ],
    
    projects: [
        {
            title: "Munch Restaurant & Food Delivery Website",
            description: "Dynamic food delivery web app with MERN stack featuring multi-role dashboards for users, restaurant owners, and delivery personnel. Implemented Stripe payments, secure authentication, role-based access control, and scalable backend APIs for real-world order workflows.",
            technologies: ["ReactJS", "Node.js", "MongoDB", "Redux", "Stripe", "Geolocation", "Firebase", "DigitalOcean"],
            liveLink: "http://159.65.157.100/munch/",
            githubLink: "https://github.com/futuremango/MUNCH-Full-Food-Delivery-MERN-Stack-Website",
            image: "project5.PNG",
            badge: "Featured"
        },
        {
            title: "PawTect Animal Adoption & Rescue Website",
            description: "Full-stack pet care app for adoption, vet appointments, and health tracking. Built with MERN stack and includes multi-role dashboards. Integrated PawBot, an AI chatbot powered by NLP-based RAG model.",
            technologies: ["React", "Node.js", "MongoDB", "Python", "REST APIs"],
            liveLink: "https://pawtect-fyp.vercel.app/",
            githubLink: "https://github.com/futuremango/Pawtect-FYP",
            image: "project1.PNG",
            badge: "FYP"
        },
        {
            title: "Newsium News Website",
            description: "Dynamic news web app with MERN stack & NewsAPI, featuring real-time headlines, category-based filtering, and search functionality. Focused on efficient data handling and API-driven architecture.",
            technologies: ["React", "Node.js", "MongoDB", "NewsAPI", "Bootstrap"],
            liveLink: "http://159.65.157.100/newsium/",
            githubLink: "#",
            image: "project2.jpg",
            badge: "Featured"
        },
        {
            title: "TextMann Text Utility App",
            description: "React-based text utility app for instant text transformation, analysis, and formatting including uppercase conversion, alternate text generation, and more.",
            technologies: ["ReactJS", "NodeJS", "Bootstrap", "Themes/Modes", "Props"],
            liveLink: "http://159.65.157.100/textmann/",
            githubLink: "https://github.com/futuremango/Text-Func-via-React",
            image: "project3.jpg"
        },
        {
            title: "Dear Diary Notekeeper Website",
            description: "Personal digital diary with MERN stack for personal writing and reflection experience. Features secure note storage, organization, and user-friendly interface.",
            technologies: ["ReactJS", "NodeJS", "MongoDB", "Bootstrap"],
            liveLink: "http://159.65.157.100/iocloud/",
            githubLink: "https://github.com/futuremango/ioCloud-NoteKeeper",
            image: "project4.jpg"
        }
    ],
    
    additionalExperience: [
        {
            title: "Virtual Tutor (Remote)",
            company: "Preply",
            duration: "Dec 2022 - Apr 2024",
            icon: "fas fa-chalkboard-teacher",
            description: "Delivered one-on-one and group online tutoring sessions to international students across multiple time zones. Managed scheduling, professional communication, and progress tracking in a fully remote environment. Developed strong interpersonal, communication, and time-management skills while maintaining consistent performance."
        },
        {
            title: "Freelance Content Writer",
            company: "Fiverr",
            duration: "May 2018 - Mar 2019",
            icon: "fas fa-pen-fancy",
            description: "Created written content for international clients based on specific requirements and deadlines. Strengthened written communication, client coordination, and attention to detail in a freelance setting. Developed ability to understand client needs and deliver high-quality content within deadlines."
        }
    ]
};


















































<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Romysa Siddiqui | Portfolio</title>
    <link rel="icon" href="logo.png" type="image/png" />
    <link
      href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Playfair+Display:wght@400;500;600;700&display=swap"
      rel="stylesheet"
    />
    <link
      rel="stylesheet"
      href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.0/css/all.min.css"
    />
</head>
<style>
  :root {
  --dark: #0a0a0f;
  --dark-2: #121218;
  --sage: #a6b8a9;
  --rose: #d4a6a6;
  --gold: #c9a66b;
  --light: #f5f5f7;
  --gray: #8a8a9a;
  --transition: all 0.6s cubic-bezier(0.16, 1, 0.3, 1);
  --transition-fast: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
  --shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  --shadow-hover: 0 30px 80px rgba(0, 0, 0, 0.4);
  --gradient-sage: linear-gradient(135deg, var(--sage), #8aa2a9);
  --gradient-rose: linear-gradient(135deg, var(--rose), #c98a8a);
  --gradient-gold: linear-gradient(135deg, var(--gold), #d4b266);
  --gradient-mix: linear-gradient(135deg, var(--sage), var(--rose), var(--gold));
}

* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

html {
  scroll-behavior: smooth;
  height: 100%;
}

body {
  font-family: 'Inter', sans-serif;
  background-color: var(--dark);
  color: var(--light);
  line-height: 1.6;
  min-height: 100vh;
  position: relative;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

/* Loading Screen */
.loading-screen {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: var(--dark);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
  transition: opacity 0.8s ease;
}

.loading-screen.hidden {
  opacity: 0;
  pointer-events: none;
}

.loader {
  position: relative;
}

.loader-line {
  width: 200px;
  height: 2px;
  background: rgba(166, 184, 169, 0.2);
  overflow: hidden;
  border-radius: 10px;
}

.loader-line::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 40%;
  height: 100%;
  background: var(--gradient-mix);
  animation: loading 1.5s infinite ease-in-out;
}

@keyframes loading {
  0%, 100% { transform: translateX(-100%); }
  50% { transform: translateX(250%); }
}

.loader-text {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
  background: var(--gradient-mix);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-top: 1rem;
  text-align: center;
}

/* Background Elements */
.bg-elements {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: -2;
  pointer-events: none;
  overflow: hidden;
}

.floating-shapes {
  position: absolute;
  width: 100%;
  height: 100%;
}

.shape {
  position: absolute;
  border-radius: 50%;
  filter: blur(80px);
  opacity: 0.15;
  animation: float 25s infinite ease-in-out;
}

.shape-1 {
  width: 400px;
  height: 400px;
  background: var(--sage);
  top: 10%;
  left: 5%;
  animation-delay: 0s;
}

.shape-2 {
  width: 300px;
  height: 300px;
  background: var(--rose);
  top: 60%;
  right: 10%;
  animation-delay: 8s;
}

.shape-3 {
  width: 250px;
  height: 250px;
  background: var(--gold);
  bottom: 10%;
  left: 15%;
  animation-delay: 4s;
}

.shape-4 {
  width: 350px;
  height: 350px;
  background: var(--sage);
  top: 30%;
  right: 20%;
  animation-delay: 12s;
}

@keyframes float {
  0%, 100% { transform: translate(0, 0) rotate(0deg); }
  33% { transform: translate(40px, -40px) rotate(120deg); }
  66% { transform: translate(-30px, 30px) rotate(240deg); }
}

.grid-lines {
  position: absolute;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(166, 184, 169, 0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(166, 184, 169, 0.03) 1px, transparent 1px);
  background-size: 60px 60px;
  mask-image: radial-gradient(circle at center, black, transparent 80%);
}

.particles-container {
  position: absolute;
  width: 100%;
  height: 100%;
}

.particle {
  position: absolute;
  width: 2px;
  height: 2px;
  background: var(--sage);
  border-radius: 50%;
  opacity: 0.3;
}

/* Main Container */
.main-container {
  position: relative;
  overflow-x: hidden;
}

/* Sections */
.section {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  z-index: 1;
}

.section-content {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  padding: 80px 0;
}

/* Navigation */
.nav {
  position: fixed;
  top: 0;
  width: 100%;
  z-index: 1000;
  padding: 1.5rem 0;
  background: rgba(10, 10, 15, 0.8);
  backdrop-filter: blur(20px);
  border-bottom: 1px solid rgba(166, 184, 169, 0.1);
  transition: var(--transition);
}

.nav.scrolled {
  padding: 1rem 0;
  background: rgba(10, 10, 15, 0.95);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
}

.nav-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.nav-logo {
  position: relative;
  cursor: pointer;
}

.logo-text {
  font-family: 'Playfair Display', serif;
  font-size: 2rem;
  font-weight: 700;
  background: var(--gradient-mix);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  position: relative;
  z-index: 2;
  transition: var(--transition);
}

.logo-hover {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%) scale(0);
  width: 60px;
  height: 60px;
  background: var(--gradient-mix);
  border-radius: 50%;
  filter: blur(20px);
  opacity: 0;
  transition: var(--transition);
  z-index: 1;
}

.nav-logo:hover .logo-hover {
  transform: translate(-50%, -50%) scale(1);
  opacity: 0.5;
}

.nav-logo:hover .logo-text {
  transform: scale(1.05);
}

.nav-menu {
  display: flex;
  gap: 3rem;
}

.nav-link {
  position: relative;
  color: var(--gray);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.95rem;
  letter-spacing: 0.5px;
  transition: var(--transition);
  padding: 0.5rem 0;
  overflow: hidden;
}

.link-text {
  position: relative;
  z-index: 2;
}

.link-underline {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gradient-mix);
  transition: var(--transition);
}

.nav-link:hover {
  color: var(--light);
}

.nav-link:hover .link-underline {
  width: 100%;
}

.nav-cta {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  background: rgba(166, 184, 169, 0.1);
  border: 1px solid rgba(166, 184, 169, 0.2);
  border-radius: 50px;
  color: var(--sage);
  text-decoration: none;
  font-weight: 500;
  font-size: 0.9rem;
  transition: var(--transition);
  position: relative;
  overflow: hidden;
}

.nav-cta::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(166, 184, 169, 0.2), transparent);
  transition: 0.6s;
}

.nav-cta:hover::before {
  left: 100%;
}

.nav-cta:hover {
  background: rgba(166, 184, 169, 0.2);
  border-color: var(--sage);
  transform: translateY(-2px);
  box-shadow: 0 10px 30px rgba(166, 184, 169, 0.2);
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
}

.bar {
  width: 25px;
  height: 2px;
  background: var(--light);
  transition: var(--transition);
}

/* Scroll Progress */
.scroll-progress {
  position: fixed;
  right: 2rem;
  top: 50%;
  transform: translateY(-50%);
  z-index: 100;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2rem;
}

.progress-bar {
  width: 2px;
  height: 200px;
  background: rgba(166, 184, 169, 0.1);
  border-radius: 10px;
  overflow: hidden;
  position: relative;
}

.progress-bar::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 25%;
  background: var(--gradient-mix);
  border-radius: 10px;
  transition: height 0.3s ease;
}

.scroll-hint {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: var(--gray);
  font-size: 0.8rem;
  text-transform: uppercase;
  letter-spacing: 2px;
  animation: pulse 2s infinite;
}

.mouse {
  width: 30px;
  height: 50px;
  border: 2px solid var(--gray);
  border-radius: 15px;
  position: relative;
}

.wheel {
  width: 4px;
  height: 8px;
  background: var(--sage);
  border-radius: 2px;
  position: absolute;
  top: 10px;
  left: 50%;
  transform: translateX(-50%);
  animation: scrollWheel 2s infinite;
}

@keyframes scrollWheel {
  0%, 100% { transform: translateX(-50%) translateY(0); opacity: 1; }
  50% { transform: translateX(-50%) translateY(20px); opacity: 0; }
}

/* Hero Section */
.hero-section .section-content {
  display: flex;
  align-items: center;
  justify-content: center;
}

.hero-container {
  max-width: 1400px;
  width: 100%;
  padding: 0 2rem;
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
}

.hero-text {
  position: relative;
}

.intro {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  opacity: 0;
  transform: translateX(-20px);
  animation: fadeInLeft 0.8s ease 0.3s forwards;
}

@keyframes fadeInLeft {
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

.intro-line {
  width: 40px;
  height: 2px;
  background: var(--gradient-mix);
}

.intro span {
  color: var(--sage);
  font-weight: 500;
  letter-spacing: 2px;
  font-size: 0.9rem;
  text-transform: uppercase;
}

.hero-title {
  font-family: 'Playfair Display', serif;
  font-size: 4.5rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.5rem;
  color: var(--light);
}

.title-line {
  display: block;
  overflow: hidden;
  margin-bottom: 0.5rem;
}

.title-word {
  display: inline-block;
  opacity: 0;
  transform: translateY(100%);
  animation: slideUp 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.title-line:nth-child(1) .title-word { 
  animation-delay: 0.5s; 
}

.title-line:nth-child(2) .title-word { 
  animation-delay: 0.7s; 
}

@keyframes slideUp {
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.title-underline {
  position: relative;
  display: inline-block;
}

.title-underline::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 0;
  width: 0;
  height: 4px;
  background: var(--gradient-mix);
  animation: expand 1s cubic-bezier(0.16, 1, 0.3, 1) 1.2s forwards;
}

.hero-subtitle {
  font-size: 1.8rem;
  color: var(--gray);
  margin-bottom: 2rem;
  min-height: 60px;
  display: flex;
  align-items: center;
  opacity: 0;
  animation: fadeIn 0.8s ease 1s forwards;
}

@keyframes fadeIn {
  to { opacity: 1; }
}

.cursor {
  color: var(--gold);
  font-weight: 300;
  animation: blink 1s infinite;
  margin-left: 2px;
}

@keyframes blink {
  0%, 100% { opacity: 1; }
  50% { opacity: 0; }
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.8;
  color: var(--gray);
  margin-bottom: 3rem;
  max-width: 500px;
  opacity: 0;
  animation: fadeIn 0.8s ease 1.2s forwards;
}

.hero-actions {
  display: flex;
  gap: 1.5rem;
  margin-bottom: 3rem;
  opacity: 0;
  animation: fadeIn 0.8s ease 1.4s forwards;
}

.hero-stats {
  display: flex;
  gap: 3rem;
  opacity: 0;
  animation: fadeIn 0.8s ease 1.6s forwards;
}

.stat {
  text-align: center;
}

.stat-number {
  font-size: 2.5rem;
  font-weight: 700;
  background: var(--gradient-mix);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  margin-bottom: 0.5rem;
}

.stat-label {
  color: var(--gray);
  font-size: 0.9rem;
  text-transform: uppercase;
  letter-spacing: 1px;
}

.btn {
  position: relative;
  padding: 1rem 2.5rem;
  border-radius: 50px;
  font-weight: 600;
  font-size: 0.95rem;
  text-decoration: none;
  border: none;
  cursor: pointer;
  overflow: hidden;
  transition: var(--transition);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
}

.btn span {
  position: relative;
  z-index: 2;
}

.btn-hover {
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transition: 0.6s;
}

.btn:hover .btn-hover {
  left: 100%;
}

.btn-shine {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(45deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  transform: rotate(45deg);
  animation: shine 2s infinite linear;
}

@keyframes shine {
  from { transform: translateX(-100%) translateY(-100%) rotate(45deg); }
  to { transform: translateX(100%) translateY(100%) rotate(45deg); }
}

.btn-primary {
  background: var(--gradient-mix);
  color: var(--dark);
}

.btn-primary:hover {
  transform: translateY(-3px);
  box-shadow: 0 20px 40px rgba(201, 166, 107, 0.3);
}

.btn-secondary {
  background: transparent;
  color: var(--light);
  border: 2px solid rgba(166, 184, 169, 0.3);
}

.btn-secondary:hover {
  background: rgba(166, 184, 169, 0.1);
  border-color: var(--sage);
  transform: translateY(-3px);
}

.hero-visual {
  position: relative;
  perspective: 1000px;
}

.visual-container {
  position: relative;
  transform-style: preserve-3d;
  animation: floatCard 8s ease-in-out infinite;
}

@keyframes floatCard {
  0%, 100% { 
    transform: translateY(0) rotateX(5deg) rotateY(5deg); 
  }
  50% { 
    transform: translateY(-30px) rotateX(8deg) rotateY(8deg); 
  }
}

.code-card {
  position: relative;
  width: 100%;
  height: 400px;
  background: var(--dark-2);
  border-radius: 20px;
  overflow: hidden;
  border: 1px solid rgba(166, 184, 169, 0.1);
  box-shadow: var(--shadow);
}

.code-window {
  height: 100%;
  display: flex;
  flex-direction: column;
}

.window-header {
  padding: 1rem;
  background: rgba(166, 184, 169, 0.05);
  border-bottom: 1px solid rgba(166, 184, 169, 0.1);
  display: flex;
  align-items: center;
  gap: 1rem;
}

.window-dots {
  display: flex;
  gap: 0.5rem;
}

.window-dots span {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: block;
}

.window-dots span:nth-child(1) { background: #ff5f57; }
.window-dots span:nth-child(2) { background: #ffbd2e; }
.window-dots span:nth-child(3) { background: #28ca42; }

.window-title {
  color: var(--gray);
  font-size: 0.9rem;
  font-family: monospace;
}

.code-content {
  flex: 1;
  padding: 1.5rem;
  overflow-y: auto;
  background: rgba(10, 10, 15, 0.8);
}

.code-content pre {
  margin: 0;
  white-space: pre-wrap;
  word-wrap: break-word;
}

.code-content code {
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 0.9rem;
  line-height: 1.5;
  color: var(--sage);
  display: block;
}

.code-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(166, 184, 169, 0.1), transparent 70%);
  opacity: 0;
  transition: var(--transition);
  pointer-events: none;
}

.code-card:hover .code-glow {
  opacity: 1;
}

/* Experience Section */
.experience-section {
  background: var(--dark);
}

.section-container {
  max-width: 1200px;
  width: 100%;
  margin: 0 auto;
  padding: 0 2rem;
}

.section-header {
  margin-bottom: 4rem;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  margin-bottom: 1rem;
  font-family: 'Playfair Display', serif;
  font-size: 2.5rem;
  font-weight: 700;
}

.title-number {
  color: var(--gold);
  font-size: 1.5rem;
  opacity: 0.7;
}

.title-text {
  background: var(--gradient-mix);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.section-title .title-line {
  flex: 1;
  height: 2px;
  background: linear-gradient(90deg, var(--sage), transparent);
}

.section-subtitle {
  color: var(--gray);
  font-size: 1.1rem;
  max-width: 600px;
}

.experience-timeline {
  position: relative;
}

.timeline {
  position: relative;
  max-width: 800px;
  margin: 0 auto;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 30px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: linear-gradient(180deg, 
    transparent, 
    var(--sage) 10%, 
    var(--sage) 90%, 
    transparent);
}

.timeline-item {
  position: relative;
  margin-bottom: 3rem;
  padding-left: 80px;
  opacity: 0;
  transform: translateX(-30px);
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.timeline-item.visible {
  opacity: 1;
  transform: translateX(0);
}

.timeline-item:nth-child(1) { transition-delay: 0.1s; }
.timeline-item:nth-child(2) { transition-delay: 0.2s; }
.timeline-item:nth-child(3) { transition-delay: 0.3s; }
.timeline-item:nth-child(4) { transition-delay: 0.4s; }

.timeline-dot {
  position: absolute;
  left: 22px;
  top: 0;
  width: 16px;
  height: 16px;
  background: var(--gradient-mix);
  border-radius: 50%;
  z-index: 2;
}

.timeline-dot::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 24px;
  height: 24px;
  background: var(--gradient-mix);
  border-radius: 50%;
  opacity: 0.3;
  animation: pulseDot 2s infinite;
}

@keyframes pulseDot {
  0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.3; }
  50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.1; }
}

.timeline-content {
  background: rgba(166, 184, 169, 0.05);
  border: 1px solid rgba(166, 184, 169, 0.1);
  border-radius: 15px;
  padding: 2rem;
  transition: var(--transition);
}

.timeline-content:hover {
  background: rgba(166, 184, 169, 0.08);
  border-color: rgba(166, 184, 169, 0.3);
  transform: translateY(-5px);
  box-shadow: var(--shadow);
}

.timeline-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1rem;
}

.timeline-duration {
  color: var(--gold);
  font-weight: 600;
  font-size: 0.9rem;
  background: rgba(201, 166, 107, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 50px;
}

.timeline-badge {
  color: var(--rose);
  font-weight: 600;
  font-size: 0.8rem;
  background: rgba(212, 166, 166, 0.1);
  padding: 0.5rem 1rem;
  border-radius: 50px;
}

.timeline-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
  color: var(--light);
}

.timeline-company {
  color: var(--sage);
  font-size: 1rem;
  font-weight: 600;
  margin-bottom: 1rem;
}

.timeline-description {
  color: var(--gray);
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.timeline-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.timeline-tech span {
  background: rgba(166, 184, 169, 0.1);
  color: var(--sage);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 500;
  border: 1px solid rgba(166, 184, 169, 0.2);
  transition: var(--transition);
}

.timeline-content:hover .timeline-tech span {
  background: rgba(166, 184, 169, 0.2);
  border-color: var(--sage);
}

/* Projects Section */
.projects-section {
  background: var(--dark-2);
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
}

.project-card {
  position: relative;
  background: rgba(166, 184, 169, 0.05);
  border: 1px solid rgba(166, 184, 169, 0.1);
  border-radius: 20px;
  overflow: hidden;
  opacity: 0;
  transform: translateY(30px);
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.project-card:nth-child(1) { transition-delay: 0.1s; }
.project-card:nth-child(2) { transition-delay: 0.2s; }
.project-card:nth-child(3) { transition-delay: 0.3s; }
.project-card:nth-child(4) { transition-delay: 0.4s; }
.project-card:nth-child(5) { transition-delay: 0.5s; }

.project-card:hover {
  background: rgba(166, 184, 169, 0.08);
  border-color: rgba(166, 184, 169, 0.3);
  transform: translateY(-10px);
  box-shadow: var(--shadow-hover);
}

.project-image {
  position: relative;
  height: 200px;
  overflow: hidden;
}

.project-image::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, transparent, rgba(10, 10, 15, 0.8));
  z-index: 1;
}

.project-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.project-card:hover .project-image img {
  transform: scale(1.1);
}

.project-badge {
  position: absolute;
  top: 1rem;
  right: 1rem;
  background: var(--gradient-mix);
  color: var(--dark);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.8rem;
  font-weight: 600;
  z-index: 2;
}

.project-content {
  padding: 2rem;
}

.project-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--light);
}

.project-description {
  color: var(--gray);
  line-height: 1.7;
  margin-bottom: 1.5rem;
}

.project-tech {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-bottom: 1.5rem;
}

.project-tech span {
  background: rgba(166, 184, 169, 0.1);
  color: var(--sage);
  padding: 0.5rem 1rem;
  border-radius: 50px;
  font-size: 0.85rem;
  font-weight: 500;
  border: 1px solid rgba(166, 184, 169, 0.2);
  transition: var(--transition);
}

.project-card:hover .project-tech span {
  background: rgba(166, 184, 169, 0.2);
  border-color: var(--sage);
}

.project-links {
  display: flex;
  gap: 1rem;
}

.project-link {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  padding: 0.8rem;
  background: transparent;
  border: 1px solid rgba(166, 184, 169, 0.3);
  border-radius: 10px;
  color: var(--light);
  text-decoration: none;
  font-weight: 500;
  transition: var(--transition);
}

.project-link:hover {
  background: rgba(166, 184, 169, 0.1);
  border-color: var(--sage);
  transform: translateY(-2px);
}

.project-glow {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle at center, rgba(166, 184, 169, 0.1), transparent 70%);
  opacity: 0;
  transition: var(--transition);
  pointer-events: none;
}

.project-card:hover .project-glow {
  opacity: 1;
}

/* Additional Experience Section */
.additional-section {
  background: var(--dark);
}

.additional-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 2rem;
}

.additional-card {
  background: rgba(166, 184, 169, 0.05);
  border: 1px solid rgba(166, 184, 169, 0.1);
  border-radius: 15px;
  padding: 2rem;
  transition: var(--transition);
  opacity: 0;
  transform: translateY(30px);
}

.additional-card.visible {
  opacity: 1;
  transform: translateY(0);
}

.additional-card:nth-child(1) { transition-delay: 0.1s; }
.additional-card:nth-child(2) { transition-delay: 0.2s; }

.additional-card:hover {
  background: rgba(166, 184, 169, 0.08);
  border-color: rgba(166, 184, 169, 0.3);
  transform: translateY(-5px);
  box-shadow: var(--shadow);
}

.additional-icon {
  width: 60px;
  height: 60px;
  background: rgba(166, 184, 169, 0.1);
  border-radius: 15px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 1.5rem;
  color: var(--sage);
  font-size: 1.5rem;
}

.additional-title {
  font-size: 1.3rem;
  font-weight: 700;
  margin-bottom: 1rem;
  color: var(--light);
}

.additional-duration {
  color: var(--gold);
  font-weight: 600;
  font-size: 0.9rem;
  margin-bottom: 1rem;
}

.additional-description {
  color: var(--gray);
  line-height: 1.7;
}

/* Contact Section */
.contact-section {
  background: var(--dark-2);
}

.contact-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: start;
}

.contact-details {
  margin: 3rem 0;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem;
  background: rgba(166, 184, 169, 0.05);
  border: 1px solid rgba(166, 184, 169, 0.1);
  border-radius: 15px;
  margin-bottom: 1rem;
  transition: var(--transition);
  opacity: 0;
  transform: translateX(-20px);
}

.contact-item.visible {
  opacity: 1;
  transform: translateX(0);
}

.contact-item:nth-child(1) { transition-delay: 0.1s; }
.contact-item:nth-child(2) { transition-delay: 0.2s; }
.contact-item:nth-child(3) { transition-delay: 0.3s; }

.contact-item:hover {
  background: rgba(166, 184, 169, 0.08);
  border-color: rgba(166, 184, 169, 0.3);
  transform: translateX(10px);
}

.contact-icon {
  position: relative;
  width: 50px;
  height: 50px;
  background: rgba(166, 184, 169, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--sage);
  font-size: 1.2rem;
}

.icon-pulse {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: var(--sage);
  opacity: 0.2;
  animation: pulse 2s infinite;
}

.contact-text h4 {
  font-size: 1.2rem;
  margin-bottom: 0.3rem;
  color: var(--light);
}

.contact-text p {
  color: var(--gray);
}

.contact-social {
  display: flex;
  gap: 1rem;
}

.social-link {
  position: relative;
  width: 50px;
  height: 50px;
  background: rgba(166, 184, 169, 0.05);
  border: 1px solid rgba(166, 184, 169, 0.1);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--sage);
  font-size: 1.2rem;
  text-decoration: none;
  transition: var(--transition);
}

.social-link:hover {
  background: rgba(166, 184, 169, 0.1);
  border-color: var(--sage);
  transform: translateY(-3px);
  color: var(--light);
}

.link-tooltip {
  position: absolute;
  bottom: 100%;
  left: 50%;
  transform: translateX(-50%) translateY(-10px);
  background: var(--dark-2);
  color: var(--light);
  padding: 0.5rem 1rem;
  border-radius: 5px;
  font-size: 0.8rem;
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transition: var(--transition);
  border: 1px solid rgba(166, 184, 169, 0.2);
}

.social-link:hover .link-tooltip {
  opacity: 1;
  visibility: visible;
  transform: translateX(-50%) translateY(-5px);
}

.contact-form {
  background: rgba(166, 184, 169, 0.05);
  border: 1px solid rgba(166, 184, 169, 0.1);
  border-radius: 20px;
  padding: 3rem;
  opacity: 0;
  transform: translateX(20px);
  transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
}

.contact-form.visible {
  opacity: 1;
  transform: translateX(0);
  transition-delay: 0.4s;
}

.form-group {
  margin-bottom: 2rem;
}

.input-container {
  position: relative;
}

.input-container input,
.input-container textarea {
  width: 100%;
  padding: 1rem 1rem 1rem 3.5rem;
  background: rgba(166, 184, 169, 0.05);
  border: 1px solid rgba(166, 184, 169, 0.1);
  border-radius: 10px;
  color: var(--light);
  font-family: 'Inter', sans-serif;
  font-size: 1rem;
  transition: var(--transition);
}

.input-container textarea {
  min-height: 150px;
  resize: vertical;
  padding-top: 1.5rem;
}

.input-container label {
  position: absolute;
  top: 1rem;
  left: 3.5rem;
  color: var(--gray);
  pointer-events: none;
  transition: var(--transition);
}

.input-container input:focus,
.input-container textarea:focus {
  outline: none;
  border-color: var(--sage);
  background: rgba(166, 184, 169, 0.08);
}

.input-container input:focus ~ label,
.input-container textarea:focus ~ label,
.input-container input:valid ~ label,
.input-container textarea:valid ~ label {
  top: -0.8rem;
  left: 0.5rem;
  font-size: 0.8rem;
  color: var(--sage);
}

.input-line {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 0;
  height: 2px;
  background: var(--gradient-mix);
  transition: var(--transition);
}

.input-container input:focus ~ .input-line,
.input-container textarea:focus ~ .input-line {
  width: 100%;
}

.input-container i {
  position: absolute;
  left: 1.5rem;
  top: 1rem;
  color: var(--gray);
  transition: var(--transition);
}

.input-container input:focus ~ i,
.input-container textarea:focus ~ i {
  color: var(--sage);
}

.btn-submit {
  width: 100%;
  padding: 1.2rem;
  font-size: 1rem;
}

.success-message {
  position: fixed;
  top: 2rem;
  right: -400px;
  background: var(--gradient-mix);
  color: var(--dark);
  padding: 1rem 2rem;
  border-radius: 10px;
  display: flex;
  align-items: center;
  gap: 1rem;
  box-shadow: var(--shadow);
  z-index: 9999;
  transition: all 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55);
  opacity: 0;
}

.success-message.show {
  right: 2rem;
  opacity: 1;
}

.success-message i {
  font-size: 1.5rem;
}

.success-confetti {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: -1;
}

/* Footer */
.footer {
  position: relative;
  background: rgba(10, 10, 15, 0.95);
  border-top: 1px solid rgba(166, 184, 169, 0.1);
  padding: 1.5rem 0;
  z-index: 1000;
}

.footer-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.footer-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 1rem;
}

.footer-logo p {
  color: var(--gray);
  margin-top: 0.5rem;
  font-size: 0.9rem;
}

.footer-links {
  display: flex;
  gap: 2rem;
}

.footer-links a {
  color: var(--gray);
  text-decoration: none;
  transition: var(--transition);
  font-weight: 500;
  font-size: 0.9rem;
}

.footer-links a:hover {
  color: var(--light);
}

.footer-copyright {
  color: var(--gray);
  font-size: 0.8rem;
}

/* Responsive Design */
@media (max-width: 1200px) {
  .hero-title {
    font-size: 3.5rem;
  }
  
  .hero-content {
    gap: 3rem;
  }
  
  .contact-container {
    gap: 3rem;
  }
}

@media (max-width: 992px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-title {
    font-size: 3rem;
  }
  
  .hero-description {
    max-width: 100%;
    margin-left: auto;
    margin-right: auto;
  }
  
  .hero-stats {
    justify-content: center;
  }
  
  .contact-container {
    grid-template-columns: 1fr;
  }
  
  .projects-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
  
  .nav-menu {
    position: fixed;
    top: 70px;
    left: 0;
    right: 0;
    background: rgba(10, 10, 15, 0.98);
    flex-direction: column;
    padding: 2rem;
    gap: 1.5rem;
    border-bottom: 1px solid rgba(166, 184, 169, 0.1);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: var(--transition);
    backdrop-filter: blur(20px);
  }
  
  .nav-menu.active {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }
  
  .mobile-toggle {
    display: flex;
  }
  
  .scroll-progress {
    right: 1rem;
  }
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-subtitle {
    font-size: 1.5rem;
  }
  
  .hero-actions {
    flex-direction: column;
  }
  
  .section-title {
    font-size: 2rem;
  }
  
  .contact-form {
    padding: 2rem;
  }
  
  .code-card {
    height: 350px;
  }
  
  .footer-content {
    flex-direction: column;
    text-align: center;
  }
  
  .footer-links {
    justify-content: center;
  }
  
  .timeline::before {
    left: 20px;
  }
  
  .timeline-item {
    padding-left: 60px;
  }
  
  .timeline-dot {
    left: 12px;
  }
}

@media (max-width: 576px) {
  .hero-title {
    font-size: 2rem;
  }
  
  .hero-subtitle {
    font-size: 1.2rem;
  }
  
  .hero-stats {
    flex-direction: column;
    gap: 1.5rem;
  }
  
  .projects-grid {
    grid-template-columns: 1fr;
  }
  
  .additional-cards {
    grid-template-columns: 1fr;
  }
  
  .nav-container {
    padding: 0 1rem;
  }
  
  .section-container {
    padding: 0 1rem;
  }
}
</style>
<body>
    <!-- Loading Screen -->
    <div class="loading-screen">
        <div class="loader">
            <div class="loader-line"></div>
            <div class="loader-text">T.RS</div>
        </div>
    </div>

    <!-- Background Elements -->
    <div class="bg-elements">
        <div class="floating-shapes">
            <div class="shape shape-1"></div>
            <div class="shape shape-2"></div>
            <div class="shape shape-3"></div>
            <div class="shape shape-4"></div>
        </div>
        <div class="grid-lines"></div>
        <div class="particles-container" id="particles"></div>
    </div>

    <!-- Navigation -->
    <nav class="nav">
        <div class="nav-container">
            <div class="nav-logo">
                <span class="logo-text">T.RS</span>
                <div class="logo-hover"></div>
            </div>

            <div class="nav-menu">
                <a href="#home" class="nav-link">
                    <span class="link-text">Home</span>
                    <div class="link-underline"></div>
                </a>
                <a href="#experience" class="nav-link">
                    <span class="link-text">Experience</span>
                    <div class="link-underline"></div>
                </a>
                <a href="#projects" class="nav-link">
                    <span class="link-text">Projects</span>
                    <div class="link-underline"></div>
                </a>
                <a href="#additional" class="nav-link">
                    <span class="link-text">Additional</span>
                    <div class="link-underline"></div>
                </a>
                <a href="#contact" class="nav-link">
                    <span class="link-text">Contact</span>
                    <div class="link-underline"></div>
                </a>
            </div>

            <a href="https://github.com/futuremango" target="_blank" class="nav-cta">
                <i class="fab fa-github"></i>
                <span>GitHub</span>
            </a>

            <div class="mobile-toggle">
                <div class="bar"></div>
                <div class="bar"></div>
                <div class="bar"></div>
            </div>
        </div>
    </nav>

    <!-- Scroll Progress -->
    <div class="scroll-progress">
        <div class="progress-bar"></div>
        <div class="scroll-hint">
            <div class="mouse">
                <div class="wheel"></div>
            </div>
            <span>Scroll</span>
        </div>
    </div>

    <!-- Main Container for Sections -->
    <main class="main-container">
        <!-- Hero Section -->
        <section id="home" class="section hero-section active">
            <div class="section-content">
                <div class="hero-container">
                    <div class="hero-content">
                        <div class="hero-text">
                            <div class="intro">
                                <div class="intro-line"></div>
                                <span>Hello there</span>
                            </div>

                            <h1 class="hero-title">
                                <span class="title-line">
                                    <span class="title-word">Romysa</span>
                                    <span class="title-underline"></span>
                                </span>
                                <span class="title-line">
                                    <span class="title-word">Siddiqui</span>
                                    <span class="title-underline"></span>
                                </span>
                            </h1>

                            <div class="hero-subtitle">
                                <span id="typing-text"></span>
                                <span class="cursor">|</span>
                            </div>

                            <p class="hero-description">
                                MERN Stack Developer and Computer Science graduate with over one year of hands-on experience building, deploying, and maintaining full-stack web applications. Strong focus on backend development, RESTful API design, database architecture, and scalable system implementation.
                            </p>

                            <div class="hero-actions">
                                <a href="#" class="btn btn-primary" id="download-cv">
                                    <i class="fas fa-download"></i>
                                    <span>Download CV</span>
                                    <div class="btn-hover"></div>
                                    <div class="btn-shine"></div>
                                </a>
                                <a href="#contact" class="btn btn-secondary">
                                    <i class="fas fa-envelope"></i>
                                    <span>Get in Touch</span>
                                    <div class="btn-hover"></div>
                                </a>
                            </div>

                            <div class="hero-stats">
                                <div class="stat">
                                    <div class="stat-number" data-count="1">0+</div>
                                    <div class="stat-label">Years Experience</div>
                                </div>
                                <div class="stat">
                                    <div class="stat-number" data-count="15">0+</div>
                                    <div class="stat-label">Projects</div>
                                </div>
                                <div class="stat">
                                    <div class="stat-number" data-count="10">0+</div>
                                    <div class="stat-label">Technologies</div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="hero-visual">
                            <div class="visual-container">
                                <div class="code-card">
                                    <div class="code-window">
                                        <div class="window-header">
                                            <div class="window-dots">
                                                <span></span>
                                                <span></span>
                                                <span></span>
                                            </div>
                                            <div class="window-title">profile.js</div>
                                        </div>
                                        <div class="code-content">
                                            <pre><code>const developer = {
  name: "Romysa Siddiqui",
  title: "Junior MERN Stack Developer",
  experience: "1+ years",
  skills: {
    frontend: ["React", "JavaScript", "TypeScript"],
    backend: ["Node.js", "Express", "Python"],
    database: ["MongoDB", "MySQL", "PostgreSQL"],
    tools: ["Git", "DigitalOcean", "Docker", "Firebase"]
  },
  education: "B.Sc Computer Science",
  location: "Pakistan"
};

function buildProject() {
  return "scalable, efficient & maintainable";
}</code></pre>
                                        </div>
                                    </div>
                                    <div class="code-glow"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Experience Section -->
        <section id="experience" class="section experience-section">
            <div class="section-content">
                <div class="section-container">
                    <div class="section-header">
                        <h2 class="section-title">
                            <span class="title-number">01</span>
                            <span class="title-text">Professional Experience</span>
                            <div class="title-line"></div>
                        </h2>
                        <p class="section-subtitle">My journey in tech industry</p>
                    </div>

                    <div class="experience-timeline">
                        <div class="timeline">
                            <!-- Timeline items will be populated by JavaScript -->
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <!-- Projects Section -->
        <section id="projects" class="section projects-section">
            <div class="section-content">
                <div class="section-container">
                    <div class="section-header">
                        <h2 class="section-title">
                            <span class="title-number">02</span>
                            <span class="title-text">Project Gallery</span>
                            <div class="title-line"></div>
                        </h2>
                        <p class="section-subtitle">Showcasing technical innovation and creativity</p>
                    </div>

                    <div class="projects-grid">
                        <!-- Projects will be populated by JavaScript -->
                    </div>
                </div>
            </div>
        </section>

        <!-- Additional Experience Section -->
        <section id="additional" class="section additional-section">
            <div class="section-content">
                <div class="section-container">
                    <div class="section-header">
                        <h2 class="section-title">
                            <span class="title-number">03</span>
                            <span class="title-text">Additional Experience</span>
                            <div class="title-line"></div>
                        </h2>
                        <p class="section-subtitle">Beyond coding - skills that complement my technical expertise</p>
                    </div>

                    <div class="additional-cards">
                        <!-- Additional experience cards will be populated by JavaScript -->
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section id="contact" class="section contact-section">
            <div class="section-content">
                <div class="section-container">
                    <div class="contact-container">
                        <div class="contact-info">
                            <div class="section-header">
                                <h2 class="section-title">
                                    <span class="title-number">04</span>
                                    <span class="title-text">Get in Touch</span>
                                    <div class="title-line"></div>
                                </h2>
                                <p class="section-subtitle">Let's build something amazing together</p>
                            </div>

                            <div class="contact-details">
                                <div class="contact-item">
                                    <div class="contact-icon">
                                        <i class="fas fa-envelope"></i>
                                        <div class="icon-pulse"></div>
                                    </div>
                                    <div class="contact-text">
                                        <h4>Email</h4>
                                        <p>Open for opportunities</p>
                                    </div>
                                </div>

                                <div class="contact-item">
                                    <div class="contact-icon">
                                        <i class="fab fa-github"></i>
                                        <div class="icon-pulse"></div>
                                    </div>
                                    <div class="contact-text">
                                        <h4>GitHub</h4>
                                        <p>@futuremango</p>
                                    </div>
                                </div>

                                <div class="contact-item">
                                    <div class="contact-icon">
                                        <i class="fab fa-linkedin"></i>
                                        <div class="icon-pulse"></div>
                                    </div>
                                    <div class="contact-text">
                                        <h4>LinkedIn</h4>
                                        <p>Romysa Siddiqui</p>
                                    </div>
                                </div>
                            </div>

                            <div class="contact-social">
                                <a href="https://github.com/futuremango" target="_blank" class="social-link">
                                    <i class="fab fa-github"></i>
                                    <div class="link-tooltip">GitHub</div>
                                </a>
                                <a href="https://www.linkedin.com/in/romysa-siddiqui" target="_blank" class="social-link">
                                    <i class="fab fa-linkedin"></i>
                                    <div class="link-tooltip">LinkedIn</div>
                                </a>
                                <a href="#" class="social-link">
                                    <i class="fas fa-file-pdf"></i>
                                    <div class="link-tooltip">CV</div>
                                </a>
                            </div>
                        </div>

                        <div class="contact-form">
                            <form id="contactForm">
                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="text" name="name" required />
                                        <label>Your Name</label>
                                        <div class="input-line"></div>
                                        <i class="fas fa-user"></i>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <div class="input-container">
                                        <input type="email" name="email" required />
                                        <label>Your Email</label>
                                        <div class="input-line"></div>
                                        <i class="fas fa-envelope"></i>
                                    </div>
                                </div>

                                <div class="form-group">
                                    <div class="input-container">
                                        <textarea name="message" rows="5" required></textarea>
                                        <label>Your Message</label>
                                        <div class="input-line"></div>
                                        <i class="fas fa-comment"></i>
                                    </div>
                                </div>

                                <button type="submit" class="btn btn-primary btn-submit">
                                    <span>Send Message</span>
                                    <div class="btn-hover"></div>
                                    <div class="btn-shine"></div>
                                    <i class="fas fa-paper-plane"></i>
                                </button>
                            </form>

                            <div id="successMessage" class="success-message">
                                <i class="fas fa-check-circle"></i>
                                <span>Message sent successfully!</span>
                                <div class="success-confetti"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </main>

    <!-- Footer -->
    <footer class="footer">
        <div class="footer-container">
            <div class="footer-content">
                <div class="footer-logo">
                    <span class="logo-text">T.RS</span>
                    <p>Building digital solutions with passion</p>
                </div>

                <div class="footer-links">
                    <a href="#home">Home</a>
                    <a href="#experience">Experience</a>
                    <a href="#projects">Projects</a>
                    <a href="#additional">Additional</a>
                    <a href="#contact">Contact</a>
                </div>

                <div class="footer-copyright">
                    <p>© 2026 Romysa Siddiqui. All rights reserved.</p>
                </div>
            </div>
        </div>
    </footer>

    <!-- Scripts -->
    <script>
      // CV Content Data
window.cvData = {
    experience: [
        {
            title: "Junior AI / Machine Learning Developer",
            company: "Tesseract Technologies",
            duration: "Apr 2024 - Dec 2024 (8 Months)",
            badge: "AI/ML",
            description: "Developed machine learning and backend-focused projects using Python. Integrated APIs and worked on backend logic to support scalable ML-driven features. Gained strong analytical skills and experience in building efficient, data-driven solutions.",
            technologies: ["Python", "Machine Learning", "REST APIs", "HTML/CSS", "AWS"]
        },
        {
            title: "MERN Stack Developer Intern",
            company: "IT Extremes",
            duration: "Jul 2024 - Oct 2024 (3 Months)",
            badge: "MERN",
            description: "Worked on full-stack MERN applications, contributing to backend APIs, frontend components, and database integration. Translated client and internal requirements into functional features and endpoints. Assisted in debugging production issues and improving application stability and performance.",
            technologies: ["ReactJS", "Node.js", "MongoDB", "Express.js", "Bootstrap"]
        },
        {
            title: "Web Developer (MERN)",
            company: "Devisiom Technologies",
            duration: "Jun 2024 - Sept 2024 (3 Months)",
            badge: "MERN",
            description: "Collaborated on real-world web application replicas using React and Node.js. Built responsive UI components and integrated them with backend services. Strengthened understanding of full-stack workflows, clean code practices, and team-based development.",
            technologies: ["ReactJS", "Express", "Website Clone", "Full-Stack", "MySQL", "Bootstrap"]
        }
    ],
    
    projects: [
        {
            title: "Munch Restaurant & Live Food Delivery Website",
            description: "Dynamic food delivery web app with MERN stack featuring multi-role dashboards for users, restaurant owners, and delivery personnel. Implemented Stripe payments, secure authentication, role-based access control, and scalable backend APIs for real-world order workflows.",
            technologies: ["ReactJS", "Node.js", "MongoDB", "Redux", "Socket.io", "Stripe", "Geolocation", "Firebase", "DigitalOcean"],
            liveLink: "http://159.65.157.100/munch/",
            githubLink: "https://github.com/futuremango/MUNCH-Full-Food-Delivery-MERN-Stack-Website",
            image: "project5.PNG",
            badge: "MERN | Real-time"
        },
        {
            title: "PawTect Animal Adoption & Rescue Website with AI Chatbot",
            description: "Full-stack pet care app for adoption, vet appointments, and health tracking. Built with MERN stack and includes multi-role dashboards. Integrated PawBot, an AI chatbot powered by NLP-based RAG model.",
            technologies: ["React", "Node.js", "MongoDB", "Python", "REST APIs", "ChatBot", "AI/NLP", "Bootstrap","RAG Model", "DigitalOcean"],
            liveLink: "https://pawtect-fyp.vercel.app/",
            githubLink: "https://github.com/futuremango/Pawtect-FYP",
            image: "project1.PNG",
            badge: "MERN | ChatBot"
        },
        {
                    title: "Aironymous Ecommerce Website",
                    description: "Eccommerce web app with Laravel/PHP featuring product listings, shopping cart, user authentication, order management, user feedback, and admin dashboard.",
                    technologies: ["Laravel", "PHP", "mySQL", "PHPmyAdmin", "Bootstrap", "Ecommerce", "Admin Panel", "User Dashboard"],
                    liveLink: "#",
                    githubLink: "https://github.com/futuremango/Aironymous-Ecommerce-Website-using-Laravel-PHP",
                    image: "project6.PNG",
                    badge: "Laravel | PHP"
                },
        {
            title: "Newsium News Website",
            description: "Dynamic news web app with MERN stack & NewsAPI, featuring real-time headlines, category-based filtering, and search functionality. Focused on efficient data handling and API-driven architecture.",
            technologies: ["React", "Node.js", "MongoDB", "NewsAPI", "Bootstrap", "REST APIs"],
            liveLink: "http://159.65.157.100/newsium/",
            githubLink: "#",
            image: "project2.jpg",
            badge: "MERN"
        },
        {
            title: "TextMann Text Utility App",
            description: "React-based text utility app for instant text transformation, analysis, and formatting including uppercase conversion, alternate text generation, and more.",
            technologies: ["ReactJS", "NodeJS", "Bootstrap", "Themes/Modes", "Props", "Context API"],
            liveLink: "http://159.65.157.100/textmann/",
            githubLink: "https://github.com/futuremango/Text-Func-via-React",
            image: "project3.jpg",
            badge: "ContextAPI |React"
        },
        {
            title: "Dear Diary Notekeeper Website",
            description: "Personal digital diary with MERN stack for personal writing and reflection experience. Features secure note storage, organization, and user-friendly interface.",
            technologies: ["ReactJS", "NodeJS", "MongoDB", "Bootstrap", "Class-based Components"],
            liveLink: "http://159.65.157.100/iocloud/",
            githubLink: "https://github.com/futuremango/ioCloud-NoteKeeper",
            image: "project4.jpg",
            badge: "MERN"
        }
    ],
    
    additionalExperience: [
        {
            title: "Virtual Tutor (Remote)",
            company: "Preply",
            duration: "Dec 2022 - Apr 2024",
            icon: "fas fa-chalkboard-teacher",
            description: "Delivered one-on-one and group online tutoring sessions to international students across multiple time zones. Managed scheduling, professional communication, and progress tracking in a fully remote environment. Developed strong interpersonal, communication, and time-management skills while maintaining consistent performance."
        },
        {
            title: "Freelance Content Writer",
            company: "Fiverr",
            duration: "May 2018 - Mar 2019",
            icon: "fas fa-pen-fancy",
            description: "Created written content for international clients based on specific requirements and deadlines. Strengthened written communication, client coordination, and attention to detail in a freelance setting. Developed ability to understand client needs and deliver high-quality content within deadlines."
        }
    ]
};
    </script>
    <script>
      document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio loaded');
    
    // Initialize loading screen
    initLoadingScreen();
    
    // Initialize navigation
    initNavigation();
    
    // Initialize typing effect
    initTypingEffect();
    
    // Initialize content from CV
    initContentFromCV();
    
    // Initialize contact form
    initContactForm();
    
    // Initialize smooth scrolling for nav links
    initSmoothScroll();
    
    // Initialize scroll animations
    initScrollAnimations();
    
    // Initialize scroll progress
    initScrollProgress();
});

function initLoadingScreen() {
    const loadingScreen = document.querySelector('.loading-screen');
    
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 1500);
    }
}

function initNavigation() {
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const nav = document.querySelector('.nav');
    
    // Mobile menu toggle
    if (mobileToggle) {
        mobileToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            if (navMenu) navMenu.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', function() {
            if (mobileToggle) mobileToggle.classList.remove('active');
            if (navMenu) navMenu.classList.remove('active');
        });
    });
    
    // Navbar scroll effect
    if (nav) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                nav.classList.add('scrolled');
            } else {
                nav.classList.remove('scrolled');
            }
        });
    }
}

function initTypingEffect() {
    const text = "MERN Stack & Python Developer";
    const typingElement = document.getElementById('typing-text');
    const cursor = document.querySelector('.cursor');
    
    if (!typingElement || !cursor) return;
    
    let index = 0;
    let isDeleting = false;
    let speed = 100;
    
    function typeEffect() {
        const currentText = typingElement.textContent;
        
        if (!isDeleting && index < text.length) {
            typingElement.textContent = text.substring(0, index + 1);
            index++;
            speed = 100;
        } else if (isDeleting && index > 0) {
            typingElement.textContent = text.substring(0, index - 1);
            index--;
            speed = 50;
        }
        
        if (index === text.length) {
            isDeleting = true;
            speed = 2000;
            cursor.style.animation = 'none';
            setTimeout(() => {
                cursor.style.animation = 'blink 1s infinite';
            }, 100);
        } else if (index === 0 && isDeleting) {
            isDeleting = false;
            speed = 1000;
        }
        
        setTimeout(typeEffect, speed);
    }
    
    setTimeout(typeEffect, 2000);
}

function initContentFromCV() {
    console.log('Loading CV content...');
    
    // Check if cvData exists
    if (!window.cvData) {
        console.error('cvData not found! Creating sample data...');
        
        // Create sample data if cv-content.js is not loaded
        window.cvData = {
            experience: [
                {
                    title: "Junior AI / Machine Learning Developer",
                    company: "Tesseract Technologies",
                    duration: "Apr 2024 - Dec 2024 (8 Months)",
                    badge: "AI/ML",
                    description: "Developed machine learning and backend-focused projects using Python. Integrated APIs and worked on backend logic to support scalable ML-driven features.",
                    technologies: ["Python", "Machine Learning", "REST APIs", "HTML/CSS", "AWS"]
                },
                {
                    title: "MERN Stack Developer Intern",
                    company: "IT Extremes",
                    duration: "Jul 2024 - Oct 2024 (3 Months)",
                    badge: "MERN",
                    description: "Worked on full-stack MERN applications, contributing to backend APIs, frontend components, and database integration.",
                    technologies: ["ReactJS", "Node.js", "MongoDB", "Express.js", "Bootstrap"]
                },
                {
                    title: "Web Developer (MERN)",
                    company: "Devisiom Technologies",
                    duration: "Jun 2024 - Sept 2024 (3 Months)",
                    badge: "MERN",
                    description: "Collaborated on real-world web application replicas using React and Node.js. Built responsive UI components and integrated them with backend services.",
                    technologies: ["ReactJS", "Express", "Website Clone", "Full-Stack", "MySQL", "Bootstrap"]
                }
            ],
            projects: [
                {
                    title: "Munch Restaurant & Food Delivery Website",
                    description: "Dynamic food delivery web app with MERN stack featuring multi-role dashboards for users, restaurant owners, and delivery personnel.",
                    technologies: ["ReactJS", "Node.js", "MongoDB", "Redux", "Stripe", "Geolocation", "Firebase", "DigitalOcean"],
                    liveLink: "http://159.65.157.100/munch/",
                    githubLink: "https://github.com/futuremango/MUNCH-Full-Food-Delivery-MERN-Stack-Website",
                    image: "project5.PNG",
                    badge: "Featured"
                },
                {
                    title: "PawTect Animal Adoption & Rescue Website",
                    description: "Full-stack pet care app for adoption, vet appointments, and health tracking. Built with MERN stack and includes multi-role dashboards.",
                    technologies: ["React", "Node.js", "MongoDB", "Python", "REST APIs"],
                    liveLink: "https://pawtect-fyp.vercel.app/",
                    githubLink: "https://github.com/futuremango/Pawtect-FYP",
                    image: "project1.PNG",
                    badge: "FYP"
                },
                {
                    title: "Aironymous Ecommerce Website",
                    description: "Eccommerce web app with Laravel/PHP featuring product listings, shopping cart, user authentication, order management, user feedback, and admin dashboard.",
                    technologies: ["Laravel", "PHP", "mySQL", "PHPmyAdmin", "Bootstrap", "Ecommerce"],
                    liveLink: "#",
                    githubLink: "https://github.com/futuremango/Aironymous-Ecommerce-Website-using-Laravel-PHP",
                    image: "project6.PNG",
                    badge: "Featured"
                },
                {
                    title: "Newsium News Website",
                    description: "Dynamic news web app with MERN stack & NewsAPI, featuring real-time headlines, category-based filtering, and search functionality.",
                    technologies: ["React", "Node.js", "MongoDB", "NewsAPI", "Bootstrap"],
                    liveLink: "http://159.65.157.100/newsium/",
                    githubLink: "#",
                    image: "project2.jpg",
                    badge: "Featured"
                }
            ],
            additionalExperience: [
                {
                    title: "Virtual Tutor (Remote)",
                    company: "Preply",
                    duration: "Dec 2022 - Apr 2024",
                    icon: "fas fa-chalkboard-teacher",
                    description: "Delivered one-on-one and group online tutoring sessions to international students across multiple time zones."
                },
                {
                    title: "Freelance Content Writer",
                    company: "Fiverr",
                    duration: "May 2018 - Mar 2019",
                    icon: "fas fa-pen-fancy",
                    description: "Created written content for international clients based on specific requirements and deadlines."
                }
            ]
        };
    }
    
    // Populate experience timeline
    const timeline = document.querySelector('.timeline');
    if (timeline && window.cvData.experience) {
        window.cvData.experience.forEach((exp) => {
            const timelineItem = document.createElement('div');
            timelineItem.className = 'timeline-item';
            timelineItem.innerHTML = `
                <div class="timeline-dot"></div>
                <div class="timeline-content">
                    <div class="timeline-header">
                        <div class="timeline-duration">${exp.duration}</div>
                        <div class="timeline-badge">${exp.badge}</div>
                    </div>
                    <h3 class="timeline-title">${exp.title}</h3>
                    <div class="timeline-company">${exp.company}</div>
                    <p class="timeline-description">${exp.description}</p>
                    <div class="timeline-tech">
                        ${exp.technologies.map(tech => `<span>${tech}</span>`).join('')}
                    </div>
                </div>
            `;
            timeline.appendChild(timelineItem);
        });
    }
    
    // Populate projects
    const projectsGrid = document.querySelector('.projects-grid');
    if (projectsGrid && window.cvData.projects) {
        window.cvData.projects.forEach((project) => {
// In your initContentFromCV() function, update the project images section:
const projectCard = document.createElement('div');
projectCard.className = 'project-card';
projectCard.innerHTML = `
    <div class="project-image">
        ${project.badge ? `<div class="project-badge">${project.badge}</div>` : ''}
        <img src="${project.image}" alt="${project.title}" 
             onerror="this.onerror=null; this.src='https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'">
    </div>
    <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-description">${project.description}</p>
        <div class="project-tech">
            ${project.technologies.map(tech => `<span>${tech}</span>`).join('')}
        </div>
        <div class="project-links">
            <a href="${project.liveLink}" target="_blank" class="project-link">
                <i class="fas fa-external-link-alt"></i>
                <span>Live Demo</span>
            </a>
            <a href="${project.githubLink}" target="_blank" class="project-link" 
               ${project.githubLink === '#' ? 'style="opacity: 0.5; pointer-events: none; cursor: not-allowed;"' : ''}>
                <i class="fab fa-github"></i>
                <span>${project.githubLink === '#' ? 'Private Repo' : 'GitHub'}</span>
            </a>
        </div>
    </div>
`;
            projectsGrid.appendChild(projectCard);
        });
    }
    
    // Populate additional experience
    const additionalCards = document.querySelector('.additional-cards');
    if (additionalCards && window.cvData.additionalExperience) {
        window.cvData.additionalExperience.forEach((exp) => {
            const additionalCard = document.createElement('div');
            additionalCard.className = 'additional-card';
            additionalCard.innerHTML = `
                <div class="additional-icon">
                    <i class="${exp.icon}"></i>
                </div>
                <h3 class="additional-title">${exp.title}</h3>
                <div class="additional-duration">${exp.company} • ${exp.duration}</div>
                <p class="additional-description">${exp.description}</p>
            `;
            additionalCards.appendChild(additionalCard);
        });
    }
    
    // Set up CV download
   // Set up CV download
const downloadBtn = document.getElementById('download-cv');
if (downloadBtn) {
    downloadBtn.addEventListener('click', function(e) {
        e.preventDefault();
        
        // Store original content for resetting
        const originalHTML = this.innerHTML;
        
        // Show loading state
        this.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            <span>Preparing CV...</span>
            <div class="btn-hover"></div>
            <div class="btn-shine"></div>
        `;
        this.disabled = true;
        
        // Replace '#'' with your actual CV file URL
        const cvUrl = 'Romysa-Siddiqui-CV.pdf'; // Replace with actual file path
        
        // Create a temporary link to trigger download
        const link = document.createElement('a');
        link.href = cvUrl;
        link.download = 'Romysa_Siddiqui_CV.pdf'; // Name of downloaded file
        
        // Simulate delay for better UX (optional)
        setTimeout(() => {
            // Append to body, click, and remove
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            
            // Show success state
            this.innerHTML = `
                <i class="fas fa-check"></i>
                <span>Download Complete!</span>
                <div class="btn-hover"></div>
                <div class="btn-shine"></div>
            `;
            
            // Reset after 2 seconds
            setTimeout(() => {
                this.innerHTML = originalHTML;
                this.disabled = false;
            }, 2000);
            
        }, 1500); // 1.5 second delay for loading effect
    });
}
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    const successMessage = document.getElementById('successMessage');
    
    if (!form) return;
    
    // Set up FormSubmit.co
    form.action = 'https://formsubmit.co/romysasidd21@gmail.com';
    
    // Add hidden fields for FormSubmit
    const hiddenFields = `
        <input type="hidden" name="_captcha" value="false">
        <input type="hidden" name="_subject" value="New Portfolio Message - ${new Date().toLocaleDateString()}">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_next" value="#contact">
        <input type="hidden" name="_autoresponse" value="Thank you for contacting Romysa Siddiqui! I'll get back to you soon.">
    `;
    form.insertAdjacentHTML('beforeend', hiddenFields);
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const submitBtn = this.querySelector('.btn-submit');
        const originalContent = submitBtn.innerHTML;
        
        // Show loading
        submitBtn.innerHTML = `
            <i class="fas fa-spinner fa-spin"></i>
            <span>Sending...</span>
            <div class="btn-hover"></div>
            <div class="btn-shine"></div>
        `;
        submitBtn.disabled = true;
        
        // Get form data
        const formData = new FormData(this);
        
        // Send to FormSubmit.co
        fetch(this.action, {
            method: 'POST',
            body: formData,
            headers: {
                'Accept': 'application/json'
            }
        })
        .then(response => {
            if (response.ok) {
                // Success!
                if (successMessage) successMessage.classList.add('show');
                this.reset();
                
                submitBtn.innerHTML = `
                    <i class="fas fa-check"></i>
                    <span>Message Sent!</span>
                    <div class="btn-hover"></div>
                    <div class="btn-shine"></div>
                `;
                
                // Remove success message after 5s
                setTimeout(() => {
                    if (successMessage) successMessage.classList.remove('show');
                    submitBtn.innerHTML = originalContent;
                    submitBtn.disabled = false;
                }, 5000);
            } else {
                throw new Error('Form submission failed');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            
            // Fallback to mailto
            const name = this.querySelector('[name="name"]').value;
            const email = this.querySelector('[name="email"]').value;
            const message = this.querySelector('[name="message"]').value;
            
            const mailtoLink = `mailto:romysasidd21@gmail.com?subject=Message from ${encodeURIComponent(name)}&body=${encodeURIComponent(`Email: ${email}\n\nMessage: ${message}`)}`;
            window.location.href = mailtoLink;
            
            submitBtn.innerHTML = originalContent;
            submitBtn.disabled = false;
        });
    });
}

function initSmoothScroll() {
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Update active nav link
                document.querySelectorAll('.nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
                
                // Scroll to target
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Update active nav link on scroll
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        const scrollPosition = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    });
}

function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Animate section header
                const sectionHeader = entry.target.querySelector('.section-header');
                if (sectionHeader) {
                    sectionHeader.style.opacity = '1';
                    sectionHeader.style.transform = 'translateY(0)';
                }

                // Animate timeline items
                const timelineItems = entry.target.querySelectorAll('.timeline-item');
                timelineItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                });

                // Animate project cards
                const projectCards = entry.target.querySelectorAll('.project-card');
                projectCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, index * 100);
                });

                // Animate additional cards
                const additionalCards = entry.target.querySelectorAll('.additional-card');
                additionalCards.forEach((card, index) => {
                    setTimeout(() => {
                        card.classList.add('visible');
                    }, index * 100);
                });

                // Animate contact items
                const contactItems = entry.target.querySelectorAll('.contact-item');
                contactItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.classList.add('visible');
                    }, index * 100);
                });

                // Animate contact form
                const contactForm = entry.target.querySelector('.contact-form');
                if (contactForm) {
                    setTimeout(() => {
                        contactForm.classList.add('visible');
                    }, 400);
                }
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });
}

function initScrollProgress() {
    const progressBar = document.querySelector('.progress-bar');
    
    if (!progressBar) return;
    
    window.addEventListener('scroll', function() {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        
        if (progressBar) {
            progressBar.style.height = scrolled + '%';
        }
    });
}

// Initialize stats counter
function initStatsCounter() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-count'));
        const increment = target / 50;
        let current = 0;
        
        const updateCount = () => {
            if (current < target) {
                current += increment;
                stat.textContent = Math.ceil(current) + '+';
                setTimeout(updateCount, 30);
            } else {
                stat.textContent = target + '+';
            }
        };
        
        // Start counting when in view
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCount();
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        observer.observe(stat);
    });
}

// Initialize stats counter
setTimeout(initStatsCounter, 1000);
    </script>
</body>
</html>
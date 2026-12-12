export const projects = [
  {
    id: 'devpilot', title: 'DevPilot', subtitle: 'AI-powered career development platform', categories: ['fullstack', 'ai'],
    categoryLabel: 'Full-stack · Applied AI', image: '/assets/projects/devpilot-dashboard.jpg', alt: 'DevPilot career platform dashboard screenshot',
    repo: 'https://github.com/RishavYadav01/DevPilot', status: 'In development', stack: ['Java 21', 'Spring Boot', 'React', 'MySQL', 'Spring Security', 'JWT', 'Google OAuth2'],
    gallery: [
      { src: '/assets/projects/devpilot-dashboard.jpg', alt: 'DevPilot career dashboard with summary cards and a central visual', caption: 'DevPilot career dashboard' },
      { src: '/assets/projects/devpilot-action-center.jpg', alt: 'DevPilot action center screenshot', caption: 'Action center' },
      { src: '/assets/projects/devpilot-mobile.jpg', alt: 'DevPilot narrow-screen application view', caption: 'Compact application view' }
    ],
    summary: 'An evolving career development platform for software engineering students, bringing career readiness and preparation workflows into one place.',
    problem: 'Students often have to piece together career preparation from disconnected tools and resources.',
    solution: 'A career-focused platform with resume, interview and learning workflows being developed together.',
    implementation: 'The accessible public repository listing shows a Java/Maven project with source and documentation. Project information supplied for this portfolio also lists React, MySQL, JWT and Google OAuth2, plus registration and authentication APIs and centralized exception handling. Resume and interview workflows remain under development.',
    challenge: 'Keeping authentication and career-focused modules cohesive while the scope continues to evolve.',
    outcome: 'Active development. The repository overview describes resume analysis, ATS scoring, mock interviews, personalized roadmaps and career tracking; it does not establish those workflows as complete.',
    links: [{ label: 'View repository', url: 'https://github.com/RishavYadav01/DevPilot' }]
  },
  {
    id: 'krishna', title: 'Ask Krishna AI', subtitle: 'Grounded guidance using retrieval-augmented generation', categories: ['ai'],
    categoryLabel: 'Applied AI · RAG', image: '', alt: '', repo: 'https://github.com/RishavYadav01/ask-krishna-ai',
    status: 'Backend project', stack: ['Python', 'FastAPI', 'FAISS', 'Sentence Transformers', 'Gemini', 'Pydantic'], gallery: [],
    summary: 'A Bhagavad Gita assistant that retrieves relevant passages from a curated knowledge base before generating a response.',
    problem: 'General-purpose generation can miss the specific context a question needs.',
    solution: 'A retrieval-augmented flow designed to bring relevant source material into the response step.',
    implementation: 'FastAPI backend, semantic retrieval with FAISS and Sentence Transformer embeddings, Gemini for response generation, and Pydantic request and response schemas.',
    challenge: 'Connecting semantic retrieval and generated responses in a small, understandable backend flow.',
    outcome: 'The public repository describes a backend RAG assistant. No live demo or frontend is linked.',
    links: [{ label: 'View repository', url: 'https://github.com/RishavYadav01/ask-krishna-ai' }]
  },
  {
    id: 'bright-sparks', title: 'Bright Sparks Academy', subtitle: 'A full-stack website for a Ranchi coaching institute', categories: ['fullstack'],
    categoryLabel: 'Full-stack · Live', image: '/assets/projects/bright-sparks-home.jpg', alt: 'Bright Sparks Academy homepage screenshot',
    repo: 'https://github.com/RishavYadav01/bright-sparks', demo: 'https://brightsparksranchi.vercel.app/', status: 'Live',
    stack: ['React', 'Tailwind CSS', 'Framer Motion', 'Spring Boot', 'Java 21', 'MySQL', 'JWT', 'Brevo SMTP'],
    gallery: [
      { src: '/assets/projects/bright-sparks-home.jpg', alt: 'Bright Sparks Academy public homepage', caption: 'Homepage' },
      { src: '/assets/projects/bright-sparks-faculty.jpg', alt: 'Faculty information page', caption: 'Faculty' },
      { src: '/assets/projects/bright-sparks-benefits.jpg', alt: 'Student benefits section', caption: 'Student benefits' },
      { src: '/assets/projects/bright-sparks-testimonials.jpg', alt: 'Student testimonials page', caption: 'Student testimonials' },
      { src: '/assets/projects/bright-sparks-contact.jpg', alt: 'Contact and enquiry form page', caption: 'Contact and enquiries' },
      { src: '/assets/projects/bright-sparks-dashboard.jpg', alt: 'Bright Sparks application dashboard screenshot', caption: 'Application dashboard' },
      { src: '/assets/projects/bright-sparks-login.jpg', alt: 'Bright Sparks sign-in screen', caption: 'Sign-in screen' }
    ],
    summary: 'A responsive digital home for students and visitors, with information about the institute and a path to make enquiries.',
    problem: 'An education institute needs a clear, useful web experience that helps prospective students find course information and get in touch.',
    solution: 'A responsive frontend connected to a Java backend for institute information and enquiries.',
    implementation: 'The supplied project brief lists React and Tailwind CSS alongside Spring Boot REST APIs, MySQL through Hibernate/JPA, JWT authentication and enquiry notifications using Brevo SMTP. The frontend is hosted on Vercel and the backend is reported on Railway.',
    challenge: 'Connecting a student-facing experience to enquiry handling across a frontend and backend.',
    outcome: 'Live website provided in the project brief.',
    links: [{ label: 'Visit live website', url: 'https://brightsparksranchi.vercel.app/' }, { label: 'View repository', url: 'https://github.com/RishavYadav01/bright-sparks' }]
  },
  {
    id: 'vice-reborn', title: 'VICE REBORN', subtitle: 'An original 3D browser game set in Sunfall Bay', categories: ['games'],
    categoryLabel: 'Original 3D browser game', image: '/assets/projects/vice-reborn-city.png', alt: 'Stylized Sunfall Bay street in Vice Reborn with a car, palms and neon hotel',
    repo: 'https://github.com/RishavYadav01/vice-reborn', live: 'https://vice-reborn.vercel.app/', status: 'Live website',
    stack: ['TypeScript 5.9.3', 'Three.js 0.180.0', 'Rapier 3D 0.19.0', 'Vite 7.1.9'],
    gallery: [
      { src: '/assets/projects/vice-reborn-city.png', alt: 'Sunfall Bay street with a car, palm trees and illuminated hotel', caption: 'Sunfall Bay · city drive' },
      { src: '/assets/projects/vice-reborn-gameplay.png', alt: 'Vice Reborn gameplay with a mission objective, minimap and vehicle nearby', caption: 'Mission HUD and city scene' },
      { src: '/assets/projects/vice-reborn-controls.png', alt: 'Vice Reborn controls screen for movement, driving, interaction and map controls', caption: 'Keyboard and mouse controls' },
      { src: '/assets/projects/vice-reborn-menu.png', alt: 'Vice Reborn start menu over the procedural Sunfall Bay environment', caption: 'Start menu and world preview' }
    ],
    summary: 'Vice Reborn is an original, runnable single-player 3D browser game set in Sunfall Bay. It features an eight-chapter story, two switchable protagonists, a driveable open-world environment, vehicle physics, missions, AI-driven pedestrians and police pursuits, contracts, upgrades and persistent local game saves.',
    problem: 'Build a playable browser game with connected world, character, driving, campaign and progression systems while keeping the scope achievable for a solo project.',
    solution: 'Created Sunfall Bay as a procedural stylized city and connected exploration, vehicles, eight ordered chapters, repeatable contracts, a phone and map UI, progression, and saving into one game loop.',
    implementation: 'TypeScript coordinates a Three.js WebGL 2 renderer and Rapier 3D physics world; Vite 7 builds the project. The source is divided into core input and save helpers, procedural world generation, actors and traffic, mission state, synthesized audio, and UI. A fixed 60 Hz physics step runs separately from rendering; pooling, instancing, geometry batching, distance activation and three quality levels help manage scene cost.',
    challenge: 'Keeping city generation, character and vehicle physics, campaign state, browser UI and local saves in sync. The source uses a fixed physics step, interpolated rendering, validated versioned saves and explicit mission objective states.',
    outcome: 'The repository includes TypeScript source, build and test scripts, and README launch instructions. Its verification record reports seven Node regression tests and thirteen Microsoft Edge integration checks; these include test-harness-assisted campaign progression and do not claim a full manual playthrough. No deployed public gameplay demo is linked.',
    limitations: 'This is a compact procedural single-player game with stylized graphics and simplified simulation, not an AAA game. It has no multiplayer, mobile support, voice acting, motion capture or full wheel and suspension simulation; pedestrian behavior is basic and can bunch up. It requires WebGL 2 and is designed for keyboard and mouse. No public hosted gameplay demo is available.',
    requirements: 'RUN LOCALLY · Node.js 24+ · WebGL 2 · keyboard and mouse · Follow the game repository README; portfolio server instructions are separate.',
    featureGroups: [
      ['Campaign and characters', 'Eight story chapters; switch between Maya Torres and Eli Mercer, each with independent character state.'],
      ['World and movement', 'About 640 × 640 m of land, coastal water and five districts: Neon Downtown, Golden Beach, Harbor District, Wetlands and Residential Heights. Walk, sprint, crouch and jump through the procedurally generated stylized city.'],
      ['Driving and simulation', 'Eight vehicle classes with Rapier-based dynamic physics, plus pedestrian and traffic simulation. Vehicles use a simplified chassis model, not full wheel-and-suspension simulation.'],
      ['Missions and pursuits', 'Story missions, repeatable contracts, AI police pursuits, wanted levels and non-graphic combat.'],
      ['Phone and progression', 'In-game phone, interactive map, GPS and minimap; economy, XP, upgrades, and LocalStorage-based save and load.'],
      ['Environment and settings', 'Dynamic time, six selectable weather modes, rain and wet-road effects, with Low, Medium and High graphics settings.']
    ],
    deepDive: [
      ['World and procedural generation', 'src/world.ts', 'Builds the approximately 640 × 640 m land area, five named districts, streets, buildings, interiors, weather and day/night changes from procedural geometry.'],
      ['Character and movement systems', 'src/actors.ts · src/main.ts', 'Two protagonists have independent positions and progression. Movement includes walking, sprinting, crouching, jumping, gravity and camera controls.'],
      ['Vehicle physics', 'src/actors.ts · src/core.ts', 'Rapier bodies use a fixed 60 Hz physics step with acceleration, braking, reversing, steering, lateral grip, handbrake slip, collision damage and recovery.'],
      ['Pedestrian and traffic AI', 'src/actors.ts', 'Pooled agents support wandering, fleeing, route-following traffic, obstacle checks and timed traffic-light stops; distant agents use distance activation.'],
      ['Police pursuit system', 'src/actors.ts · src/main.ts', 'Witnessed offenses raise wanted stars. Pursuing patrol cars use visibility checks, last-known-position routing and search decay.'],
      ['Campaign and mission state machine', 'src/missions.ts', 'Eight ordered chapters use staged objectives, timers, failure states, rewards, replay and restart; three repeatable vehicle contracts are also defined.'],
      ['Save and progression systems', 'src/core.ts · src/main.ts', 'Versioned LocalStorage saves validate character, vehicle, settings and progression state; money, XP, upgrades, outfits and discoveries are tracked.'],
      ['Performance and optimization', 'src/main.ts · src/world.ts · src/actors.ts', 'Low, Medium and High settings adjust renderer quality. Shared geometry/materials, instancing, static batching, distance culling and pooled effects reduce repeated scene work.']
    ],
    links: [
      { label: 'Source on GitHub', url: 'https://github.com/RishavYadav01/vice-reborn' },
      { label: 'Run locally from source', url: 'https://github.com/RishavYadav01/vice-reborn#develop-from-source' }
    ]
  }
];

export const companyProjects = [
  {
    id: 'aerospace', title: 'Aerospace PHP', subtitle: 'Company website · Codentix Tech project',
    categoryLabel: 'Codentix Tech · PHP', image: '/assets/projects/aerospace-home.jpg', alt: 'Aerospace company website homepage',
    repo: 'https://github.com/fluxaraglobal/aerospace-PHP', live: 'https://www.aerospace.co.in/', status: 'Internship project', stack: ['PHP', 'HTML', 'CSS', 'JavaScript'],
    gallery: [
      { src: '/assets/projects/aerospace-home.jpg', alt: 'Aerospace website homepage showing its industrial engineering focus', caption: 'Homepage' },
      { src: '/assets/projects/aerospace-services.jpg', alt: 'Aerospace website services page', caption: 'Services page' }
    ],
    summary: 'Professional website work with a focus on contact form behavior and email delivery.',
    problem: 'Contact form delivery and hosting configuration can behave differently between local and production environments.',
    solution: 'Investigated form submission, SMTP configuration and alternative delivery options as part of the company website work.',
    implementation: 'Worked on contact form functionality and FormSubmit as an alternative email delivery approach, alongside local versus production testing and debugging.',
    challenge: 'Tracing delivery issues across SMTP, hosting and environment configuration.',
    outcome: 'Contributions described from the project brief; the repository was not accessible for inspection.',
    links: [{ label: 'View repository', url: 'https://github.com/fluxaraglobal/aerospace-PHP' }]
  },
  {
    id: 'nudasri', title: 'Nudisiri Speech Therapy', subtitle: 'Company website built from a Figma reference',
    categoryLabel: 'Codentix Tech · Completed', image: '/assets/projects/nudasri-home.jpg', alt: 'Nudisiri speech therapy website homepage',
    repo: 'https://github.com/fluxaraglobal/nudasri-new', live: 'https://nudisirispeechtherapy.com/', status: 'Completed', stack: ['PHP', 'HTML', 'CSS', 'JavaScript', 'Figma'],
    gallery: [
      { src: '/assets/projects/nudasri-home.jpg', alt: 'Nudisiri speech therapy website homepage', caption: 'Homepage' },
      { src: '/assets/projects/nudasri-about.jpg', alt: 'Nudisiri about and support information page', caption: 'About and support' },
      { src: '/assets/projects/nudasri-services.jpg', alt: 'Nudisiri personalized support services page', caption: 'Services' },
      { src: '/assets/projects/nudasri-enquiry.jpg', alt: 'Nudisiri enquiry form screen', caption: 'Enquiry form' }
    ],
    summary: 'A company website assignment developed against a supplied Figma design and existing website reference.',
    problem: 'Translate a visual design reference into a completed company website implementation.',
    solution: 'Developed the website using the supplied Figma design and existing site as the expected experience reference.',
    implementation: 'PHP, HTML, CSS and JavaScript. No additional page or architecture claims are made here.',
    challenge: 'Following the design reference and existing website while implementing the assigned work.',
    outcome: 'Project marked completed in the supplied brief.',
    links: [{ label: 'View repository', url: 'https://github.com/fluxaraglobal/nudasri-new' }, { label: 'Figma reference', url: 'https://www.figma.com/design/hfFoYMxPmc2Ws07nh3UQIL/Untitled?node-id=0-1' }]
  },
  {
    id: 'bigsigma', title: 'BigSigma Consulting', subtitle: 'Professional web improvements across 12 routes',
    categoryLabel: 'Codentix Tech · SEO', image: '/assets/projects/bigsigma-home.jpg', alt: 'BigSigma Consulting website homepage',
    repo: 'https://github.com/fluxaraglobal/bigsigmaconsulting', live: 'https://bigsigmaconsulting.com/', status: 'Internship project', stack: ['PHP', 'HTML', 'CSS', 'JavaScript', 'SEO'],
    gallery: [
      { src: '/assets/projects/bigsigma-home.jpg', alt: 'BigSigma Consulting IT and non-IT recruitment services homepage', caption: 'Homepage' },
      { src: '/assets/projects/bigsigma-about.jpg', alt: 'BigSigma Consulting company overview page', caption: 'About BigSigma' },
      { src: '/assets/projects/bigsigma-industries.jpg', alt: 'BigSigma Consulting industries served page', caption: 'Industries served' }
    ],
    summary: 'Website improvements focused on discoverability, direct contact and consistent company branding.',
    problem: 'Visitors need clear contact paths and search-friendly pages across the site.',
    solution: 'Implemented SEO improvements across 12 routes, plus WhatsApp and click-to-call contact actions.',
    implementation: 'Updated footer branding with CODENTIX TECH attribution and tested the project. The project testing process included 1,146 HTTP checks; that is a project-level testing figure, not a claim that I wrote every check.',
    challenge: 'Validating changes across routes and checking the site after updates.',
    outcome: 'Contribution and testing details from the supplied brief; the repository was not accessible for inspection.',
    links: [{ label: 'View repository', url: 'https://github.com/fluxaraglobal/bigsigmaconsulting' }]
  }
];

export const stories = [
  {
    id: 'innovate-a-thon', title: 'Innovate-A-Thon 3.0', place: 'BIT Mesra · Web3 and Blockchain', role: 'Team Lead · Finalist', team: 'Hack-e-Hindustan',
    description: 'A first hackathon, a Web3 and Blockchain challenge, and a place in the finals. Hack-e-Hindustan came away ready to keep building and learning.',
    dateLabel: '29–31 August 2025 · finalist certificate', organizer: 'Entrepreneurship Development Cell, BIT Mesra', supporter: 'Coinbase Developer Platform',
    story: 'Our team reached the finals of Innovate-A-Thon 3.0, our very first hackathon: a Web3 and Blockchain-focused event organized by the Entrepreneurship Development Cell, BIT Mesra, with Coinbase Developer Platform as a supporting organization. Although we did not secure the winning position, the experience was incredibly valuable. We explored Web3 and Blockchain technologies, developed and refined ideas, worked together under pressure and presented our solution before experienced judges. The experience motivated us to keep building, learning and participating in future innovation challenges.',
    lessons: ['Shape an idea into a clear, presentable solution under a deadline.', 'Share decisions and work across a team when time is limited.', 'Present technical thinking to judges and learn from the process.'],
    partnerLinks: [{ label: 'Organizer · EDC BIT Mesra', url: 'https://www.linkedin.com/company/edcbitmesra/' }, { label: 'Supporting organization · Coinbase Developer Platform', url: 'https://www.linkedin.com/company/coinbasedeveloperplatform/' }, { label: 'GitHub reference', url: 'https://github.com/RishavYadav01/vice-reborn' }],
    photos: [
      { src: '/assets/events/bit-mesra/wall-of-fame.jpg', alt: 'Laptops on a table in the Innovate-A-Thon 3.0 event hall, with event signage in the background', caption: 'The Innovate-A-Thon floor' },
      { src: '/assets/events/bit-mesra/hackathon-floor.jpg', alt: 'A participant coding at a table beneath Innovate-A-Thon 3.0 event banners', caption: 'Working on the hackathon floor' },
      { src: '/assets/events/bit-mesra/finalist-certificate.jpg', alt: 'Certificate of merit for Team Hack-e-Hindustan at the finals of Innovate-A-Thon 3.0, dated August 29 to 31, 2025', caption: 'Finalist certificate · 29–31 August 2025' },
      { src: '/assets/events/bit-mesra/team-coding.jpg', alt: 'A visitor pictured beneath a Wall of Fame sign at BIT Mesra', caption: 'BIT Mesra · Wall of Fame (separate campus photo)' }
    ]
  },
  {
    id: 'amity-events', title: 'Amity University Events', place: 'Amity University Jharkhand', role: 'Tech Coordinator', team: 'Technical setup · Live troubleshooting',
    description: 'Being involved in university events gave me practical experience in coordination, teamwork and live technical responsibility. I worked with audiovisual equipment, presentations and sound systems while helping troubleshoot events supporting 500+ attendees.',
    dateLabel: 'Event names and dates are not specified for every photograph',
    photos: [
      { src: '/assets/events/amity/robotics-demo.jpg', alt: 'Amity University event attendees gathered around a small robotics demonstration', caption: 'Robotics demonstration' },
      { src: '/assets/events/amity/vr-demo.jpg', alt: 'Amity University event group gathered around a virtual reality headset demonstration', caption: 'Virtual reality demonstration' },
      { src: '/assets/events/amity/startup-conclave.jpg', alt: 'Amity University Start Up Conclave auditorium and group photograph', caption: 'Start Up Conclave · auditorium and group photograph' }
    ]
  }
];

export const journey = [
  { date: 'AUG 2023', title: 'Started B.Tech in Computer Science', detail: 'Joined Amity University Jharkhand. Expected graduation: August 2027.' },
  { date: 'JUN 2025', title: 'Angular Web Developer certification', detail: 'Infosys Springboard certificate dated June 1, 2025.' },
  { date: 'AUG 2025', title: 'Started Infosys Springboard Virtual Internship 6.0', detail: 'Full-Stack Development virtual internship.' },
  { date: 'AUG 2025', title: 'Innovate-A-Thon 3.0 finalist', detail: 'Reached the finals with Hack-e-Hindustan at BIT Mesra. The supplied finalist certificate dates the event to August 29–31, 2025.' },
  { date: 'OCT 2025', title: 'Completed Infosys Springboard internship', detail: 'Built an Angular Kanban task management application.' },
  { date: '2026', title: 'Built applied AI projects', detail: 'Worked on DevPilot and explored retrieval-augmented generation with Ask Krishna AI.' },
  { date: '28 OCT 2026', title: 'Started Codentix Tech LLP internship', detail: 'Full Stack Web Developer Intern (PHP), working on professional website projects.' },
  { date: 'AUG 2027', title: 'Expected B.Tech graduation', detail: 'Bachelor of Technology in Computer Science and Engineering.' }
];

export const skills = [
  { title: 'Programming languages', icon: '01', description: 'The languages I use to model problems and build features.', items: ['Java', 'Python', 'JavaScript', 'SQL'] },
  { title: 'Backend engineering', icon: '02', description: 'APIs, authentication and persistence across my coursework and projects.', items: ['Spring Boot', 'Spring MVC', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JWT', 'OAuth2', 'FastAPI', 'PHP'] },
  { title: 'Frontend development', icon: '03', description: 'Interfaces and browser experiences built with component-based tools.', items: ['React', 'Angular', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { title: 'AI and machine learning', icon: '04', description: 'Applied AI techniques explored through personal projects.', items: ['RAG', 'FAISS', 'Semantic search', 'Sentence Transformers', 'Gemini API', 'LLM integration', 'Prompt engineering'] },
  { title: 'Databases', icon: '05', description: 'Data stores used across projects and coursework.', items: ['MySQL'] },
  { title: 'Developer tools', icon: '06', description: 'Tools I use to build, test, version and ship software.', items: ['Git', 'GitHub', 'Docker', 'Postman', 'Maven', 'Vercel', 'Railway'] },
  { title: 'Computer science fundamentals', icon: '07', description: 'Core concepts I keep applying and strengthening.', items: ['Data structures & algorithms', 'OOP', 'DBMS', 'Operating systems', 'Software engineering', 'Problem solving'] }
];

export const certifications = [
  { name: 'Build AI Apps with Spring AI, OpenAI, Ollama & Spring Boot', issuer: 'Udemy', date: 'Aug 2026', image: '/assets/certificates/udemy-spring-ai.jpg' },
  { name: 'Tata Cybersecurity Job Simulation', issuer: 'Forage', date: 'Jun 2025', image: '/assets/certificates/tata-cybersecurity.jpg' },
  { name: 'Deloitte Data Analyst Job Simulation', issuer: 'Forage', date: 'Jun 2025', image: '/assets/certificates/deloitte-data-analyst.jpg' },
  { name: 'Angular Web Developer', issuer: 'Infosys Springboard', date: 'Jun 2025', image: '/assets/certificates/infosys-angular.jpg' },
  { name: 'Full-Stack Development Virtual Internship 6.0 · Kanban Task Manager', issuer: 'Infosys Springboard', date: 'Aug–Oct 2025', image: '/assets/certificates/infosys-kanban-internship.jpg' },
  { name: 'Web Development', issuer: 'Infosys Springboard', date: 'Jul 2024', attachment: '/assets/certificates/infosys-web-development.pdf' }
];

import pwmDimmerImg from '../assets/02-pwm-led-dimmer.jpg';
import photoresistorImg from '../assets/03-photoresistor-sensor.jpg';
import dht11LcdImg from '../assets/05-dht11-temp-humidity-lcd.jpg';
import dcMotorPotImg from '../assets/06-dc-motor-potentiometer.jpg';
import portraitImg from '../assets/portfolio-portrait.jpg';
import certAgentblazerImg from '../assets/certificates/agentblazer-championship.png';
import certCisco1Img from '../assets/certificates/exploring-networks-cisco-packet-tracer.png';
import certCisco2Img from '../assets/certificates/getting-started-cisco-packet-tracer.png';
import certLinuxImg from '../assets/certificates/introduction-to-linux.png';
import certJavaImg from '../assets/certificates/java-foundations-award.png';
import certGitImg from '../assets/certificates/learning-git-and-github.png';
import certDbImg from '../assets/certificates/programming-foundations-databases.png';
import certPythonDsImg from '../assets/certificates/python-data-structures-stacks-queues.png';
import certReactImg from '../assets/certificates/react-essential-training.png';
import certTechBrgyImg from '../assets/certificates/tech-brgy-summit.png';

export const PROFILE = {
  initials: 'RMP',
  fullName: 'Rhona-Mae Prudenciado',
  shortName: 'RM Prudenciado',
  email: 'prudenciadorhonamae@gmail.com',
  githubUrl: 'https://github.com/rpprudenciado',
  linkedinUrl: 'https://www.linkedin.com/in/rpprudenciado/',
  location: 'Taguig City / Makati City, Metro Manila, Philippines',
  standing: '2nd Year BSIT Student',
  institution: 'Asia Pacific College',
  portrait: portraitImg,
  tagline: 'I build structured web apps, reliable data systems, and hands-on hardware prototypes.',
  subTagline:
    '2nd-year BSIT student at Asia Pacific College working across cloud foundations, relational databases, UI/UX engineering, and microcontroller systems.',
};

export const VERIFIABLE_STATS = [
  { label: 'ARDUINO HARDWARE LABS', value: '6' },
  { label: 'PUBLIC REPOSITORIES', value: '5+' },
  { label: 'VERIFIED CERTIFICATES', value: '30+' },
];

export const ENGINEERING_FOCUS = [
  {
    id: 'cloud-linux',
    title: 'Cloud & Linux Foundations',
    summary:
      'Exploring AWS Academy and Azure infrastructure fundamentals alongside Linux CLI workflows and Cisco Packet Tracer networking labs.',
    tags: ['AWS', 'Azure', 'Linux', 'Cisco Packet Tracer'],
  },
  {
    id: 'uiux-frontend',
    title: 'UI/UX & Frontend Engineering',
    summary:
      'Designing wireframes, high-contrast color systems, and accessible React + Tailwind interfaces backed by clean component boundaries.',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Figma'],
  },
  {
    id: 'data-software',
    title: 'Databases & Core Software',
    summary:
      'Applying relational modeling, Python data structures (heaps, stacks, trees, hash maps), and Java OOP to solve structured problems.',
    tags: ['Python', 'Java OOP', 'SQL', 'ERD Modeling'],
  },
  {
    id: 'embedded-iot',
    title: 'Embedded Hardware Prototyping',
    summary:
      'Wiring and programming Arduino Uno circuits using PWM actuation, analog voltage dividers, I2C bus scanning, and DHT11 telemetry.',
    tags: ['Arduino C/C++', 'PWM', 'I2C LCD', 'L293D'],
  },
];

export const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Scope',
    detail: 'Clarify constraints, edge cases, and rubrics before writing code.',
  },
  {
    step: '02',
    title: 'Architecture',
    detail: 'Map component hierarchy, state boundaries, and data schemas first.',
  },
  {
    step: '03',
    title: 'Build',
    detail: 'Implement modular, readable components with explicit validation.',
  },
  {
    step: '04',
    title: 'Verify',
    detail: 'Test responsive viewports, contrast, keyboard focus, and build output.',
  },
  {
    step: '05',
    title: 'Document',
    detail: 'Ship clean Git branches, Pull Requests, and reproducible READMEs.',
  },
];

export const SYSTEM_LAYERS = ['All', 'Web & UI/UX', 'Python & Java', 'Embedded / Hardware'];

export const PROJECTS = [
  {
    id: 'navig8-tech',
    featured: true,
    title: 'Navig8.tech — IT Specialization & Roadmap Platform',
    course: 'USERDES / WEBPROG',
    category: 'Web & UI/UX',
    year: '2026',
    techStack: ['React', 'Vite', 'Tailwind CSS', 'JavaScript ES6+', 'SVG Badges'],
    isCompleted: true,
    summary:
      'Interactive career-track quiz and structured roadmap platform helping IT students compare specializations and track milestone readiness.',
    problem:
      'IT students often choose electives without seeing the prerequisite skills, certifications, or learning sequence each specialization requires.',
    architecture:
      'Extracted all tracks, quiz weights, and roadmap steps into typed data arrays rendered dynamically with React state lifting, localStorage persistence, and a custom client-side SVG badge generator.',
    outcome:
      'Shipped a live responsive prototype on GitHub Pages and rebuilt the full architecture in React + Vite + Tailwind v4 with 0 lint errors and instant track filtering.',
    liveUrl:
      'https://rpprudenciado.github.io/Structured-Career-Roadmap-Platform-To-Support-IT-Specialization-Decisions/',
    repoUrl:
      'https://github.com/rpprudenciado/Structured-Career-Roadmap-Platform-To-Support-IT-Specialization-Decisions',
  },
  {
    id: 'motopulse',
    featured: false,
    title: 'MotoPulse — Motorcycle Maintenance & Alert System',
    course: 'DASTRUC',
    category: 'Python & Java',
    year: '2026',
    techStack: ['Python', 'Min-Heaps', 'Stacks', 'Hash Maps'],
    isCompleted: true,
    summary:
      'Priority-driven motorcycle service tracker that schedules overdue parts and logs maintenance history using core data structures.',
    problem:
      'Riders miss critical oil, brake, and chain service intervals when maintenance logs sit in flat spreadsheets with no urgency ranking.',
    architecture:
      'Used a Min-Heap to surface the most urgent upcoming service task in O(1) peek time, Hash Maps for O(1) component lookup, and a Stack for undoable log entries.',
    outcome:
      'Delivered a deterministic CLI engine with clear Big-O complexity guarantees and documented architecture diagrams.',
    liveUrl: null,
    repoUrl: 'https://github.com/rpprudenciado/Motorcycle-Maintenance-Tracker-and-Alert-System',
  },
  {
    id: 'arduino-labs',
    featured: false,
    title: 'Arduino Embedded Systems Lab Compendium',
    course: 'PEMBEDS',
    category: 'Embedded / Hardware',
    year: '2026',
    techStack: ['Arduino Uno', 'C/C++', 'PWM', 'I2C LCD', 'DHT11', 'L293D'],
    isCompleted: true,
    summary:
      'Six isolated lab branches covering timed Morse signaling, PWM dimming, LDR light sensing, I2C bus scanning, climate LCD telemetry, and DC motor speed control.',
    problem:
      'Hardware lab sketches often mix pinouts and undocumented wiring, making circuits hard to reproduce safely across sessions.',
    architecture:
      'Organized each experiment into its own isolated Git feature branch and Arduino-IDE sketch folder with pinout tables, resistor safety notes, and top-view circuit photos.',
    outcome:
      'Merged all 6 labs cleanly into main via individual Pull Requests with verified serial telemetry and documented breadboard setups.',
    liveUrl: null,
    repoUrl: 'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs',
  },
  {
    id: 'bank-secure',
    featured: false,
    title: 'Bank Secure — OOP Desktop Banking Simulation',
    course: 'INPROLA',
    category: 'Python & Java',
    year: '2026',
    techStack: ['Java 11+', 'OOP', 'Java Swing', 'Encapsulation'],
    isCompleted: true,
    summary:
      'Desktop banking application demonstrating encapsulated account models, transaction validation, and Swing dialog workflows.',
    problem:
      'Unvalidated account mutations allow negative balances, invalid transfers, and inconsistent transaction states in naive procedural programs.',
    architecture:
      'Modeled accounts with strict Java encapsulation, custom validation guards on deposits/withdrawals, and modular Swing GUI components.',
    outcome:
      'Completed end-to-end OOP desktop simulation handling multi-step account operations cleanly.',
    liveUrl: null,
    repoUrl: 'https://github.com/rpprudenciado/Bank-Secure-Banking-System',
  },
  {
    id: 'tracker-expense',
    featured: false,
    title: 'Tracker Expense — Daily Spending Monitor',
    course: 'WEBPROG',
    category: 'Web & UI/UX',
    year: '2026',
    techStack: ['HTML5', 'JavaScript ES6+', 'Tailwind CSS', 'localStorage'],
    isCompleted: true,
    summary:
      'Lightweight client-side expense logger supporting custom categories, instant filtering, and live spending totals.',
    problem:
      'Quick daily spending logs fail when forms require heavy setup or reload the entire page on every entry.',
    architecture:
      'Built a two-file ES6+ and Tailwind CSS app using state-driven DOM updates and local persistence with a minimal Coffee Bean and Crimson Violet palette.',
    outcome:
      'Deployed live on GitHub Pages with responsive mobile layout and instant category totals.',
    liveUrl: 'https://rpprudenciado.github.io/Tracker-Expense/',
    repoUrl: 'https://github.com/rpprudenciado/Tracker-Expense',
  },
  {
    id: 'throttle-therapy',
    featured: false,
    title: 'Throttle Therapy — Motorbike Travel Blog',
    course: 'USERDES / Web Foundations',
    category: 'Web & UI/UX',
    year: '2025',
    techStack: ['HTML5', 'CSS3', 'CSS Grid', 'Flexbox'],
    isCompleted: true,
    summary:
      'Responsive editorial travel blog showcasing multi-column CSS Grid and Flexbox layouts without heavy JavaScript frameworks.',
    problem:
      'Image-heavy route journals often break column alignment and overflow on narrow mobile screens.',
    architecture:
      'Structured semantic HTML5 sections paired with fluid CSS Grid templates and Flexbox navigation breakpoints.',
    outcome:
      'Shipped live on GitHub Pages with clean responsive reading flow across phone and desktop viewports.',
    liveUrl: 'https://rpprudenciado.github.io/Throttle-Therapy-Motorbike-Travel-Blog/',
    repoUrl: 'https://github.com/rpprudenciado/Throttle-Therapy-Motorbike-Travel-Blog',
  },
];

export const HARDWARE_LABS = [
  {
    id: 'lab-02',
    code: 'LAB 02',
    title: 'PWM LED Dimmer',
    pins: 'A0 (Potentiometer) -> D6 (PWM ~)',
    summary:
      'Samples a 10-bit analog potentiometer (0-1023), logs telemetry at 9600 baud, and scales duty cycle (potVal / 4) to dim an LED smoothly.',
    image: pwmDimmerImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab02-PwmLedDimmer',
  },
  {
    id: 'lab-03',
    code: 'LAB 03',
    title: 'Photoresistor (LDR) Light Sensor',
    pins: 'A5 (LDR + 10kΩ) -> D12, D8 LEDs',
    summary:
      'Reads ambient light intensity through a voltage divider every 1000 ms and switches dual indicator LEDs across three brightness thresholds.',
    image: photoresistorImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab03-PhotoresistorSensor',
  },
  {
    id: 'lab-05',
    code: 'LAB 05',
    title: 'DHT11 Temperature & Humidity LCD',
    pins: 'D2 / D12 (DHT11) -> I2C 0x27 LCD',
    summary:
      'Streams Celsius temperature and relative humidity onto a 16x2 I2C LCD, filters invalid reads, and tracks session min/max using custom LCD arrow glyphs.',
    image: dht11LcdImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab05-Dht11TempHumidityLcd',
  },
  {
    id: 'lab-06',
    code: 'LAB 06',
    title: 'DC Motor Speed Control (L293D)',
    pins: 'A0 (Pot) -> D3 (PWM), D4 (L293D)',
    summary:
      'Maps analog potentiometer input (0-1023) via map() into 0-255 PWM motor speed through an L293D driver with common ground isolation.',
    image: dcMotorPotImg,
    branchUrl:
      'https://github.com/rpprudenciado/Arduino-Embedded-Systems-Labs/tree/Feature/Lab06-DcMotorControl',
  },
];

export const CERTIFICATE_CATEGORIES = [
  'All',
  'Cloud & Networking',
  'Software & Data',
  'Web, Git & Leadership',
];

export const CERTIFICATES = [
  {
    id: 'cert-linux',
    title: 'Introduction to Linux (LFS101)',
    issuer: 'The Linux Foundation',
    category: 'Cloud & Networking',
    year: '2025',
    image: certLinuxImg,
    pdfUrl: '/certificates/introduction-to-linux.pdf',
  },
  {
    id: 'cert-cisco-1',
    title: 'Exploring Networking with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    category: 'Cloud & Networking',
    year: '2026',
    image: certCisco1Img,
    pdfUrl: '/certificates/exploring-networks-cisco-packet-tracer.pdf',
  },
  {
    id: 'cert-cisco-2',
    title: 'Getting Started with Cisco Packet Tracer',
    issuer: 'Cisco Networking Academy',
    category: 'Cloud & Networking',
    year: '2026',
    image: certCisco2Img,
    pdfUrl: '/certificates/getting-started-cisco-packet-tracer.pdf',
  },
  {
    id: 'cert-react',
    title: 'React Essential Training',
    issuer: 'LinkedIn Learning',
    category: 'Web, Git & Leadership',
    year: '2026',
    image: certReactImg,
    pdfUrl: '/certificates/react-essential-training.pdf',
  },
  {
    id: 'cert-git',
    title: 'Learning Git and GitHub',
    issuer: 'LinkedIn Learning',
    category: 'Web, Git & Leadership',
    year: '2026',
    image: certGitImg,
    pdfUrl: '/certificates/learning-git-and-github.pdf',
  },
  {
    id: 'cert-db',
    title: 'Programming Foundations: Databases',
    issuer: 'LinkedIn Learning',
    category: 'Software & Data',
    year: '2026',
    image: certDbImg,
    pdfUrl: '/certificates/programming-foundations-databases.pdf',
  },
  {
    id: 'cert-java',
    title: 'Java Foundations — Award of Completion',
    issuer: 'Oracle Academy',
    category: 'Software & Data',
    year: '2026',
    image: certJavaImg,
    pdfUrl: '/certificates/java-foundations-award.pdf',
  },
  {
    id: 'cert-python-ds',
    title: 'Python Data Structures: Stacks, Queues & Deques',
    issuer: 'LinkedIn Learning',
    category: 'Software & Data',
    year: '2026',
    image: certPythonDsImg,
    pdfUrl: '/certificates/python-data-structures-stacks-queues.pdf',
  },
  {
    id: 'cert-agentblazer',
    title: 'Agentblazer Champion Workshop',
    issuer: 'SmartBridge & Salesforce Partner',
    category: 'Web, Git & Leadership',
    year: '2025',
    image: certAgentblazerImg,
    pdfUrl: '/certificates/agentblazer-championship.pdf',
  },
  {
    id: 'cert-tech-brgy',
    title: 'Tech Barangay: AWS x WordPress x Notion',
    issuer: 'AWS SBG-APC & JPCS-APC',
    category: 'Web, Git & Leadership',
    year: '2026',
    image: certTechBrgyImg,
    pdfUrl: '/certificates/tech-brgy-summit.pdf',
  },
];

export const TECHNICAL_STACK_GROUPS = [
  {
    domain: 'Web & UI/UX',
    items: ['React 19', 'Vite', 'Tailwind CSS', 'HTML5 / CSS3', 'Sass / CSS Modules', 'Figma'],
  },
  {
    domain: 'Cloud & Networking',
    items: ['AWS Academy', 'Azure for Students', 'Linux CLI', 'Cisco Packet Tracer', 'GitHub Actions'],
  },
  {
    domain: 'Programming & Data',
    items: ['Python', 'Java (OOP)', 'JavaScript (ES6+)', 'MySQL / ERD Modeling', 'Git & Pull Requests'],
  },
  {
    domain: 'Embedded Hardware',
    items: ['Arduino Uno', 'C / C++ Firmware', 'I2C Peripherals', 'PWM & Sensors', 'L293D Motor Drivers'],
  },
];

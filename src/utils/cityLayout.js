export const DISTRICTS = {
  'ai-research': {
    position: [40, 0, -30],
    size: [30, 30],
    label: 'AI Research Zone',
    order: 3,
  },
  'software-dev': {
    position: [-40, 0, -30],
    size: [25, 25],
    label: 'Software Dev Zone',
    order: 4,
  },
  'experience': {
    position: [-40, 0, 30],
    size: [25, 25],
    label: 'Experience District',
    order: 5,
  },
  'achievement-stadium': {
    position: [40, 0, 40],
    size: [25, 25],
    label: 'Achievement Arena',
    order: 6,
  },
  'certification-highway': {
    position: [0, 0, -50],
    size: [60, 10],
    label: 'Certification Highway',
    order: 7,
  },
  'education': {
    position: [-30, 0, 0],
    size: [20, 20],
    label: 'Education Sector',
    order: 1,
  },
  'skills': {
    position: [0, 40, 0],
    size: [50, 50],
    label: 'Skill Constellation',
    order: 2,
  },
  'ai-core': {
    position: [0, 0, 0],
    size: [15, 15],
    label: 'AI Core Tower',
    order: 8,
  },
  'subway': {
    position: [0, -5, 20],
    size: [60, 10],
    label: 'Timeline Subway',
    order: 5,
  }
}

export const TOUR_WAYPOINTS = [
  { district: 'education', camera: [-30, 15, 10], lookAt: [-30, 5, 0], duration: 3, narration: 'Where it began...' },
  { district: 'skills', camera: [0, 55, 15], lookAt: [0, 40, 0], duration: 3, narration: 'The tools acquired...' },
  { district: 'ai-research', camera: [25, 20, -15], lookAt: [40, 5, -30], duration: 3, narration: 'The innovations built...' },
  { district: 'software-dev', camera: [-25, 15, -15], lookAt: [-40, 5, -30], duration: 3, narration: 'Real-world applications...' },
  { district: 'subway', camera: [0, 5, 30], lookAt: [0, -5, 20], duration: 3, narration: 'The journey through time...' },
  { district: 'achievement-stadium', camera: [25, 20, 55], lookAt: [40, 5, 40], duration: 3, narration: 'The victories earned...' },
  { district: 'certification-highway', camera: [0, 15, -35], lookAt: [0, 8, -50], duration: 3, narration: 'The credentials gained...' },
  { district: 'ai-core', camera: [15, 25, 15], lookAt: [0, 10, 0], duration: 4, narration: 'The complete engineer.' },
]

export const SUBWAY_STATIONS = [
  { year: '2021', position: [-25, -5, 20], label: 'Sasi Jr. College', description: 'Intermediate MPC — 947/1000' },
  { year: '2023', position: [-8, -5, 20], label: 'Joined ANITS', description: 'B.Tech CS (AI & ML) begins' },
  { year: '2024', position: [8, -5, 20], label: 'First Internships', description: 'Codetech Frontend Intern' },
  { year: '2025', position: [25, -5, 20], label: 'Breakthroughs', description: 'IBM AI Cloud • SIH Finalist • Major Projects' },
]

export const SCROLL_WAYPOINTS = [
  {
    id: 'overview',
    title: 'City Overview',
    subtitle: 'Kiran Reddy Portfolio',
    description: 'Welcome to Kiran Reddy\'s immersive 3D Cyberpunk portfolio. Scroll down to travel through my academic milestones, skills constellation, AI research, experiences, and certifications.',
    camera: [0, 50, 80],
    lookAt: [0, 5, 0],
    district: 'overview',
    building: null
  },
  {
    id: 'sasi',
    title: 'Education',
    subtitle: 'Sasi Jr. College',
    description: 'Completed Intermediate MPC (Math, Physics, Chemistry) education with excellent academic records.',
    camera: [-17, 6.6, 10],
    lookAt: [-25, 3.6, 0],
    district: 'education',
    building: { id: 'sasi', position: [-25, 3.6, 0], cameraOffset: [8, 3, 10] }
  },
  {
    id: 'anits',
    title: 'Education',
    subtitle: 'ANITS',
    description: 'Pursuing Bachelor of Technology in Computer Science with a specialization in Artificial Intelligence & Machine Learning. Maintained a strong 8.22 CGPA.',
    camera: [-27, 5.4, 10],
    lookAt: [-35, 2.4, 0],
    district: 'education',
    building: { id: 'anits', position: [-35, 2.4, 0], cameraOffset: [8, 3, 10] }
  },
  
  // Individual Skill Nodes Waypoints
  {
    id: 'skill-Python',
    title: 'Skill Star',
    subtitle: 'Python',
    description: 'Core language for building machine learning architectures, statistical model evaluation, scraping pipelines, and asynchronous backends.',
    camera: [-8, 45, 5.5],
    lookAt: [-8, 45, 0],
    district: 'skills',
    building: { id: 'skill-Python', position: [-8, 45, 0], cameraOffset: [0, 0, 5.5] }
  },
  {
    id: 'skill-JavaScript',
    title: 'Skill Star',
    subtitle: 'JavaScript',
    description: 'Enabling highly interactive browser UIs, asynchronous event flows, full-stack systems, and three-dimensional animation trees.',
    camera: [8, 45, 5.5],
    lookAt: [8, 45, 0],
    district: 'skills',
    building: { id: 'skill-JavaScript', position: [8, 45, 0], cameraOffset: [0, 0, 5.5] }
  },
  {
    id: 'skill-React',
    title: 'Skill Star',
    subtitle: 'React',
    description: 'Developed component-driven dashboards, optimized virtual DOM renderings, custom hooks, and state-aware interactive systems.',
    camera: [10, 48, 1.5],
    lookAt: [10, 48, -2],
    district: 'skills',
    building: { id: 'skill-React', position: [10, 48, -2], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-Node',
    title: 'Skill Star',
    subtitle: 'Node.js',
    description: 'Constructed asynchronous server backends, package management workflows, middleware layers, and real-time syncing pipelines.',
    camera: [12, 43, 6.5],
    lookAt: [12, 43, 1],
    district: 'skills',
    building: { id: 'skill-Node', position: [12, 43, 1], cameraOffset: [0, 0, 5.5] }
  },
  {
    id: 'skill-Express',
    title: 'Skill Star',
    subtitle: 'Express',
    description: 'Built fast, minimalist web servers and RESTful APIs with middleware chains, route guards, and request validation layers.',
    camera: [15, 42, 5.5],
    lookAt: [15, 42, 2],
    district: 'skills',
    building: { id: 'skill-Express', position: [15, 42, 2], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-FastAPI',
    title: 'Skill Star',
    subtitle: 'FastAPI',
    description: 'Created high-performance Python async APIs with automatic OpenAPI documentation, Pydantic models, and OAuth2 security.',
    camera: [-3, 48, 0.5],
    lookAt: [-3, 48, -3],
    district: 'skills',
    building: { id: 'skill-FastAPI', position: [-3, 48, -3], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-SocketIO',
    title: 'Skill Star',
    subtitle: 'Socket.io',
    description: 'Implemented full-duplex bi-directional event-based real-time communication channels for chat, dashboards, and multiplayer apps.',
    camera: [14, 45, 6.5],
    lookAt: [14, 45, 3],
    district: 'skills',
    building: { id: 'skill-SocketIO', position: [14, 45, 3], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-XGBoost',
    title: 'Skill Star',
    subtitle: 'XGBoost',
    description: 'Trained gradient-boosted decision trees for industrial predictive maintenance, yielding over 98% prediction accuracy.',
    camera: [-6, 50, 3.5],
    lookAt: [-6, 50, -1],
    district: 'skills',
    building: { id: 'skill-XGBoost', position: [-6, 50, -1], cameraOffset: [0, 0, 4.5] }
  },
  {
    id: 'skill-Scikit',
    title: 'Skill Star',
    subtitle: 'scikit-learn',
    description: 'Implemented classical machine learning pipelines, feature standardizations, regressions, classifiers, and SHAP explainers.',
    camera: [-4, 49, 7.5],
    lookAt: [-4, 49, 2],
    district: 'skills',
    building: { id: 'skill-Scikit', position: [-4, 49, 2], cameraOffset: [0, 0, 5.5] }
  },
  {
    id: 'skill-SHAP',
    title: 'Skill Star',
    subtitle: 'SHAP',
    description: 'Applied SHapley Additive exPlanations to decode AI black-box models, visualize feature impact, and ensure responsible AI deployments.',
    camera: [-8, 51, 4.5],
    lookAt: [-8, 51, 1],
    district: 'skills',
    building: { id: 'skill-SHAP', position: [-8, 51, 1], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-RandomForest',
    title: 'Skill Star',
    subtitle: 'Random Forest',
    description: 'Trained ensemble decision tree models for classification and regression tasks, achieving robust generalization across datasets.',
    camera: [-2, 51, 1.5],
    lookAt: [-2, 51, -2],
    district: 'skills',
    building: { id: 'skill-RandomForest', position: [-2, 51, -2], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-SMOTE',
    title: 'Skill Star',
    subtitle: 'SMOTE',
    description: 'Applied Synthetic Minority Oversampling Technique to resolve class imbalance in training data, improving model fairness and recall.',
    camera: [-10, 49, 2.5],
    lookAt: [-10, 49, -1],
    district: 'skills',
    building: { id: 'skill-SMOTE', position: [-10, 49, -1], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-SQL',
    title: 'Skill Star',
    subtitle: 'SQL',
    description: 'Engineered relational databases, optimized queries, managed transaction locks, and modeled schemas for web frameworks.',
    camera: [-5, 41, 1.5],
    lookAt: [-5, 41, -2],
    district: 'skills',
    building: { id: 'skill-SQL', position: [-5, 41, -2], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-Cpp',
    title: 'Skill Star',
    subtitle: 'C++',
    description: 'Developed systems-level programs, competitive algorithm solutions, and performance-critical data structure implementations.',
    camera: [-12, 42, 5.5],
    lookAt: [-12, 42, 2],
    district: 'skills',
    building: { id: 'skill-Cpp', position: [-12, 42, 2], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-C',
    title: 'Skill Star',
    subtitle: 'C',
    description: 'Foundational programming language expertise covering memory management, pointers, and low-level system operations.',
    camera: [-14, 40, 6.5],
    lookAt: [-14, 40, 3],
    district: 'skills',
    building: { id: 'skill-C', position: [-14, 40, 3], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-Git',
    title: 'Skill Star',
    subtitle: 'Git',
    description: 'Distributed repository version control, collaborative branch management, CI/CD integrations, and release pipelines.',
    camera: [5, 40, 0.5],
    lookAt: [5, 40, -3],
    district: 'skills',
    building: { id: 'skill-Git', position: [5, 40, -3], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-GitHub',
    title: 'Skill Star',
    subtitle: 'GitHub',
    description: 'Collaborative open-source workflows, pull request reviews, issue tracking, GitHub Actions CI/CD pipelines, and code hosting.',
    camera: [7, 39, 1.5],
    lookAt: [7, 39, -2],
    district: 'skills',
    building: { id: 'skill-GitHub', position: [7, 39, -2], cameraOffset: [0, 0, 3.5] }
  },
  {
    id: 'skill-AWS',
    title: 'Skill Star',
    subtitle: 'AWS',
    description: 'Deployed cloud-integrated applications on AWS using EC2, S3 storage, API Gateway, and Lambda serverless functions.',
    camera: [0, 39, 0.5],
    lookAt: [0, 39, -4],
    district: 'skills',
    building: { id: 'skill-AWS', position: [0, 39, -4], cameraOffset: [0, 0, 4.5] }
  },
  {
    id: 'skill-n8n',
    title: 'Skill Star',
    subtitle: 'n8n',
    description: 'Automated multi-step workflows with low-code n8n automation, connecting AI tools, APIs, and databases in intelligent pipelines.',
    camera: [3, 38, 0.5],
    lookAt: [3, 38, -3],
    district: 'skills',
    building: { id: 'skill-n8n', position: [3, 38, -3], cameraOffset: [0, 0, 3.5] }
  },

  {
    id: 'quiz-platform',
    title: 'Web Project',
    subtitle: 'Interactive Quiz Platform',
    description: 'Built during frontend internship. Features instant answer feedback, local storage score tracking, and category selection.',
    camera: [-42, 8, -19],
    lookAt: [-50, 4, -30],
    district: 'software-dev',
    building: { id: 'quiz-platform', position: [-50, 4, -30], cameraOffset: [8, 4, 11] }
  },
  {
    id: 'elearning-portal',
    title: 'Web Project',
    subtitle: 'E-Learning Hub Portal',
    description: 'Created a sleek education portal featuring course navigation cards, interactive sidebar filters, and micro-interactions.',
    camera: [-32, 9.5, -19],
    lookAt: [-40, 5.5, -30],
    district: 'software-dev',
    building: { id: 'elearning-portal', position: [-40, 5.5, -30], cameraOffset: [8, 4, 11] }
  },
  {
    id: 'chat-app',
    title: 'Web Project',
    subtitle: 'Collaboration Chat',
    description: 'Developed a real-time multiplayer message platform using Socket.io, active room listings, and user typing state feedback.',
    camera: [-22, 11, -19],
    lookAt: [-30, 7, -30],
    district: 'software-dev',
    building: { id: 'chat-app', position: [-30, 7, -30], cameraOffset: [8, 4, 11] }
  },
  {
    id: 'predictive-maintenance',
    title: 'AI Project',
    subtitle: 'Predictive Maintenance AI',
    description: 'Engineered an XGBoost-based predictive maintenance model with 98.05% accuracy. Integrated SHAP features for explainability and built a FastAPI dashboard.',
    camera: [41, 8, -26],
    lookAt: [33, 4, -37],
    district: 'ai-research',
    building: { id: 'predictive-maintenance', position: [33, 4, -37], cameraOffset: [8, 4, 11] }
  },
  {
    id: 'studybrain',
    title: 'AI Project',
    subtitle: 'StudyBrain AI',
    description: 'Created an adaptive learning portal with a Multi-Modal RAG pipeline utilizing FAISS and ChromaDB for instant vector search and mastery tracking.',
    camera: [55, 8, -26],
    lookAt: [47, 4, -37],
    district: 'ai-research',
    building: { id: 'studybrain', position: [47, 4, -37], cameraOffset: [8, 4, 11] }
  },
  {
    id: 'ai-music-remix',
    title: 'AI Project',
    subtitle: 'AI Music Remix System',
    description: 'Developed an audio remixer incorporating Whisper and MusicGen for mood-based transformations and cloud inference workflows.',
    camera: [41, 8, -12],
    lookAt: [33, 4, -23],
    district: 'ai-research',
    building: { id: 'ai-music-remix', position: [33, 4, -23], cameraOffset: [8, 4, 11] }
  },
  {
    id: 'tourist-safety',
    title: 'AI Project',
    subtitle: 'Smart Tourist Safety',
    description: 'Designed a smart routing companion utilizing real-time alert APIs and graph optimization algorithms to maximize safe navigation.',
    camera: [55, 8, -12],
    lookAt: [47, 4, -23],
    district: 'ai-research',
    building: { id: 'tourist-safety', position: [47, 4, -23], cameraOffset: [8, 4, 11] }
  },
  {
    id: 'codetech',
    title: 'Experience',
    subtitle: 'Codetech Frontend Intern',
    description: 'Implemented fluid interactive features across React portals, boosting layout responsiveness by 25% across standard and touch devices.',
    camera: [-24, 12, 44],
    lookAt: [-34, 10, 30],
    district: 'experience',
    building: { id: 'codetech', position: [-34, 10, 30], cameraOffset: [10, 2, 14] }
  },
  {
    id: 'ibm-skillsbuild',
    title: 'Experience',
    subtitle: 'IBM SkillsBuild Intern',
    description: 'Acquired advanced certifications in Cloud, AI, and Cybersecurity. Developed a functional cloud-integrated signal processing music system.',
    camera: [-36, 10, 44],
    lookAt: [-46, 8, 30],
    district: 'experience',
    building: { id: 'ibm-skillsbuild', position: [-46, 8, 30], cameraOffset: [10, 2, 14] }
  },
  {
    id: 'subway',
    title: 'Timeline Subway',
    subtitle: 'Milestone Journey',
    description: 'Underground cyber subway tunnel. Look at the massive glowing train passing along the chronological checkpoints from 2021 to 2025.',
    camera: [0, -3.5, 30],
    lookAt: [0, -4.5, 20],
    district: 'subway',
    building: { id: 'subway', position: [0, -5, 20], cameraOffset: [0, 10, 20] }
  },
  {
    id: 'ibm-ai',
    title: 'Professional Badge',
    subtitle: 'IBM AI Fundamentals',
    description: 'Successfully completed Artificial Intelligence Fundamentals certification with verified badges and credentials.',
    camera: [-18, 5.5, -46],
    lookAt: [-18, 5, -55],
    district: 'certification-highway',
    building: { id: 'ibm-ai', position: [-18, 5, -55], cameraOffset: [0, 0.5, 9] }
  },
  {
    id: 'google-docai',
    title: 'Professional Badge',
    subtitle: 'Google Cloud Document AI',
    description: 'Earned Google Cloud Badge for automating data capture at scale with Document AI workflows.',
    camera: [-6, 5.5, -36],
    lookAt: [-6, 5, -45],
    district: 'certification-highway',
    building: { id: 'google-docai', position: [-6, 5, -45], cameraOffset: [0, 0.5, 9] }
  },
  {
    id: 'google-genai',
    title: 'Professional Badge',
    subtitle: 'Google Cloud Generative AI',
    description: 'Acquired verified badge for Introduction to Generative AI pathways on Google Cloud.',
    camera: [6, 5.5, -46],
    lookAt: [6, 5, -55],
    district: 'certification-highway',
    building: { id: 'google-genai', position: [6, 5, -55], cameraOffset: [0, 0.5, 9] }
  },
  {
    id: 'google-ml',
    title: 'Professional Badge',
    subtitle: 'Google Cloud ML APIs',
    description: 'Earned Google Cloud Badge for preparing data for Machine Learning APIs on GCP.',
    camera: [18, 5.5, -36],
    lookAt: [18, 5, -45],
    district: 'certification-highway',
    building: { id: 'google-ml', position: [18, 5, -45], cameraOffset: [0, 0.5, 9] }
  },
  {
    id: 'achievement-stadium',
    title: 'Achievement Arena',
    subtitle: 'Honors & Accomplishments',
    description: 'Selected as a Smart India Hackathon (SIH) 2025 Finalist. Explore certificates, honors, and competitive hackathon events.',
    camera: [25, 20, 55],
    lookAt: [40, 5, 40],
    district: 'achievement-stadium',
    building: { id: 'achievement-stadium', position: [40, 0, 40], cameraOffset: [0, 15, 20] }
  },
  {
    id: 'ai-core',
    title: 'AI Core Command Center',
    subtitle: 'Contact & Portfolio Summary',
    description: 'The master terminal. Feel free to download my resume, send an email, or connect via GitHub and LinkedIn.',
    camera: [12, 20, 16],
    lookAt: [0, 12, 0],
    district: 'ai-core',
    building: { id: 'ai-core', position: [0, 12, 0], cameraOffset: [12, 8, 16] }
  }
]

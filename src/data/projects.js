const projects = [
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce platform with product management, shopping cart, and secure payment processing.',
    image: 'https://via.placeholder.com/800x600/1a237e/ffffff?text=E-commerce+Platform',
    client: 'FashionHub',
    year: '2023',
    category: 'web',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    featured: true,
    gallery: [
      'https://via.placeholder.com/1200x800/1a237e/ffffff?text=Home+Page',
      'https://via.placeholder.com/1200x800/0d47a1/ffffff?text=Product+Page',
      'https://via.placeholder.com/1200x800/1565c0/ffffff?text=Checkout'
    ],
    challenge: 'The client needed a scalable e-commerce solution that could handle high traffic during sales events while providing a seamless mobile shopping experience.',
    solution: 'We developed a headless e-commerce platform with a React frontend and Node.js backend, implementing server-side rendering for better SEO and performance optimization for mobile devices.',
    technologies: [
      { name: 'Frontend', items: ['React', 'Redux', 'Styled Components', 'Next.js'] },
      { name: 'Backend', items: ['Node.js', 'Express', 'MongoDB', 'Mongoose'] },
      { name: 'DevOps', items: ['Docker', 'AWS', 'CI/CD Pipeline'] }
    ],
    results: [
      'Increased conversion rate by 35%',
      'Improved page load speed by 50%',
      'Handled 10,000+ concurrent users during sales events'
    ]
  },
  {
    id: 'mobile-banking',
    title: 'Mobile Banking App',
    description: 'Secure mobile banking application with biometric authentication and real-time transaction processing.',
    image: 'https://via.placeholder.com/800x600/0d47a1/ffffff?text=Mobile+Banking',
    client: 'Global Bank',
    year: '2023',
    category: 'mobile',
    tags: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
    featured: true,
    gallery: [
      'https://via.placeholder.com/1200x800/0d47a1/ffffff?text=Login+Screen',
      'https://via.placeholder.com/1200x800/1565c0/ffffff?text=Dashboard',
      'https://via.placeholder.com/1200x800/1976d2/ffffff?text=Transactions'
    ],
    challenge: 'The bank needed a secure and user-friendly mobile banking solution that would allow customers to manage their accounts and perform transactions on the go.',
    solution: 'We developed a cross-platform mobile app using React Native with biometric authentication, real-time transaction updates, and secure API integration with the bank\'s core systems.',
    technologies: [
      { name: 'Mobile', items: ['React Native', 'Redux', 'TypeScript'] },
      { name: 'Backend', items: ['Node.js', 'NestJS', 'PostgreSQL'] },
      { name: 'Security', items: ['JWT', 'Biometric Auth', 'SSL Pinning'] }
    ],
    results: [
      '200,000+ downloads in the first month',
      '99.9% uptime with zero security breaches',
      '4.8/5 rating on app stores'
    ]
  },
  {
    id: 'healthcare-portal',
    title: 'Healthcare Portal',
    description: 'Comprehensive patient management system with appointment scheduling and telemedicine capabilities.',
    image: 'https://via.placeholder.com/800x600/1565c0/ffffff?text=Healthcare+Portal',
    client: 'MediCare Group',
    year: '2023',
    category: 'web',
    tags: ['Angular', 'NestJS', 'MongoDB', 'WebRTC'],
    featured: true,
    gallery: [
      'https://via.placeholder.com/1200x800/1565c0/ffffff?text=Patient+Dashboard',
      'https://via.placeholder.com/1200x800/1976d2/ffffff?text=Appointment+Scheduling',
      'https://via.placeholder.com/1200x800/2196f3/ffffff?text=Video+Consultation'
    ],
    challenge: 'The healthcare provider needed a digital solution to manage patient records, appointments, and enable remote consultations while maintaining HIPAA compliance.',
    solution: 'We developed a secure healthcare portal with role-based access control, appointment scheduling, and integrated video consultation features using WebRTC technology.',
    technologies: [
      { name: 'Frontend', items: ['Angular', 'NgRx', 'Bootstrap'] },
      { name: 'Backend', items: ['NestJS', 'MongoDB', 'TypeORM'] },
      { name: 'Video', items: ['WebRTC', 'Socket.IO', 'Mediasoup'] }
    ],
    results: [
      'Reduced no-show rate by 40%',
      'Enabled 5,000+ telemedicine consultations monthly',
      'Achieved HIPAA and GDPR compliance'
    ]
  },
  {
    id: 'fitness-tracker',
    title: 'Fitness Tracker App',
    description: 'Mobile application for tracking workouts, nutrition, and health metrics with personalized recommendations.',
    image: 'https://via.placeholder.com/800x600/2e7d32/ffffff?text=Fitness+Tracker',
    client: 'FitLife',
    year: '2023',
    category: 'mobile',
    tags: ['Flutter', 'Firebase', 'Google Fit API'],
    featured: false,
    gallery: [
      'https://via.placeholder.com/1200x800/2e7d32/ffffff?text=Workout+Tracking',
      'https://via.placeholder.com/1200x800/388e3c/ffffff?text=Nutrition+Log',
      'https://via.placeholder.com/1200x800/43a047/ffffff?text=Progress+Dashboard'
    ]
  },
  {
    id: 'restaurant-management',
    title: 'Restaurant Management System',
    description: 'End-to-end solution for restaurant operations including order management, inventory, and analytics.',
    image: 'https://via.placeholder.com/800x600/ef6c00/ffffff?text=Restaurant+System',
    client: 'Gourmet Delights',
    year: '2023',
    category: 'web',
    tags: ['Vue.js', 'Laravel', 'MySQL', 'Docker'],
    featured: true,
    gallery: [
      'https://via.placeholder.com/1200x800/ef6c00/ffffff?text=Order+Management',
      'https://via.placeholder.com/1200x800/f57c00/ffffff?text=Inventory+Dashboard',
      'https://via.placeholder.com/1200x800/fb8c00/ffffff?text=Analytics+Reports'
    ]
  },
  {
    id: 'design-system',
    title: 'UI/UX Design System',
    description: 'Comprehensive design system with reusable components, patterns, and guidelines for consistent UI/UX.',
    image: 'https://via.placeholder.com/800x600/6a1b9a/ffffff?text=Design+System',
    client: 'TechCorp',
    year: '2023',
    category: 'design',
    tags: ['Figma', 'Storybook', 'React'],
    featured: false,
    gallery: [
      'https://via.placeholder.com/1200x800/6a1b9a/ffffff?text=Design+Tokens',
      'https://via.placeholder.com/1200x800/7b1fa2/ffffff?text=Component+Library',
      'https://via.placeholder.com/1200x800/8e24aa/ffffff?text=Documentation'
    ]
  },
  {
    id: 'api-gateway',
    title: 'API Gateway',
    description: 'High-performance API gateway for managing, securing, and monitoring microservices architecture.',
    image: 'https://via.placeholder.com/800x600/5d4037/ffffff?text=API+Gateway',
    client: 'FinTech Solutions',
    year: '2023',
    category: 'api',
    tags: ['Node.js', 'Express', 'Kong', 'Redis'],
    featured: false,
    gallery: [
      'https://via.placeholder.com/1200x800/5d4037/ffffff?text=API+Dashboard',
      'https://via.placeholder.com/1200x800/6d4c41/ffffff?text=Analytics',
      'https://via.placeholder.com/1200x800/8d6e63/ffffff?text=Documentation'
    ]
  },
  {
    id: 'elearning-platform',
    title: 'E-learning Platform',
    description: 'Interactive online learning platform with video courses, quizzes, and progress tracking.',
    image: 'https://via.placeholder.com/800x600/0277bd/ffffff?text=E-learning',
    client: 'EduTech Inc.',
    year: '2023',
    category: 'web',
    tags: ['React', 'Django', 'PostgreSQL', 'AWS S3'],
    featured: false,
    gallery: [
      'https://via.placeholder.com/1200x800/0277bd/ffffff?text=Course+Catalogue',
      'https://via.placeholder.com/1200x800/0288d1/ffffff?text=Video+Player',
      'https://via.placeholder.com/1200x800/039be5/ffffff?text=Progress+Tracking'
    ]
  },
  {
    id: 'social-dashboard',
    title: 'Social Media Dashboard',
    description: 'Analytics dashboard for tracking social media metrics and engagement across multiple platforms.',
    image: 'https://via.placeholder.com/800x600/7b1fa2/ffffff?text=Social+Dashboard',
    client: 'SocialPulse',
    year: '2023',
    category: 'web',
    tags: ['React', 'D3.js', 'Node.js', 'MongoDB'],
    featured: false,
    gallery: [
      'https://via.placeholder.com/1200x800/7b1fa2/ffffff?text=Overview',
      'https://via.placeholder.com/1200x800/8e24aa/ffffff?text=Engagement+Analytics',
      'https://via.placeholder.com/1200x800/9c27b0/ffffff?text=Audience+Insights'
    ]
  }
];

export const getProjectById = (id) => {
  return projects.find(project => project.id === id);
};

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured);
};

export const getProjectsByCategory = (category) => {
  if (!category) return projects;
  return projects.filter(project => project.category === category);
};

export default projects;

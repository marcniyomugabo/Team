const services = [
  {
    id: 'web-development',
    title: 'Web Development',
    icon: '🌐',
    description: 'Custom websites and web applications built with modern technologies.',
    features: [
      'Responsive Design',
      'E-commerce Solutions',
      'Progressive Web Apps',
      'API Integrations'
    ],
    category: 'development'
  },
  {
    id: 'mobile-apps',
    title: 'Mobile App Development',
    icon: '📱',
    description: 'Cross-platform mobile applications for iOS and Android.',
    features: [
      'iOS & Android Apps',
      'React Native',
      'Flutter',
      'App Store Deployment'
    ],
    category: 'development'
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    icon: '🔒',
    description: 'Comprehensive security solutions for your digital assets.',
    features: [
      'Security Audits',
      'Penetration Testing',
      'Data Encryption',
      'Security Training'
    ],
    category: 'security'
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions',
    icon: '☁️',
    description: 'Scalable cloud infrastructure and services.',
    features: [
      'Cloud Migration',
      'Serverless Architecture',
      'AWS/Azure/GCP',
      'DevOps & CI/CD'
    ],
    category: 'infrastructure'
  },
  {
    id: 'ui-ux-design',
    title: 'UI/UX Design',
    icon: '🎨',
    description: 'Beautiful and intuitive user interfaces.',
    features: [
      'User Research',
      'Wireframing',
      'Prototyping',
      'Usability Testing'
    ],
    category: 'design'
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    icon: '📊',
    description: 'Turn your data into actionable insights.',
    features: [
      'Business Intelligence',
      'Data Visualization',
      'Predictive Analytics',
      'Machine Learning'
    ],
    category: 'analytics'
  }
];

export const getServiceById = (id) => {
  return services.find(service => service.id === id);
};

export const getServicesByCategory = (category) => {
  if (!category) return services;
  return services.filter(service => service.category === category);
};

export default services;

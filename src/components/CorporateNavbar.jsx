import React, { useState, useEffect, useRef } from 'react';
import { Link as RouterLink, useLocation } from 'react-router-dom';

const CorporateNavbar = ({ darkMode, toggleDarkMode }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState(null);
  const location = useLocation();
  const timeoutRef = useRef(null);

  const navigationStructure = {
    'About': {
      path: '/about',
      icon: 'bi-building',
      children: {
        'About Company': {
          path: '/about/about-company',
          description: 'Our company story and background',
          badge: 'Since 2020',
          icon: 'bi-building',
          technologies: ['Company History', 'Corporate Values', 'Vision Statement', 'Company Culture']
        },
        'Mission': {
          path: '/about/mission',
          description: 'Our mission and vision',
          icon: 'bi-bullseye',
          technologies: ['Mission Statement', 'Vision', 'Core Values', 'Strategic Goals']
        },
        'Leadership': {
          path: '/about/leadership',
          description: 'Meet our executive team',
          badge: '6 Experts',
          icon: 'bi-people',
          technologies: ['CEO', 'CTO', 'CFO', 'Executive Team', 'Leadership Philosophy']
        },
        'Our Team': {
          path: '/about/team',
          description: 'Meet our talented professionals',
          badge: '20+ Members',
          icon: 'bi-people-fill',
          technologies: ['Development Team', 'Design Team', 'Support Team', 'Engineering Staff']
        },
        'Portfolio': {
          path: '/about/portfolio',
          description: 'Our work and achievements',
          badge: '48+ Projects',
          icon: 'bi-briefcase',
          technologies: ['Case Studies', 'Success Stories', 'Project Gallery', 'Client Work']
        },
        'Client Reviews': {
          path: '/about/client-reviews',
          description: 'What our clients say',
          badge: '98% Satisfaction',
          icon: 'bi-star',
          technologies: ['Testimonials', 'Client Feedback', 'Success Stories', 'Reviews']
        },
        'Locations': {
          path: '/about/locations',
          description: 'Find our offices worldwide',
          badge: '3 Offices',
          icon: 'bi-geo-alt',
          technologies: ['Office Locations', 'Global Presence', 'Contact Centers', 'Regional Offices']
        },
        'Where to Start': {
          path: '/about/where-to-start',
          description: 'Begin your journey with us',
          icon: 'bi-play-circle',
          technologies: ['Getting Started', 'Onboarding Process', 'Initial Consultation', 'Project Kickoff']
        },
        'Pricing Models': {
          path: '/about/pricing-models',
          description: 'Flexible pricing options',
          icon: 'bi-currency-dollar',
          technologies: ['Fixed Price', 'Time & Materials', 'Dedicated Teams', 'Retainer Models']
        },
        'Project Management Office (PMO)': {
          path: '/about/pmo',
          description: 'Professional project management',
          badge: 'Process',
          icon: 'bi-kanban',
          technologies: ['PMO Services', 'Project Governance', 'Resource Management', 'Quality Assurance']
        },
        'Architecture and Solutions CoE': {
          path: '/about/architecture-coe',
          description: 'Center of Excellence for architecture',
          icon: 'bi-diagram-2',
          technologies: ['Architecture Standards', 'Solutions Design', 'Technical Excellence', 'Best Practices']
        },
        'Approach to Software Development': {
          path: '/about/software-development-approach',
          description: 'Our development methodology',
          icon: 'bi-code-slash',
          technologies: ['Agile Development', 'DevOps Practices', 'Quality Assurance', 'Continuous Delivery']
        },
        'Approach to Security Management': {
          path: '/about/security-approach',
          description: 'Our security framework',
          icon: 'bi-shield-lock',
          technologies: ['Security First', 'Compliance', 'Risk Management', 'Security Audits']
        },
        'Technology Partnership': {
          path: '/about/technology-partnership',
          description: 'Our technology partnerships',
          icon: 'bi-handshake',
          technologies: ['Partner Ecosystem', 'Technology Alliances', 'Vendor Partnerships', 'Integration Partners']
        },
        'Sustainability Policy': {
          path: '/about/sustainability',
          description: 'Our commitment to sustainability',
          icon: 'bi-tree',
          technologies: ['Green IT', 'Environmental Policy', 'Social Responsibility', 'Sustainable Practices']
        },
        'FAQ': {
          path: '/about/faq',
          description: 'Frequently asked questions',
          icon: 'bi-question-circle',
          technologies: ['Common Questions', 'Support FAQ', 'Process FAQ', 'Technical FAQ']
        },
        'Recognition': {
          path: '/about/recognition',
          description: 'Awards and certifications',
          badge: '12 Awards',
          icon: 'bi-award',
          technologies: ['Industry Awards', 'Certifications', 'Accreditations', 'Achievements']
        },
        'News': {
          path: '/about/news',
          description: 'Latest company news and updates',
          badge: 'New',
          highlight: true,
          icon: 'bi-newspaper',
          technologies: ['Press Releases', 'Company News', 'Announcements', 'Media Coverage']
        },
        'For Journalists': {
          path: '/about/for-journalists',
          description: 'Media resources and contacts',
          icon: 'bi-megaphone',
          technologies: ['Press Kit', 'Media Contacts', 'Brand Assets', 'Interview Requests']
        },
        'Our Experts': {
          path: '/about/our-experts',
          description: 'Meet our thought leaders',
          badge: 'Insights',
          icon: 'bi-person-badge',
          technologies: ['Expert Profiles', 'Speaking Engagements', 'Publications', 'Industry Insights']
        }
      }
    },
    'Services': {
      path: '/services',
      // icon: 'bi-gear',
      children: {
        'Software Development': {
          path: '/services/software-development',
          // description: 'End-to-end software solutions',
          // badge: 'Core',
          // icon: 'bi-layers',
          // technologies: ['Full-Stack Development', 'Custom Software', 'Enterprise Solutions', 'SaaS Development']
        },
        'MVP Development': {
          path: '/services/mvp-development',
          // description: 'Rapid prototype and MVP building',
          // icon: 'bi-rocket-takeoff',
          // technologies: ['Lean Development', 'Rapid Prototyping', 'Product Validation', 'Startup MVP']
        },
        'Web Development': {
          path: '/services/web-development',
          // description: 'Modern web applications',
          // icon: 'bi-globe',
          // technologies: ['React', 'Vue.js', 'Angular', 'Next.js', 'TypeScript', 'Progressive Web Apps']
        },
        'Mobile Development': {
          path: '/services/mobile-development',
          // description: 'iOS and Android applications',
          // icon: 'bi-phone',
          // technologies: ['React Native', 'Flutter', 'Swift', 'Kotlin', 'Ionic', 'Native Apps']
        },
        'Desktop Development': {
          path: '/services/desktop-development',
          // description: 'Cross-platform desktop applications',
          // icon: 'bi-laptop',
          // technologies: ['Electron', 'Qt', '.NET', 'JavaFX', 'WPF', 'Cross-Platform']
        },
        'API Development': {
          path: '/services/api-development',
          // description: 'RESTful and API solutions',
          // icon: 'bi-plug',
          // technologies: ['REST', 'GraphQL', 'gRPC', 'WebSocket', 'OpenAPI', 'API Gateway']
        },
        'Database Development': {
          path: '/services/database-development',
          // description: 'Database design and optimization',
          // icon: 'bi-database',
          // technologies: ['SQL', 'NoSQL', 'Database Design', 'Performance Tuning', 'Data Migration']
        },
        'Software Modernization': {
          path: '/services/software-modernization',
          // description: 'Legacy system modernization',
          // icon: 'bi-arrow-clockwise',
          // technologies: ['Legacy Migration', 'Code Refactoring', 'System Upgrade', 'Cloud Migration']
        },
        'IT Staff Augmentation': {
          path: '/services/staff-augmentation',
          // description: 'Dedicated development teams',
          // icon: 'bi-people',
          // technologies: ['Dedicated Teams', 'Staff Augmentation', 'Nearshore', 'Onshore Teams']
        },
        'IT Consulting': {
          path: '/services/it-consulting',
          // description: 'Comprehensive IT strategy',
          // badge: 'Expert',
          // icon: 'bi-briefcase',
          // technologies: ['IT Strategy', 'Technology Roadmap', 'Digital Strategy', 'IT Assessment']
        },
        'Digital Transformation': {
          path: '/services/digital-transformation',
          // description: 'Business digitalization solutions',
          // icon: 'bi-arrow-repeat',
          // technologies: ['Digital Strategy', 'Process Automation', 'Cloud Migration', 'DevOps Transformation']
        },
        'Software Consulting': {
          path: '/services/software-consulting',
          // description: 'Software architecture and design',
          // icon: 'bi-diagram-3',
          // technologies: ['Architecture Review', 'Technology Selection', 'Code Review', 'Performance Optimization']
        },
        'IT Project Management': {
          path: '/services/project-management',
          // description: 'Professional project delivery',
          // icon: 'bi-kanban',
          // technologies: ['Agile PM', 'Scrum', 'Kanban', 'Waterfall', 'PMO Services']
        },
        'Agile Consulting': {
          path: '/services/agile-consulting',
          // description: 'Agile transformation services',
          // icon: 'bi-lightning',
          // technologies: ['Scrum Framework', 'Agile Coaching', 'Team Training', 'Process Improvement']
        },
        'DevOps Consulting': {
          path: '/services/devops-consulting',
          // description: 'DevOps implementation and optimization',
          // icon: 'bi-gear-wide-connected',
          // technologies: ['CI/CD', 'DevOps Culture', 'Infrastructure Automation', 'Monitoring']
        },
        'Microsoft Consulting': {
          path: '/services/microsoft-consulting',
          // description: 'Microsoft ecosystem solutions',
          // icon: 'bi-microsoft',
          // technologies: ['Microsoft 365', 'Azure', 'Dynamics 365', 'Power Platform', 'SharePoint']
        },
        'ServiceNow Consulting': {
          path: '/services/servicenow-consulting',
          // description: 'ServiceNow platform implementation',
          // icon: 'bi-diagram-2',
          // technologies: ['ServiceNow ITSM', 'ServiceNow ITOM', 'ServiceNow CSM', 'ServiceNow HR']
        },
        'Data Analytics': {
          path: '/services/data-analytics',
          // description: 'Business data analytics',
          // badge: 'Data',
          // icon: 'bi-graph-up-arrow',
          // technologies: ['Data Analysis', 'Statistical Analysis', 'Predictive Analytics', 'Data Visualization']
        },
        'Data Warehousing': {
          path: '/services/data-warehousing',
          // description: 'Enterprise data storage solutions',
          // icon: 'bi-building',
          // technologies: ['Data Warehouse', 'ETL Processes', 'Data Modeling', 'Data Governance']
        },
        'Big Data': {
          path: '/services/big-data',
          // description: 'Large-scale data processing',
          // icon: 'bi-database-gear',
          // technologies: ['Hadoop', 'Spark', 'Kafka', 'BigQuery', 'Snowflake', 'Databricks']
        },
        'Business Intelligence': {
          path: '/services/business-intelligence',
          // description: 'BI solutions and dashboards',
          // icon: 'bi-bar-chart',
          // technologies: ['Power BI', 'Tableau', 'Looker', 'Grafana', 'D3.js', 'Reporting']
        },
        'Data Science': {
          path: '/services/data-science',
          // description: 'Advanced data science solutions',
          // icon: 'bi-cpu',
          // technologies: ['Python', 'R', 'Machine Learning', 'Statistical Modeling', 'Data Mining']
        },
        'Machine Learning': {
          path: '/services/machine-learning',
          // description: 'ML model development and deployment',
          // icon: 'bi-robot',
          // technologies: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'ML Ops', 'Model Deployment']
        },
        'Artificial Intelligence': {
          path: '/services/artificial-intelligence',
          // description: 'AI solutions and automation',
          // icon: 'bi-stars',
          // technologies: ['Deep Learning', 'NLP', 'Computer Vision', 'AI Strategy', 'Automation']
        },
        'IT Outsourcing': {
          path: '/services/it-outsourcing',
          // description: 'Complete IT outsourcing solutions',
          // badge: 'Support',
          // icon: 'bi-box-arrow-right',
          // technologies: ['Managed IT', 'Offshore Development', 'Nearshore Teams', 'Dedicated Resources']
        },
        'Managed IT Services': {
          path: '/services/managed-it-services',
          // description: 'Comprehensive managed IT',
          // icon: 'bi-shield-check',
          // technologies: ['24/7 Support', 'SLA Management', 'Proactive Monitoring', 'IT Management']
        },
        'Infrastructure Services': {
          path: '/services/infrastructure-services',
          // description: 'IT infrastructure management',
          // icon: 'bi-server',
          // technologies: ['Server Management', 'Network Management', 'Cloud Infrastructure', 'Hybrid Cloud']
        },
        'IT Support': {
          path: '/services/it-support',
          // description: 'Technical support services',
          // icon: 'bi-headset',
          // technologies: ['Help Desk', 'Remote Support', 'On-site Support', 'Technical Assistance']
        },
        'IT Help Desk': {
          path: '/services/help-desk',
          // description: 'Professional help desk services',
          // icon: 'bi-telephone-inbound',
          // technologies: ['Ticket Management', 'User Support', 'Troubleshooting', 'Service Desk']
        },
        'Application Services': {
          path: '/services/application-services',
          // description: 'Application management and support',
          // icon: 'bi-window-stack',
          // technologies: ['App Management', 'Application Support', 'Legacy Apps', 'App Modernization']
        },
        'Application Maintenance': {
          path: '/services/application-maintenance',
          // description: 'Ongoing application maintenance',
          // icon: 'bi-tools',
          // technologies: ['Bug Fixes', 'Updates', 'Performance Tuning', 'Enhancement']
        },
        'Testing and QA': {
          path: '/services/testing-qa',
          // description: 'Quality assurance and testing',
          // icon: 'bi-bug',
          // technologies: ['Manual Testing', 'Automation Testing', 'Performance Testing', 'Security Testing']
        },
        'Cybersecurity': {
          path: '/services/cybersecurity',
          // description: 'Complete cybersecurity protection',
          // badge: 'Security',
          // icon: 'bi-shield',
          // technologies: ['Security Architecture', 'Threat Detection', 'Security Monitoring', 'Incident Response']
        },
        'Compliance Services': {
          path: '/services/compliance',
          // description: 'Regulatory compliance management',
          // icon: 'bi-clipboard-check',
          // technologies: ['GDPR', 'HIPAA', 'SOC 2', 'ISO 27001', 'PCI DSS', 'Compliance Auditing']
        },
        'Security Testing': {
          path: '/services/security-testing',
          // description: 'Comprehensive security testing',
          // icon: 'bi-bug-fill',
          // technologies: ['Vulnerability Assessment', 'Security Audits', 'Code Review', 'Penetration Testing']
        },
        'Penetration Testing': {
          path: '/services/penetration-testing',
          // description: 'Ethical hacking and security testing',
          // icon: 'bi-key',
          // technologies: ['Pen Testing', 'Social Engineering', 'Network Security', 'Web Security']
        },
        'SIEM Services': {
          path: '/services/siem',
          // description: 'Security Information and Event Management',
          // icon: 'bi-eye',
          // technologies: ['SIEM Implementation', 'Log Management', 'Security Analytics', 'Threat Intelligence']
        }
      }
    },
    'Technology': {
      path: '/technology',
      // icon: 'bi-cpu',
      // badge: 'Tech Stack',
      children: {
        'Frontend Technologies': {
          path: '/technology/frontend',
          // description: 'Modern web development frameworks',
          // badge: 'UI/UX',
          // icon: 'bi-palette',
          children: {
            'JavaScript Frameworks': {
              path: '/technology/javascript-frameworks',
              // description: 'Modern JavaScript ecosystem',
              // technologies: ['React', 'Vue.js', 'Angular', 'Svelte', 'Solid.js'],
              // icon: 'bi-filetype-js'
            },
            'CSS & Styling': {
              path: '/technology/css-styling',
              // description: 'Modern CSS solutions',
              // technologies: ['Tailwind CSS', 'Bootstrap', 'Material-UI', 'Chakra UI', 'Styled Components'],
              // icon: 'bi-palette2'
            },
            'Build Tools': {
              path: '/technology/build-tools',
              // description: 'Development tooling',
              // technologies: ['Vite', 'Webpack', 'Rollup', 'Parcel', 'ESBuild'],
              // icon: 'bi-tools'
            },
            'Testing Frameworks': {
              path: '/technology/testing',
              // description: 'Quality assurance tools',
              // technologies: ['Jest', 'Cypress', 'Playwright', 'Testing Library', 'Storybook'],
              // icon: 'bi-bug'
            }
          }
        },
        'Backend Technologies': {
          path: '/technology/backend',
          // description: 'Server-side development platforms',
          // badge: 'Server',
          // icon: 'bi-server',
          children: {
            'Programming Languages': {
              path: '/technology/languages',
              // description: 'Server-side programming',
              // technologies: ['Node.js', 'Python', 'Java', 'C#', 'Go', 'Rust'],
              // icon: 'bi-code-slash'
            },
            'Web Frameworks': {
              path: '/technology/web-frameworks',
              // description: 'Backend development frameworks',
              // technologies: ['Express.js', 'Django', 'Flask', 'Spring Boot', 'ASP.NET', 'FastAPI'],
              // icon: 'bi-layers'
            },
            'API Technologies': {
              path: '/technology/api',
              // description: 'API development and management',
              // technologies: ['REST', 'GraphQL', 'gRPC', 'WebSocket', 'OpenAPI', 'Postman'],
              // icon: 'bi-plug'
            },
            'Database Systems': {
              path: '/technology/databases',
              // description: 'Data storage solutions',
              // technologies: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Elasticsearch', 'Cassandra'],
              // icon: 'bi-database'
            }
          }
        },
        'Cloud & DevOps': {
          path: '/technology/cloud-devops',
          // description: 'Cloud infrastructure and operations',
          // badge: 'Cloud',
          // icon: 'bi-cloud',
          children: {
            'Cloud Platforms': {
              path: '/technology/cloud-platforms',
              // description: 'Major cloud service providers',
              // technologies: ['AWS', 'Azure', 'Google Cloud', 'Oracle Cloud', 'IBM Cloud', 'DigitalOcean'],
              // icon: 'bi-cloud-arrow-up'
            },
            'Containerization': {
              path: '/technology/containers',
              // description: 'Container orchestration',
              // technologies: ['Docker', 'Kubernetes', 'Docker Compose', 'Helm', 'OpenShift'],
              // icon: 'bi-box-seam'
            },
            'CI/CD Pipeline': {
              path: '/technology/cicd',
              // description: 'Continuous integration and deployment',
              // technologies: ['GitHub Actions', 'GitLab CI', 'Jenkins', 'Azure DevOps', 'CircleCI'],
              // icon: 'bi-arrow-repeat'
            },
            'Infrastructure as Code': {
              path: '/technology/infrastructure-code',
              // description: 'Automated infrastructure management',
              // technologies: ['Terraform', 'Ansible', 'Pulumi', 'CloudFormation', 'Bicep'],
              // icon: 'bi-diagram-3'
            }
          }
        },
        'AI & Machine Learning': {
          path: '/technology/ai-ml',
          // description: 'Artificial intelligence technologies',
          // badge: 'AI/ML',
          // icon: 'bi-robot',
          children: {
            'Machine Learning Frameworks': {
              path: '/technology/ml-frameworks',
              // description: 'ML development platforms',
              // technologies: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'XGBoost', 'LightGBM'],
              // icon: 'bi-cpu'
            },
            'Deep Learning': {
              path: '/technology/deep-learning',
              // description: 'Neural network technologies',
              // technologies: ['CNN', 'RNN', 'Transformers', 'GANs', 'Autoencoders', 'BERT'],
              // icon: 'bi-brain'
            },
            'Natural Language Processing': {
              path: '/technology/nlp',
              // description: 'Language understanding and generation',
              // technologies: ['spaCy', 'NLTK', 'Hugging Face', 'GPT', 'BERT', 'T5'],
              // icon: 'bi-chat-text'
            },
            'Computer Vision': {
              path: '/technology/computer-vision',
              // description: 'Image and video processing',
              // technologies: ['OpenCV', 'YOLO', 'ResNet', 'Mask R-CNN', 'ImageNet', 'DALL-E'],
              // icon: 'bi-eye'
            }
          }
        },
        'Mobile Development': {
          path: '/technology/mobile',
          // description: 'Mobile app development technologies',
          // badge: 'Mobile',
          // icon: 'bi-phone',
          children: {
            'Cross-Platform': {
              path: '/technology/cross-platform',
              // description: 'Multi-platform mobile development',
              // technologies: ['React Native', 'Flutter', 'Ionic', 'Xamarin', 'Unity', 'Cordova'],
              // icon: 'bi-phone-landscape'
            },
            'Native iOS': {
              path: '/technology/ios',
              // description: 'Apple ecosystem development',
              // technologies: ['Swift', 'Objective-C', 'SwiftUI', 'Combine', 'Core Data', 'ARKit'],
              // icon: 'bi-apple'
            },
            'Native Android': {
              path: '/technology/android',
              // description: 'Android platform development',
              // technologies: ['Kotlin', 'Java', 'Jetpack Compose', 'Coroutines', 'Room', 'Firebase'],
              // icon: 'bi-android2'
            },
            'Mobile Backend': {
              path: '/technology/mobile-backend',
              // description: 'Backend services for mobile apps',
              // technologies: ['Firebase', 'AWS Amplify', 'Supabase', 'Parse', 'Backendless', 'Kinvey'],
              // icon: 'bi-cloud-arrow-down'
            }
          }
        },
        'Emerging Technologies': {
          path: '/technology/emerging',
          // description: 'Cutting-edge technology trends',
          // badge: 'New',
          // highlight: true,
          // icon: 'bi-stars',
          children: {
            'Blockchain & Web3': {
              path: '/technology/blockchain',
              // description: 'Distributed ledger technologies',
              // technologies: ['Ethereum', 'Solidity', 'Web3.js', 'Smart Contracts', 'DeFi', 'NFTs'],
              // icon: 'bi-link-45deg'
            },
            'Quantum Computing': {
              path: '/technology/quantum',
              // description: 'Quantum computing technologies',
              // technologies: ['Qiskit', 'Cirq', 'Quantum Algorithms', 'Quantum Hardware', 'Quantum ML'],
              // icon: 'bi-stars'
            },
            'Edge Computing': {
              path: '/technology/edge',
              // description: 'Distributed computing at the edge',
              // technologies: ['Edge AI', 'Fog Computing', 'IoT Edge', '5G Networks', 'Edge Servers'],
              // icon: 'bi-diagram-2'
            },
            'Extended Reality': {
              path: '/technology/xr',
              // description: 'VR, AR, and MR technologies',
              // technologies: ['Unity', 'Unreal Engine', 'ARKit', 'ARCore', 'WebXR', 'Oculus SDK'],
              // icon: 'bi-headset-vr'
            }
          }
        }
      }
    },
    'Solutions': {
      path: '/solutions',
      icon: 'bi-lightbulb',
      children: {
        'By Industry': {
          path: '/solutions/industries',
          description: 'Industry-specific solutions',
          badge: 'Industries',
          children: {
            'Finance': {
              path: '/solutions/finance',
              // description: 'Financial services solutions',
              // technologies: ['Banking Software', 'Payment Processing', 'Risk Management', 'Trading Platforms'],
              // icon: 'bi-currency-dollar'
            },
            'Retail': {
              path: '/solutions/retail',
              // description: 'Retail and e-commerce solutions',
              // technologies: ['E-commerce Platforms', 'POS Systems', 'Inventory Management', 'Customer Analytics'],
              // icon: 'bi-shop'
            },
            'Manufacturing': {
              path: '/solutions/manufacturing',
              // description: 'Manufacturing and industrial solutions',
              // technologies: ['IoT Integration', 'Supply Chain', 'Quality Control', 'Predictive Maintenance'],
              // icon: 'bi-gear'
            },
            'Education': {
              path: '/solutions/education',
              // description: 'Educational technology solutions',
              // technologies: ['Learning Management', 'Student Information Systems', 'Online Assessment', 'Virtual Classrooms'],
              // icon: 'bi-mortarboard'
            },
            'Government': {
              path: '/solutions/government',
              // description: 'Public sector solutions',
              // technologies: ['Digital Services', 'Citizen Portals', 'Data Integration', 'Security'],
              // icon: 'bi-building'
            }
          }
        },
        'By Technology': {
          path: '/solutions/technologies',
          // description: 'Technology-focused solutions',
          // badge: 'Tech Stack',
          children: {
            'Cloud Solutions': {
              path: '/solutions/cloud',
              // description: 'AWS, Azure, Google Cloud',
              // technologies: ['AWS', 'Azure', 'Google Cloud', 'Oracle Cloud', 'IBM Cloud'],
              // icon: 'bi-cloud'
            },
            'AI & Machine Learning': {
              path: '/solutions/ai-ml',
              // description: 'Intelligent automation',
              // technologies: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Reinforcement Learning'],
              // icon: 'bi-robot'
            },
            'Blockchain': {
              path: '/solutions/blockchain',
              // description: 'Distributed ledger technology',
              // technologies: ['Smart Contracts', 'DeFi', 'NFTs', 'Supply Chain', 'Digital Identity'],
              // icon: 'bi-link-45deg'
            },
            'IoT Solutions': {
              path: '/solutions/iot',
              // description: 'Internet of Things',
              // technologies: ['IoT Platforms', 'Edge Computing', 'Sensor Networks', 'Smart Devices', '5G'],
              // icon: 'bi-cpu'
            },
            'Quantum Computing': {
              path: '/solutions/quantum',
              // description: 'Next-generation computing',
              // technologies: ['Quantum Algorithms', 'Quantum Hardware', 'Quantum Security', 'Quantum ML'],
              // icon: 'bi-stars'
            }
          }
        }
      }
    },
    'Portfolio': {
      path: '/portfolio',
      icon: 'bi-briefcase',
      children: {
        'Case Studies': {
          path: '/portfolio/case-studies',
          // description: 'Success stories and results',
          // badge: '15+ Cases'
        },
        'Client Work': {
          path: '/portfolio/client-work',
          // description: 'Featured projects',
          // badge: '48+ Projects',
          // highlight: true
        },
        'Testimonials': {
          path: '/portfolio/testimonials',
          // description: 'What clients say',
          // badge: '98% Satisfaction'
        },
        'Partteners': {
          // path: '/portfolio/awards',
          // description: 'Industry recognition',
          // badge: '12 Awards'
        },
        'Process': {
          path: '/portfolio/process',
          // description: 'How we work',
          // badge: 'Agile'
        }
      }
    },
    'Resources': {
      path: '/resources',
      // icon: 'bi-book',
      children: {
        'Blog': {
          path: '/blog',
          // description: 'Latest insights and trends',
          // badge: 'New',
          // highlight: true
        },
        'White Papers': {
          path: '/resources/whitepapers',
          // description: 'In-depth technical papers',
          // badge: '10+ Papers'
        },
        'Documentation': {
          path: '/resources/documentation',
          // description: 'Technical documentation',
          // badge: 'API Docs'
        },
        'FAQ': {
          path: '/resources/faq',
          // description: 'Frequently asked questions',
          // badge: 'Support'
        },
        'Downloads': {
          path: '/resources/downloads',
          // description: 'Resources and tools',
          // badge: 'Free'
        },
        'Webinars': {
          path: '/resources/webinars',
          // description: 'Live and recorded sessions',
          // badge: 'Live'
        },
        'Community': {
          path: '/resources/community',
          // description: 'Join our community',
          // badge: 'Forum'
        }
      }
    },
    'Contact': {
      path: '/contact',
      // icon: 'bi-telephone',
      children: {
        'Get in Touch': {
          path: '/contact',
          // description: 'Contact our team',
          // badge: '24/7'
        },
        'Request Quote': {
          path: '/contact/quote',
          // description: 'Get a project quote',
          // badge: 'Free',
          // highlight: true
        },
        'Support Center': {
          path: '/contact/support',
          // description: 'Technical support',
          // badge: 'Help'
        },
        'Partner With Us': {
          path: '/contact/partners',
          // description: 'Partnership opportunities',
          // badge: 'Partner'
        },
        'Office Locations': {
          path: '/contact/locations',
          // description: 'Visit our offices',
          // badge: '3 Cities'
        }
      }
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDropdownClick = (menu) => {
    // Instead of showing desktop dropdown, open mobile menu
    setIsMenuOpen(true);
    setMobileSubmenu(menu);
  };

  const handleDropdownOutsideClick = () => {
    // No longer needed since we removed desktop dropdowns
  };

  const handleDropdownMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleMobileSubmenuToggle = (menu) => {
    setMobileSubmenu(mobileSubmenu === menu ? null : menu);
  };

  const isActivePath = (path) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  const handleNavigation = (path) => {
    // For now, use hash-based navigation to match existing app structure
    if (typeof window !== 'undefined') {
      window.location.hash = path.replace('/', '');
    }
  };

  const renderMenuItem = (text, path, icon, hasChildren, isActive, onClick) => (
    <div
      className={`corporate-nav__link ${isActive ? 'corporate-nav__link--active' : ''}`}
      onClick={() => {
        if (hasChildren) {
          onClick();
        } else {
          handleNavigation(path);
        }
      }}
      style={{ cursor: 'pointer' }}
    >
      <span>{text}</span>
      {hasChildren && <i className="bi bi-chevron-down corporate-nav__link__arrow"></i>}
    </div>
  );

  const renderDesktopNav = () => (
    <nav className={`corporate-nav ${scrolled ? 'corporate-nav--scrolled' : ''}`}>
      <div className="corporate-nav__container">
        <RouterLink to="/" className="corporate-nav__logo">
          <img src="/image/logo.png" alt="Developer Alliance" />
        </RouterLink>

        <ul className="corporate-nav__menu">
          {Object.entries(navigationStructure).map(([key, item]) => (
            <li
              key={key}
              className="corporate-nav__item"
            >
              {renderMenuItem(
                key,
                item.path,
                item.icon,
                item.children,
                isActivePath(item.path),
                () => handleDropdownClick(key)
              )}

            </li>
          ))}
        </ul>

        <div className="corporate-nav__actions">
          <button
            className="dark-mode-toggle"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button
            className="dropdown-menu-toggle"
            onClick={handleDropdownMenuToggle}
            aria-label="Toggle menu"
          >
            <i className="bi bi-list"></i>
          </button>
        </div>
      </div>
    </nav>
  );

  const renderMobileNav = () => (
    <div className={`mobile-nav ${isMenuOpen ? 'mobile-nav--open' : ''}`}>
      <div className="mobile-nav__header">
        <RouterLink to="/" className="mobile-nav__logo">
          <img src="/image/logo.png" alt="Developer Alliance" />
        </RouterLink>
        <div className="mobile-nav__header-actions">
          <button
            className="dark-mode-toggle"
            onClick={toggleDarkMode}
            aria-label="Toggle dark mode"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button
            className="mobile-nav__toggle"
            onClick={handleDropdownMenuToggle}
            aria-label="Toggle menu"
          >
            <i className={`bi ${isMenuOpen ? 'bi-x-lg' : 'bi-list'}`}></i>
          </button>
        </div>
      </div>

      <div className="mobile-nav__content">
        <ul className="mobile-nav__menu">
          {Object.entries(navigationStructure).map(([key, item]) => (
            <li key={key} className="mobile-nav__item">
              <div
                className={`mobile-nav__header ${isActivePath(item.path) ? 'mobile-nav__header--active' : ''}`}
                onClick={() => item.children ? handleMobileSubmenuToggle(key) : null}
              >
                {renderMenuItem(
                  key,
                  item.path,
                  item.icon,
                  item.children,
                  isActivePath(item.path)
                )}
              </div>

              {item.children && mobileSubmenu === key && (
                <div className="mobile-nav__submenu">
                  {Object.entries(item.children).map(([subKey, subItem]) => (
                    <div key={subKey} className="mobile-nav__submenu-section">
                      <RouterLink
                        to={subItem.path}
                        className="mobile-nav__submenu-item"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        <div className="mobile-nav__submenu-header">
                          <div className="mobile-nav__submenu-title-row">
                            <span className="mobile-nav__submenu-title">{subKey}</span>
                            {subItem.badge && (
                              <span className={`mobile-nav__badge ${subItem.highlight ? 'mobile-nav__badge--highlight' : ''}`}>
                                {subItem.badge}
                              </span>
                            )}
                          </div>
                        </div>
                        {subItem.children && (
                          <i className="bi bi-chevron-right mobile-nav__submenu-arrow"></i>
                        )}
                      </RouterLink>

                      {subItem.children && (
                        <div className="mobile-nav__nested-submenu">
                          {Object.entries(subItem.children).map(([subSubKey, subSubItem]) => (
                            <RouterLink
                              key={subSubKey}
                              to={subSubItem.path}
                              className="mobile-nav__nested-submenu-item"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              <div className="mobile-nav__nested-submenu-header">
                                <div className="mobile-nav__nested-submenu-title-row">
                                  <span className="mobile-nav__nested-submenu-title">
                                    {subSubKey}
                                  </span>
                                </div>
                              </div>
                              {subSubItem.technologies && (
                                <div className="mobile-nav__technologies">
                                  {subSubItem.technologies.map((tech, index) => (
                                    <span key={index} className="mobile-nav__tech-tag">
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </RouterLink>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>

        <div className="mobile-nav__footer">
        </div>
      </div>
    </div>
  );

  return (
    <>
      {renderDesktopNav()}
      {renderMobileNav()}
    </>
  );
};

export default CorporateNavbar;

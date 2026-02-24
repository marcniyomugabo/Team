const team = {
  leadership: [
    {
      id: 1,
      name: 'John Doe',
      position: 'CEO & Founder',
      bio: 'Visionary leader with 15+ years of experience in technology and business strategy.',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        github: 'https://github.com'
      },
      skills: ['Leadership', 'Strategy', 'Business Development'],
      joinDate: '2010-01-15'
    },
    {
      id: 2,
      name: 'Jane Smith',
      position: 'CTO',
      bio: 'Technology expert specializing in software architecture and innovation management.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com',
        github: 'https://github.com'
      },
      skills: ['Software Architecture', 'AI/ML', 'Cloud Computing'],
      joinDate: '2012-05-22'
    }
  ],
  development: [
    {
      id: 3,
      name: 'Alex Johnson',
      position: 'Senior Frontend Developer',
      bio: 'Passionate about creating beautiful and intuitive user interfaces.',
      image: 'https://randomuser.me/api/portraits/men/46.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com'
      },
      skills: ['React', 'TypeScript', 'UI/UX'],
      joinDate: '2018-03-10'
    },
    {
      id: 4,
      name: 'Sarah Williams',
      position: 'Backend Developer',
      bio: 'Expert in building scalable and secure backend systems.',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com'
      },
      skills: ['Node.js', 'Python', 'Docker', 'Kubernetes'],
      joinDate: '2019-07-15'
    },
    {
      id: 5,
      name: 'Michael Chen',
      position: 'Mobile Developer',
      bio: 'Specializing in cross-platform mobile app development.',
      image: 'https://randomuser.me/api/portraits/men/22.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com'
      },
      skills: ['React Native', 'Flutter', 'iOS', 'Android'],
      joinDate: '2020-01-20'
    }
  ],
  design: [
    {
      id: 6,
      name: 'Emily Rodriguez',
      position: 'UI/UX Designer',
      bio: 'Creating meaningful and engaging user experiences.',
      image: 'https://randomuser.me/api/portraits/women/33.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        dribbble: 'https://dribbble.com',
        behance: 'https://behance.net'
      },
      skills: ['UI Design', 'UX Research', 'Prototyping', 'Figma'],
      joinDate: '2019-11-05'
    },
    {
      id: 7,
      name: 'David Kim',
      position: 'Graphic Designer',
      bio: 'Bringing ideas to life through visual storytelling.',
      image: 'https://randomuser.me/api/portraits/men/51.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        dribbble: 'https://dribbble.com',
        instagram: 'https://instagram.com'
      },
      skills: ['Illustration', 'Branding', 'Motion Graphics'],
      joinDate: '2020-06-15'
    }
  ],
  qa: [
    {
      id: 8,
      name: 'Robert Taylor',
      position: 'QA Engineer',
      bio: 'Ensuring the highest quality standards for our products.',
      image: 'https://randomuser.me/api/portraits/men/65.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        github: 'https://github.com'
      },
      skills: ['Automated Testing', 'CI/CD', 'Performance Testing'],
      joinDate: '2021-02-10'
    }
  ],
  marketing: [
    {
      id: 9,
      name: 'Lisa Wong',
      position: 'Marketing Director',
      bio: 'Driving growth through data-driven marketing strategies.',
      image: 'https://randomuser.me/api/portraits/women/29.jpg',
      social: {
        linkedin: 'https://linkedin.com',
        twitter: 'https://twitter.com'
      },
      skills: ['Digital Marketing', 'SEO', 'Content Strategy'],
      joinDate: '2018-09-18'
    }
  ]
};

export const getTeamMemberById = (id) => {
  const allMembers = [
    ...team.leadership,
    ...team.development,
    ...team.design,
    ...team.qa,
    ...team.marketing
  ];
  return allMembers.find(member => member.id === parseInt(id));
};

export const getTeamByDepartment = (department) => {
  if (!department) return [];
  const departmentKey = department.toLowerCase();
  return team[departmentKey] || [];
};

export default team;

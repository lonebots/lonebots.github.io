import aboutpic from './components/Access/avatar_purple.png';

const header = {
  homepage: '/',
  title: 'Jishnu Suresh',
};

const about = {
  photo: aboutpic,

  fname: 'Jishnu',
  lname: 'Suresh',

  role: 'Software Engineer interested in robotics, systems, and things that move.',

  nickname: 'lonebots',

  description:
    "I spent the last three years building software at Buy Me a Coffee. Now I'm exploring robotics and the boundary between software and the physical world.",

  resume: 'https://drive.google.com/file/d/1PYr2yktnL-_eUOMtfksfIdVTT4xjB_8Z/view?usp=drive_link',

  social: {
    linkedin: 'https://www.linkedin.com/in/lonebots/',
    github: 'https://github.com/lonebots',
    instagram: 'https://instagram.com/lonebots',
    twitter: 'https://twitter.com/lonebots',
  },
};

const projects = [
  {
    slug: 'noteit',
    name: 'Noteit',
    descriptionSmall: 'A simple note-taking application',
    description: 'A simple note-taking application for creating, managing, and organizing notes.',
    stack: ['MongoDB', 'Express', 'React', 'Node'],
    sourceCode: 'https://github.com/lonebots/noteit',
    livePreview: 'https://noteit-taupe.vercel.app/',
  },

  {
    slug: 'water-meter-reader',
    name: 'IoT Water Meter Reader',
    descriptionSmall: 'An IoT system for automatically water meter reading and monitoring',
    description:
      'An IoT system for automatically reading analog water meters and monitoring water consumption.',
    stack: ['Raspberry Pi', 'Python', 'ML', 'React', 'MySQL', 'Node.js'],
    sourceCode: 'https://github.com/lonebots/water-meter-project',
    livePreview: 'https://watermeterapp.netlify.app/',
  },

  {
    slug: 'blood-bank',
    name: 'Blood Bank',
    descriptionSmall: 'A web application for managing blood-bank operations',
    description: 'A web application for managing blood-bank operations and donor information.',
    stack: ['Node', 'React', 'Express', 'MySQL'],
    sourceCode: 'https://github.com/lonebots/Blood-Bank',
    livePreview: 'https://lonebots.github.io/blood-bank-app/',
  },

  {
    slug: 'social-media-server',
    name: 'Social Media Server',
    descriptionSmall: 'A dummy social media application server',
    description:
      'A REST API built while exploring backend architecture, validation, and TypeScript.',
    stack: ['TypeScript', 'Node', 'Zod', 'Express', 'MongoDB'],
    sourceCode: 'https://github.com/lonebots/socialmedia-api-server',
  },

  {
    slug: 'image-classifier',
    name: 'Image Classifier',
    descriptionSmall: '',
    description:
      'A small TensorFlow classifier built to distinguish between images of ships and trucks.',
    stack: ['TensorFlow', 'Python', 'NumPy'],
    sourceCode: 'https://github.com/lonebots/binary_image_classifier',
  },
];

const skills = [
  'JavaScript',
  'TypeScript',
  'MySQL',
  'Redux',
  'Git',
  'MERN',
  'ROS',
  'TensorFlow',
  'PyTorch',
];

const contact = {
  email: 'jishnusurajila@gmail.com',
  blog: 'https://lonebots.hashnode.dev/',
  know_more: 'https://github.com/lonebots?tab=repositories',
};

const experiences = [
  {
    company: 'Buy Me a Coffee',
    url: 'https://buymeacoffee.com',
    role: 'Software Engineer',
    year_from: 2023,
    month_from: 'July',
    year_to: 'Present',
    month_to: '',
    description: 'Working on creator tooling.',
  },
];

export { header, about, projects, skills, contact, experiences };

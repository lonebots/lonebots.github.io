import aboutpic from './components/Access/logo.png';

const header = {
  homepage: '/',
  title: 'Jishnu Suresh',
};
  homepage: '/',
  title: 'Jishnu Suresh',
};

const about = {
  photo: aboutpic,


  fname: 'Jishnu',
  lname: 'Suresh',

  role: 'Software engineer interested in robots, systems, and things that move.',


  role: 'Software engineer interested in robots, systems, and things that move.',

  nickname: 'lonebots',


  description:
    "I spent the last three years building software at Buy Me a Coffee. Now I'm exploring robotics and the boundary between software and the physical world.",

  resume: 'https://drive.google.com/file/d/1PYr2yktnL-_eUOMtfksfIdVTT4xjB_8Z/view?usp=drive_link',

    "I spent the last three years building software at Buy Me a Coffee. Now I'm exploring robotics and the boundary between software and the physical world.",

  resume: 'https://drive.google.com/file/d/1PYr2yktnL-_eUOMtfksfIdVTT4xjB_8Z/view?usp=drive_link',

  social: {
    linkedin: 'https://www.linkedin.com/in/lonebots/',
    github: 'https://github.com/lonebots',
    instagram: 'https://instagram.com/lonebots',
    twitter: 'https://twitter.com/lonebots',
  },
};
};

const projects = [
  {
    slug: 'social-media-server',
    name: 'Social Media Server',
    description:
      'A REST API built while exploring backend architecture, validation, and TypeScript.',
    stack: ['TypeScript', 'Node', 'Zod', 'Express', 'MongoDB'],
    sourceCode: 'https://github.com/lonebots/socialmedia-api-server',
  },

  {
    slug: 'noteit',
  {
    slug: 'social-media-server',
    name: 'Social Media Server',
    description:
      'A REST API built while exploring backend architecture, validation, and TypeScript.',
    stack: ['TypeScript', 'Node', 'Zod', 'Express', 'MongoDB'],
    sourceCode: 'https://github.com/lonebots/socialmedia-api-server',
  },

  {
    slug: 'noteit',
    name: 'Noteit',
    description: 'A simple note-taking application for creating, managing, and organizing notes.',
    stack: ['MongoDB', 'Express', 'React', 'Node'],
    description: 'A simple note-taking application for creating, managing, and organizing notes.',
    stack: ['MongoDB', 'Express', 'React', 'Node'],
    sourceCode: 'https://github.com/lonebots/noteit',
    livePreview: 'https://noteit-taupe.vercel.app/',
  },


  {
    slug: 'water-meter-reader',
    name: 'IoT Water Meter Reader',
    slug: 'water-meter-reader',
    name: 'IoT Water Meter Reader',
    description:
      'An IoT system for automatically reading analog water meters and monitoring water consumption.',
    stack: ['Raspberry Pi', 'Python', 'ML', 'React', 'MySQL', 'Node.js'],
      'An IoT system for automatically reading analog water meters and monitoring water consumption.',
    stack: ['Raspberry Pi', 'Python', 'ML', 'React', 'MySQL', 'Node.js'],
    sourceCode: 'https://github.com/lonebots/water-meter-project',
    livePreview: 'https://watermeterapp.netlify.app/',
  },

  {
    slug: 'blood-bank',
    name: 'Blood Bank',
    description: 'A web application for managing blood-bank operations and donor information.',
    stack: ['Node', 'React', 'Express', 'MySQL'],
    sourceCode: 'https://github.com/lonebots/Blood-Bank',
    livePreview: 'https://lonebots.github.io/blood-bank-app/',
  },


  {
    slug: 'blood-bank',
    name: 'Blood Bank',
    description: 'A web application for managing blood-bank operations and donor information.',
    stack: ['Node', 'React', 'Express', 'MySQL'],
    sourceCode: 'https://github.com/lonebots/Blood-Bank',
    livePreview: 'https://lonebots.github.io/blood-bank-app/',
  },

  {
    slug: 'image-classifier',
    slug: 'image-classifier',
    name: 'Image Classifier',
    description:
      'A small TensorFlow classifier built to distinguish between images of ships and trucks.',
    stack: ['TensorFlow', 'Python', 'NumPy'],
      'A small TensorFlow classifier built to distinguish between images of ships and trucks.',
    stack: ['TensorFlow', 'Python', 'NumPy'],
    sourceCode: 'https://github.com/lonebots/binary_image_classifier',
  },
];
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
  'TensorFlow',
  'PyTorch',
];

const contact = {
  email: 'jishnusurajila@gmail.com',
  blog: 'https://lonebots.hashnode.dev/',
  know_more: 'https://github.com/lonebots?tab=repositories',
};
};

export { header, about, projects, skills, contact };
export { header, about, projects, skills, contact };

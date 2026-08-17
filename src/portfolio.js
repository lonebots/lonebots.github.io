import aboutpic from './components/Access/lonebots_logo.png';

const header = {
  homepage: '/',
  title: 'Jishnu Suresh',
};

const about = {
  photo: aboutpic,
  fname: 'Jishnu',
  lname: 'Suresh',
  role: 'Software engineer / robotics',
  nickname: 'lonebots',

  description:
    'Software engineer interested in robotics, systems, and understanding how things work.',

  intro:
    'I spent the last three years building software at Buy Me a Coffee. I am now moving closer to the physical side of computing — studying robotics, control, computer vision, and the systems that make machines move.',

  resume: 'https://drive.google.com/file/d/1PYr2yktnL-_eUOMtfksfIdVTT4xjB_8Z/view?usp=drive_link',

  social: {
    linkedin: 'https://www.linkedin.com/in/lonebots/',
    github: 'https://github.com/lonebots',
    instagram: 'https://instagram.com/lonebots',
    twitter: 'https://twitter.com/lonebots',
  },
};

const works = [
  {
    slug: 'noteit',
    name: 'Noteit',
    year: 2024,
    type: 'Web application',

    description:
      'A simple note-taking application built while exploring the MERN stack and full-stack application development.',

    stack: ['MongoDB', 'Express', 'React', 'Node'],

    sourceCode: 'https://github.com/lonebots/noteit',
    livePreview: 'https://noteit-taupe.vercel.app/',

    content: {
      overview:
        'Noteit is a lightweight note-taking application for creating, editing and organising notes.',

      problem:
        'The project started as an exercise in building a complete application rather than isolated frontend or backend features.',

      approach:
        'The application uses React on the frontend and a Node/Express API backed by MongoDB.',

      lessons:
        'The project was primarily useful for understanding how the different pieces of a full-stack application fit together.',
    },
  },

  {
    slug: 'water-meter-reader',
    name: 'IoT Water Meter Reader',
    year: 2022,
    type: 'B.Tech final year project',

    description:
      'An IoT system for automatically reading analogue water meters and monitoring consumption.',

    stack: ['Raspberry Pi', 'Python', 'Machine Learning', 'React', 'MySQL', 'Node.js'],

    sourceCode: 'https://github.com/lonebots/water-meter-project',
    livePreview: 'https://watermeterapp.netlify.app/',

    content: {
      overview:
        'A system for converting analogue water meter readings into digital consumption data.',

      problem: 'Manual meter readings are repetitive and make continuous monitoring difficult.',

      approach:
        'The project combined a Raspberry Pi, image processing and machine learning with a web application for monitoring the resulting data.',

      lessons:
        'This was one of my first projects where software interacted directly with a physical system.',
    },
  },

  {
    slug: 'blood-bank',
    name: 'Blood Bank App',
    year: 2022,
    type: 'Academic project',

    description:
      'A web application for managing blood bank records, developed as part of my B.Tech coursework.',

    stack: ['React', 'Node', 'Express', 'MySQL'],

    sourceCode: 'https://github.com/lonebots/Blood-Bank',
    livePreview: 'https://lonebots.github.io/blood-bank-app/',

    content: {
      overview: 'A basic information management system for maintaining blood bank records.',

      problem:
        'The project explored how a database-backed application could simplify common administrative operations.',

      approach:
        'The frontend was built with React while Node and Express handled the backend API and MySQL stored application data.',

      lessons:
        'The project introduced me to building applications around persistent data rather than purely client-side interfaces.',
    },
  },

  {
    slug: 'image-classifier',
    name: 'Binary Image Classifier',
    year: 2021,
    type: 'Machine learning',

    description:
      'A small image classification experiment that distinguishes between trucks and ships.',

    stack: ['Python', 'TensorFlow', 'NumPy'],

    sourceCode: 'https://github.com/lonebots/binary_image_classifier',

    content: {
      overview:
        'A simple binary image classification model developed while learning practical machine learning.',

      problem:
        'The goal was to understand the basic workflow of preparing image data, training a model and evaluating its predictions.',

      approach:
        'The model was implemented using TensorFlow and trained to distinguish between two image categories.',

      lessons:
        'The project gave me a practical introduction to the machine learning workflow beyond theoretical concepts.',
    },
  },

  {
    slug: 'social-media-api',
    name: 'Social Media API',
    year: 2021,
    type: 'Backend',

    description:
      'A REST API developed while exploring backend architecture and the TypeScript ecosystem.',

    stack: ['TypeScript', 'Node', 'Express', 'MongoDB', 'Zod'],

    sourceCode: 'https://github.com/lonebots/socialmedia-api-server',

    content: {
      overview: 'A REST-based backend for a social media application.',

      problem:
        'The project was an exercise in understanding how a backend service should structure data validation, routing and persistence.',

      approach: 'The API uses TypeScript, Express, MongoDB and Zod for request validation.',

      lessons:
        'The project helped me understand backend systems beyond the CRUD abstractions provided by larger frameworks.',
    },
  },
];

const skills = [
  'JavaScript',
  'TypeScript',
  'Python',
  'C++',
  'React',
  'Node.js',
  'ROS 2',
  'TensorFlow',
  'PyTorch',
];

const contact = {
  email: 'jishnusurajila@gmail.com',
  blog: 'https://lonebots.hashnode.dev/',
  know_more: 'https://github.com/lonebots?tab=repositories',
};

export { header, about, works, skills, contact };

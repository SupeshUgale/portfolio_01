import { theme } from '../styles/theme';

export const SKILL_CATEGORIES = [
  { id: 'All', label: 'All Technologies', accent: theme.colors.violet },
  { id: 'Frontend', label: 'Frontend', accent: theme.colors.teal },
  { id: 'Backend', label: 'Backend', accent: theme.colors.blue },
  { id: 'Database', label: 'Database', accent: theme.colors.violet },
  { id: 'Tools', label: 'Tools', accent: theme.colors.teal },
];

/**
 * Verified technology stack organized by domain without fabricated percentages.
 */
export const SKILLS = [
  // Frontend
  {
    id: 'html5',
    name: 'HTML5',
    shortCode: 'HTML5',
    category: 'Frontend',
    accentColor: theme.colors.teal,
    focus: 'Semantic Web Structure',
  },
  {
    id: 'css3',
    name: 'CSS3',
    shortCode: 'CSS3',
    category: 'Frontend',
    accentColor: theme.colors.blue,
    focus: 'Responsive Layouts & Motion',
  },
  {
    id: 'javascript',
    name: 'JavaScript',
    shortCode: 'JS ES6+',
    category: 'Frontend',
    accentColor: theme.colors.violet,
    focus: 'Interactive App Logic',
  },
  {
    id: 'react',
    name: 'React.js',
    shortCode: 'React',
    category: 'Frontend',
    accentColor: theme.colors.teal,
    focus: 'Component Architecture',
  },
  {
    id: 'tailwind',
    name: 'Tailwind CSS',
    shortCode: 'Tailwind',
    category: 'Frontend',
    accentColor: theme.colors.blue,
    focus: 'Design Systems & Glass UI',
  },

  // Backend
  {
    id: 'nodejs',
    name: 'Node.js',
    shortCode: 'Node.js',
    category: 'Backend',
    accentColor: theme.colors.blue,
    focus: 'Server-Side Runtime',
  },
  {
    id: 'express',
    name: 'Express.js',
    shortCode: 'Express',
    category: 'Backend',
    accentColor: theme.colors.violet,
    focus: 'Middleware & Routing',
  },
  {
    id: 'rest-apis',
    name: 'REST APIs',
    shortCode: 'REST API',
    category: 'Backend',
    accentColor: theme.colors.teal,
    focus: 'Data Endpoints & Auth',
  },

  // Database
  {
    id: 'mongodb',
    name: 'MongoDB',
    shortCode: 'MongoDB',
    category: 'Database',
    accentColor: theme.colors.violet,
    focus: 'NoSQL Document Modeling',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    shortCode: 'MySQL',
    category: 'Database',
    accentColor: theme.colors.blue,
    focus: 'Relational Schemas & SQL',
  },

  // Tools
  {
    id: 'git',
    name: 'Git',
    shortCode: 'Git',
    category: 'Tools',
    accentColor: theme.colors.teal,
    focus: 'Branching & Version Control',
  },
  {
    id: 'github',
    name: 'GitHub',
    shortCode: 'GitHub',
    category: 'Tools',
    accentColor: theme.colors.violet,
    focus: 'Code Hosting & Collaboration',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    shortCode: 'VS Code',
    category: 'Tools',
    accentColor: theme.colors.blue,
    focus: 'Primary Code Editor',
  },
  {
    id: 'android-studio',
    name: 'Android Studio',
    shortCode: 'Android',
    category: 'Tools',
    accentColor: theme.colors.teal,
    focus: 'Android App Development',
  },
];

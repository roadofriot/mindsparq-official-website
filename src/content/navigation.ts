export interface NavItem {
  label: string;
  href: string;
}

export interface NavMenuItem extends NavItem {
  id?: string;
}

export interface NavDropdownItem extends NavItem {
  description?: string;
}

/**
 * Simplified, Apple-inspired information architecture.
 * The logo always goes Home, so "Home" is intentionally not a menu item.
 */
export const navItems: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Learning', href: '/programs' },
  { label: 'Events', href: '/events' },
  { label: 'Insights', href: '/blog' }
];

export const navDropdowns: Record<string, NavDropdownItem[]> = {
  '/about': [
    { label: 'Our Story', href: '/about', description: 'Who we are and why we started' },
    { label: 'Mission & Vision', href: '/about#approach', description: 'The principles that guide us' },
    { label: 'Leadership & Team', href: '/team', description: 'Mentors, educators and leadership' },
    { label: 'Our Impact', href: '/about', description: 'Stories of growth and achievement' }
  ],
  '/programs': [
    { label: 'All Programs', href: '/programs', description: 'Explore the full learning catalogue' },
    { label: 'Abacus & Mental Math', href: '/programs#abacus-mental-math' },
    { label: 'DMIT & Learning Assessment', href: '/programs' },
    { label: 'AI Coding & Robotics', href: '/programs#ai-coding-robotics' },
    { label: 'Vedic Mathematics', href: '/programs#vedic-mathematics' },
    { label: 'Teacher Training & Development', href: '/programs#ai-literacy-training' },
    { label: 'Public Speaking & Personality Development', href: '/programs' }
  ],
  '/events': [
    { label: 'Events & Workshops', href: '/events' },
    { label: 'Student Activities', href: '/events' },
    { label: 'Photo & Video Gallery', href: '/events' }
  ],
  '/blog': [
    { label: 'Blog & Articles', href: '/blog' },
    { label: 'Learning Resources', href: '/courses' },
    { label: 'News & Updates', href: '/blog' }
  ]
};

/** Retained for components that still offer a secondary "explore" list. */
export const exploreNavItems: NavItem[] = [
  { label: 'Meet Our Team', href: '/team' },
  { label: 'Blog & Insights', href: '/blog' },
  { label: 'Events & Exhibitions', href: '/events' }
];

export const footerLinks = {
  programs: [
    { label: 'All Programs', href: '/programs' },
    { label: 'Abacus & Mental Math', href: '/programs#abacus-mental-math' },
    { label: 'Vedic Mathematics', href: '/programs#vedic-mathematics' },
    { label: 'AI Coding & Robotics', href: '/programs#ai-coding-robotics' },
    { label: 'Teacher Training & Development', href: '/programs#ai-literacy-training' },
    { label: 'Public Speaking & Personality Development', href: '/programs' }
  ],
  learning: [
    { label: 'Course Catalog', href: '/courses' },
    { label: 'Events & Workshops', href: '/events' },
    { label: 'Student Activities', href: '/events' },
    { label: 'Learner Portal', href: '/learner' }
  ],
  company: [
    { label: 'Our Story', href: '/about' },
    { label: 'Leadership & Team', href: '/team' },
    { label: 'Blog & Articles', href: '/blog' },
    { label: 'Get Started', href: '/contact' },
    { label: 'Privacy Policy', href: '/privacy-policy' }
  ]
};

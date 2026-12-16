export interface NavItem {
  readonly id: string;
  readonly label: string;
  /** In-page anchor on the home route. */
  readonly hash: string;
}

export const navItems: readonly NavItem[] = [
  { id: 'home', label: 'Home', hash: '#home' },
  { id: 'about', label: 'About', hash: '#about' },
  { id: 'skills', label: 'Skills', hash: '#skills' },
  { id: 'experience', label: 'Experience', hash: '#experience' },
  { id: 'projects', label: 'Projects', hash: '#projects' },
  { id: 'delivery', label: 'Delivery', hash: '#delivery' },
  { id: 'certifications', label: 'Certifications', hash: '#certifications' },
  { id: 'contact', label: 'Contact', hash: '#contact' },
];

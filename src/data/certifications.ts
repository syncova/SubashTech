import type { Certification, CertificationCategory } from '@/types';

export const certificationCategories: readonly CertificationCategory[] = [
  {
    id: 'digital-banking',
    title: 'Digital Banking & Product Knowledge',
    description: 'Product and domain knowledge across the Temenos digital banking suite.',
  },
  {
    id: 'technical-development',
    title: 'Digital Development & Technical',
    description: 'Technical development and platform engineering on Temenos Digital.',
  },
  {
    id: 'functional-implementation',
    title: 'Functional & Implementation',
    description: 'Functional knowledge and the Temenos implementation methodology.',
  },
  {
    id: 'project-management',
    title: 'Project Management',
    description: 'Delivery and project management foundations for Temenos programmes.',
  },
];

/**
 * Ten separate Temenos certifications, rendered as ten individual cards.
 *
 * Official certificate titles are reproduced exactly, and every `credentialUrl`
 * is the official Temenos credential page for that certificate — so the
 * verification link on each card resolves to the issuer, not to this site.
 *
 * Issue dates, expiry dates and scores are still absent: they have not been
 * supplied, and the UI must never imply a detail it cannot evidence.
 *
 * To attach a certificate image, drop it in `public/certificates/<id>.png` and
 * set `imageUrl: '/certificates/<id>.png'` on the entry.
 */
export const certifications: readonly Certification[] = [
  {
    id: 'temenos-digital-development',
    name: 'Temenos Digital Development',
    issuer: 'Temenos',
    category: 'technical-development',
    focus: 'Application development on the Temenos Digital platform.',
    credentialUrl: 'https://credentials.temenos.com/65062c03-9b4b-4b99-9637-0785b5de933c',
  },
  {
    id: 'temenos-digital',
    name: 'Temenos Digital',
    issuer: 'Temenos',
    category: 'digital-banking',
    focus: 'The Temenos Digital product and its banking capabilities.',
    credentialUrl: 'https://credentials.temenos.com/e61de0c3-a1d3-4549-9c2a-0e9383da0ab6',
  },
  {
    id: 'temenos-digital-technical',
    name: 'Temenos Digital Technical',
    issuer: 'Temenos',
    category: 'technical-development',
    focus: 'Technical architecture and platform configuration.',
    credentialUrl: 'https://credentials.temenos.com/6e02c9af-fad6-482b-b5fc-ea4d43d1c3da',
  },
  {
    id: 'temenos-digital-business',
    name: 'Temenos Digital Business',
    issuer: 'Temenos',
    category: 'digital-banking',
    focus: 'Business capabilities and digital banking journeys.',
    credentialUrl: 'https://credentials.temenos.com/062f60aa-8840-43f0-8d84-46d5db1d0349',
  },
  {
    id: 'temenos-digital-essentials-technical',
    name: 'Temenos Digital Essentials Technical',
    issuer: 'Temenos',
    category: 'technical-development',
    focus: 'Core technical foundations of the digital banking platform.',
    credentialUrl: 'https://credentials.temenos.com/7b690129-065f-433b-adfc-60132de4aeac',
  },
  {
    id: 'temenos-digital-essentials-functional',
    name: 'Temenos Digital Essentials Functional',
    issuer: 'Temenos',
    category: 'functional-implementation',
    focus: 'Functional foundations of digital banking products.',
    credentialUrl: 'https://credentials.temenos.com/b33a9ef1-843c-487d-bd66-4f827afbe724',
  },
  {
    id: 'temenos-digital-branch-banking',
    name: 'Temenos Digital Branch Banking',
    issuer: 'Temenos',
    category: 'digital-banking',
    focus: 'Branch banking workflows within the digital channel.',
    credentialUrl: 'https://credentials.temenos.com/caeaa5ec-0689-4892-84c8-c74b59d9e24e',
  },
  {
    id: 'temenos-digital-retail-banking-foundation',
    name: 'Temenos Digital Retail Banking Foundation',
    issuer: 'Temenos',
    category: 'digital-banking',
    focus: 'Retail banking products and customer journeys.',
    credentialUrl: 'https://credentials.temenos.com/50a8c110-ed91-46eb-92ed-0965c2a93a1f',
  },
  {
    id: 'temenos-implementation-methodology',
    name: 'Temenos Implementation Methodology',
    issuer: 'Temenos',
    category: 'functional-implementation',
    focus: 'The Temenos approach to implementation delivery.',
    credentialUrl: 'https://credentials.temenos.com/06d7e803-915b-4dcb-9aaf-b12bdd0f4bf3',
  },
  {
    id: 'temenos-project-manager',
    name: 'Temenos Project Manager',
    issuer: 'Temenos',
    category: 'project-management',
    focus: 'Project management practice for Temenos implementations.',
    credentialUrl: 'https://credentials.temenos.com/43d260f3-8c69-4443-848e-b2408ab264e9',
  },
];

export const certificationSummary = {
  heading: 'Certifications & Professional Development',
  subtitle:
    '10 Temenos certifications covering digital banking, technical development, functional knowledge, implementation methodology and project management. Every certificate links to its official Temenos credential.',
} as const;

/** Public Temenos wallet holding all ten credentials. */
export const credentialWalletUrl =
  'https://credentials.temenos.com/profile/subashmuthusamy708858/wallet';

export function certificationsByCategory(categoryId: string): readonly Certification[] {
  return certifications.filter((certification) => certification.category === categoryId);
}

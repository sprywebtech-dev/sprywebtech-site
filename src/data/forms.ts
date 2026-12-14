// Field sets for the site's forms (rendered by src/components/ui/Form.astro).
import type { Field } from '../components/ui/Form.astro';

export const quickQuoteFields: Field[] = [
  { name: 'name', label: 'Name', placeholder: 'Name*', required: true, half: true, autocomplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Email*', required: true, half: true, autocomplete: 'email' },
  { name: 'services', label: 'What services?', type: 'checkboxes', required: true, options: ['SEO', 'Web Design', 'Marketing', 'Hosting', 'Something Else'] },
  { name: 'details', label: 'Details', type: 'textarea', placeholder: 'How can we help?...' },
];

export const footerFields: Field[] = [
  { name: 'name', label: 'Name', placeholder: 'Name', required: true, autocomplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Email', required: true, autocomplete: 'email' },
  { name: 'message', label: 'Message', type: 'textarea', placeholder: 'How can we help?', required: true },
];

export const consultationFields: Field[] = [
  { name: 'first_name', label: 'First Name', required: true, half: true, autocomplete: 'given-name' },
  { name: 'last_name', label: 'Last Name', half: true, autocomplete: 'family-name' },
  { name: 'company', label: 'Company / Organization', autocomplete: 'organization' },
  { name: 'email', label: 'Email', type: 'email', required: true, autocomplete: 'email' },
  { name: 'service', label: 'How can we help you?', type: 'select', options: ['Website Design / Development', 'Search Engine Optimization', 'Website Management', 'Digital Marketing', 'Something Else'] },
  { name: 'message', label: 'Message', type: 'textarea', required: true },
];

export const guideFields: Field[] = [
  { name: 'first_name', label: 'First Name', placeholder: 'First Name', required: true, autocomplete: 'given-name' },
  { name: 'email', label: 'Email', type: 'email', placeholder: 'Email', required: true, autocomplete: 'email' },
];

// After a guide signup the visitor goes to the download page.
export const GUIDE_REDIRECT = '/ebook-download/';

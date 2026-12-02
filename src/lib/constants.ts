export const COLORS = {
  background: '#FFFDFA',
  backgroundAlt: '#FFF8F0',
  dark: '#212833',
  darkMuted: '#4A5568',
  accent: '#4F46E5',
  accentHover: '#4338CA',
  white: '#FFFFFF',
  beige: '#F5F0EB',
  beigeDark: '#EDE5DB',
  green: '#10B981',
  star: '#FBBF24',
};

export const NAV_LINKS = [
  {
    label: 'Incorporation',
    href: '/incorporation',
    children: [
      { label: 'For Locals', href: '/incorporation' },
      { label: 'For Foreigners', href: '/incorporation/for-foreigners' },
      { label: 'US LLC by State', href: '/llc' },
      { label: 'US LLC for Non-Residents', href: '/us-llc-for-non-residents' },
    ],
  },
  {
    label: 'Accounting',
    href: '/accounting',
    children: [
      { label: 'Accounting Services', href: '/accounting' },
    ],
  },
  { label: 'Secretary', href: '/secretary' },
  {
    label: 'Pricing',
    href: '/incorporation/price',
    children: [
      { label: 'Incorporation Pricing', href: '/incorporation/price' },
      { label: 'Accounting Pricing', href: '/accounting/price' },
    ],
  },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Incorporation',
    links: [
      { label: 'For Foreigners', href: '/incorporation/for-foreigners' },
      { label: 'For Singaporeans & PRs', href: '/incorporation' },
    ],
  },
  {
    title: 'Accounting',
    links: [
      { label: 'Accounting & Tax', href: '/accounting' },
      { label: 'Bookkeeping', href: '/accounting' },
    ],
  },
  {
    title: 'Other Services',
    links: [
      { label: 'Company Secretary', href: '/secretary' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '/about' },
      { label: 'Contact Us', href: '/contact' },
    ],
  },
];

export const STATS = [
  { value: '92%', label: 'of customers recommend us' },
  { value: '5k', label: 'StateWisePro clients worldwide' },
  { value: '2k', label: 'companies opened globally' },
];

export const TESTIMONIALS = [
  {
    name: 'Luigi Carecci',
    quote: 'The onboarding was seamless, and everything was up and running within a day. I highly recommend them for any business looking for reliable accounting services.',
    rating: 5,
  },
  {
    name: 'Peter Riverwind',
    quote: 'StateWisePro and their team makes accounting and getting the correct documents in order for company compliance easy and straightforward.',
    rating: 5,
  },
  {
    name: 'Tingsager Michael',
    quote: "I've moved not just one business to StateWisePro, but a number. If you're a small business it's the place to go for hassle-free accounting and compliance.",
    rating: 5,
  },
];

export const CONTACT_INFO = {
  address: '131 Oak Ave, Apt 15, Redwood City, CA 94061',
  phone: '+1 201 293 6628',
  email: 'hello@statewisepro.com',
};

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://facebook.com/statewisepro' },
  { label: 'LinkedIn', href: 'https://linkedin.com/company/statewisepro' },
  { label: 'YouTube', href: 'https://youtube.com/@statewisepro' },
  { label: 'Instagram', href: 'https://instagram.com/statewisepro/' },
  { label: 'TikTok', href: 'https://tiktok.com/@statewisepro' },
];

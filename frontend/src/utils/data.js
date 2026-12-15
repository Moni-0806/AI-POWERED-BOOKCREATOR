export const HERO_MOCKUP_BOOKS = [
  {
    id: 1,
    title: 'From Chaos to Clarity',
    author: 'Alex Doe',
    bgClass: 'from-stone-100 via-amber-50 to-emerald-50',
    titleClass: 'text-slate-800 font-serif italic',
    accentClass: 'bg-[#0E6B47]',
    motif: 'split',
  },
  {
    id: 2,
    title: "The Introvert's Guide to Networking",
    author: 'Alex Doe',
    bgClass: 'from-amber-50 via-yellow-100 to-orange-100',
    titleClass: 'text-amber-900 font-semibold',
    accentClass: 'bg-amber-600',
    motif: 'warm',
  },
  {
    id: 3,
    title: 'Plant-Based ON A BUDGET',
    author: 'Alex Doe',
    bgClass: 'from-stone-100 via-emerald-50 to-lime-100',
    titleClass: 'text-emerald-950 font-bold uppercase tracking-tight',
    accentClass: 'bg-emerald-700',
    motif: 'botanical',
  },
  {
    id: 4,
    title: 'THE ART OF DIGITAL MINIMALISM',
    author: 'Alex Doe',
    bgClass: 'from-emerald-950 via-emerald-900 to-slate-900',
    titleClass: 'text-white font-bold uppercase tracking-wide',
    accentClass: 'bg-amber-400',
    motif: 'night',
  },
  {
    id: 5,
    title: 'PASSIVE INCOME',
    author: 'BLUEPRINT',
    bgClass: 'from-[#991B1B] via-[#B91C1C] to-rose-800',
    titleClass: 'text-white font-extrabold uppercase',
    accentClass: 'bg-amber-300',
    motif: 'blueprint',
  },
  {
    id: 6,
    title: 'The 5-Minute MORNING RESET',
    author: 'Alex Doe',
    bgClass: 'from-teal-800 via-[#0E6B47] to-amber-700',
    titleClass: 'text-white font-semibold',
    accentClass: 'bg-amber-300',
    motif: 'horizon',
  },
  {
    id: 7,
    title: '30 DAY PRODUCTIVITY',
    author: 'Alex Thomas',
    bgClass: 'from-amber-300 via-yellow-400 to-amber-500',
    titleClass: 'text-slate-900 font-extrabold uppercase',
    accentClass: 'bg-[#991B1B]',
    motif: 'sunrise',
  },
];

export const FEATURES = [
  {
    id: 'ai-writing',
    title: 'AI-Powered Writing',
    description:
      "Overcome writer's block with our smart assistant that helps you generate ideas, outlines, and content.",
    iconBg: 'bg-gradient-to-br from-[#0E6B47] to-[#15803D]',
    accentBar: 'from-[#0E6B47] to-emerald-500',
    iconName: 'lightbulb',
    featured: false,
  },
  {
    id: 'immersive-reader',
    title: 'Immersive Reader',
    description:
      'Preview your book in a clean, read-only format. Adjust font sizes for a comfortable reading experience before you export.',
    iconBg: 'bg-gradient-to-br from-amber-500 to-yellow-600',
    accentBar: 'from-amber-500 to-yellow-500',
    iconName: 'book',
    featured: true,
  },
  {
    id: 'one-click-export',
    title: 'One-Click Export',
    description:
      'Export your book to PDF, and DOCX formats instantly, ready for publishing',
    iconBg: 'bg-gradient-to-br from-[#B91C1C] to-rose-600',
    accentBar: 'from-[#B91C1C] to-rose-500',
    iconName: 'download',
    featured: false,
  },
  {
    id: 'book-management',
    title: 'Book Management',
    description:
      'Organize all your book projects in a personal dashboard. Easily track progress, edit drafts, and manage your library.',
    iconBg: 'bg-gradient-to-br from-[#0F766E] to-[#0E6B47]',
    accentBar: 'from-teal-700 to-emerald-600',
    iconName: 'library',
    featured: false,
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    quote:
      '"This platform made it so easy to write and publish my first book. The AI assistant is a game-changer!"',
    name: 'Jane Doe',
    role: 'Bestselling Author',
    initials: 'JD',
    quoteBg: 'from-[#0E6B47] to-[#15803D] shadow-emerald-900/25',
    avatarBg: 'from-[#0E6B47] to-emerald-700',
    ringClass: 'ring-emerald-100',
  },
  {
    id: 2,
    quote:
      '"I love the customizable templates. I was able to create a beautiful book that matches my brand perfectly."',
    name: 'John Smith',
    role: 'Marketing Expert',
    initials: 'JS',
    quoteBg: 'from-amber-500 to-yellow-600 shadow-amber-900/25',
    avatarBg: 'from-amber-600 to-yellow-700',
    ringClass: 'ring-amber-100',
  },
  {
    id: 3,
    quote:
      '"The one-click export feature saved me so much time. I was able to publish my book on multiple platforms in minutes."',
    name: 'Peter Jones',
    role: 'Indie Publisher',
    initials: 'PJ',
    quoteBg: 'from-[#B91C1C] to-rose-600 shadow-red-900/25',
    avatarBg: 'from-[#B91C1C] to-rose-700',
    ringClass: 'ring-red-100',
  },
];

export const TESTIMONIAL_STATS = [
  { value: '50K+', label: 'Happy Creators', accent: 'bg-[#0E6B47]' },
  { value: '4.9/5', label: 'Average Rating', accent: 'bg-amber-500' },
  { value: '100K+', label: 'Books Created', accent: 'bg-[#B91C1C]' },
];

export const FOOTER_LINKS = {
  Product: [
    { label: 'Features', href: '#features' },
    { label: 'Pricing', href: '#features' },
    { label: 'Templates', href: '#features' },
  ],
  Company: [
    { label: 'About', href: '#testimonials' },
    { label: 'Contact', href: '#testimonials' },
    { label: 'Blog', href: '#testimonials' },
  ],
  Legal: [
    { label: 'Privacy', href: '#privacy' },
    { label: 'Terms', href: '#terms' },
  ],
};

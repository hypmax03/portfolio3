// Direct asset imports to guarantee Vite resolves, bundles, and serves every image reliably
import eloraAtelier from '../assets/projects/elora-atelier.jpg'
import eloraHero from '../assets/projects/elora-hero.jpg'
import eloraLookbook from '../assets/projects/elora-lookbook.jpg'
import eloraCart from '../assets/projects/elora-cart.png'
import eloraReceipt from '../assets/projects/elora-receipt.png'

import adukkalaThumbnail from '../assets/projects/adukkala-thumbnail.jpg'
import adukkalaMenu from '../assets/projects/adukkala-menu.jpg'
import adukkalaOrder from '../assets/projects/adukkala-order.jpg'
import adukkalaStation from '../assets/projects/adukkala-station.png'
import adukkalaPos from '../assets/projects/adukkala-pos.jpg'
import adukkalaMobileMenu from '../assets/projects/adukkala-mobile-menu.png'
import adukkalaMobileCheckout from '../assets/projects/adukkala-mobile-checkout.png'
import adukkalaMobileAuth from '../assets/projects/adukkala-mobile-auth.png'

import expenseLanding from '../assets/projects/expense-landing.png'
import expenseDashboard from '../assets/projects/expense-dashboard.png'
import expenseAdd from '../assets/projects/expense-add.png'
import expenseManager from '../assets/projects/expense-manager.jpg'

import worldforgeAi from '../assets/projects/worldforge-ai.jpg'

export const EXPENSE_MANAGER_FALLBACK = expenseManager

// Featured Projects Data preserved with real screenshots, descriptions, tech, and links
export const PROJECTS_DATA = [
  {
    number: '01',
    id: 'elora-atelier',
    title: 'ELORA Atelier',
    tagline: 'Editorial E-Commerce & Scrapbook Marketplace',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Cloud',
    status: 'Live Production',
    accent: '#C7F36B',
    secondaryAccent: '#FF5C9A',
    description:
      'A full-stack high-fashion editorial marketplace featuring role-based product curation, Cloudinary media processing, persistent Redux cart management, simulated POS thermal receipt generation, and a scrapbook-inspired editorial UI.',
    technologies: ['React 19', 'Redux Toolkit', 'Node.js', 'Express 5', 'MongoDB', 'Tailwind CSS', 'Cloudinary', 'JWT Auth', 'Razorpay'],
    image: eloraAtelier,
    images: [
      { src: eloraHero, label: 'Editorial' },
      { src: eloraLookbook, label: 'Lookbook' },
      { src: eloraCart, label: 'Shopping Bag' },
      { src: eloraReceipt, label: 'POS Receipt' },
    ],
    github: 'https://github.com/hypmax03/ecommerceReact',
    githubBackend: 'https://github.com/hypmax03/ecommerceBK',
    live: 'https://elora-theta.vercel.app/',
    liveBackend: 'https://ecommercebk-1.onrender.com',
    featuredMetrics: 'Role-Based Curation · POS Receipt Simulator · Cloudinary CDN',
    highlights: [
      'Dual-Role Moderation & Admin Curation Pipeline separating contributor submissions from public live listings',
      'Persistent Redux Cart with LocalStorage sync, promo discount validation, and reactive shopping bag drawer',
      'Interactive POS Thermal Receipt Simulator with realistic print mechanics and docket clipboard tracking',
      'Cloudinary REST API & Multer multi-file cloud image processing pipeline',
    ],
  },
  {
    number: '02',
    id: 'adukkala',
    title: 'ADUKKALA',
    tagline: 'Full-Stack Restaurant Ordering & Operations Platform',
    category: 'fullstack',
    categoryLabel: 'Full-Stack Restaurant Ordering & Operations Platform',
    status: 'Live Production',
    accent: '#C7F36B',
    secondaryAccent: '#F59E0B',
    description:
      'A full-stack restaurant platform built to bring dine-in ordering and restaurant operations into one connected experience. Customers can browse menus, order through table QR codes and track orders, while staff and administrators manage restaurant operations through dedicated dashboards.',
    technologies: ['React', 'TypeScript', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'Socket.IO'],
    image: adukkalaThumbnail,
    images: [
      { src: adukkalaThumbnail, label: 'Overview' },
      { src: adukkalaMenu, label: 'Menu' },
      { src: adukkalaOrder, label: 'Table Order' },
      { src: adukkalaStation, label: 'Service Station' },
      { src: adukkalaPos, label: 'POS Dashboard' },
      { src: adukkalaMobileMenu, label: 'Mobile Menu' },
      { src: adukkalaMobileCheckout, label: 'Mobile Checkout' },
      { src: adukkalaMobileAuth, label: 'Account Portal' },
    ],
    github: 'https://github.com/hypmax03/tably',
    live: 'https://adukkala.vercel.app/',
    featuredMetrics: 'QR Table Ordering · Real-Time Socket.IO · POS & Razorpay',
    highlights: [
      'QR-based table ordering with digital menu browsing and food ratings',
      'Cart, checkout, and real-time order tracking powered by Socket.IO',
      'Role-based staff, manager, and admin dashboards for live operations',
      'Restaurant POS, settlement management, and Razorpay payment integration',
    ],
  },
  {
    number: '03',
    id: 'expense-flow',
    title: 'Expense Flow',
    tagline: 'Personal Finance & Budget Intelligence',
    category: 'fullstack',
    categoryLabel: 'Full Stack & Finance',
    status: 'Live Production',
    accent: '#8B6BFF',
    secondaryAccent: '#C7F36B',
    description:
      'A full-stack expense management application for tracking income, expenses and personal finances with structured analytics, category breakdowns, and real-time transaction synchronization.',
    technologies: ['Next.js', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS', 'RESTful API'],
    image: expenseLanding,
    images: [
      { src: expenseLanding, label: 'Landing' },
      { src: expenseDashboard, label: 'Dashboard' },
      { src: expenseAdd, label: 'Add Expense' },
    ],
    github: 'https://github.com/hypmax03/ExpenseManager.git',
    live: 'https://expenseflow-ten-rho.vercel.app/',
    featuredMetrics: 'Real-time Analytics · JWT Auth · Spend Forecasting',
    highlights: [
      'Comprehensive Category Spend Intelligence with structured analytics and monthly summaries',
      'Rapid Expense Logging with quick additions (+$10, +$50, +$100) and instant memo categorization',
      'Private & Honest Finance Tracker with zero telemetry, zero trackers, and fast indexed search',
      'Full-stack Next.js and MongoDB database synchronization with responsive dark-mode dashboard',
    ],
  },
  {
    number: '04',
    id: 'worldforge-ai',
    title: 'WorldForge AI',
    tagline: 'Generative Worldbuilding Studio',
    category: 'ai',
    categoryLabel: 'AI & Creative Systems',
    status: 'In Progress',
    inProgress: true,
    accent: '#E94ACB',
    secondaryAccent: '#FF5C9A',
    description:
      'An AI-powered world-building experience designed to generate and organize creative ideas, procedural continent maps, and interconnected lore nodes into an immersive digital environment. Currently under active development.',
    technologies: ['React', 'Next.js', 'Node.js', 'AI APIs', 'Tailwind CSS', 'Canvas API'],
    image: worldforgeAi,
    images: [{ src: worldforgeAi, label: 'Studio' }],
    github: 'https://github.com/hypmax03',
    live: 'https://worldforge.ai',
    featuredMetrics: 'In Progress · Procedural Maps · Lore Graphs',
    highlights: [
      'Interactive Canvas for Procedural Continent Topography and dynamic map generation',
      'Graph-Based Knowledge Nodes connecting characters, factions, artifacts, and historical lore',
      'AI-Assisted Idea Synthesis converting creative prompts into structured world dossiers',
    ],
  },
]

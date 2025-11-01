# ASEAN Student Forum 2026 - Marketing Website

## Overview
A responsive, animated marketing website for ASEAN Student Forum 2026 (ASF 26) built with pure HTML, CSS, and vanilla JavaScript. The event runs from 30 June – 6 July 2026 at Universiti Teknologi PETRONAS (UTP), Malaysia.

**Theme**: "Together Building an Inclusive and Sustainable Future"  
**Slogan**: "Dream for ASEAN, Soar as One"

## Project Structure
```
/
├── index.html          # Home page
├── about.html          # About ASF & ASEAN Vision
├── topics.html         # Six pillars with filtering
├── programme.html      # 7-day agenda
├── speakers.html       # VVIPs and speakers
├── csr.html           # CSR & Cultural activities
├── register.html       # Registration page
├── faq.html           # Frequently Asked Questions
├── contact.html        # Contact form
├── css/
│   └── styles.css     # Main stylesheet with CSS variables
├── js/
│   ├── counter.js     # Live participant counter
│   ├── countdown.js   # Event countdown timer
│   ├── filter.js      # Topic/CSR filtering
│   ├── animations.js  # Scroll animations
│   ├── form.js        # Contact form validation
│   └── lazy-load.js   # Image lazy loading
├── images/            # Event images, logos, watermarks
└── assets/            # PDF proposals, documents
```

## Design Theme
- **Colors**: Deep blue (#1E3A8A) → Indigo (#4F46E5) → Purple (#7C3AED)
- **Typography**: Inter font family (700-800 for headings, 400-500 for body)
- **Gradient**: 140° blue to purple with soft glow effects
- **Elements**: Rounded corners (16px), shadows, hover lift effects

## Six Pillars
1. Digital Economy
2. Circular Economy
3. Climate Change
4. Democracy
5. Mental Health
6. Women's Empowerment

## JavaScript Features
- **Live Participant Counter**: Auto-updates hourly, click redirects to registration
- **Countdown Timer**: Real-time countdown to 30 June 2026, 09:00 MYT
- **Filter System**: Dynamic filtering for topics and CSR programmes
- **Scroll Animations**: Fade and slide effects on scroll
- **Lazy Loading**: Optimized image loading
- **Form Validation**: Contact form with accessibility

## Key Variables (Configurable)
- `{{registration_url}}`: Registration link
- `{{proposal_download_url}}`: Event proposal PDF
- `{{contact_email}}`: Contact email
- `{{live_participant_count}}`: Current participant count
- `{{social_links}}`: Social media links

## SEO & Metadata
- Event JSON-LD schema for search engines
- OpenGraph tags for social sharing
- Optimized meta descriptions
- Accessibility AA compliance

## Deployment
Ready for static hosting on:
- Vercel
- GitHub Pages
- Netlify
- Any static file server

No build step required - pure HTML/CSS/JS.

## Recent Changes
- 2025-11-01: Initial project setup with complete multi-page structure

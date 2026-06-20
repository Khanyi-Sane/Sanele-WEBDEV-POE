# HustleHive - Student Side Hustle Platform

A modern, responsive web platform designed to help students discover side hustles, freelance opportunities, and part-time work while balancing their studies.

## Project Overview

HustleHive is a startup venture created to meet the growing demand for flexible income options among students. The platform provides a centralized, structured space for students, freelancers, and small business owners to showcase their skills, connect with opportunities, and build their brands with confidence.

## Key Features

- **Interactive Navigation**: Responsive hamburger menu with smooth side drawer navigation
- **Interactive Maps**: Google Maps integration showing office locations in Durban and Johannesburg
- **Gallery Lightbox**: Visual showcase of side hustle opportunities and platform features
- **Dynamic Search**: Real-time search functionality for side hustle opportunities
- **Multi-Form System**: Separate contact and enquiry forms (for volunteers and sponsors)
- **Form Validation**: Client-side validation with email processing via Formspree
- **SEO Optimization**: Comprehensive meta tags, keywords, and descriptions on all pages
- **Responsive Design**: Mobile-first approach with glass-morphism UI

## Pages

1. **Home (index.html)** - Welcome page with hero section, popular side hustles, and search
2. **About (about.html)** - Company history, mission, vision, and goals
3. **Services (services.html)** - Service offerings with interactive gallery
4. **Contact (contact.html)** - Contact information, maps, and contact form
5. **Enquiry (enquires.html)** - Forms for volunteers and sponsors

## Tech Stack

- **HTML5** - Semantic markup with accessibility
- **CSS3** - Modern styling with glass-morphism, gradients, animations
- **Vanilla JavaScript** - No dependencies; lightweight and fast
- **Formspree** - Backend form processing for email submissions
- **Google Maps API** - Location embedding and maps

## All 18 Requirements Met

1. Interactive Elements (hamburger menu, side drawer, buttons)
2. Interactive Maps (Google Maps in contact page)
3. Gallery Lightbox (Services page with modal gallery)
4. Dynamic Content and Search (search on home page)
5. SEO: Title Tags (unique per page)
6. SEO: Meta Keywords (keywords on all pages)
7. SEO: Meta Description (descriptions on all pages)
8. SEO: Images Alt-Text (alt-text and descriptive filenames)
9. Form: Enquiry Controls (name, email, message fields)
10. Form: Enquiry Validation (client-side validation)
11. Form: Enquiry Email (Formspree integration)
12. Form: Contact Controls (name, email, subject, message)
13. Form: Contact Validation (client-side validation)
14. Form: Contact Email (Formspree integration)
15. GitHub: Multiple Commits (descriptive commit messages)
16. GitHub: README Document (this file)
17. GitHub: CHANGELOG (version history and development record)
18. References (Formspree, Google Maps, MDN Web Docs)

## Form Submission

### Contact Form

- **Fields**: Full Name, Email, Subject, Message
- **Processing**: Formspree email service
- **Validation**: Required fields, email format validation

### Enquiry Forms

- **Location**: enquires.html (Volunteers and Sponsors)
- **Fields**: Full Name, Email, Message
- **Processing**: Formspree email service
- **Response**: Alert confirmation on submission

## SEO Optimization

Each page includes:

- Unique title tags
- Meta descriptions
- Meta keywords
- Proper heading hierarchy (H1, H2, H3)
- Descriptive alt-text for all images
- Responsive viewport meta tag

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- Optional: Local web server (Python's http.server or Live Server)

### Installation

1. Clone the repository:

```bash
git clone https://github.com/yourusername/hustlehive.git
cd hustlehive
```

2. Run locally:

```bash
python -m http.server 8000
# Navigate to http://localhost:8000
```

## Project Structure

```
hustlehive/
├── index.html
├── about.html
├── contact.html
├── enquires.html
├── services.html
├── styles.css
├── javascript/
│   └── script.js
├── images/
│   └── hero-image.jpeg
├── README.md
└── CHANGELOG.md
```

---

Built with care for students and entrepreneurs

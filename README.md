# GitLink Restaurant

A modern, responsive restaurant website built with HTML5, CSS3, JavaScript, and Bootstrap. It showcases the restaurant's story, popular dishes, menu categories, daily specials, a photo gallery, guest testimonials, and contact/reservation information.

> Live site: [restaurant.gitlinkitsolutions.com](https://www.restaurant.gitlinkitsolutions.com)

## Table of Contents

- [Features](#features)
- [Pages](#pages)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [License](#license)

## Features

- **Hero Section** – Full-width landing banner with headline, call-to-action buttons, and a scroll indicator.
- **About Preview** – Restaurant story section with imagery and an "experience" badge.
- **Popular Dishes** – Chef's favorites cards with category badges, descriptions, and prices.
- **Menu Categories** – Visual cards linking to Starters, Main Courses, Desserts, Beverages, Chef Specials, and more.
- **Daily Special** – Featured dish with limited-time discount pricing.
- **Gallery with Lightbox** – Responsive image grid with a custom jQuery lightbox (prev/next, captions) and lazy-loaded images.
- **Testimonials** – Guest review cards with star ratings and avatars.
- **Reservation CTA** – Quick "Book Now" action with phone and WhatsApp contact options.
- **Contact & Location** – Contact info, opening hours, social media links, and embedded Google Map.
- **Coming Soon Page** – Separate page for upcoming sections (About, Menu, Gallery, Contact).
- **SEO & Social Ready** – Meta descriptions, Open Graph, Twitter cards, and canonical URLs.
- **Interactive Footer** – Dynamic copyright year set via JavaScript.

## Pages

| Page               | Description                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------ |
| `index.html`       | Homepage containing all the main sections.                                                 |
| `coming-soon.html` | Placeholder page for sections still under construction (About Us, Menu, Gallery, Contact). |

## Tech Stack

- **HTML5** – Semantic markup
- **CSS3** – Custom styles and theming
- **JavaScript (jQuery)** – Interactivity (lightbox, dynamic year)
- **Bootstrap 5.3.2** – Responsive layout and UI components
- **Bootstrap Icons 1.11.3** – Icons
- **Google Fonts (Poppins)** – Typography

## Project Structure

```
GitLink-Restaurant/
├── index.html              # Homepage
├── coming-soon.html        # Coming soon page
├── css/
│   ├── index.css           # Main stylesheet
│   └── coming-soon.css     # Styles for the coming soon page
├── js/
│   ├── index.js            # Homepage interactivity (lightbox, footer year)
│   └── coming-soon.js      # Coming soon page scripts (footer year)
└── README.md
```

## Getting Started

No build tools or package managers are required. Simply serve the project folder over HTTP with any static file server:

```bash
# Using Python
python -m http.server 8080

# Using Node.js
npx serve .
```

Then open <http://localhost:8080> in your browser. Opening `index.html` directly from the file system also works.

## Customization

- **Colors, fonts & spacing** – Edit CSS custom properties in `css/index.css`.
- **Menu items & prices** – Update the food cards in the "Popular Dishes" and "Explore Our Menu" sections of `index.html`.
- **Contact details** – Phone, email, address, social links, and opening hours live in the contact section and footer of `index.html`.
- **Map embed** – Replace the `<iframe>` source in the contact section of `index.html` with your own Google Maps embed URL.
- **Upcoming pages** – Currently linked to `coming-soon.html`; replace them with real pages as they become available.

## Browser Support

- Chrome, Firefox, Safari, Edge (latest versions)
- Responsive across mobile, tablet, and desktop viewports

## License

This project is a demonstration site. Unless otherwise specified, all content and images remain the property of their respective owners. Please verify licensing before commercial use.

# Saurav Khanal — Developer Portfolio

Personal portfolio website for **Saurav Khanal**, a student developer from Nepal focused on full-stack development with React, Node.js, Express, and MongoDB.

🔗 **Live Site:** [khanal-saurav.com.np](https://khanal-saurav.com.np)

## Features

- **Clean, editorial dark UI** with a single cyan accent (`#39d0d8`) and restrained motion
- **Interactive particle background** that responds subtly to scrolling (respects `prefers-reduced-motion`)
- **Scroll-spy navigation** with active-link highlighting and smooth anchor scrolling
- **Accessible & responsive** — keyboard navigation, skip link, ARIA labels, mobile menu with Escape-close, and layouts tuned for phones, tablets, and desktop
- **Honest project showcase** — uniform 2-column grid, completed vs. in-progress status pills, real screenshots or monogram fallbacks, and no fake links
- **Grouped skills** (Frontend, Backend, Database, Currently Learning) without fake percentage bars
- **Working contact form** integrated with Formspree (loading, success, and error states)
- **SEO & social metadata** — canonical URL, Open Graph, Twitter card, theme color, and SVG favicon

## Tech Stack

- [React 18](https://react.dev/) — UI library
- [Vite 5](https://vitejs.dev/) — build tool and dev server
- [Tailwind CSS 3](https://tailwindcss.com/) — utility-first styling
- [Framer Motion 11](https://www.framer.com/motion/) — entrance and UI animations
- [React Icons 5](https://react-icons.github.io/react-icons/) — icon library
- [Formspree](https://formspree.io/) — contact form handling

## Project Structure

```text
my-portfolio-main/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/            # images and static assets
│   ├── components/        # Navbar, Footer, BackgroundCanvas, Reveal, ProjectCard, etc.
│   ├── data/
│   │   └── projects.js    # single source of truth for project cards
│   ├── pages/             # Home, About, Skills, Projects, Education, Contact
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js

// src/data/projects.js
//
// Single source of truth for the Projects section.
//
// Fields:
//   id          — stable key (kebab-case)
//   title       — display name
//   description — one-sentence, plain language, no invented claims
//   tech        — array of tech names shown as tags
//   status      — 'completed' | 'in-progress'
//   live        — live URL, or null if none
//   repo        — GitHub URL, or null if none / not public
//   image       — imported asset, or undefined (card falls back to monogram)
//
// Links left as null will render without that button — never as '#'.

import passwordGenImg from '../assets/passwordgenerator.png';
import imageCompressorImg from '../assets/imagecompressor.png';

export const projects = [
  // ── Completed, fully linked ─────────────────────────────────────────────
  {
    id: 'password-generator',
    title: 'Password Generator',
    description:
      'Generate strong random passwords and PIN codes with adjustable length and character options.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'completed',
    live: 'https://password-generator-sandy-eight-80.vercel.app/',
    repo: 'https://github.com/Saurav-Khanal/Password-generator',
    image: passwordGenImg,
  },
  {
    id: 'image-compressor',
    title: 'Image Compressor',
    description:
      'Compress images in the browser to reduce file size while keeping visible quality intact.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'completed',
    live: 'https://image-compressor-seven-xi.vercel.app/',
    repo: 'https://github.com/Saurav-Khanal/Image_compressor',
    image: imageCompressorImg,
  },

  // ── Completed, live URL confirmed ───────────────────────────────────────
  {
    id: 'currency-converter',
    title: 'Currency Converter',
    description:
      'Convert between currencies using live exchange rates. Built as a single-page web tool.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'completed',
    live: 'https://currency-converter-azure-one.vercel.app/',
    repo: null, // D1 — repo not confirmed
  },
  {
    id: 'twin-frame',
    title: 'Twin-frame',
    description:
      'Combine two photos into a single citizenship-photo layout, rendered directly in the browser using Canvas.',
    tech: ['JavaScript', 'HTML', 'CSS', 'Canvas'],
    status: 'completed',
    live: 'https://twin-frame.vercel.app/',
    repo: null, // D1 — repo not confirmed
  },

  // ── Completed, links pending confirmation ───────────────────────────────
  {
    id: 'status-code-explorer',
    title: 'Status Code Explorer',
    description:
      'Look up HTTP status codes and see what they mean, grouped by response class.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'completed',
    live: null, // D1 — live not confirmed
    repo: null, // D1 — confirm: github.com/Saurav-Khanal/Status-Code-Explorer
  },
  {
    id: 'tic-tac-toe',
    title: 'Tic-Tac-Toe',
    description:
      'A browser Tic-Tac-Toe game with a computer opponent.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'completed',
    live: null, // D1
    repo: null, // D1
  },
  {
    id: 'url-shortener',
    title: 'URL Shortener',
    description:
      'Shorten long URLs into compact, shareable links.',
    tech: ['Node.js', 'Express', 'MongoDB'],
    status: 'completed',
    live: null, // D1
    repo: null, // D1
  },
  {
    id: 'mini-api-tester',
    title: 'Mini API Tester',
    description:
      'A small tool for sending HTTP requests and inspecting responses from an API.',
    tech: ['JavaScript', 'HTML', 'CSS'],
    status: 'completed',
    live: null, // D1
    repo: null, // D1
  },

  // ── In progress ─────────────────────────────────────────────────────────
  {
    id: 'linkvault',
    title: 'LinkVault',
    description:
      'A bookmark-management app with a Node.js, Express, and MongoDB backend in progress.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB'],
    status: 'in-progress',
    live: null,
    repo: null, // D1 — public WIP repo? or null
  },
  {
    id: 'dayflow',
    title: 'DayFlow',
    description:
      'A student-life management app currently in development.',
    tech: ['React', 'Tailwind CSS'],
    status: 'in-progress',
    live: null,
    repo: null, // D1 — public WIP repo? or null
  },
];
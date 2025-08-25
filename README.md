# Ayesha Nadeem - Portfolio Website

A modern, animated personal portfolio website built with React, TypeScript, and Tailwind CSS featuring a dark theme with smooth animations.

## Features

- **Dark Theme**: Modern dark theme with blue/emerald gradient accents
- **Animated Sections**: Smooth scroll-triggered animations throughout
- **Responsive Design**: Mobile-first responsive layout
- **Modern Stack**: React 18, TypeScript, Tailwind CSS, Vite
- **Interactive Elements**: Hover effects, smooth scrolling navigation
- **Contact Form**: Functional contact form with validation

## Sections

1. **Hero**: Name, tagline, and animated background
2. **About**: Personal introduction with animated text
3. **Skills**: Tech skills grid with hover animations
4. **Projects**: Featured projects showcase
5. **Contact**: Contact form and social links

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone or download this project
2. Install dependencies:
```bash
npm install
```

3. Start development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Build Tool**: Vite
- **Routing**: Wouter
- **State Management**: TanStack Query
- **Icons**: Lucide React

## Customization

To customize this portfolio for your own use:

1. Update personal information in components
2. Replace project images and descriptions
3. Modify contact information
4. Adjust color scheme in `index.css`
5. Update skills list in `SkillsSection.tsx`

## Project Structure

```
portfolio/
├── client/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── hooks/         # Custom hooks
│   │   ├── lib/           # Utilities
│   │   ├── pages/         # Page components
│   │   ├── App.tsx        # Main app component
│   │   ├── index.css      # Global styles & animations
│   │   └── main.tsx       # App entry point
│   └── index.html         # HTML template
├── server/                # Backend files (optional)
└── shared/               # Shared types/schemas
```

## License

MIT License - feel free to use this code for your own portfolio!
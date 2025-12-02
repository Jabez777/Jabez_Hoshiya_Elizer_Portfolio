# Space Portfolio - React.js Version

A modern, space-themed portfolio website built with React.js, Tailwind CSS, and functional components.

## Features

- ✨ Beautiful space-themed design with animated star background
- 🎨 Smooth animations and transitions
- 📱 Fully responsive design
- 🚀 Interactive 3D Spline scene in the Home section
- 📧 Contact form with form validation
- 🎯 Smooth scrolling navigation
- 💫 Intersection Observer animations for scroll-triggered effects

## Components

- **Navbar**: Responsive navigation with mobile menu toggle
- **Home**: Hero section with 3D Spline iframe
- **About**: Skills showcase with animated cards
- **Projects**: Project grid with hover effects
- **Contact**: Contact form and social links
- **StarsBackground**: Animated star field with parallax effect

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### Build for Production

```bash
npm run build
```

This builds the app for production to the `build` folder.

## Technologies Used

- React 18.2.0
- Tailwind CSS 3.3.6
- React Scripts 5.0.1

## Project Structure

```
src/
  components/
    Navbar.jsx
    Home.jsx
    About.jsx
    Projects.jsx
    Contact.jsx
    StarsBackground.jsx
  App.jsx
  index.js
  index.css
public/
  index.html
tailwind.config.js
postcss.config.js
package.json
```

## Customization

- Update the Spline iframe URL in `src/components/Home.jsx`
- Modify project data in `src/components/Projects.jsx`
- Update skills in `src/components/About.jsx`
- Change social links in `src/components/Contact.jsx`
- Customize colors in `tailwind.config.js`

## License

This project is open source and available under the MIT License.


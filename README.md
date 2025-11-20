# Animated Portfolio Website

A modern, fully animated portfolio website built with vanilla HTML, CSS, and JavaScript. Features a mix of subtle and bold animations, easy customization, and a responsive design.

## Features

### Animations
- **Subtle Animations:**
  - Fade-in on scroll (Intersection Observer)
  - Smooth transitions between sections
  - Hover effects on interactive elements
  - Loading screen with fade-out

- **Bold Animations:**
  - Parallax scrolling backgrounds
  - 3D card transforms on hover
  - Particle animation background (canvas-based)
  - Gradient animations
  - Typing text effect
  - Floating elements
  - Scroll-triggered reveal animations

### Sections
1. **Hero/Introduction** - Animated hero section with parallax background, typing effect, and floating avatar
2. **Skills** - Animated skill cards with hover 3D effects
3. **Experience** - Timeline with scroll-triggered animations
4. **Projects** - Project cards with parallax hover effects and modal popups
5. **Contact** - Contact form with animated inputs and social links

## Quick Start

1. **Open the portfolio:**
   - Simply open `index.html` in your web browser
   - Or use a local server:
     ```bash
     # Python 3
     python -m http.server 8000
     
     # Node.js
     npx http-server
     
     # PHP
     php -S localhost:8000
     ```

2. **Access the site:**
   - If using a server: http://localhost:8000
   - If opening directly: file:///path/to/index.html

## Customization Guide

### 1. Update Your Content (data.js)

All portfolio content is stored in `data.js` for easy modification. Simply edit the `portfolioData` object:

#### Profile Information
```javascript
profile: {
  name: "Your Name",
  title: "Your Title",
  bio: "Your bio here...",
  avatar: "👤", // Or use image URL: "https://example.com/avatar.jpg"
  stats: {
    experience: "5+",
    projects: "50+",
    technologies: "20+"
  }
}
```

#### Skills
```javascript
skills: [
  {
    category: "Frontend",
    color: "var(--gradient-1)", // Use CSS variable or hex color
    items: ["React", "Vue.js", "TypeScript"]
  }
]
```

#### Experience
```javascript
experience: [
  {
    company: "Company Name",
    role: "Your Role",
    period: "2022 - Present",
    description: "Job description...",
    achievements: [
      "Achievement 1",
      "Achievement 2"
    ]
  }
]
```

#### Projects
```javascript
projects: [
  {
    title: "Project Name",
    description: "Project description...",
    technologies: ["React", "Node.js"],
    image: "🛒", // Or image URL
    link: "https://project-url.com",
    featured: true // Highlights featured projects
  }
]
```

#### Contact
```javascript
contact: {
  message: "Your contact message...",
  socialLinks: [
    { name: "LinkedIn", icon: "💼", url: "https://linkedin.com/in/yourprofile" },
    { name: "GitHub", icon: "💻", url: "https://github.com/yourusername" }
  ]
}
```

### 2. Customize Colors (styles.css)

Edit the CSS variables at the top of `styles.css`:

```css
:root {
  --primary-color: #6366f1;
  --secondary-color: #8b5cf6;
  --accent-color: #ec4899;
  --bg-dark: #0f172a;
  --bg-darker: #020617;
  --text-primary: #f1f5f9;
  /* ... more variables */
}
```

### 3. Modify Animations

#### Disable Specific Animations

To disable the particle background, comment out in `script.js`:
```javascript
// initParticleSystem();
```

To disable typing effect, comment out:
```javascript
// initTypingEffect();
```

#### Adjust Animation Speed

In `styles.css`, modify transition durations:
```css
--transition-fast: 0.2s ease;
--transition-base: 0.3s ease;
--transition-slow: 0.5s ease;
```

### 4. Add/Remove Sections

1. **Add HTML section** in `index.html`
2. **Add corresponding CSS** in `styles.css`
3. **Add rendering function** in `script.js` (if dynamic content)
4. **Update navigation** in `index.html`

### 5. Customize Typography

Modify font variables in `styles.css`:
```css
:root {
  --font-primary: 'Your Font', sans-serif;
  --font-size-base: 16px;
  --font-size-lg: 1.25rem;
  /* ... */
}
```

## File Structure

```
portfolio-vanilla/
│
├── index.html          # Main HTML structure
├── styles.css          # All styling and animations
├── script.js           # JavaScript functionality
├── data.js            # Portfolio content (easy to edit)
└── README.md          # This file
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance Tips

1. **Optimize Images:** Use compressed images and appropriate formats (WebP, AVIF)
2. **Reduce Particle Count:** In `script.js`, change `particleCount` if performance is an issue
3. **Disable Animations:** Comment out animation functions for slower devices

## Customization Examples

### Change Color Scheme

1. Open `styles.css`
2. Find `:root` variables
3. Update color values:
   ```css
   --primary-color: #your-color;
   --secondary-color: #your-color;
   ```

### Add New Skill Category

1. Open `data.js`
2. Add to `skills` array:
   ```javascript
   {
     category: "New Category",
     color: "var(--gradient-1)",
     items: ["Skill 1", "Skill 2"]
   }
   ```

### Change Hero Background

Edit the `.hero-section` background in `styles.css`:
```css
.hero-section {
  background: your-gradient-or-image;
}
```

## Troubleshooting

### Animations Not Working
- Check browser console for errors
- Ensure `script.js` is loaded after `data.js`
- Verify CSS classes are correctly applied

### Content Not Displaying
- Check `data.js` syntax (valid JSON-like structure)
- Verify element IDs match between HTML and JavaScript
- Check browser console for errors

### Mobile Menu Not Working
- Ensure viewport meta tag is present
- Check JavaScript event listeners
- Verify CSS media queries

## License

This portfolio template is free to use and modify for personal and commercial projects.

## Credits

Built with vanilla JavaScript, CSS3, and HTML5. No frameworks or dependencies required.

## Support

For issues or questions:
1. Check the browser console for errors
2. Verify all files are in the same directory
3. Ensure you're using a modern browser

---

**Enjoy customizing your portfolio!** 🚀


# Design Guide - Portfolio Website

## 1. Images and Visual Elements

### Adding Images

#### Method 1: Local Images
1. Create an `images` folder in your project directory
2. Place your image files (JPG, PNG, GIF) in the folder
3. Reference them in HTML:

```html
<!-- Hero Section Background -->
<section class="section hero" style="background-image: url('images/hero-bg.jpg');">

<!-- Profile Image -->
<img src="images/profile.jpg" alt="Profile" class="profile-image">

<!-- Project Images -->
<div class="project-image">
    <img src="images/project1.jpg" alt="Project 1">
</div>
```

#### Method 2: Online Images
```html
<!-- Unsplash (Free Stock Photos) -->
<img src="https://images.unsplash.com/photo-1234567890" alt="Description">

<!-- Direct URL -->
<img src="https://example.com/image.jpg" alt="Description">
```

### Image Styling Classes

Add these CSS classes to `styles.css`:

```css
/* Profile Image */
.profile-image {
    width: 150px;
    height: 150px;
    border-radius: 50%;
    object-fit: cover;
    border: 4px solid #000000;
    margin: 0 auto 2rem;
    display: block;
}

/* Full Width Image */
.full-width-image {
    width: 100%;
    height: 400px;
    object-fit: cover;
    border-radius: 15px;
    margin: 2rem 0;
}

/* Project Gallery */
.project-gallery {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
    gap: 1rem;
    margin: 1rem 0;
}

.project-gallery img {
    width: 100%;
    height: 200px;
    object-fit: cover;
    border-radius: 10px;
    transition: transform 0.3s ease;
}

.project-gallery img:hover {
    transform: scale(1.05);
}
```

## 2. Color Customization

### Current Black & White Theme
```css
/* Main Colors */
--background-black: #000000;
--text-primary: #000000;
--text-secondary: #333333;
--text-muted: #666666;
--background-white: #ffffff;
--background-light: #f8f8f8;
--border-color: #e0e0e0;
```

### Adding Accent Colors
```css
:root {
    --accent-color: #2563eb;      /* Blue */
    --accent-hover: #1d4ed8;       /* Darker Blue */
    --success-color: #10b981;      /* Green */
    --warning-color: #f59e0b;      /* Orange */
    --error-color: #ef4444;        /* Red */
}
```

## 3. Typography Customization

### Font Families
```css
/* Add to HTML head */
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&display=swap" rel="stylesheet">

/* CSS */
body {
    font-family: 'Noto Sans KR', 'Inter', sans-serif;
}
```

### Text Styling
```css
/* Custom Headings */
.heading-xl {
    font-size: 4rem;
    font-weight: 900;
    line-height: 0.9;
    letter-spacing: -0.03em;
}

.heading-lg {
    font-size: 2.5rem;
    font-weight: 800;
    letter-spacing: -0.02em;
}

.heading-md {
    font-size: 1.5rem;
    font-weight: 700;
    letter-spacing: -0.01em;
}

/* Custom Body Text */
.text-large {
    font-size: 1.2rem;
    font-weight: 500;
    line-height: 1.6;
}

.text-regular {
    font-size: 1rem;
    font-weight: 400;
    line-height: 1.6;
}

.text-small {
    font-size: 0.875rem;
    font-weight: 400;
    line-height: 1.5;
}
```

## 4. Layout Modifications

### Section Layouts

#### Two-Column Layout
```html
<div class="two-column-layout">
    <div class="column-left">
        <h3>Left Content</h3>
        <p>Description text...</p>
    </div>
    <div class="column-right">
        <img src="images/content.jpg" alt="Content">
    </div>
</div>
```

```css
.two-column-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 3rem;
    align-items: center;
}

@media (max-width: 768px) {
    .two-column-layout {
        grid-template-columns: 1fr;
        gap: 2rem;
    }
}
```

#### Grid Layout for Projects
```html
<div class="project-grid-enhanced">
    <div class="project-item">
        <img src="images/project1.jpg" alt="Project 1">
        <div class="project-info">
            <h3>Project Title</h3>
            <p>Project description...</p>
        </div>
    </div>
</div>
```

```css
.project-grid-enhanced {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
}

.project-item {
    background: white;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.2);
    transition: transform 0.3s ease;
}

.project-item:hover {
    transform: translateY(-5px);
}

.project-item img {
    width: 100%;
    height: 200px;
    object-fit: cover;
}

.project-info {
    padding: 1.5rem;
}
```

## 5. Interactive Elements

### Buttons
```html
<button class="btn-primary">Primary Button</button>
<button class="btn-secondary">Secondary Button</button>
<a href="#" class="btn-link">Link Button</a>
```

```css
.btn-primary {
    background: #000000;
    color: white;
    padding: 12px 24px;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-primary:hover {
    background: #333333;
    transform: translateY(-2px);
}

.btn-secondary {
    background: transparent;
    color: #000000;
    padding: 12px 24px;
    border: 2px solid #000000;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-secondary:hover {
    background: #000000;
    color: white;
}
```

### Cards with Images
```html
<div class="image-card">
    <div class="card-image">
        <img src="images/card-bg.jpg" alt="Card Background">
        <div class="card-overlay">
            <h3>Card Title</h3>
        </div>
    </div>
    <div class="card-content">
        <p>Card description...</p>
    </div>
</div>
```

```css
.image-card {
    background: white;
    border-radius: 15px;
    overflow: hidden;
    box-shadow: 0 10px 30px -10px rgba(0, 0, 0, 0.2);
}

.card-image {
    position: relative;
    height: 200px;
}

.card-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.card-overlay {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
    color: white;
    padding: 2rem 1rem 1rem;
}

.card-content {
    padding: 1.5rem;
}
```

## 6. Animation Effects

### Scroll Animations
```javascript
// Add to script.js
const animateOnScroll = () => {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('animate');
        }
    });
};

window.addEventListener('scroll', animateOnScroll);
```

```css
.animate-on-scroll {
    opacity: 0;
    transform: translateY(30px);
    transition: all 0.6s ease;
}

.animate-on-scroll.animate {
    opacity: 1;
    transform: translateY(0);
}
```

## 7. File Organization

```
windsurf_Portfolio/
|-- images/
|   |-- profile/
|   |-- projects/
|   |-- backgrounds/
|   |-- icons/
|-- css/
|   |-- main.css
|   |-- components.css
|   |-- animations.css
|-- js/
|   |-- main.js
|   |-- animations.js
|-- index.html
|-- README.md
|-- DESIGN_GUIDE.md
```

## 8. Best Practices

1. **Image Optimization**: Use WebP format for better performance
2. **Responsive Images**: Use `srcset` for different screen sizes
3. **Loading Performance**: Lazy load images below the fold
4. **Accessibility**: Add alt text to all images
5. **File Naming**: Use descriptive, lowercase names with hyphens

## 9. Quick Start Examples

### Add Profile Image to Hero Section
```html
<div class="hero-content">
    <img src="images/profile/profile.jpg" alt="Profile" class="profile-image">
    <h1 class="hero-title">Your Name</h1>
    <p class="hero-subtitle">Your Title</p>
</div>
```

### Add Project Gallery
```html
<div class="project-gallery">
    <img src="images/projects/project1-1.jpg" alt="Project 1">
    <img src="images/projects/project1-2.jpg" alt="Project 1">
    <img src="images/projects/project1-3.jpg" alt="Project 1">
</div>
```

### Add Background Pattern
```css
.section {
    background: #ffffff url('images/patterns/subtle-pattern.png') repeat;
}
```

This guide provides comprehensive instructions for customizing your portfolio website with images, colors, layouts, and interactive elements.

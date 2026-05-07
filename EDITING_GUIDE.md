# Direct Editing Guide - Portfolio Website

## 1. IDE/Editor Settings

### Recommended Editors
- **Visual Studio Code** (Free)
- **WebStorm** (Paid)
- **Sublime Text** (Free trial)
- **Atom** (Free)

### Essential Extensions (VS Code)
- Live Server - for real-time preview
- Prettier - for code formatting
- Auto Rename Tag - for HTML editing
- CSS Peek - for CSS navigation

## 2. File Structure Overview

```
windsurf_Portfolio/
|-- index.html          # HTML structure
|-- styles.css          # All styling
|-- script.js           # JavaScript functionality
|-- README.md           # Project documentation
|-- DESIGN_GUIDE.md     # Design customization guide
|-- EDITING_GUIDE.md    # This file
```

## 3. Common Quick Edits

### A. Change Text Content
**File**: `index.html`
**Location**: Lines 20-24 (Hero section)
```html
<h1 class="LL">Your Name Here</h1>
<p class="Music, and Another Art.">Your Title Here</p>
```

### B. Change Colors
**File**: `styles.css`
**Location**: Lines 53-56 (Section colors)
```css
.section.hero {
    background: #000000;  /* Change this color */
    color: #ffffff;        /* Change this color */
}
```

### C. Adjust Progress Indicator
**File**: `script.js`
**Location**: Lines 233-239 (Diamond properties)
```javascript
dot.style.cssText = `
    width: 6.5px;           /* Size */
    height: 6.5px;          /* Size */
    background: rgba(255, 255, 255, 0.5);  /* Color */
    transform: rotate(45deg);               /* Shape */
`;
```

### D. Change Scroll Speed
**File**: `script.js`
**Location**: Lines 27-31 (Scroll timing)
```javascript
setTimeout(() => {
    isScrolling = false;
}, 4800);  // Increase for slower, decrease for faster
```

### E. Modify Spacing
**File**: `script.js`
**Location**: Line 226 (Diamond gap)
```javascript
gap: 16px;  // Increase for more spacing, decrease for less
```

## 4. Real-Time Preview Setup

### Method 1: Live Server Extension
1. Install "Live Server" extension in VS Code
2. Right-click `index.html`
3. Select "Open with Live Server"
4. Changes auto-refresh in browser

### Method 2: Python Server
```bash
# In terminal, navigate to project folder
cd windsurf_Portfolio

# Start server
python -m http.server 8000

# Open browser to http://localhost:8000
```

### Method 3: Simple Browser
1. Open `index.html` directly in browser
2. Refresh manually after changes (Ctrl+R / Cmd+R)

## 5. Search & Find Tips

### Find Specific Code
- **Ctrl+F** (Windows) / **Cmd+F** (Mac)
- Search for class names like:
  - `hero-title` - Main title
  - `section-link` - Buttons
  - `progress-dot` - Side indicators

### Replace Multiple Instances
- **Ctrl+H** (Windows) / **Cmd+Option+F** (Mac)
- Useful for changing colors or text throughout

## 6. Common Modifications

### Change Background Video
**File**: `index.html`
**Location**: Line 15-18
```html
<video class="video-background" autoplay muted loop playsinline>
    <source src="YOUR_VIDEO_URL.mp4" type="video/mp4">
</video>
```

### Change Background Image
**File**: `styles.css`
**Location**: Lines 58-63
```css
.section.about {
    background-image: url('YOUR_IMAGE_URL.jpg');
    background-size: cover;
    background-position: center;
}
```

### Add New Section
**File**: `index.html`
**Location**: Before closing `</div>` tag
```html
<section class="section new-section">
    <div class="section-header">
        <h2>New Section Title</h2>
    </div>
    <div class="section-content">
        <p>Your content here</p>
        <a href="#" class="section-link"><span>Link Text</span></a>
    </div>
</section>
```

## 7. Testing Your Changes

### Quick Test Checklist
- [ ] Text appears correctly
- [ ] Colors look good
- [ ] Links work
- [ ] Scroll behavior is smooth
- [ ] Mobile responsive (shrink browser window)
- [ ] No console errors (F12 > Console)

### Browser Developer Tools
- **F12** or **Ctrl+Shift+I** (Windows)
- **Cmd+Option+I** (Mac)
- Use "Elements" tab to inspect and test CSS
- Use "Console" tab to check for errors

## 8. Backup Your Work

### Before Major Changes
```bash
# Create backup folder
mkdir backup
cp -r *.html *.css *.js backup/
```

### Git Version Control (Optional)
```bash
git init
git add .
git commit -m "Initial setup"
```

## 9. Troubleshooting

### Common Issues
1. **Changes not visible**: Clear browser cache (Ctrl+Shift+R)
2. **Broken layout**: Check for missing closing tags
3. **JavaScript errors**: Check browser console (F12)
4. **Images not loading**: Verify file paths

### Reset to Working Version
If something breaks, restore from backup or use:
```bash
git reset --hard HEAD
```

## 10. Quick Reference

| What to Change | File | Line Range |
|----------------|------|------------|
| Main Title | index.html | 20 |
| Subtitle | index.html | 21 |
| Background Colors | styles.css | 53-56 |
| Diamond Size | script.js | 233-234 |
| Scroll Speed | script.js | 30 |
| Button Text | index.html | 25, 49, 84, 136, 173, 196 |

---

**Pro Tip**: Always save files before refreshing browser to see changes!

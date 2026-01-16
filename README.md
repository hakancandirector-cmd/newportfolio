# Hakan Can - Portfolio V2

A minimalist, aesthetically-driven portfolio website inspired by contemporary design studios. Built with pure HTML, CSS, and JavaScript.

## 🎨 Design Philosophy

This portfolio embraces a brutalist, monochromatic aesthetic with:
- Clean, bold typography
- Black and white color palette
- High-contrast imagery
- Grid-based layouts
- Smooth interactions

## 🚀 Features

- **Responsive Design**: Fully responsive across all devices
- **Smooth Scrolling**: Elegant navigation between sections
- **Performance Optimized**: Fast loading with lazy image loading
- **Accessibility**: Semantic HTML and ARIA labels
- **Modern Animations**: Subtle fade-in effects and hover interactions
- **Clean Code**: Well-organized and commented codebase

## 📁 Project Structure

```
V2/
├── index.html          # Main HTML file
├── styles.css          # All styling
├── script.js           # JavaScript functionality
├── assets/
│   └── images/         # Portfolio images
│       ├── hero-1.jpg
│       ├── hero-2.jpg
│       ├── hero-3.jpg
│       ├── hero-4.jpg
│       ├── studio.jpg
│       ├── project-1-1.jpg
│       ├── project-1-2.jpg
│       ├── project-1-3.jpg
│       ├── work-1.jpg through work-6.jpg
│       └── README.md   # Image guidelines
└── README.md           # This file
```

## 🛠️ Setup

1. **Clone or download** the project to your local machine

2. **Add your images** to the `assets/images/` folder following the naming convention in `/assets/images/README.md`

3. **Open** `index.html` in your browser, or use a local server:

   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Using PHP
   php -S localhost:8000
   
   # Using Node.js (with http-server)
   npx http-server
   ```

4. **View** your portfolio at `http://localhost:8000`

## 🎯 Customization

### Content

Edit `index.html` to update:
- Your name and tagline
- Studio description
- Team members
- Project details
- Contact information

### Styling

Edit `styles.css` to customize:
- Colors (see CSS variables at the top)
- Typography
- Spacing
- Layout breakpoints

### Images

Replace placeholder images in `assets/images/` with your own work. Recommended specifications:
- **Format**: JPG or PNG
- **Quality**: Optimized for web (60-80% compression)
- **Dimensions**: Minimum 1200px on longest side
- **Style**: Black & white or desaturated for design consistency

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## ⚡ Performance Tips

1. **Optimize images** before uploading:
   ```bash
   # Example with ImageMagick
   convert input.jpg -quality 75 -resize 1200x output.jpg
   ```

2. **Use WebP format** for better compression:
   ```bash
   cwebp -q 80 input.jpg -o output.webp
   ```

3. **Enable caching** when deploying to a web server

4. **Use a CDN** for faster global delivery

## 🌐 Deployment

### GitHub Pages

1. Push your code to a GitHub repository
2. Go to Settings > Pages
3. Select your branch (usually `main`)
4. Your site will be live at `https://yourusername.github.io/repository-name`

### Netlify

1. Drag and drop the folder to [Netlify](https://www.netlify.com/)
2. Your site is live instantly with a custom URL

### Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run `vercel` in the project directory
3. Follow the prompts

## 📝 Content Credits

- Design inspired by contemporary studio aesthetics
- Typography: Space Grotesk (Google Fonts)
- Icons: Custom SVG

## 📧 Contact

For questions or collaborations:
- Email: hakan.can@me.com
- Instagram: [@hakancandirector](https://www.instagram.com/hakancandirector)

## 📄 License

This project is open source and available for personal use. Feel free to customize it for your own portfolio.

---

**Built with ❤️ by Hakan Can**

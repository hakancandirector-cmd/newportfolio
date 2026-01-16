# Image Assets Directory

Place your portfolio images in this directory with the following naming convention:

## Required Images:

### Hero Section (4 images)
- `hero-1.jpg` - First hero image
- `hero-2.jpg` - Second hero image
- `hero-3.jpg` - Third hero image
- `hero-4.jpg` - Fourth hero image

### Studio Section
- `studio.jpg` - Studio workspace image

### Featured Project (Green Rides)
- `project-1-1.jpg` - First project image
- `project-1-2.jpg` - Second project image
- `project-1-3.jpg` - Third project image

### Work Grid (6 images)
- `work-1.jpg` - Phrasing
- `work-2.jpg` - Commercial
- `work-3.jpg` - Film
- `work-4.jpg` - Green Ride
- `work-5.jpg` - Folder
- `work-6.jpg` - Bank Stationery

## Image Guidelines:

- **Format**: JPG, PNG, or WebP
- **Dimensions**: Minimum 1200px on the longest side
- **Aspect Ratios**: 
  - Hero images: 3:4 (portrait)
  - Studio image: 16:10 (landscape)
  - Project images: 3:4 (portrait)
  - Grid images: 3:4 (portrait)
- **Optimization**: Compress images for web (60-80% quality)
- **Style**: Black & white or desaturated for consistency with design

## Converting Your Images:

You can use this ImageMagick command to convert and optimize:
```bash
convert input.jpg -resize 1200x1600^ -gravity center -extent 1200x1600 -quality 75 output.jpg
```

Or for batch conversion:
```bash
for img in *.jpg; do convert "$img" -resize 1200x1600^ -gravity center -extent 1200x1600 -quality 75 "optimized-$img"; done
```

# Images Folder Structure Guide

## Overview
All images used in the website have been organized into a dedicated `images/` folder for better project organization and maintainability.

## Folder Structure
```
gush assignment/
├── images/
│   ├── logo.png
│   ├── logo1.png
│   └── fishnet.jpg
├── index.html
├── styles.css
├── script.js
└── ...
```

## Image Files Required

### 1. **logo.png** (Required)
- **Usage**: Navbar logo, sticky header logo, footer logo
- **Dimensions**: Recommended 200x50px or similar aspect ratio
- **Format**: PNG with transparency
- **Description**: Main company logo (Mangalam Pipes / Rope Pipes)
- **Locations Used**:
  - Header navbar (line 17)
  - Sticky header (line 43)
  - Footer (line 815)

### 2. **logo1.png** (Required)
- **Usage**: Trusted/partner company logos in the "Trusted Brands" section
- **Dimensions**: Square (100x100px) or similar
- **Format**: PNG with transparency
- **Description**: Partner/competitor company logos
- **Locations Used**:
  - Trusted brands section (lines 141-145)
  - Total of 5 instances

### 3. **fishnet.jpg** (Required)
- **Usage**: Application carousel images
- **Dimensions**: Recommended 400x300px or similar aspect ratio
- **Format**: JPG
- **Description**: Industry/application showcase images
- **Locations Used**:
  - Applications carousel section (lines 386, 396, 406, 416, 426)
  - Total of 5 instances

## How Images Are Referenced

All images are now referenced using relative paths from the root directory:
```html
<!-- Example -->
<img src="images/logo.png" alt="Mangalam Pipes">
<img src="images/logo1.png" alt="Euroflex">
<img src="images/fishnet.jpg" alt="Fishnet Manufacturing">
```

## Adding New Images

To add new images:
1. Place the image file in the `images/` folder
2. Reference it in HTML using: `src="images/filename.extension"`
3. Always include descriptive `alt` text for accessibility

## Image Best Practices

- **File Size**: Keep images optimized (compress when possible)
- **Format**: 
  - Use PNG for logos with transparency
  - Use JPG for photos
  - Use WebP for better compression (with fallback)
- **Naming**: Use lowercase, descriptive names (e.g., `hero-image.jpg`, `company-logo.png`)
- **Accessibility**: Always include meaningful `alt` attributes
- **Responsive Images**: Consider using srcset for different screen sizes

## Current Image Usage Summary

| Image | Type | Usage | Quantity |
|-------|------|-------|----------|
| logo.png | PNG | Main logos | 3 |
| logo1.png | PNG | Partner logos | 5 |
| fishnet.jpg | JPG | Carousel images | 5 |
| **Total** | - | - | **13** |

## Notes

- The hero section currently uses Unsplash images via URL (not local)
- To use local images for the hero carousel, update the image URLs in `script.js` (lines 27-30)
- All responsive styles are configured to work with any image dimensions

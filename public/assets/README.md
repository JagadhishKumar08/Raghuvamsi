# Assets Directory

## 📹 Video Setup Instructions

To complete the Hero Section and About Section setup, please add your video files to this directory:

### Required Files:

1. **hero-video.mp4** - Hero section background video
   - Place your aerospace/aircraft landing video here
   - Recommended specs:
     - Format: MP4 (H.264 codec)
     - Resolution: 1920x1080 or higher
     - File size: Optimized for web (< 10MB if possible)
     - Duration: 10-30 seconds (will loop)

2. **hero-poster.png** (Optional but recommended)
   - A fallback poster image shown before video loads
   - Should be a frame from your video or relevant image
   - Format: PNG or JPG
   - Resolution: 1920x1080

3. **about-bg.mp4** - About section background video
   - Place your factory/manufacturing/precision engineering video here
   - Recommended specs:
     - Format: MP4 (H.264 codec)
     - Resolution: 1920x1080 or higher
     - File size: Optimized for web (< 10MB if possible)
     - Duration: 10-30 seconds (will loop)
     - Theme: Factory floor, precision machining, aerospace manufacturing

4. **whatwedo-bg.mp4** - What We Do section background video
   - Place your aerospace machining/CNC operations video here
   - Recommended specs:
     - Format: MP4 (H.264 codec)
     - Resolution: 1920x1080 or higher
     - File size: Optimized for web (< 10MB if possible)
     - Duration: 10-30 seconds (will loop)
     - Theme: CNC machining, precision tools, aerospace manufacturing processes

### How to Add Files:

1. Copy your hero video to: `public/assets/hero-video.mp4`
2. Copy your poster image to: `public/assets/hero-poster.png`
3. Copy your about video to: `public/assets/about-bg.mp4`
4. Copy your what we do video to: `public/assets/whatwedo-bg.mp4`
5. Copy product images to: `public/assets/products/` folder

### File Structure:
```
public/
└── assets/
    ├── hero-video.mp4        ← Hero section video
    ├── hero-poster.png       ← Hero poster image
    ├── about-bg.mp4          ← About section video
    ├── whatwedo-bg.mp4       ← What We Do section video
    └── products/
        ├── aerospace.jpg     ← Aerospace product image
        ├── defence.jpg       ← Defence product image
        ├── robotics.jpg      ← Robotics product image
        ├── space.jpg         ← Space product image
        ├── uavs.jpg          ← UAVs product image
        └── oilgas.jpg        ← Oil & Gas product image
```

### Testing:

After adding the files, run:
```bash
npm run dev
```

The video should autoplay in the hero section with the text overlay "Creating value with precision."

### Troubleshooting:

- If video doesn't play, check the file path and format
- Ensure the video file is not too large (compress if needed)
- Test in multiple browsers (Chrome, Firefox, Safari)
- Check browser console for any errors

### Alternative: Using a Placeholder

If you don't have the video yet, you can use a free stock video from:
- Pexels: https://www.pexels.com/videos/
- Pixabay: https://pixabay.com/videos/
- Coverr: https://coverr.co/

Search for "aerospace", "manufacturing", or "precision engineering" videos.

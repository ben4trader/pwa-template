# App Icons

This template requires app icons for PWA functionality.

## Required Icons

Place these PNG files in this directory:

- `icon-192x192.png` - 192×192 pixels
- `icon-256x256.png` - 256×256 pixels
- `icon-384x384.png` - 384×384 pixels
- `icon-512x512.png` - 512×512 pixels

## Quick Generation

### Option 1: Online Tools (Recommended)

**PWA Asset Generator:**
1. Go to https://www.pwabuilder.com/imageGenerator
2. Upload your logo/icon (512×512 or larger)
3. Download the generated icons
4. Place them in this directory

**RealFaviconGenerator:**
1. Go to https://realfavicongenerator.net/
2. Upload your icon
3. Generate all sizes
4. Download and extract to this directory

### Option 2: Manual Creation

Using Figma, Sketch, or Photoshop:
1. Create a 512×512 canvas
2. Design your icon (keep it simple)
3. Export at different sizes:
   - 192×192
   - 256×256
   - 384×384
   - 512×512
4. Save as PNG with transparency (if needed)

### Option 3: Placeholder Icons

For testing purposes, you can use simple colored squares:

```bash
# Using ImageMagick (if installed)
convert -size 192x192 xc:#667eea public/icon-192x192.png
convert -size 256x256 xc:#667eea public/icon-256x256.png
convert -size 384x384 xc:#667eea public/icon-384x384.png
convert -size 512x512 xc:#667eea public/icon-512x512.png
```

Or use an online placeholder generator like https://placeholder.com/

## Icon Guidelines

**Design Tips:**
- Use simple, recognizable designs
- Avoid small text (unreadable at small sizes)
- Use solid backgrounds or transparency
- Ensure good contrast
- Test at different sizes

**Maskable Icons:**
- Include a safe zone (80% of canvas)
- Test with https://maskable.app/
- Add `"purpose": "any maskable"` to manifest

## After Adding Icons

1. Update `public/manifest.json` if you changed icon names
2. Test the PWA install prompt
3. Verify icons appear correctly on home screen
4. Check Lighthouse PWA audit

## Need Help?

See [PWA.md](../PWA.md) for complete PWA documentation.

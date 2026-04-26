# How to Add Event Images

## Adding Images to the Gallery

1. **Place your images in this folder** (`public/events/`)
   - Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`
   - Recommended size: 1200x900px (4:3 aspect ratio)
   - File size: Keep under 500KB for optimal performance

2. **Update the image list** in `components/PreviousEvents.tsx`

   Open the file and find the `eventImages` array:

   ```typescript
   const eventImages: EventImage[] = [
     { src: '/events/event-1.jpg', alt: 'Hack-Code 2025 Opening Ceremony', caption: 'Opening Ceremony 2025' },
     { src: '/events/event-2.jpg', alt: 'Participants competing in CTF', caption: 'Live Competition' },
     // Add more images here...
   ];
   ```

3. **Add new images** by following this pattern:

   ```typescript
   { 
     src: '/events/your-image.jpg', 
     alt: 'Descriptive text for accessibility', 
     caption: 'Display caption' 
   }
   ```

## Example

If you add `photo-from-2024.jpg`:

```typescript
const eventImages: EventImage[] = [
  { src: '/events/event-1.jpg', alt: 'Hack-Code 2025 Opening Ceremony', caption: 'Opening Ceremony 2025' },
  { src: '/events/photo-from-2024.jpg', alt: 'Competitors at terminals', caption: '2024 Competition Highlights' },
  // ... rest of images
];
```

## Features

- ✅ Responsive grid layout (3 columns on desktop, 1-2 on mobile)
- ✅ Hover effects with zoom and overlay
- ✅ Click to view full-size image in modal
- ✅ Automatic fallback for missing images
- ✅ SEO-friendly with alt text

## Tips

- Use descriptive alt text for accessibility
- Keep captions short and engaging
- Organize images chronologically or by event
- Test images appear correctly before going live

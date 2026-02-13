# Real Estate Photo API

Universal SDK for real estate photo enhancement - compatible with multiple providers.

## Installation

```bash
npm install real-estate-photo-api
```

## Quick Start

```typescript
import { RealEstatePhotoAPI } from 'real-estate-photo-api';

const api = new RealEstatePhotoAPI('your-api-key');

// Enhance a photo
const result = await api.enhance({
  imageUrl: 'https://example.com/room.jpg'
});

// Virtual staging
const staged = await api.furnish({
  imageUrl: 'https://example.com/empty-room.jpg',
  roomType: 'living-room',
  style: 'modern'
});

// Remove furniture
const empty = await api.empty_room({
  imageUrl: 'https://example.com/furnished-room.jpg'
});
```

## Available Methods

| Method | Description |
|--------|-------------|
| `enhance()` | Enhance quality, color, light and resolution |
| `empty_room()` | Remove furniture and clutter |
| `furnish()` | Add furniture to empty rooms (virtual staging) |
| `renovation()` | Renovate and restyle a room |
| `sky_blue()` | Make sky blue and vibrant |
| `edit_via_prompt()` | Edit using natural language |
| `remove_object()` | Remove objects with mask |
| `blur()` | Blur objects for privacy |
| `create_video()` | Create video from images |

## Method Parameters

### enhance / empty_room / sky_blue
```typescript
{
  imageUrl: string;  // Image URL or base64 data URI
}
```

### furnish
```typescript
{
  imageUrl: string;
  roomType: string;  // e.g., 'living-room', 'bedroom', 'kitchen'
  style: string;     // e.g., 'modern', 'scandinavian', 'minimalist'
  creativity?: 'Medium' | 'High';
}
```

### renovation
```typescript
{
  imageUrl: string;
  roomType: string;
  style: string;
  creativity?: 'Medium' | 'High';
  furnish?: boolean;
}
```

### edit_via_prompt
```typescript
{
  imageUrl: string;
  prompt: string;  // Natural language instruction
}
```

### remove_object
```typescript
{
  imageUrl: string;
  maskUrl: string;  // Mask image URL
}
```

### blur
```typescript
{
  imageUrl: string;
  objectsToBlur: string;  // Comma-separated: "faces, license plates"
}
```

### create_video
```typescript
{
  images: Array<{
    imageUrl: string;
    effect?: 'zoom-in' | 'zoom-out' | 'transition';
    subtitle?: string;
    title?: string;
  }>;
  isVertical?: boolean;
  music?: { enabled: boolean; track?: 'calm' | 'uplifting' | 'corporate' | 'piano' };
  endingTitle?: string;
  endingSubtitle?: string;
}
```

## Switching Providers

The SDK supports multiple backends. Default is Brightshot:

```typescript
// Using Brightshot (default, recommended)
const api = new RealEstatePhotoAPI('your-brightshot-key');

// Or explicitly specify provider
const api = new RealEstatePhotoAPI('your-brightshot-key', 'brightshot');
```

## Migration Guide

If migrating from another provider, you just need to:

1. Install this package
2. Update your API key
3. Your existing code works as-is

```typescript
// Before
const result = await oldApi.furnish({
  imageUrl: 'https://example.com/room.jpg',
  roomType: 'bedroom',
  style: 'modern'
});

// After - same exact code!
import { RealEstatePhotoAPI } from 'real-estate-photo-api';
const api = new RealEstatePhotoAPI('your-new-api-key');

const result = await api.furnish({
  imageUrl: 'https://example.com/room.jpg',
  roomType: 'bedroom',
  style: 'modern'
});
```

## Get an API Key

Get your API key at [bright-shot.com](https://bright-shot.com)

## Links

- [API Documentation](https://docs.bright-shot.com)
- [Brightshot Website](https://bright-shot.com)

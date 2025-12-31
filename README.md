# News Component

A modern, responsive News component built with React, TypeScript, and Tailwind CSS. It features a featured article layout, category filtering, search functionality, and full dark mode support.

## Features

- 📰 **Featured Article**: Dynamic layout that highlights the latest news item.
- 🔍 **Real-time Search**: Instant filtering of articles by title or excerpt.
- 🏷️ **Category Filtering**: Easily navigate through different news topics.
- 📱 **Fully Responsive**: Optimized for mobile, tablet, and desktop views.
- 🌙 **Dark Mode**: Seamlessly integrates with dark theme environments.
- 🎨 **Tailwind Powered**: Easy to customize using utility classes.

## Installation

```bash
pnpm add lucide-react clsx tailwind-merge
```

## Usage

```tsx
import { News } from './components/News';

function App() {
  return (
    <div className="h-screen w-screen">
      <News title="Global Tech Daily" />
    </div>
  );
}
```

## Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `items` | `NewsItem[]` | `DEFAULT_NEWS` | Array of news articles to display |
| `title` | `string` | `"Latest News"` | Header title |
| `className` | `string` | `undefined` | Additional CSS classes for the container |

### NewsItem Interface

```typescript
export interface NewsItem {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  imageUrl: string;
  trending?: boolean;
}
```

## Dependencies

- `lucide-react`: For iconography
- `clsx` & `tailwind-merge`: For clean class management
- `tailwind-css`: For styling

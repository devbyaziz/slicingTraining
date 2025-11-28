# Slicing Training Project

Project React + TypeScript untuk belajar slicing design dari Figma menjadi kode production-ready.

## Quick Start

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Build untuk production
npm run build
```

Server akan jalan di: **http://localhost:5173/**

## Struktur Folder

### `src/components/`

Tempat untuk semua komponen React yang Anda buat.

**Apa yang diisi:**

- Komponen UI yang bisa dipakai ulang
- Komponen layout (Header, Footer, Sidebar)
- Komponen custom untuk fitur spesifik

**Contoh:**

```
components/
├── ui/               # shadcn/ui components (sudah ada)
├── layout/           # Layout components
│   ├── Header.tsx
│   └── Footer.tsx
└── ProductCard.tsx   # Custom components
```

### `src/pages/`

Halaman-halaman utama aplikasi.

**Apa yang diisi:**

- Setiap halaman yang bisa diakses via route
- Halaman landing, dashboard, about, contact, dll
- Satu file = satu halaman

**Contoh:**

```
pages/
├── Home.tsx
├── About.tsx
├── Products.tsx
└── Contact.tsx
```

### `src/routes/`

Konfigurasi routing aplikasi.

**Apa yang diisi:**

- Definisi route path dan component
- Nested routes
- Protected routes (jika butuh authentication)

**File utama:** `index.tsx`

### `src/lib/`

Utility functions dan helper functions.

**Apa yang diisi:**

- `utils.ts` - Helper untuk styling (cn function)
- `helpers.ts` - Format date, currency, string, dll
- Custom utilities sesuai kebutuhan project

**Contoh:**

```typescript
// helpers.ts
export const formatPrice = (price: number) => {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
  }).format(price)
}
```

### `src/config/`

Konfigurasi dan konstanta aplikasi.

**Apa yang diisi:**

- `constants.ts` - Konstanta global (app name, version, dll)
- `api.ts` - Base URL API, endpoints, timeout
- Environment-specific config

**Contoh:**

```typescript
// constants.ts
export const APP_NAME = 'My App'
export const MAX_FILE_SIZE = 5 * 1024 * 1024 // 5MB

// api.ts
export const API_ENDPOINTS = {
  users: '/api/users',
  products: '/api/products',
}
```

### `src/stores/`

State management dengan Zustand.

**Apa yang diisi:**

- Global state yang perlu diakses di banyak component
- User state, cart state, theme state, dll
- Satu store per domain logic

**Contoh:**

```typescript
// cartStore.ts
export const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({ items: [...state.items, item] })),
  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((item) => item.id !== id),
    })),
}))
```

### `src/hooks/`

Custom React hooks.

**Apa yang diisi:**

- Reusable logic yang menggunakan React hooks
- `useMediaQuery`, `useLocalStorage`, `useDebounce`, dll
- Business logic yang bisa di-share

**Contoh:**

```typescript
// useDebounce.ts
export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value)

  useEffect(() => {
    const handler = setTimeout(() => setDebouncedValue(value), delay)
    return () => clearTimeout(handler)
  }, [value, delay])

  return debouncedValue
}
```

### `src/types/`

TypeScript type definitions & interfaces.

**Apa yang diisi:**

- Interface untuk data models
- Type untuk props component
- Enum dan custom types
- API response types

**Contoh:**

```typescript
// types/index.ts
export interface User {
  id: string
  name: string
  email: string
  avatar?: string
}

export interface Product {
  id: string
  name: string
  price: number
  image: string
  category: string
}

export type UserRole = 'admin' | 'user' | 'guest'
```

### `public/`

Static assets yang tidak di-process oleh Vite.

**Apa yang diisi:**

- Images, icons, fonts
- favicon.ico
- robots.txt, manifest.json
- File static lainnya

**Note:** File di sini bisa diakses langsung via URL (contoh: `/logo.png`)

## UI Components (shadcn/ui)

Sudah tersedia 16 komponen siap pakai

**Cara pakai:**

```typescript
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

function MyComponent() {
  return (
    <Card>
      <Button>Click Me</Button>
    </Card>
  )
}
```

## Tech Stack

- **React 18** + TypeScript
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **shadcn/ui** - UI components
- **React Router** - Routing
- **Zustand** - State management
- **React Hook Form + Zod** - Forms & validation
- **TanStack Query** - Data fetching
- **Framer Motion** - Animations
- **Lucide React** - Icons

## Commands

```bash
npm run dev      # Development server
npm run build    # Production build
npm run preview  # Preview production build
npm run lint     # Lint code
```

## Resources

- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com/docs/components)
- [React Router](https://reactrouter.com/)
- [Zustand](https://zustand-demo.pmnd.rs/)



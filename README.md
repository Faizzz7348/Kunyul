# Sidebar Component

Projek ini mengandungi implementasi sidebar seperti di [shadcn/ui](https://ui.shadcn.com/docs/components/sidebar).

## Fitur

- ✅ Sidebar collapsible (boleh dikecilkan menjadi icon)
- ✅ Responsif untuk mobile dan desktop
- ✅ Support untuk dark mode
- ✅ Keyboard shortcut (Cmd/Ctrl + B) untuk toggle sidebar
- ✅ Animasi smooth
- ✅ Tooltip pada collapsed state
- ✅ Mobile sheet overlay

## Cara Guna

### 1. Install dependencies

```bash
npm install
```

### 2. Jalankan development server

```bash
npm run dev
```

### 3. Buka browser

```
http://localhost:3000
```

## Struktur Komponen

- `SidebarProvider` - Context provider untuk state sidebar
- `Sidebar` - Komponen utama sidebar
- `SidebarHeader` - Header sidebar
- `SidebarContent` - Content area sidebar
- `SidebarFooter` - Footer sidebar
- `SidebarMenu` - Menu container
- `SidebarMenuItem` - Menu item
- `SidebarMenuButton` - Button untuk menu item
- `SidebarTrigger` - Button untuk toggle sidebar
- `SidebarInset` - Main content area
- `SidebarRail` - Rail untuk resize sidebar

## Contoh Penggunaan

```tsx
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"

export default function Layout() {
  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent>
          {/* Sidebar content */}
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <SidebarTrigger />
        {/* Main content */}
      </SidebarInset>
    </SidebarProvider>
  )
}
```

## Teknologi

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Radix UI
- Lucide Icons
# Theme System Documentation

## 📚 Overview

This project implements a sophisticated, production-ready theme system that supports:
- **Light/Dark Mode Toggle** - Switch between light and dark color schemes
- **Multiple Color Themes** - Choose from preset themes or create custom ones
- **Server-Side Rendering (SSR) Support** - Themes work seamlessly with Next.js SSR
- **Persistent Storage** - Themes are saved in both cookies (for SSR) and secure storage (for client-side)
- **Real-time Synchronization** - Automatic sync between cookies and storage

---

## 🏗️ Architecture Overview

The theme system uses a **dual-layer architecture**:

1. **Light/Dark Mode Layer** (handled by `next-themes`)
   - Controls the base `light` or `dark` class on the `<html>` element
   - Stored in cookies for SSR compatibility

2. **Color Theme Layer** (handled by custom Zustand store)
   - Controls the actual color palette (Default, Spotify, Ocean, etc.)
   - Each theme has separate color sets for light and dark modes
   - Stored in both cookies and secure storage

---

## 📁 File Structure

```
src/
├── app/
│   └── layout.tsx                    # Root layout with theme initialization
├── providers/
│   └── index.tsx                     # Theme providers and sync logic
├── features/
│   └── theme/
│       ├── components/
│       │   ├── theme-script.tsx      # Server-side theme injection
│       │   ├── theme-toggle.tsx      # Light/Dark mode toggle button
│       │   ├── theme-selector.tsx    # Color theme selector dropdown
│       │   └── theme-editor/          # Theme customization UI
│       ├── stores/
│       │   └── theme-store.ts        # Zustand store for theme state
│       ├── constants/
│       │   └── theme-presets.ts       # Predefined theme configurations
│       ├── types/
│       │   └── theme.types.ts         # TypeScript type definitions
│       └── utils/
│           └── theme-storage.ts       # Storage utilities
├── config/
│   └── brand.ts                      # Brand configuration (storage keys)
└── lib/
    └── secure-storage.ts             # Secure storage wrapper
```

---

## 🔑 Key Components Explained

### 1. **Root Layout (`src/app/layout.tsx`)**

**Purpose**: Initializes theme on the server side to prevent flash of unstyled content (FOUC).

**How it works**:
```tsx
// Reads theme from cookies on the server
const theme = cookieStore.get(`${brandConfig.storagePrefix}_theme`)?.value || "light";

// Injects theme script before React hydration
const themeScript = await ThemeScript();

return (
  <html lang="en" className={theme} suppressHydrationWarning>
    <head>{themeScript}</head>
    {/* ... */}
  </html>
);
```

**Key Points**:
- `suppressHydrationWarning` prevents React warnings about mismatched server/client HTML
- `ThemeScript` injects CSS variables immediately, before React loads
- Theme class (`light`/`dark`) is set on `<html>` element

---

### 2. **Theme Script (`src/features/theme/components/theme-script.tsx`)**

**Purpose**: Server-side component that generates inline CSS with theme variables.

**How it works**:
1. Reads cookies on the server to get:
   - Active theme ID (`active_theme_id`)
   - Full theme config (`theme_config`)
   - Light/Dark mode (`theme`)
2. Parses the theme configuration
3. Generates CSS custom properties based on current mode
4. Returns a `<style>` tag with all CSS variables

**Example Output**:
```css
:root {
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  --primary: oklch(0.8 0.15 90);
  /* ... 30+ more variables */
}
```

**Why it's needed**: 
- Prevents FOUC (Flash of Unstyled Content)
- Ensures theme is applied before JavaScript loads
- Critical for SSR performance

---

### 3. **Providers (`src/providers/index.tsx`)**

**Purpose**: Sets up theme providers and synchronization logic.

#### **NextThemesProvider**
```tsx
<NextThemesProvider
  attribute="class"           // Adds "light" or "dark" class to <html>
  defaultTheme="light"        // Default mode
  enableSystem={false}         // Don't use system preference
  disableTransitionOnChange   // Prevent flash during theme change
  storageKey={getCookieKey("theme")}  // Cookie key for persistence
  enableColorScheme={false}    // Don't set meta color-scheme
>
```

**What it does**:
- Manages light/dark mode state
- Adds/removes `dark` class on `<html>` element
- Persists preference in cookies

#### **ThemeSync Component**

**Purpose**: Synchronizes theme state between cookies and secure storage.

**How it works**:
1. **On Mount**: 
   - Checks cookies for `active_theme_id` and `theme_config`
   - Checks secure storage for the same values
   - Resolves conflicts (cookie takes priority for SSR)
   - Applies the resolved theme

2. **Mutation Observer**:
   - Watches for changes to `<html>` class attribute
   - When `light`/`dark` class changes, updates both cookies and storage
   - Re-applies current color theme with new mode

**Why both cookies and storage?**
- **Cookies**: Accessible on server (for SSR)
- **Secure Storage**: More secure, encrypted storage for sensitive data
- **Sync**: Ensures consistency between server and client

---

### 4. **Theme Store (`src/features/theme/stores/theme-store.ts`)**

**Purpose**: Centralized state management for themes using Zustand.

**Key State**:
```typescript
{
  themes: ThemeConfig[];        // All available themes
  activeThemeId: string;         // Currently active theme ID
}
```

**Key Methods**:

#### `setActiveTheme(id: string)`
- Sets a theme as active
- Updates both cookies and storage
- Applies theme CSS variables immediately

#### `applyTheme(theme: ThemeConfig)`
- Injects CSS variables into document
- Detects current light/dark mode
- Applies appropriate color set (light or dark)
- Updates cookies with theme config

#### `createTheme(name, colors, radius)`
- Creates a new custom theme
- Generates unique ID
- Saves to storage
- Returns the new theme

#### `updateTheme(id, updates)`
- Updates an existing theme
- If it's the active theme, re-applies it
- Saves changes to storage

#### `deleteTheme(id)`
- Removes a theme (can't delete "default")
- If deleted theme was active, switches to default

---

### 5. **Theme Presets (`src/features/theme/constants/theme-presets.ts`)**

**Purpose**: Defines all predefined themes.

**Available Themes**:
- `default` - Standard light/dark theme
- `spotify` - Green-themed (Spotify-inspired)
- `neo-brutalism` - Bold, high-contrast theme
- `ocean` - Blue-themed
- `sunset` - Orange/red-themed
- `midnight` - Dark purple-themed
- `rose` - Pink-themed
- `forest` - Green/nature-themed
- `purple` - Purple-themed
- `amber` - Yellow/orange-themed

**Color Format**: Uses `oklch()` color space
- **L** (Lightness): 0-1
- **C** (Chroma): 0-0.4 (saturation)
- **H** (Hue): 0-360 (color)

**Example**:
```typescript
primary: "oklch(0.8 0.15 90)"
//        ↑    ↑   ↑   ↑
//        |    |   |   └─ Hue (90 = yellow-green)
//        |    |   └───── Chroma (0.15 = moderate saturation)
//        |    └────────── Lightness (0.8 = bright)
//        └─────────────── Color function
```

---

### 6. **Theme Storage (`src/features/theme/utils/theme-storage.ts`)**

**Purpose**: Manages loading and saving themes.

**How it works**:
- **Load**: Combines preset themes with custom themes from storage
- **Save**: Only saves custom themes (presets are hardcoded)
- Uses secure storage for persistence

**Why separate presets and custom?**
- Presets are always available (can't be deleted)
- Custom themes are user-created and can be modified/deleted
- Presets are updated with code, custom themes are stored separately

---

### 7. **Theme Toggle (`src/features/theme/components/theme-toggle.tsx`)**

**Purpose**: Button to switch between light and dark mode.

**How it works**:
- Uses `useTheme()` from `next-themes`
- Toggles between `light` and `dark`
- Shows moon icon in light mode, sun icon in dark mode
- Uses `useIsMounted()` to prevent hydration mismatch

---

### 8. **Theme Selector (`src/features/theme/components/theme-selector.tsx`)**

**Purpose**: Dropdown to select color theme.

**How it works**:
- Uses `useThemeStore()` to get all themes
- Shows current active theme
- When changed, calls `setActiveTheme()` which:
  - Updates store
  - Applies CSS variables
  - Saves to cookies and storage

---

## 🔄 Data Flow

### **Initial Load (Server-Side)**
```
1. layout.tsx reads cookies
2. Gets theme mode (light/dark) and theme config
3. ThemeScript generates CSS variables
4. HTML sent to client with theme already applied
```

### **Client Hydration**
```
1. React hydrates
2. Providers initialize
3. ThemeSync checks cookies vs storage
4. Resolves any conflicts
5. Applies theme if needed
```

### **Theme Change (Client-Side)**
```
1. User clicks theme toggle/selector
2. Store updates state
3. applyTheme() injects new CSS variables
4. Cookies updated
5. Storage updated
6. MutationObserver detects class change
7. Syncs to storage
```

---

## 🗄️ Storage Strategy

### **Cookies** (for SSR)
- `{prefix}_theme` - Light/dark mode (`"light"` or `"dark"`)
- `{prefix}_active_theme_id` - Active color theme ID (e.g., `"spotify"`)
- `{prefix}_theme_config` - Full theme configuration (JSON string)

**Why cookies?**
- Accessible on server-side
- Sent with every request
- Works with SSR/SSG

### **Secure Storage** (for client-side)
- `{prefix}_theme` - Light/dark mode
- `{prefix}_active_theme_id` - Active theme ID
- `{prefix}_themes` - Array of custom themes

**Why secure storage?**
- Encrypted storage
- More secure than localStorage
- Better for sensitive data

### **Synchronization**
- Cookie values take priority (for SSR)
- Changes sync bidirectionally
- MutationObserver watches for DOM changes
- Automatic conflict resolution

---

## 🎨 CSS Variables

The theme system uses CSS custom properties (variables) for all colors:

```css
:root {
  /* Base */
  --radius: 0.625rem;
  --background: oklch(1 0 0);
  --foreground: oklch(0.145 0 0);
  
  /* Components */
  --card: oklch(1 0 0);
  --card-foreground: oklch(0.145 0 0);
  --popover: oklch(1 0 0);
  --popover-foreground: oklch(0.145 0 0);
  
  /* Actions */
  --primary: oklch(0.8 0.15 90);
  --primary-foreground: oklch(0.145 0 0);
  --secondary: oklch(0.97 0 0);
  --secondary-foreground: oklch(0.205 0 0);
  
  /* States */
  --muted: oklch(0.97 0 0);
  --muted-foreground: oklch(0.556 0 0);
  --accent: oklch(0.97 0 0);
  --accent-foreground: oklch(0.205 0 0);
  --destructive: oklch(0.577 0.245 27.325);
  
  /* Borders & Inputs */
  --border: oklch(0.922 0 0);
  --input: oklch(0.922 0 0);
  --ring: oklch(0.708 0 0);
  
  /* Charts */
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6 0.118 184.704);
  --chart-3: oklch(0.398 0.07 227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);
  
  /* Sidebar */
  --sidebar: oklch(0.985 0 0);
  --sidebar-foreground: oklch(0.145 0 0);
  --sidebar-primary: oklch(0.205 0 0);
  --sidebar-primary-foreground: oklch(0.985 0 0);
  --sidebar-accent: oklch(0.97 0 0);
  --sidebar-accent-foreground: oklch(0.205 0 0);
  --sidebar-border: oklch(0.922 0 0);
  --sidebar-ring: oklch(0.708 0 0);
}
```

**Usage in Components**:
```tsx
<div className="bg-background text-foreground">
  <button className="bg-primary text-primary-foreground">
    Click me
  </button>
</div>
```

---

## 🛠️ Usage Examples

### **Toggle Light/Dark Mode**
```tsx
import { ThemeToggle } from "@/features/theme/components/theme-toggle";

<ThemeToggle />
```

### **Select Color Theme**
```tsx
import { ThemeSelector } from "@/features/theme/components/theme-selector";

<ThemeSelector />
```

### **Use Theme Store**
```tsx
import { useThemeStore } from "@/features/theme/stores/theme-store";

function MyComponent() {
  const { themes, activeThemeId, setActiveTheme } = useThemeStore();
  
  return (
    <div>
      <p>Current theme: {activeThemeId}</p>
      <button onClick={() => setActiveTheme("spotify")}>
        Switch to Spotify theme
      </button>
    </div>
  );
}
```

### **Create Custom Theme**
```tsx
const { createTheme, setActiveTheme } = useThemeStore();

const newTheme = createTheme(
  "My Custom Theme",
  {
    light: {
      background: "oklch(0.98 0.01 200)",
      foreground: "oklch(0.15 0.02 220)",
      // ... other colors
    },
    dark: {
      background: "oklch(0.12 0.03 220)",
      foreground: "oklch(0.95 0.01 200)",
      // ... other colors
    }
  },
  0.5 // border radius
);

setActiveTheme(newTheme.id);
```

---

## 🔍 Key Concepts

### **1. Hydration Safety**
- `useIsMounted()` hook prevents hydration mismatches
- `suppressHydrationWarning` on `<html>` prevents React warnings
- Theme script runs before React to prevent FOUC

### **2. SSR Compatibility**
- Cookies are read on server
- Theme script generates CSS on server
- Client-side sync ensures consistency

### **3. State Management**
- **Zustand**: Manages theme state (themes list, active theme)
- **next-themes**: Manages light/dark mode
- **Sync**: Keeps both in sync

### **4. Color System**
- Uses `oklch()` color space (modern, perceptually uniform)
- Each theme has separate light/dark color sets
- CSS variables make colors easily accessible

### **5. Persistence**
- Dual storage (cookies + secure storage)
- Automatic synchronization
- Conflict resolution (cookie priority)

---

## 🚀 How It All Works Together

1. **Server renders** → Reads cookies → Generates theme CSS → Sends HTML
2. **Client receives** → React hydrates → Providers initialize → ThemeSync runs
3. **User changes theme** → Store updates → CSS injected → Cookies/storage updated
4. **Page refresh** → Server reads cookies → Applies theme → No flash!

---

## 📝 Summary

This theme system is a **production-ready, enterprise-grade solution** that:

✅ Supports both light/dark mode and multiple color themes  
✅ Works seamlessly with Next.js SSR  
✅ Prevents FOUC (Flash of Unstyled Content)  
✅ Persists preferences across sessions  
✅ Synchronizes between server and client  
✅ Uses modern color space (OKLCH)  
✅ Provides type-safe theme management  
✅ Allows custom theme creation  
✅ Handles edge cases and conflicts  

The implementation is **well-architected, performant, and maintainable** - perfect for a professional admin dashboard! 🎉


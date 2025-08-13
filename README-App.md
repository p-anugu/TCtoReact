## ThriveCart React Components App

A Vite-powered React preview app for the ThriveCart design system components rendered by `react-components/App.jsx`.

## 📁 Project Structure

```
react-components/
├── index.html
├── main.jsx
├── App.jsx
├── navigation/
│   └── Navbar.jsx
├── components/
│   ├── accessibility/
│   ├── advanced/
│   │   ├── CommandPalette.jsx
│   │   ├── ContextMenu.jsx
│   │   ├── DragAndDrop.jsx
│   │   ├── InfiniteScroll.jsx
│   │   ├── Modal.jsx
│   │   ├── Onboarding.jsx
│   │   ├── ProgressiveDisclosure.jsx
│   │   └── VirtualScroll.jsx
│   ├── billing/
│   ├── brand/
│   ├── calendar/
│   ├── charts/
│   ├── color/
│   ├── dashboard/
│   ├── data/
│   ├── documentation/
│   ├── form/
│   ├── interactive/
│   ├── layout/
│   ├── lists/
│   ├── responsive/
│   ├── state/
│   ├── typography/
│   ├── ui/
│   ├── user/
│   └── utility/
├── hooks/
│   ├── useBreakpoint.js
│   └── useFocusTrap.js
├── styles/
│   ├── base.css
│   ├── components.css
│   └── design-tokens.css
├── theme/
│   ├── designTokens.js
│   └── ThemeProvider.jsx
├── vite.config.js
├── package.json
└── package-lock.json
```

## 🎨 Components & Sections

- **Brand**: Logo and brand mark, brand values
- **Color Palette**: Primary, accent, semantic colors
- **Typography**: Type scale, font weights
- **Components**: Buttons
- **Form Components**: Input fields, checkboxes, radio buttons
- **Data Display**: Advanced tables, charts & data visualization, search & filter, list views with bulk actions, advanced table features, calendar components
- **Dashboard Components**: KPI cards, mini charts, status dashboard, real-time display, notification center
- **User Management**: Permission states, role indicators, org/team selectors, billing
- **Interactive Components**: Sliders/range inputs, rating, tags & chips, copy to clipboard, drag & drop, sortable lists, context menus
- **Feedback Components**: Toast notifications, modal dialogs
- **Responsive Patterns**: Mobile drawer, responsive tables, touch controls, mobile layouts, breakpoints
- **Advanced Interaction Patterns**: Command palette (Ctrl/Cmd+K), infinite scroll, virtual scrolling, progressive disclosure, onboarding flows
- **Utility Components**: Dividers & separators, timelines, tree view, comparison tables
- **State Management**: Offline indicators, network status, maintenance banner/page, coming soon, error pages (404/500/403), success confirmations
- **Documentation & Governance**: Design tokens, accessibility docs, code examples

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ (includes npm). Download from the official site: [Node.js downloads](https://nodejs.org/en/download)
- A terminal/shell:
  - Windows: PowerShell or Command Prompt
  - macOS: Terminal (bash/zsh)
  - Linux: Any shell (bash/zsh)

#### Install Node.js (per OS)

- Windows
  - Using winget: `winget install OpenJS.NodeJS.LTS`
  - Or download the installer from the Node.js website (LTS)
- macOS
  - Homebrew: `brew install node`
  - Or download the macOS installer (LTS) from the Node.js website
- Linux
  - Debian/Ubuntu: `sudo apt-get update && sudo apt-get install -y nodejs npm`
  - Fedora: `sudo dnf install -y nodejs npm`
  - Arch: `sudo pacman -S nodejs npm`
  - Alternatively use nvm for managing Node versions: [nvm (Node Version Manager)](https://github.com/nvm-sh/nvm)

Verify your install:

```bash
node -v
npm -v
```

### Install dependencies (first time only)

```bash
cd react-components
npm install
```

### Start the dev server

```bash
npm run dev
```

- Served by Vite, typically at `http://localhost:5173`.
- Same command on Windows, macOS, and Linux.

### Create a production build

```bash
npm run build
```

- Output in `react-components/dist/`.
- Same command on Windows, macOS, and Linux.

### Preview the production build (optional)

```bash
npm run preview
```

## 🛠️ Development

- Entry points: `react-components/main.jsx`, `react-components/App.jsx`
- Layout/navigation: `react-components/navigation/Navbar.jsx`
- Components are organized in `react-components/components/` by domain (e.g., `advanced`, `data`, `responsive`)
- Styles: `react-components/styles/` with design tokens, base, and component styles
- Theme: `react-components/theme/`

## 📱 Responsive Design

- Built with responsive utilities and mobile-first patterns; see `responsive` components in the app.

## ♿ Accessibility

- Keyboard navigation, ARIA labeling, and focus management patterns are demonstrated in components (e.g., modals, menus, palette).

## Notes

- Change port if needed: `npm run dev -- --port 5174`
- Run all commands inside the `react-components/` directory
- Requirements: Node.js 18+ and npm




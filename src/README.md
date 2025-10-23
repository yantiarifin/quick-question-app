# Q&A App

A vibrant, colorful mobile Q&A application that allows users to ask and answer questions in multiple formats, with a credit-based system that encourages community participation.

## Overview

This is a mobile-first Q&A platform where users can engage with the community by asking and answering questions. The app implements a unique credit system: users must answer 3 questions to earn the right to ask 1 question, fostering active participation and meaningful engagement.

### Key Features

- **Multiple Question Formats**
  - Multiple Choice with text-based radio button options (single selection)
  - Multiple Choice with image-based options (single selection)
  - Open Commentary for detailed responses

- **Rich Media Support**
  - Upload images to questions for better context
  - Attach prototype links for design feedback
  - Individual images for each multiple-choice answer option

- **Credit System**
  - Earn 1 credit for each question answered
  - Spend 3 credits to ask a new question
  - Encourages balanced participation

- **User Engagement**
  - Favorite questions to answer later
  - Track your own questions and their responses
  - View real-time answer statistics and visualizations

- **Insights Dashboard**
  - Analytics showing interesting patterns based on user answers
  - Visual charts and graphs powered by Recharts

- **Smooth Animations**
  - Satisfying transitions throughout the app using Motion (Framer Motion)
  - Gradient backgrounds and colorful UI elements
  - Interactive hover states and micro-interactions

- **How It Works Section**
  - Onboarding guide for new users
  - Clear explanation of the credit system

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Tailwind CSS v4** (Beta) - Styling with custom design tokens
- **Motion (Framer Motion)** - Animations and transitions
- **Vite** - Build tool and dev server
- **shadcn/ui** - Component library built on Radix UI
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **Lexend** - Custom Google Font

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

## Installation

### Step 1: Create a New Vite React Project

```bash
npm create vite@latest my-qa-app -- --template react-ts
cd my-qa-app
```

### Step 2: Install Core Dependencies

```bash
npm install
```

### Step 3: Install UI and Animation Libraries

```bash
npm install motion lucide-react
```

### Step 4: Install Tailwind CSS v4

```bash
npm install tailwindcss@next @tailwindcss/vite@next
```

### Step 5: Install Radix UI Components

```bash
npm install @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-avatar @radix-ui/react-checkbox @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-label @radix-ui/react-popover @radix-ui/react-radio-group @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-slot @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toast @radix-ui/react-tooltip
```

### Step 6: Install Additional Utilities

```bash
npm install class-variance-authority clsx tailwind-merge sonner@2.0.3 recharts date-fns react-hook-form@7.55.0
```

### Step 7: Configure Vite

Create or replace `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
```

### Step 8: Set Up Project Structure

Delete default files:
```bash
rm src/App.css
rm src/index.css
```

Create folder structure:
```bash
mkdir -p src/components/ui
mkdir -p src/components/figma
mkdir -p src/types
mkdir -p src/utils
mkdir -p src/styles
```

### Step 9: Copy Project Files

Copy all files from this repository to your `src` directory:

1. `App.tsx` → `src/App.tsx`
2. `components/` → `src/components/`
3. `types/` → `src/types/`
4. `utils/` → `src/utils/`
5. `styles/globals.css` → `src/styles/globals.css`

### Step 10: Update Main Entry Point

Replace `src/main.tsx`:

```typescript
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles/globals.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

### Step 11: Update index.html

Replace the contents of `index.html` (in the root directory):

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Q&A App</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

## How to Run

### Development Mode

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Production Build

Create a production-ready build:

```bash
npm run build
```

### Preview Production Build

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```
my-qa-app/
├── src/
│   ├── components/
│   │   ├── figma/
│   │   │   └── ImageWithFallback.tsx
│   │   ├── ui/                          # shadcn/ui components
│   │   │   ├── accordion.tsx
│   │   │   ├── avatar.tsx
│   │   │   ├── button.tsx
│   │   │   ├── checkbox.tsx
│   │   │   ├── dialog.tsx
│   │   │   └── ... (40+ UI components)
│   │   ├── AskQuestionDialog.tsx        # Question creation dialog
│   │   ├── AuthScreen.tsx               # Authentication screen
│   │   ├── Header.tsx                   # App header with credits
│   │   ├── HowItWorks.tsx              # Onboarding guide
│   │   ├── InsightsView.tsx            # Analytics dashboard
│   │   └── QuestionCard.tsx            # Question display component
│   ├── styles/
│   │   └── globals.css                  # Global styles & Tailwind config
│   ├── types/
│   │   └── index.ts                     # TypeScript interfaces
│   ├── utils/
│   │   └── mockData.ts                  # Mock data for development
│   ├── App.tsx                          # Main app component
│   └── main.tsx                         # Entry point
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Features in Detail

### Question Types

**1. Multiple Choice (Text with Radio Buttons)**
- Users can select a single option
- Clean radio button interface with hover animations
- Results show the selected option with visual feedback

**2. Multiple Choice (Image-based)**
- Single selection with visual cards
- Grid layout for option images
- Responsive design for different screen sizes

**3. Open Commentary**
- Freeform text responses
- Rich textarea for detailed answers
- Perfect for subjective questions

### Credit System

- **Earn Credits**: Answer any question to earn 1 credit
- **Spend Credits**: Ask a new question for 3 credits
- **Balance Display**: Always visible in the app header
- **Encourages Engagement**: Users must participate to benefit

### Responsive Design

- Mobile-first approach
- Adapts to different screen sizes
- Touch-optimized interactions
- Smooth scrolling and animations

## Current Limitations & Future Enhancements

- **Authentication**: Currently uses mock data. Facebook/Google OAuth integration planned.
- **Backend**: No persistent storage yet. Supabase or Firebase integration planned.
- **Real-time Updates**: Currently static. WebSocket support for live updates planned.
- **Image Upload**: UI ready, but needs cloud storage integration (e.g., Cloudinary, AWS S3).

## Design System

The app uses a vibrant, colorful design with:
- **Primary Color**: Teal (`#14b8a6`)
- **Secondary Colors**: Blue, Pink, Orange, Green gradients
- **Typography**: Lexend font family
- **Spacing**: Consistent 4px grid system
- **Animations**: Motion-based micro-interactions

## License

This project is open source and available under the MIT License.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using React, TypeScript, and Tailwind CSS

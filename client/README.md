# Antigravity Stories - Interactive Children's Storybook Platform

A complete, production-ready frontend for an interactive children's storybook platform built with React, Vite, and modern web technologies.

## 🚀 Features

- **Interactive Story Reading**: Page-by-page story experience with animations
- **Audio Narration**: Integrated Howler.js for audio playback
- **Lottie Animations**: Beautiful JSON animations for enhanced storytelling
- **Story Library**: Browse and filter stories by age, level, and genre
- **Child Profiles**: Create and manage multiple child profiles
- **Bookmarks**: Save favorite stories
- **Admin Panel**: Upload and manage stories
- **Responsive Design**: Works on desktop, tablet, and mobile

## 📦 Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **Framer Motion** - Animations
- **Howler.js** - Audio playback
- **Lottie React** - JSON animations
- **Axios** - HTTP client

## 🛠️ Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📁 Project Structure

```
client/
├── src/
│   ├── api/              # API wrapper functions
│   ├── assets/           # Images, animations, logos
│   ├── components/       # Reusable components
│   │   ├── common/       # Button, Input, Loader, Modal
│   │   ├── story/        # StoryCard, StoryList, StoryFilters
│   │   ├── player/       # StoryPlayer, AudioControls, PageView
│   │   └── profile/      # ChildCard, ParentDashboard
│   ├── context/          # React context providers
│   ├── data/             # Dummy data for development
│   ├── hooks/            # Custom React hooks
│   ├── pages/            # Page components
│   ├── styles/           # Global styles and themes
│   ├── utils/            # Helper functions and constants
│   ├── App.jsx           # Main app component
│   └── index.jsx         # Entry point
├── index.html
├── vite.config.js
└── package.json
```

## 🎨 Key Features

### Story Player
- Page-by-page navigation
- Audio narration with play/pause controls
- Progress bar and volume control
- Auto-play next page option
- Smooth page transitions

### Story Library
- Filter by age group, reading level, and genre
- Search functionality
- Responsive grid layout
- Featured stories section

### Child Profiles
- Create multiple child profiles
- Avatar selection
- Track reading progress
- Individual statistics

### Admin Panel
- Upload new stories
- Add pages with text, images, and audio
- Manage story metadata
- Dashboard with statistics

## 🌐 Environment Variables

Create a `.env` file in the client directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## 🎯 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop (1280px+)
- Tablet (768px - 1024px)
- Mobile (< 768px)

## 🎨 Design System

- **Colors**: Vibrant gradients and playful color palette
- **Typography**: Outfit (UI) and Fredoka (children-friendly)
- **Animations**: Smooth transitions with Framer Motion
- **Components**: Reusable, accessible UI components

## 🔐 Authentication

The app includes authentication pages (Login/Register) with:
- Form validation
- Error handling
- Protected routes (ready to implement)

## 📝 Dummy Data

The application includes dummy story data for development:
- 6 sample stories
- Multiple pages per story
- Various genres and age groups
- Sample Lottie animations

## 🚀 Deployment

Build the production bundle:

```bash
npm run build
```

The `dist` folder will contain the production-ready files.

## 📄 License

MIT

## 👥 Contributing

This is a demo project. Feel free to fork and customize!

---

Built with ❤️ for young readers everywhere

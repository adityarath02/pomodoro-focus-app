# 🍅 Pomodoro Focus - Productivity Timer

A modern, feature-rich Pomodoro timer web application built with React and Vite. This production-ready app combines the proven Pomodoro Technique with comprehensive task management and productivity analytics.

## ✨ Features

### ⏰ **Advanced Timer**
- **Three Timer Modes**: Work (25min), Short Break (5min), Long Break (15min)
- **Customizable Durations**: Adjust timer lengths to fit your workflow
- **Smart Cycling**: Automatic progression through work/break cycles
- **Auto-start Option**: Seamlessly transition between sessions
- **Accurate Timekeeping**: Handles tab visibility changes and maintains precision

### 📋 **Task Management**
- **CRUD Operations**: Create, read, update, and delete tasks
- **Task Selection**: Associate pomodoros with specific tasks
- **Progress Tracking**: Visual progress bars showing completion percentage
- **Task Completion**: Mark tasks as complete with persistent tracking
- **Estimated vs Actual**: Track estimated pomodoros vs completed ones

### 📊 **Productivity Analytics**
- **Daily Statistics**: Today's completed pomodoros
- **Weekly & Monthly Views**: Extended productivity tracking
- **Streak Counter**: Consecutive days with completed pomodoros
- **30-Day Chart**: Visual representation of daily productivity
- **Productivity Insights**: Average daily completion, productivity rate, best day

### 🔧 **Customization & Settings**
- **Theme Support**: Light and dark mode with 3 accent colors
- **Timer Configuration**: Adjust all timer durations and cycle settings
- **Keyboard Shortcuts**: Space (start/pause), R (reset), S (skip)
- **Data Management**: Export/import tasks and statistics as JSON

### 📱 **PWA Support**
- **Installable**: Add to home screen on mobile and desktop
- **Offline Capable**: Service worker for offline functionality
- **Responsive Design**: Mobile-first, works on all screen sizes
- **Native Feel**: App-like experience with proper icons and splash screens

### 🔔 **Notifications & Accessibility**
- **Desktop Notifications**: Browser notifications for session completion
- **Audio Alerts**: Sound notifications using Web Audio API
- **Full Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Focus Management**: Proper focus handling and visual indicators

## 🚀 Getting Started

### Prerequisites

- **Node.js**: Version 20.19.0 or higher (20.13.1+ should work)
- **npm**: Version 10.8.1 or higher
- **Modern Browser**: Chrome, Firefox, Safari, or Edge

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd pomodoro-focus-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Navigate to `http://localhost:5173`
   - The app will hot-reload as you make changes

## 🛠️ Development

### Project Structure

```
src/
├── components/          # React components
│   ├── TimerDisplay.jsx    # Timer display with progress
│   ├── Controls.jsx        # Timer control buttons
│   ├── CircularProgress.jsx # SVG circular progress indicator
│   ├── TaskList.jsx        # Task management interface
│   ├── TaskItem.jsx        # Individual task component
│   ├── StatsPanel.jsx      # Statistics and analytics
│   ├── SettingsModal.jsx   # Settings interface
│   └── ThemeToggle.jsx     # Theme switching component
├── context/            # React Context providers
│   ├── TimerContext.jsx    # Timer state management
│   └── TasksContext.jsx    # Tasks and statistics state
├── hooks/              # Custom React hooks
│   ├── useLocalStorage.js  # Persistent state management
│   └── useInterval.js      # Timer and interval utilities
├── utils/              # Utility functions
│   ├── timerReducer.js     # Timer state reducer
│   └── statsUtils.js       # Statistics calculations
└── assets/             # Static assets
    └── sounds/             # Audio files (optional)
```

### Key Technologies

- **React 18**: Modern React with functional components and hooks
- **Vite**: Fast build tool and development server
- **Context API**: State management for timer and tasks
- **localStorage**: Data persistence without backend
- **Web Audio API**: Sound notifications
- **Notification API**: Desktop notifications
- **Service Workers**: PWA offline functionality
- **CSS Custom Properties**: Theming and responsive design

### Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build locally
npm run lint         # Run ESLint

# Testing
npm run test         # Run tests with Vitest
npm run test:watch   # Run tests in watch mode
npm run test:coverage # Run tests with coverage report
```

## 📦 Building for Production

```bash
# Create production build
npm run build

# The build artifacts will be in the 'dist/' directory
# Files are optimized, minified, and ready for deployment
```

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect repository to Vercel
3. Deploy automatically on push

### Netlify
1. Build the project: `npm run build`
2. Drag the `dist/` folder to Netlify
3. Or connect GitHub repository for auto-deployment

### GitHub Pages
```bash
npm install -g gh-pages
npm run build
gh-pages -d dist
```

## 🔧 Configuration

### Timer Settings

Default timer durations (customizable in settings):
- Work Session: 25 minutes
- Short Break: 5 minutes  
- Long Break: 15 minutes
- Cycles before Long Break: 4

### Keyboard Shortcuts

| Key | Action |
|-----|--------|
| Space | Start/Pause Timer |
| R | Reset Current Session |
| S | Skip to Next Session |
| Esc | Close Modals/Forms |

## 🐛 Troubleshooting

**Timer doesn't tick when tab is inactive**
- This is intentional behavior using `Date.now()` for accuracy
- Timer catches up when tab becomes active again

**Notifications not working**
- Check browser notification permissions
- Some browsers block notifications on localhost

**PWA not installing**
- Ensure HTTPS (required for PWA)
- Check browser PWA support
- Verify manifest.json is accessible

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

**Made with ❤️ for productivity enthusiasts worldwide**

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

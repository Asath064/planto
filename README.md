# CTO-NEURO // Neural Interface v1.0

A futuristic, gesture-controlled personal website designed for an engineering student positioned as a future CTO, innovator, and system thinker.

## Concept

This is **NOT** a normal portfolio website. It is a browser-based interactive system that combines gesture recognition, 3D visualization, and personal identity mapping into a unified cyberpunk-themed interface.

Think: Tony Stark UI + Research Lab Dashboard + Hacker Terminal

## Tech Stack

- **HTML5** - Structure
- **CSS3** - Cyberpunk/neon styling with glass morphism
- **Vanilla JavaScript** - No frameworks, pure JS
- **Three.js** - 3D rendering and scene management
- **MediaPipe Hands** - Real-time hand tracking and gesture recognition
- **WebGL + Canvas** - High-performance graphics

**Zero Backend** • **Zero Frameworks** • **Runs Fully in Browser**

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    MAIN ORCHESTRATION                        │
│                        (main.js)                             │
└─────────────────────────────────────────────────────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
        ▼                     ▼                     ▼
┌───────────────┐    ┌───────────────┐    ┌───────────────┐
│  GESTURE      │    │     3D        │    │   UI / HUD    │
│  ENGINE       │    │   SPACE       │    │   SYSTEM      │
│               │    │               │    │               │
│ - MediaPipe   │    │ - Three.js    │    │ - Glass UI    │
│ - Hand Track  │    │ - Neon Grid   │    │ - Status Panel│
│ - Gesture     │    │ - Objects     │    │ - Log System  │
│   Detection   │    │ - Camera      │    │ - Module UI   │
└───────────────┘    └───────────────┘    └───────────────┘
        │                     │                     │
        └─────────────────────┼─────────────────────┘
                              ▼
                    ┌───────────────────┐
                    │  IDENTITY DATA    │
                    │                   │
                    │ - EEE Core        │
                    │ - IoT Systems     │
                    │ - Automation      │
                    │ - Energy Opt      │
                    │ - Research        │
                    └───────────────────┘
```

## Gesture System

### Gesture Engine (Rule-Based, No ML Training)

| Gesture | Detection Rule | Action |
|---------|---------------|--------|
| **Open Palm** | All 5 fingers extended | Navigate/Explore 3D space |
| **Fist** | All fingers folded | Grab/Move mode |
| **Pinch** | Index + thumb touching, others folded | Create new object |
| **Two Palms** | Both hands open palm | Rotate entire scene |
| **Two Fists** | Both hands in fist | System reset (with confirmation) |
| **Victory** | Index + middle extended, others folded | Special FX mode |

### Interaction Features

- **Hold-to-Confirm**: 1.5 seconds visual progress ring for major actions
- **Debounced Detection**: 5-frame stability check prevents accidental triggers
- **Smooth Camera**: Hand position controls camera angle, distance, height
- **Real-time Feedback**: Cyber-style hand skeleton overlay

## 3D Interaction Space

- **Neon Grid Floor**: Animated cyberpunk-style grid
- **Floating Modules**: Interactive 3D objects representing skills/projects
- **Glow Effects**: Emissive materials with neon colors
- **Object Operations**: Create, move, rotate, explode
- **60 FPS Performance**: Optimized rendering with requestAnimationFrame

## Personal Identity Mapping

Instead of traditional "About Me" sections, the system uses:

- **Interactive Nodes**: Clickable 3D modules
- **Data Panels**: Detailed information on hover/click
- **System Logs**: Real-time activity tracking
- **Visual Metrics**: Stats, skills, and project highlights

### Content Modules

1. **EEE Core** - Electrical & Electronics Engineering background
2. **IoT Systems** - Connectivity and smart devices
3. **Automation** - Smart automation and control
4. **Energy Opt** - Energy optimization and sustainability
5. **Research** - Innovation and academic work

## UI/HUD Design

### Color Palette
- **Neon Cyan**: `#00f0ff` (Primary)
- **Neon Magenta**: `#ff00ff` (Accent)
- **Neon Green**: `#00ff00` (Success/Active)
- **Neon Yellow**: `#ffff00` (Warnings/Highlights)
- **Background**: `#0a0a1a` (Deep dark)

### Design Elements
- Glass morphism panels with blur effects
- Glowing borders with neon colors
- Monospace futuristic font
- Status indicators: SYSTEM ONLINE, BIO LINK ACTIVE
- Progress rings for hold-to-confirm actions
- Animated scanlines and glow effects

## File Structure

```
project/
├── index.html                 # Main entry point
├── README.md                  # This file
├── css/
│   └── styles.css            # All cyberpunk styling
├── js/
│   ├── main.js               # Orchestration & main loop
│   ├── gesture-engine.js     # MediaPipe + gesture logic
│   ├── 3d-space.js           # Three.js scene management
│   ├── ui-hud.js             # UI/HUD interface
│   └── identity-modules.js   # Personal content data
└── .git/
```

## Setup & Running

### Local Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd project
   ```

2. **Serve the files**
   
   Use any local server (required for webcam access):
   
   ```bash
   # Python 3
   python -m http.server 8000
   
   # Node.js (if you have http-server installed)
   npx http-server -p 8000
   
   # VS Code Live Server extension
   # Right-click index.html -> Open with Live Server
   ```

3. **Open in browser**
   
   Navigate to: `http://localhost:8000`

### Important: HTTPS Requirement

Webcam access requires HTTPS (or localhost). If deploying:
- Use HTTPS hosting (Netlify, Vercel, GitHub Pages all support HTTPS)
- Or run locally with localhost

## Permissions Required

The system requires:
- **Camera Access**: For hand tracking via MediaPipe
- **No microphone/audio**: Not needed

Browser will prompt for camera permission on first load.

## Customization

### Personal Data

Edit `js/identity-modules.js` to personalize content:

```javascript
const moduleData = {
    eee: {
        title: 'Your Title',
        description: 'Your description',
        skills: ['Skill 1', 'Skill 2'],
        projects: ['Project 1', 'Project 2'],
        stats: {
            metric1: 'Value',
            label1: 'Label'
        }
    }
    // ... more modules
};
```

### Color Scheme

Edit CSS variables in `css/styles.css`:

```css
:root {
    --neon-cyan: #00f0ff;
    --neon-magenta: #ff00ff;
    --neon-green: #00ff00;
    --bg-dark: #0a0a1a;
}
```

### Gestures

Modify gesture detection in `js/gesture-engine.js`:

```javascript
detectSingleGesture(landmarks) {
    // Add custom gesture logic here
}
```

### 3D Objects

Customize in `js/3d-space.js`:

```javascript
createInitialObjects() {
    const objectConfigs = [
        { type: 'cube', color: 0x00f0ff, position: [-4, 0, 0] }
        // Add more objects
    ];
}
```

## Performance

- **Target FPS**: 60
- **Debouncing**: 5-frame stability for gestures
- **Hold Duration**: 1.5s for major actions
- **Camera Optimization**: Lower complexity (0.7) for MediaPipe
- **Rendering**: Pixel ratio capped at 2 for performance

## Browser Compatibility

- **Chrome/Edge**: ✅ Full support (recommended)
- **Firefox**: ✅ Full support
- **Safari**: ✅ Full support
- **Mobile**: Limited (requires HTTPS, smaller screen)

## Troubleshooting

### Camera not working
- Check browser permissions
- Ensure HTTPS (or localhost)
- Try a different browser

### Gestures not detecting
- Ensure good lighting
- Keep hand in camera frame
- Check gesture instructions in panel

### Performance issues
- Close other tabs
- Reduce 3D objects count
- Lower device pixel ratio in browser

## License

This is a personal project. Feel free to modify and use for your own purposes.

## Credits

- **Three.js**: 3D rendering engine
- **MediaPipe**: Hand tracking library
- **Concept**: CTO-NEURO Neural Interface

---

**Version**: 1.0  
**Status**: Production Ready  
**Last Updated**: 2024

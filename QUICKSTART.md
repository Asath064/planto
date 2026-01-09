# Quick Start Guide

## Getting CTO-NEURO Running in 60 Seconds

### Option 1: Python (Easiest)

```bash
cd /home/engine/project
python3 -m http.server 8000
```

Then open: http://localhost:8000

### Option 2: Node.js

```bash
cd /home/engine/project
npx http-server -p 8000
```

Then open: http://localhost:8000

### Option 3: VS Code Live Server

1. Install "Live Server" extension
2. Right-click `index.html`
3. Select "Open with Live Server"

---

## First Time Setup

1. **Allow Camera Access** when prompted
2. **Position yourself** in good lighting
3. **Keep hands visible** to the webcam
4. **Start gesturing** - try opening your palm!

---

## Gesture Cheatsheet

| Gesture | What It Does |
|---------|--------------|
| ✋ Open Palm | Navigate the 3D space |
| ✊ Fist | Grab/move mode |
| 👌 Pinch | Create new objects |
| ✋✋ Two Palms | Rotate the scene |
| ✊✊ Two Fists | Reset system |
| ✌️ Victory | FX mode (glow effects) |

---

## Troubleshooting

**Camera not working?**
- Make sure you're using HTTPS or localhost
- Check browser permissions (click the camera icon in address bar)
- Try a different browser (Chrome/Edge recommended)

**Gestures not detecting?**
- Improve lighting (avoid backlight)
- Keep your hand clearly visible
- Check the gesture panel for real-time feedback

**Performance lagging?**
- Close other browser tabs
- Try reducing the window size
- Check if your webcam resolution is too high

---

## Customizing Your Profile

Edit `js/identity-modules.js` to update:
- Your name and title
- Skills and technologies
- Projects and experience
- Statistics and metrics

Edit `css/styles.css` to customize:
- Color scheme (search for `:root`)
- Font choices
- Layout and spacing

---

## Need Help?

1. Check the full README.md for detailed documentation
2. Review inline code comments
3. Each JS file has header documentation

---

**System Ready?** Let's begin.

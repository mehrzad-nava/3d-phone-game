# 3D Phone Game — Pure CSS 3D Walkthrough & Phone Simulator

An interactive, first-person **3D web experience** built purely with **HTML, CSS 3D Transforms, and Vanilla JavaScript**—without any 3D engines or external libraries. Start outside in a 3D yard, walk up to the house or garage, step inside, and inspect an interactive **3D smartphone (Galaxy S21-inspired)** with working mini-apps, or explore a **3D car** inside the garage.

> A solo creative frontend project originally built around **2025** as an experiment in pushing pure CSS `preserve-3d` scenes, interactive UI mechanics, and vanilla DOM engineering.

---

## Interactive World & Scenes

### 1. 3D Yard (`style/yard.css`)
* Start outside facing the house and garage in a perspective-projected 3D yard.
* Hold **`W`** to walk forward with a simulated step-bobbing camera animation.
* Once you approach the entrance, both the **House Door** and **Garage Door** unlock for interaction.

### 2. 3D Room (`style/room.css`)
* Enter through the house door into a 3D room constructed from CSS walls, floor, ceiling, and a table holding a smartphone.
* Hold **`W`** to walk up to the table, then click to pick up and inspect the 3D phone.

### 3. 3D Smartphone Simulator (`style/phone.css`)
* **360° 3D Rotation:** A 6-sided 3D smartphone body you can freely orbit by clicking and dragging outside the screen, complete with a smooth **Reset Rotation** button.
* **Lock Screen & Unlock:** Real-time clock (click the clock to toggle `HH:MM:SS` seconds view) and an animated **fingerprint unlock** transition to the home screen.
* **Quick Settings / Control Center:** Click the top status bar to expand Wi-Fi, Bluetooth, Flashlight, Airplane Mode, Dark Mode, and Silent toggles, plus interactive draggable **Brightness** (applies live screen brightness filtering) and **Volume** sliders.
* **5 Built-in Interactive Mini-Apps:**
  * **Music Player:** Built-in audio playlist with album art, play/pause, and next/previous track controls powered by HTML5 `<audio>`.
  * **Gallery:** Album view (`Camera` and `Like`) with an 18-photo gallery grid.
  * **Camera:** Live webcam preview via the browser's `navigator.mediaDevices.getUserMedia` API with `PHOTO` / `VIDEO` / `MORE` mode switcher.
  * **Dialer (Call):** Interactive numeric keypad (`0–9`, `*`, `#`) with backspace (`C`) and clear (`AC`).
  * **Messages (SMS):** Scrollable message list with a collapsible scroll header and expandable search bar.

### 4. 3D Garage & 3D Car Showcase (`style/garage.css`, `style/car3D.css`)
* Enter the garage from the yard and click the parked car to open a dedicated **3D CSS car model** (headlights, taillights, bumpers, wheels, windows, hood, and roof) that can also be rotated in 3D space with drag-to-orbit and reset controls.

---

## Controls

| Action | Control |
| :--- | :--- |
| **Walk forward (Yard & Room)** | Hold `W` |
| **Enter House / Garage / Inspect Phone or Car** | Click the door, room table, or parked car |
| **Rotate 3D Phone or 3D Car** | Click & drag outside the phone screen / on the car view |
| **Reset 3D Angle** | Click **Reset Rotation** |
| **Unlock Phone** | Click the fingerprint icon on the lock screen |
| **Toggle Seconds on Lock Clock** | Click the lock screen clock |
| **Open Quick Settings** | Click the top status bar inside the phone |
| **Return to Home Screen** | Click the bottom home indicator bar |

---

## Technical Highlights

* **Zero Dependencies:** Built entirely with semantic HTML5, pure CSS3 (`perspective`, `transform-style: preserve-3d`, `backface-visibility`, keyframe animations), and Vanilla JavaScript.
* **Dynamic Scene Stylesheet Switching:** Dynamically swaps scene-specific stylesheets (`yard.css`, `room.css`, `garage.css`, `car3D.css`, `phone.css`) as the user transitions between environments.
* **Browser Web APIs:** Integrates HTML5 Audio playback and WebRTC `getUserMedia` camera streaming directly inside the simulated phone UI.

---

## Project Structure

```text
3d-phone-game/
├── room.htm                # Main entry point containing all 3D stages & phone UI markup
├── script/
│   ├── data.js             # DOM references, gallery catalog & music playlist metadata
│   └── phoneJs.js          # Walkthrough movement, 3D drag rotation & phone OS logic
├── style/
│   ├── all.css             # Global resets, scene toggles & shared keyframe animations
│   ├── yard.css            # 3D exterior yard scene
│   ├── room.css            # 3D interior room & table scene
│   ├── phone.css           # 3D smartphone chassis, lock screen, control center & apps
│   ├── garage.css          # 3D garage interior scene
│   └── car3D.css           # 3D CSS car model & showcase view
└── img/                    # Textures, wallpapers, app icons, gallery photos & audio tracks
```

---

## Getting Started

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mehrzad-nava/3d-phone-game.git
   cd 3d-phone-game
   ```

2. **Run locally:**
   * Open `room.htm` using a local static server (recommended—for example, **VS Code Live Server** or `npx serve .`) so audio tracks and browser webcam permissions (`getUserMedia`) work properly.

---

## Author

Built by **[Mehrzad Navaeyan](https://github.com/mehrzad-nava)** (circa 2025).

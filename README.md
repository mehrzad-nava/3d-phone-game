# 3D Phone Game — Interactive Pure CSS 3D Walkthrough

An interactive first-person **3D scene walkthrough and device showcase** built from scratch in **2025** using only **vanilla HTML5, CSS3 3D transforms, and JavaScript**—with **zero frameworks, zero WebGL, and zero 3D libraries**.

Starting outside in a 3D yard, you walk up to a house, choose between entering the room or the garage, and interact with a **rotatable 3D smartphone** (complete with a simulated OS and 5 working mini-apps) as well as a **3D CSS-built car** inside the garage.

---

## Experience & Scenes

The project dynamically switches scenes and stylesheets (`style/yard.css`, `style/room.css`, `style/phone.css`, `style/garage.css`, `style/car3D.css`) while building every environment out of positioned DOM planes using `perspective` and `transform-style: preserve-3d`.

### 1. 3D Yard (Starting Scene)
* Hold **`W`** to walk forward down the yard (`translateZ` movement paired with a walking head-bob keyframe animation).
* Reaching the front unlocks two interactive doors:
  * **House Door** → Enter the **3D Room**.
  * **Garage Door** → Enter the **3D Garage**.

### 2. 3D Room → 3D Smartphone Showcase
* Inside the room, hold **`W`** to walk up to the table, then click to inspect the phone up close.
* **360° 3D Inspection:** Click and drag outside the phone to orbit all 6 faces of the device (`rotateX` / `rotateY`), and use the floating **Reset Rotation** button to smoothly snap back to the front view.

### 3. Simulated Smartphone OS (`phone-s21`)
The front face of the 3D phone hosts an interactive mobile interface:
* **Lock Screen:** Live clock (click to toggle `HH:MM:SS`) with an animated **fingerprint unlock** transition to the home screen.
* **Control Center & Status Bar:** Tap the top status bar to expand quick toggles (Wi-Fi, Bluetooth, Screenshot, Mobile Data, Flashlight, Airplane Mode, Dark Mode, Silent) and a **draggable Brightness slider** that adjusts screen brightness in real time.
* **5 Interactive Mini-Apps:**
  * **Music Player:** Multi-track playlist with cover art, HTML5 `<audio>` playback, play/pause, next/previous track controls, and a bottom mini-player.
  * **Live Camera:** Real webcam preview via `navigator.mediaDevices.getUserMedia` with `PHOTO` / `VIDEO` / `MORE` mode switcher.
  * **Gallery:** Album navigation (`Camera` & `Like`) displaying an 18-image grid.
  * **Phone Dialer:** Functional numeric keypad (`0–9`, `*`, `#`), single-digit delete (`C`), and clear-all (`AC`).
  * **Messages (SMS):** Scrollable inbox with a collapsing header animation and expandable search bar.

### 4. 3D Garage → 3D Car Showcase
* Enter the garage from the yard and click the parked car to launch the **3D Car Viewer**.
* Constructed entirely out of CSS 3D boxes and panels (body, hood, trunk, roof, tinted windows, headlights, taillights, bumpers, wheels, and undercarriage) with full **mouse-drag 3D rotation** and **Reset Rotation** support.

---

## Controls

| Action | Control |
| :--- | :--- |
| **Walk forward** (Yard & Room) | Hold `W` |
| **Enter House / Garage** (after walking up) | Click the House Door or Garage Door |
| **Inspect Phone / Car** | Click once you reach the table (Room) or click the car (Garage) |
| **Rotate 3D Phone or 3D Car** | Click and drag anywhere outside the object |
| **Reset 3D Angle** | Click the **Reset Rotation** button (slides in on the left) |
| **Unlock Phone** | Click the fingerprint icon on the lock screen |
| **Close Open App** | Click the bottom home indicator bar |

---

## Project Structure

```text
3d-phone-game/
├── room.htm               # Main entry point containing all 3D stages & phone OS markup
├── script/
│   ├── data.js            # DOM references, gallery manifest, and music tracklist data
│   └── phoneJs.js         # Walking navigation, 3D orbit controls, OS logic & mini-apps
├── style/
│   ├── all.css            # Global styles, stage visibility, walk & app-open keyframes
│   ├── yard.css           # 3D outdoor yard geometry & door states
│   ├── room.css           # 3D indoor room & table perspective
│   ├── phone.css          # 6-sided 3D smartphone, lock screen, control center & app UIs
│   ├── garage.css         # 3D garage interior
│   └── car3D.css          # Pure CSS 3D car model geometry
└── img/                   # Textures, icons, wallpapers, gallery photos & MP3 audio assets
```

---

## Running Locally

No build tools or package installation are required.

```bash
git clone https://github.com/mehrzad-nava/3d-phone-game.git
cd 3d-phone-game
```

* **Recommended (for Camera & Audio support):** Open the folder in VS Code and launch `room.htm` with **Live Server** (or run any local HTTP server such as `npx serve .` and open `/room.htm`). Browser webcam access (`getUserMedia`) requires a `localhost` or `HTTPS` origin.
* **Quick preview:** Open `room.htm` directly in a desktop browser (Chrome or Edge recommended).

---

## About

Created in **2025** as a solo personal creative coding project by **[Mehrzad Navaeyan](https://github.com/mehrzad-nava)** to push the boundaries of pure CSS 3D transforms and vanilla JavaScript DOM interaction.

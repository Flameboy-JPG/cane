# Hey Cane — Smart Cane for Blind Users

**2026–2027 Raspberry Pi Initiative · Jersey City**

Hey Cane is an adult-size smart cane that warns about obstacles, guides to saved places, and talks with its user.

- Ultrasonic sensors + vibration warn instantly
- Mini camera in the **exact middle** identifies obstacles
- “Hey Cane” chatbot: tiny offline brain + full chatbot by Wi-Fi, phone hotspot or SIM data
- GPS + offline maps + saved places
- SIM7670G LTE + GPS for calls, texts and data
- Fingerprint lock for private data; safety and SOS still work locked
- USB-C rechargeable; battery, wires and electronics all inside
- Black shell with red locking collars
- Easy hand assembly: push, twist 20°, lock red collar — no tools

## Open the project site

The interactive site is `index.html` in this repo. It shows all project details, a custom-coded 3D model viewer, assembly instructions and pricing.

3D viewer features:

- Rotate 360°, zoom in/out, spin
- Color model
- No-color model
- See-through model
- Inside mechanism view
- Exploded view
- Click a section and it pulls away to show what is inside
- Labels and piece buttons
- Graph-paper background

The viewer is written from scratch with raw WebGL. No Three.js or external 3D library.

## Download 3D printable files

Open the site and press **Download printable ZIP**, or download `hey-cane-3d-model.zip` from the site download button.

Printable model:

- Adult size: **1200 mm**, camera at **600 mm exact middle**
- Tall adult option: **1300 mm** with two 50 mm spacers, camera at **650 mm exact middle**
- Sections under 200 mm for school printers
- About **520 g** printed shell
- Black filament: handle, sections, couplers, trays, bracket, tip
- Red filament: locking collars, accent rings, button caps, fingerprint bezel, covers, reflective ring
- PETG preferred, PLA okay · 0.2 mm layers · 3 walls · 15–20% gyroid infill

## Pricing

| Part | Price |
|---|---:|
| Raspberry Pi | $0 free |
| microSD data chip | $6 |
| Mini camera | $6 |
| Fingerprint sensor | $8 |
| SIM7670G LTE + GPS + antennas | $21 |
| Sensors, mic, speaker, charging, battery, wires, small parts | $27 |
| 3D printing, about 520 g | ~$5 |
| **Build total** | **~$73** |

SIM plan: about $8/month cheapest monthly test, adult account.  
Cut version without SIM board: about $52 build; chatbot still works on Wi-Fi/phone hotspot.

## Honest limits

- Camera AI target: at least 90/100 correct outdoors — tested, not promised
- GPS outdoors only
- Full chatbot needs internet; tiny chatbot works offline
- Battery life gets tested, not guessed
- No face recognition
- No fingerprint/password syncing
- Carrier must accept the modem for VoLTE calls

## Assembly

1. Lay sections in order: handle → battery → Pi/SIM → camera → sensors → lower shaft → tip.
2. Slide electronics trays into rails; snap clips click by hand.
3. Run wires through the rear channel; leave slack at joints.
4. Push long coupler into one section.
5. Push next section on and twist about 20° to lock bayonet lugs.
6. Slide red locking collar over joint and twist tight by hand.
7. Repeat for every joint.
8. Push in button caps, fingerprint ring, speaker cover and USB-C cover.
9. Strength test: pull, twist gently, tap tip. Nothing should slide or pinch wires.

## Files

- `index.html` — project site
- `style.css` — site design
- `viewer.js` — custom WebGL 3D cane viewer
- `app.js` — download + piece buttons
- `assets-data.js` — embedded preview images
- `download-data.js` — embedded printable ZIP download data

## Make your own model

- Take multiple sections off at once
- Small labeled pieces inside opened sections; click one to zoom in on only that piece
- Change color per part + accent collars, presets included
- Save colors on your device
- Generate a share-code link like `https://flameboy-jpg.github.io/cane/hc1...` — anyone opening it sees your exact color scheme

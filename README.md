# Marwar Hospital Website

A responsive, static website for **Marwar Hospital** (Bikaner, Rajasthan) built with plain HTML, CSS, and JavaScript, ready to deploy on **Netlify**.

## Features
- **Minimalist Healthcare Design:** Clean layout with Marwar Hospital's indigo and green branding, scroll-reveal animations, and mobile-responsive navigation.
- **Specialist Showcase & Directory:** Featured 5-doctor portrait grid and a searchable, speciality-filterable directory of clinicians.
- **Medical Specialities & Infrastructure:** 13 clinical departments (with one-click pre-fill into the enquiry form), ICU/NICU/PICU, Operation Theatres, and 24/7 services.
- **Appointment Enquiry (Netlify Forms):** Pre-configured with `data-netlify="true"` for serverless form submissions on Netlify.
- **Location & Contact:** Embedded Google Map for Near Sadul Colony, Tulsi Circle, 14 - Main Road, Bikaner 334001.

## Project Structure
```text
marwar/
├── assets/          # Hospital logo, doctor portraits, and facility photos
├── index.html       # Main website markup
├── styles.css       # Responsive styles, theme tokens, and animations
├── script.js        # Doctor search/filter, FAQ, testimonials, and form handling
├── netlify.toml     # Netlify publish and security header configuration
└── README.md
```

## Run Locally
Start any static file server from the project folder:
```bash
python -m http.server 8080
```
Then open `http://localhost:8080` in your browser.

## Deploy on Netlify
- **Drag & Drop:** Upload the entire `marwar` folder to [Netlify Drop](https://app.netlify.com/drop).
- **Git:** Connect the repository in Netlify with publish directory `.` and no build command.

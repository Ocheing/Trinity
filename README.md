# Trinity Driving School

Welcome to the **Trinity Driving School** website project! This is a modern, responsive, and interactive website designed to provide a premium user experience for prospective driving students.

## 🚀 Features

- **Immersive 3D Experience:** Uses **Three.js** to render dynamic, interactive 3D elements (such as driving-related aesthetics) in the hero section.
- **Modern Glassmorphism Design:** Beautiful UI design using glassmorphism effects, gradient text, and premium navy and light blue color palettes.
- **Fully Responsive:** Optimized for both desktop and mobile devices.
- **Smooth Animations:** Includes scroll animations and micro-interactions for a polished feel.
- **Comprehensive Pages:**
  - `index.html`: Home page featuring the 3D hero, quick stats, highlighted courses, and testimonials.
  - `about.html`: Information about the school's history and commitment to safety.
  - `services.html`: Detailed breakdown of driving courses (Category A, B, C, D).
  - `pricing.html`: Breakdown of lesson and course costs.
  - `why-us.html`: The Trinity advantage and statistics.
  - `testimonials.html`: Success stories and reviews from graduates.
  - `contact.html`: Contact information, enrollment forms, and location.

## 🛠️ Technologies Used

- **HTML5**: Semantic and accessible page structure.
- **CSS3**: Custom vanilla CSS (`index.css`, `pages.css`) utilizing CSS variables for consistent theming and design tokens. No external CSS frameworks were used.
- **JavaScript (ES6+)**: Handles interactivity, mobile menu toggling, scroll animations, and dynamic content rendering.
- **Three.js (r128)**: Utilized in `app.js` to create the immersive canvas background in the hero section.
- **Google Fonts**: Uses the the *Inter* font family for clean, modern typography.
- **FontAwesome (v6.5.1)**: For sharp, scalable iconography across the site.

## 📁 Project Structure

```text
/THREE.JS TRINITY
│
├── assests/            # Images, logos, and media files (e.g., logo.webp, carsimage.webp)
├── index.html          # Main landing page
├── about.html          # About page
├── services.html       # Courses and services page
├── pricing.html        # Pricing and packages page
├── why-us.html         # Why choose us page
├── testimonials.html   # Student testimonials page
├── contact.html        # Contact and enrollment page
├── index.css           # Global styles and home page specific styles
├── pages.css           # Styles specific to internal pages
├── app.js              # Three.js 3D scene setup and core logic
└── pages.js            # Supplemental JavaScript for internal pages
```

## 💻 How to Run Locally

Because the project uses Three.js and loads textures or external assets, you may encounter CORS (Cross-Origin Resource Sharing) issues if you simply double-click the `index.html` file to open it in a browser.

**To view the site properly, you must run it through a local web server.**

### Using Node.js / npm (Recommended)

If you have Node.js installed, you can use a package like `serve` or `http-server`:

```bash
npx serve .
# OR
npx http-server -c-1
```

### Using Python

If you have Python installed, you can quickly spin up a server:

```bash
# Python 3
python -m http.server 8000
```
Then navigate to `http://localhost:8000` in your web browser.

### Using VS Code

If you are using Visual Studio Code, you can install the **Live Server** extension. Simply right-click on `index.html` and select "Open with Live Server".

## 🎓 Services Offered

We offer specialized training across multiple NTSA-accredited license categories:

- **Category A:** Motorcycles (A2, A3 - TukTuk)
- **Category B:** Saloon Cars (B1 Auto, B2 Manual)
- **Category C:** Trucks (C1 Light, C2 Medium)
- **Category D:** PSV (B3 7-Seater, D1 14-Seater, D2 33-Seater)

## 📞 Contact

- **Phone:** 0722 999 309
- **Email:** Trinitydriving23@gmail.com
- **Location:** Moi Drive, Nairobi

---
*Designed with ❤️ for safe driving.*

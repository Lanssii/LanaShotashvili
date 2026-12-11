# Lana Shotashvili — Personal Portfolio

Personal developer portfolio showcasing selected frontend engineering projects, professional experience, education, certifications, and direct contact functionality.

## Tech Stack

- **Framework:** React + TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4 (`Anton` & `Amiko` typography)
- **Form Handling & Validation:** React Hook Form + Zod
- **Email Service:** EmailJS (`@emailjs/browser`)
- **Animations:** Native CSS transitions & Intersection Observer API

## Project Structure

```text
├── public/
│   ├── images/                         # Project previews, portrait assets, and certificates
│   ├── Lana_Shotashvili_Resume.pdf     # Printable resume
│   ├── Lana_Shotashvili_Cover_Letter.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Header.tsx                  # Responsive navigation with mobile menu
│   │   ├── Hero.tsx                    # Intro banner, resume/cover letter actions, social links
│   │   ├── About.tsx                   # Background and engineering focus
│   │   ├── Projects.tsx                # Featured work and project showcase grid
│   │   ├── Experience.tsx              # Career timeline and roles
│   │   ├── Education.tsx               # Academic background and certifications
│   │   ├── Skills.tsx                  # Technical stack overview
│   │   ├── Contact.tsx                 # Validated contact form powered by EmailJS
│   │   └── Footer.tsx                  # Closing navigation and links
│   ├── data/                           # Structured content (projects, experience, skills, certificates)
│   ├── types/                          # TypeScript interfaces for portfolio data models
│   ├── App.tsx                         # Main layout composition
│   ├── index.css                       # Global styles and Tailwind configuration
│   └── main.tsx                        # Application entry point
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

````

## Features

- **Zero-Dependency Scroll Reveals:** Smooth section and card entrances powered by the browser's native `IntersectionObserver` API.
- **Type-Safe Content Architecture:** All projects, work experience, skills, and certificates are decoupled into typed data modules under `src/data/` and `src/types/`.
- **Validated Contact Form:** Schema-validated inputs via Zod and React Hook Form with real-time error states and direct delivery through EmailJS.
- **Recruiter-Ready Documents:** One-click in-browser viewing for both Resume and Cover Letter PDFs.

## Local Setup

1. **Clone the repository**

```bash
git clone [https://github.com/Lanssii/LanaShotashvili.git](https://github.com/Lanssii/LanaShotashvili.git)
cd LanaShotashvili

```

2. **Install dependencies**

```bash
npm install

```

3. **Configure environment variables**
   Create a `.env` file in the root directory and add your EmailJS credentials:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key

```

4. **Start the development server**

```bash
npm run dev

```

## Scripts

- `npm run dev` — Starts the local Vite development server
- `npm run build` — Runs TypeScript type-checking (`tsc -b`) and builds for production
- `npm run preview` — Previews the production build locally
- `npm run lint` — Runs ESLint across the codebase

## Contact

- **LinkedIn:** [Lana Shotashvili](https://www.linkedin.com/in/lana-shotashvili-834aa9384/)
- **GitHub:** [@Lanssii](https://github.com/Lanssii)
- **Email:** shotashvililana@gmail.com

```

```
````

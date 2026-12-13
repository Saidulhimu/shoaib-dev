# Project Documentation: Shoaib Al Mahmud Showrov — Frontend Developer Portfolio

## 1. Overview
A single-page, responsive developer portfolio built with React, TypeScript, and Tailwind CSS to showcase frontend engineering projects, technical skills, education, and direct contact channels for entry-level Frontend Developer opportunities.

## 2. Folder & Asset Structure
```text
shoaib-dev/
├── public/
│   └── profile.jpg            # Place portrait photo here (400x480px or 4:5 aspect ratio)
├── src/
│   ├── components/
│   │   ├── Navbar.tsx         # Sticky header, mobile drawer, theme toggle, resume link
│   │   ├── Hero.tsx           # Profile image/fallback, name, role, address, email, phone, CTAs
│   │   ├── AboutEducation.tsx # Academic timeline (BUBT, HSC, SSC) & core bio
│   │   ├── Skills.tsx         # 4-category technical skill matrix
│   │   ├── Projects.tsx       # Capstone project spotlight + Frontend UI repository showcase
│   │   ├── Credentials.tsx    # Certifications & BUBT leadership/activities
│   │   ├── Contact.tsx        # Direct contact cards + validated message form
│   │   ├── Footer.tsx         # Minimal footer & social links
│   │   └── MotionPrimitives.tsx # Reusable Framer Motion section & scroll reveal animations
│   ├── data/
│   │   └── portfolioData.ts   # Centralized data file for easy future updates
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
└── PRD.md
```

## 3. Resume & Profile Image
- **Resume Link**: Configured in `src/data/portfolioData.ts` (`https://drive.google.com/file/d/1gEYEy6a97qur-Je_jfhKF3kZT7CL5DNs/view?usp=sharing`).
- **Portrait Photo**: Drop `profile.jpg` into `public/profile.jpg`. While missing, the Hero renders a clean developer monogram fallback frame.

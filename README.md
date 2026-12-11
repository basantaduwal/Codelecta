# Codelecta

Codelecta is a static educational platform built with HTML, CSS, and JavaScript. It provides an interactive learning website with a course catalog, individual course detail pages, service offerings, user account flows, and informational pages.

**Live Demo:** [https://codelecta.vercel.app/](https://codelecta.vercel.app/)

## Features

- **Course Catalog & Detail Pages**: Browse available programming courses and view dedicated pages for each course.
- **Responsive Navigation**: Mobile-friendly navbar and footer shared across pages (`menu.js`, `navBar.css`, `footer.css`, `responsive.css`, `theme.css`).
- **Account Flows**: Dedicated UI pages for Login, Sign Up, and Forgot Password.
- **Informational & Support Pages**: Includes Home, About Us, Services, Contact, Feedback, Payment, and Policy pages.
- **Frontend-Only**: Pure static site with no backend or build step required.

## Courses Included

- Introduction to HTML (`coursePage/Course1.html`)
- Programming in Python (`coursePage/Course2.html`)
- React Basics (`coursePage/Course3.html`)
- Introduction to Java (`coursePage/Course4.html`)
- Programming in C (`coursePage/Course5.html`)
- PHP Basics (`coursePage/Course6.html`)

## Tech Stack

- **HTML5**
- **CSS3** (modular page-specific and shared stylesheets)
- **JavaScript** (vanilla JS for navigation/menu behavior)
- **Font Awesome** (via CDN for icons)

## Project Structure

```text
Codelecta/
├── index.html          # Main landing page
├── menu.js             # Navigation menu toggle and behavior
├── navBar.css          # Shared navigation bar styles
├── footer.css          # Shared footer styles
├── responsive.css      # Responsive layout rules
├── theme.css           # Shared theme variables and styles
├── Logo.png / Logo1.png
├── aboutUs/            # About Us page, styles, and team images
├── contactPage/        # Contact page and styles
├── coursePage/         # Course catalog (Courses.html) and Course1–Course6 pages
├── feedbackPage/       # Feedback page and styles
├── homePage/           # Home page and styles
├── loginPage/          # Login, Sign Up, and Forgot Password pages
├── paymentPage/        # Payment page and styles
├── policyPage/         # Policy page and styles
└── servicePage/        # Services page and styles
```

## Running Locally

1. Clone the repository:
   ```bash
   git clone https://github.com/Codelecta/Codelecta.git
   cd Codelecta
   ```
2. Open the project with a local static server (recommended, e.g. VS Code **Live Server**, or `npx serve .`) so root-relative links resolve properly, or open `index.html` directly in your browser.

## Deployment

Deployed on Vercel at [https://codelecta.vercel.app/](https://codelecta.vercel.app/).

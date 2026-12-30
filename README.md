# Gowtham P — The Series

[View the live portfolio](https://gowtham-the-series.vercel.app/) · [Download my résumé](https://gowtham-the-series.vercel.app/assets/Gowtham-P-Resume.pdf)

My portfolio pairs a cinematic introduction with three interactive software project walkthroughs. Choose a profile for the full story, a recruiter view or a closer look at the technical work.

## Featured projects

| Project | What you can try |
| --- | --- |
| DriftDrop | Compare two sample device codes before a simulated file transfer. |
| EssenceMarket | Change the oil, bottle size and quantity to calculate an order total. |
| Employee Salary Prediction | Follow the steps from model training to a prediction served through FastAPI. |

These examples run in the browser. They do not send files, take payments or call a prediction service.

## Run locally

Use Node.js 22 or 24 with npm. From the folder containing package.json, run the commands below.

```sh
npm ci --include=dev
npm run dev
```

Open the local URL printed by Vite. To check the production build, run `npm run build` followed by `npm run preview`.

## Code and deployment

The site uses React, TypeScript, Vite, Tailwind CSS, Framer Motion and Lenis. Profile content, education, skills, projects and contact details are in `src/data/portfolio.ts`. The demos live in `src/components/ProjectDemo.tsx`. The optimized media and downloadable résumé are in `public/assets`.

Vercel builds and publishes the site when changes land on `main`. The Vite build settings in `vercel.json` generate a static site in `dist`. No API keys are required.

## Credits

Based on [Portfolio_series by Sushmita Dasari](https://github.com/Sushmitadasari/Portfolio_series). Customized for Gowtham P with personal project demos, responsive layouts and a portfolio résumé. Font licenses are included in `public/fonts`.

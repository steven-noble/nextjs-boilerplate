# NextJS Boilerplate

A reusable starting point for building modern web applications with Next.js and React.

This project provides a structured application foundation with an emphasis on maintainability, consistency and developer experience. Rather than starting every project from scratch, it brings together a set of established tools, conventions and architectural patterns that can be adapted to different project requirements.

The boilerplate includes TypeScript, Tailwind CSS, ESLint and Storybook, with a clear separation of application code, reusable components and supporting libraries.

Storybook provides an isolated environment for developing, documenting and testing UI components independently of the main application.

The aim is to establish a consistent foundation for new projects, reduce repetitive setup work and provide a sensible structure that can grow alongside an application.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Environment Variables

Copy `.env.example` to `.env.local` and fill in the values for the project.

| Variable   | Description                                                                                          |
| ---------- | ---------------------------------------------------------------------------------------------------- |
| `SITE_URL` | The site's public URL, e.g. `https://example.com`. Used for `metadataBase`, the sitemap and robots.txt. |

If `SITE_URL` isn't set, the site URL falls back to the Vercel production domain, then `http://localhost:3000`. Set it in the hosting environment for each project so social images, the sitemap and robots.txt use the live domain.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

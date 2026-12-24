This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

- [Project board review and manual movement / Scrum journal](docs/PROJECT_BOARD_MOVEMENT_LOG.md)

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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Comic editions

[Issue 03 and publication methodology](docs/ISSUE-03.md)

## Comic publication

Edit `comic-issues.json` for issue routes, languages, visibility, archive covers and social images. The build generates the English and Hungarian readers, archive, pricing and sitemap through `scripts/generate-publication.mjs`. Archive covers are 3:2 and carry the issue number, approved masthead, title and artwork. Social previews use separate assets.

Reader chrome lives in `public/brand/reader-nav.css`. Link from an issue to pricing with its numeric `from` parameter to preserve the return destination and locale. Keep the diagnostic request copy explicit about when the 48 hours start and how to send the email draft. See [Issue #03 publication notes](docs/ISSUE-03.md).

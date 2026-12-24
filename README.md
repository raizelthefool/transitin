This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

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

## AI route guide

The route guide uses the OpenAI API from a server-side Route Handler. Add
`OPENAI_API_KEY` to `.env.local` (append it without replacing existing values,
such as `DATABASE_URL`). `OPENAI_MODEL` is optional and defaults to
`gpt-6.3-astra`; see `.env.example` for the variable names.

The browser never receives the API key. After the user gives consent, their
origin, destination, travel preference, and the demo stop data are sent to
OpenAI to create a guide. The stop data is not an official or live service;
the AI must not be treated as confirmation of routes, fares, or schedules.
The built-in request limit is per server process, so configure a durable rate
limiter before deploying multiple app instances.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

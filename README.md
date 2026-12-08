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

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

# SAP_Muzammil

## SAP website assistant

The floating **Ask SAP** assistant uses the FastAPI backend and the local SAP
guide index (BM25F search over the captured site pages). It runs in local
knowledge mode without an AI key, so chat, citations, navigation actions, and
the consented lead form can be exercised offline.

Captured SAP Training `/content/*` pages are added through a companion guide
index so course and classroom/virtual-training questions can cite those pages.
Rebuild both indexes with `npm run guide:index`.

### Local setup

1. Copy `backend/.env.example` to `backend/.env`. Provider keys belong only in
   this backend file (never in a `NEXT_PUBLIC_*` variable).
2. Leave `AI_PROVIDER=gemini` and `GEMINI_API_KEY` blank to use the local site
   index, or set a Gemini key. To switch providers, set `AI_PROVIDER=openai`
   and `OPENAI_API_KEY`; the frontend does not change.
3. Optionally copy `.env.example` to `.env.local`; the default assistant API
   URL is already `http://localhost:8000/api/v1`.
4. Start the API from `backend/` with `uvicorn app.main:app --reload --port 8000`
   and the website with `npm run dev` from the repository root.
5. Apply `supabase/migrations/20261204120000_assistant_leads_and_feedback.sql`
   before using persistent lead/feedback storage. In development, when Supabase
   is unavailable, consented leads are written to the ignored file
   `backend/data/assistant-leads.local.jsonl`.

The assistant status endpoint is `GET /api/v1/assistant/status`. Chat supports
SSE at `POST /api/v1/assistant/chat` and a JSON response with `?stream=false`.
Navigation actions are allow-listed, same-origin paths/anchors; the model never
executes browser JavaScript. Chat is not persisted by default. Lead details are
sent only after the visitor checks the consent box.

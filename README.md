# DoeFlix

A private Netflix-inspired memory gallery built with Next.js, TypeScript, TailwindCSS, Framer Motion, and Supabase.

## Setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the Supabase SQL editor.
3. Create a private storage bucket named `memories`.
4. Copy `.env.example` to `.env.local` and fill in your Supabase values.
5. Set `NEXT_PUBLIC_CREATOR_EMAIL` to the only email allowed to manage memories.
6. Run:

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Notes

- Visitors can browse collections and galleries if your database policies allow it.
- Only the configured creator email can access `/admin` and perform CRUD operations.
- Uploaded files are stored in the `memories` Supabase storage bucket.

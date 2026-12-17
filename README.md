# Marketplace

A small marketplace in the style of Facebook Marketplace. Anyone can list something for sale, browse by category, search, and message a seller. No account needed.

Built with Next.js, React, Tailwind CSS, shadcn/ui and Supabase.

## Features

- Create a listing with a photo, title, description, price, email, category and location, with a live preview
- Browse every listing, filter by category, and search titles and descriptions
- A page for each listing, with its photo, details and a form to message the seller
- Messages are saved in Supabase and, if email is set up, sent to the seller
- Sending a message also opens a draft to the seller with the message filled in, in Gmail on a computer or the mail app on a phone, so buyers can write from their own address
- "Your listings" shows what you published from the same browser

## Run it locally

1. Create a project at [supabase.com](https://supabase.com).
2. Open the SQL Editor and run [`supabase/schema.sql`](supabase/schema.sql). It creates the tables, access rules and photo storage.
3. Copy `.env.example` to `.env.local` and fill in your project URL and public (anon or publishable) key.
4. Run `npm install`, then `npm run dev`, and open http://localhost:3000.

## Email

To email messages to sellers, add a [Resend](https://resend.com) API key as `RESEND_API_KEY` and a sender as `EMAIL_FROM`. Resend only delivers to your own address until you verify a domain. Without a key, messages are still saved.

## Deploy to Vercel

Import the repository, add the same environment variables, and deploy. The Supabase ones are read at build time, so redeploy if you change them.

## How it's kept safe

- Visitors can add listings and messages, but not edit or delete them. Only the project owner can read messages, in the Supabase dashboard.
- The database fills in who a message goes to from the listing, and accepts up to 20 messages per seller an hour.
- Photos are resized and converted to JPEG in the browser, which also removes location data.
- The database checks lengths, prices, categories and email addresses, so the limits hold even if someone skips the forms.

## Moderation

Delete unwanted listings from the Supabase table editor, and their photos from the `listing-images` storage bucket.

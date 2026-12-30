# azhan-home-services

Bilingual Next.js website for Khan Company in Rawalpindi. The header language switch enables Urdu right-to-left layout and the Noto Nastaliq Urdu web font.

## Run locally

```bash
npm install
npm run dev
```

For production, run `npm run build` and `npm run start`.

## Deploy

Import this folder into Vercel as a Next.js project. No environment variables are required for the current site.

## Contact workflow

The contact form opens WhatsApp with the submitted name, phone, selected service and message. Visitors can also call `+92-311-1677504` or email `aliaskk8@gmail.com`. Update these details in `lib/content.ts` if they change.

## Images and brand assets

The company logo and resized Unsplash service photos are stored in `public/images/`. Gallery and team-section photos are illustrative stock images, not represented as Khan Company job-site photos.

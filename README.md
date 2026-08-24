# Arabian Mart

A premium local store website built with Next.js, TypeScript, Firebase, and EmailJS.

## Environment Variables

Set these in your Vercel dashboard (Project Settings > Environment Variables):

### Firebase
- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

### EmailJS
- `NEXT_PUBLIC_EMAILJS_PUBLIC_KEY`
- `NEXT_PUBLIC_EMAILJS_SERVICE_ID`
- `NEXT_PUBLIC_EMAILJS_TEMPLATE_ID`

### Admin Panel
- `NEXT_PUBLIC_ADMIN_PASSWORD` — Set your admin password here

## Local Development

Set env vars in your terminal, then:

```bash
npm install
npm run dev
```

## Deploy to Vercel

1. Push to GitHub
2. Import repo in Vercel
3. Add all environment variables in Vercel dashboard
4. Deploy

## Admin Panel

- URL: `/admin`
- Username: `admin`
- Password: Whatever you set in `NEXT_PUBLIC_ADMIN_PASSWORD`

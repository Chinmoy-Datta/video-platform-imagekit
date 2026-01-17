# Video Upload Platform (ImageKit)

A full-stack video upload platform built with Next.js, MongoDB, ImageKit, and NextAuth.

## Features
- User authentication (NextAuth)
- Secure video & thumbnail upload using ImageKit
- Dashboard to view uploaded videos
- Video playback page
- Delete videos (ImageKit + DB cleanup)
- Optimistic UI updates
- Protected routes with middleware

## Tech Stack
- Next.js (App Router)
- MongoDB + Mongoose
- ImageKit
- NextAuth
- Tailwind CSS

## Environment Variables
```env
MONGODB_URI=
NEXTAUTH_SECRET=
NEXT_PUBLIC_PUBLIC_KEY=
IMAGEKIT_PRIVATE_KEY=
NEXT_PUBLIC_URL_ENDPOINT=

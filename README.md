# AI Travel Planner

A React app that generates day-by-day trip itineraries from a traveller's preferences.

## Features

- Email and password authentication with Appwrite
- AI-generated itineraries (Gemini) with destination photos (Unsplash)
- Admin dashboard with user and trip views and charts
- Mock checkout screen (no real payments)

## Tech stack

React, Vite, React Router, Tailwind CSS, Appwrite, Gemini API, Recharts, Vercel Functions

## Run locally

1. `npm install`
2. Copy `.env.example` to `.env` and fill in the values.
3. `npx vercel dev` (plain `npm run dev` does not run the `/api` function)

## Deploy

Import the repo into Vercel and add the same environment variables in the project settings.

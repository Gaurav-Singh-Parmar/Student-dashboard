# Student Dashboard

A modern student learning dashboard built with Next.js, TypeScript, Tailwind CSS, Framer Motion, and Supabase.

## Features

* Dark mode Bento Grid layout
* Collapsible sidebar navigation
* Dynamic course cards fetched from Supabase
* Animated progress bars
* Activity heatmap tile
* Framer Motion stagger animations
* Loading skeletons
* Responsive layout for desktop, tablet, and mobile
* Dynamic Lucide icons from database values

## Tech Stack

* Next.js (App Router)
* TypeScript
* Tailwind CSS
* Framer Motion
* Supabase
* Lucide React

## Architecture

### Server Components

Course data is fetched from Supabase using a Next.js Server Component (`page.tsx`). This keeps data fetching on the server and reduces client-side overhead.

### Client Components

The following interactive components use `"use client"`:

* Sidebar
* CourseCard
* HeroTile
* DashboardGrid

These components require Framer Motion animations and user interactions.

### Data Flow

Supabase → Server Component (`page.tsx`) → DashboardGrid → CourseCard

## Environment Variables

Create a `.env.local` file:

NEXT_PUBLIC_SUPABASE_URL=

NEXT_PUBLIC_SUPABASE_ANON_KEY=

A sample `.env.example` file is included in the repository.

## Running Locally

Install dependencies:

npm install

Start development server:

npm run dev

Open:

http://localhost:3000

## Challenges Faced

* Implementing dynamic icon rendering from database values.
* Handling Supabase Row Level Security (RLS) policies.
* Creating smooth Framer Motion animations without layout shifts.
* Maintaining semantic HTML structure while building a Bento Grid layout.

## Deployment

The project is deployed using Vercel.

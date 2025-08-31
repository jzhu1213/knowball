# KnowBall

A Next.js application with Supabase backend integration, ready for deployment on Vercel.

## Tech Stack

- **Frontend**: Next.js 15 with TypeScript and Tailwind CSS
- **Backend**: Supabase
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Supabase account

### Setup

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Set up your Supabase project:
   - Create a new project at [supabase.com](https://supabase.com)
   - Get your project URL and anon key from the API settings

3. Configure environment variables:
   - Update `.env.local` with your Supabase credentials:
   ```
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

4. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see your application.

## Deployment

This project is configured for easy deployment on Vercel:

1. Push your code to a Git repository
2. Import the project in Vercel
3. Add your environment variables in the Vercel dashboard
4. Deploy!

## Project Structure

- `src/app/` - App Router pages and layouts
- `src/lib/supabase.ts` - Supabase client configuration
- `vercel.json` - Vercel deployment configuration
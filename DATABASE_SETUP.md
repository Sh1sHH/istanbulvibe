# Database Setup Guide

This guide explains how to set up the Supabase database connection and Drizzle ORM for the AI Vibe Venue Guide project.

## Prerequisites

1. A Supabase project with an existing `businesses` table
2. Node.js and npm installed
3. Environment variables configured

## Environment Variables

Create a `.env.local` file in the project root with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key

# Database Configuration
DATABASE_URL=your_supabase_database_url
```

### How to get these values:

1. Go to your Supabase project dashboard
2. Navigate to Settings > API
3. Copy the Project URL and anon/public key
4. For the DATABASE_URL, go to Settings > Database and copy the connection string
5. For the service role key, copy it from the API settings (keep this secret!)

## Database Schema

The project uses Drizzle ORM with the following main tables:

### Existing `businesses` table (mapped as `venues`)
- Contains venue information, reviews, vibe tags, and metadata
- Mapped to Drizzle schema in `src/lib/db/schema.ts`

### New `vibe_tags` table
- Reference table for vibe tag definitions
- Contains display names, colors, icons, and categories

### New `search_analytics` table
- Tracks search queries and user behavior
- Used for analytics and trending calculations

## Setup Steps

1. **Install dependencies** (already done):
   ```bash
   npm install @supabase/supabase-js drizzle-orm drizzle-kit postgres dotenv tsx
   ```

2. **Configure environment variables**:
   - Copy your Supabase credentials to `.env.local`

3. **Test database connection**:
   ```bash
   npm run db:test
   ```

4. **Generate and run migrations** (if needed):
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

5. **Open Drizzle Studio** (optional):
   ```bash
   npm run db:studio
   ```

## Available Scripts

- `npm run db:test` - Test database connection and CRUD operations
- `npm run db:generate` - Generate migration files from schema changes
- `npm run db:migrate` - Apply migrations to database
- `npm run db:studio` - Open Drizzle Studio for database management

## Usage Examples

### Basic Venue Operations

```typescript
import { VenueRepository } from '@/lib/db/venues';

// Get all venues with pagination
const venues = await VenueRepository.getAll(1, 20);

// Search venues
const searchResults = await VenueRepository.search('coffee', 1, 10);

// Get venues by vibe tags
const romanticVenues = await VenueRepository.getByVibeTags(['romantik'], 1, 10);

// Get trending venues
const trending = await VenueRepository.getTrending(5);
```

### Vibe Tag Operations

```typescript
import { VibeTagRepository } from '@/lib/db/vibe-tags';

// Get all vibe tags
const allTags = await VibeTagRepository.getAll();

// Get popular vibe tags
const popularTags = await VibeTagRepository.getPopular(8);

// Seed initial vibe tags
await VibeTagRepository.seedInitialTags();
```

## Troubleshooting

### Connection Issues
- Verify your DATABASE_URL is correct
- Check if your IP is whitelisted in Supabase
- Ensure the database is accessible

### Schema Issues
- Make sure the `businesses` table exists in your Supabase database
- Run `npm run db:generate` after schema changes
- Check Drizzle Studio for table structure

### Environment Variables
- Ensure `.env.local` is in the project root
- Restart your development server after changing environment variables
- Never commit `.env.local` to version control

## Next Steps

After successful setup:
1. Run the test script to verify everything works
2. Seed initial vibe tags if needed
3. Start implementing the venue search and filtering features
4. Set up the API routes for frontend integration
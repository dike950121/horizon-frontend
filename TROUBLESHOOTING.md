# Troubleshooting Guide

## Issues Fixed

### 1. Console.log undefined Issue
**Problem**: `userData` was being logged as `undefined` in `layout.tsx:96` because it was initially undefined when the component first renders.

**Solution**: Added null check before logging:
```typescript
console.log("User data:", userData || "No user data yet");
```

### 2. Supabase Countries API Call Failing
**Problem**: The countries table insert was failing with a 400 (Bad Request) error because:
- The code was trying to insert a `currencies` column that doesn't exist in the database
- The actual database schema only has: `id`, `name`, `flag`, `rate`, `created_at`, `updated_at`

**Solution**: 
- Updated the code to match the actual database schema (removed `currencies` column)
- Added comprehensive error handling in `getCountryData()` function
- Created fallback mechanisms (localStorage + hardcoded data)
- Created a new `utils/countries.ts` utility with fallback logic
- Limited initial fetch to 10 countries for testing
- Added currency mapping function for display purposes

### 3. Unnecessary Console.log Statements
**Problem**: Multiple console.log statements were cluttering the console and causing noise.

**Solution**: Removed or commented out unnecessary console.log statements in:
- `components/Header/index.tsx`
- `components/Hero/CurrencyCard.tsx`
- `app/(functional)/kyc/page.tsx`
- `app/(send-money)/recipient-name/page.tsx`

## How to Set Up Countries Table

### Option 1: Run SQL Script
Execute the SQL script in `utils/sql/create-countries-table.sql` in your Supabase database:

```sql
-- Create countries table if it doesn't exist
CREATE TABLE IF NOT EXISTS countries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  flag TEXT,
  rate DECIMAL(10,4) DEFAULT 1.0000,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_countries_name ON countries(name);

-- Add sample data
INSERT INTO countries (name, flag, rate) VALUES
  ('United States', 'https://flagcdn.com/w320/us.png', 1.0000),
  ('Canada', 'https://flagcdn.com/w320/ca.png', 1.3500),
  ('United Kingdom', 'https://flagcdn.com/w320/gb.png', 0.7300),
  ('Eurozone', 'https://flagcdn.com/w320/eu.png', 0.8500),
  ('Japan', 'https://flagcdn.com/w320/jp.png', 110.0000)
ON CONFLICT (name) DO NOTHING;
```

### Option 2: Use Fallback Data
The application now has built-in fallback mechanisms:
1. **Database**: Primary source
2. **localStorage**: Secondary fallback (if database insert fails)
3. **Hardcoded**: Final fallback (always available)

## Environment Variables

Ensure these environment variables are set in your `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
CURRENCYLAYER_ACCESS_KEY=your_currency_api_key
```

## Testing the Fixes

1. **Check Console**: Should no longer show "undefined" for userData
2. **Countries Data**: Should load either from database or fallback
3. **Currency Conversion**: Should work with available country data
4. **Error Handling**: Should gracefully handle database connection issues

## Additional Improvements Made

1. **Better Error Handling**: Comprehensive try-catch blocks
2. **Fallback Mechanisms**: Multiple data sources for reliability
3. **Type Safety**: Added TypeScript interfaces for Country data
4. **Performance**: Limited initial fetch to prevent API overload
5. **User Experience**: Better loading states and error messages

## Monitoring

Check the browser console for:
- ✅ "Countries data already exists, skipping fetch"
- ✅ "Using fallback countries data" (if database unavailable)
- ✅ "Successfully inserted X countries" (if database insert succeeds)
- ⚠️ Warnings about API failures (expected for external APIs)
- ❌ Errors about database connection issues

## Next Steps

1. **Database Setup**: Create the countries table using the SQL script
2. **API Keys**: Get valid API keys for currency conversion
3. **Testing**: Verify all fallback mechanisms work correctly
4. **Production**: Remove or limit console.log statements for production

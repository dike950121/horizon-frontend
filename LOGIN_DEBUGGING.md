# Login Debugging Guide

## Enhanced Logging Added

I've added comprehensive logging to help debug the "Error fetching user status" issue. The logging now includes:

### 🔐 **Authentication Flow Logging**
- Login process start
- Supabase auth success/failure
- User data retrieval attempts
- Role-based redirects

### 🚨 **Error Classification**
- **PGRST116**: Table doesn't exist
- **PGRST301**: Permission denied
- **PGRST200**: No rows returned
- **PGRST204**: Column not found

### 🔍 **Database Connection Testing**
- Automatic connection test on login form load
- Table structure validation
- Permission verification

## How to Debug Login Issues

### 1. **Check Browser Console**
Look for these log patterns when clicking login:

```
🚀 [LOGIN] Starting login process for: user@example.com
🔐 [AUTH] Starting sign in process for email: user@example.com
✅ [AUTH] Supabase auth successful, user ID: abc123
🔍 [AUTH] Checking user status in database for email: user@example.com
❌ [AUTH] Database query error: { details... }
```

### 2. **Common Error Scenarios**

#### **Scenario A: Table Doesn't Exist**
```
🚨 [AUTH] CRITICAL: 'users' table does not exist in database!
❌ [AUTH] Database query error: { code: 'PGRST116' }
```
**Solution**: Create the users table using the SQL script in `utils/sql/`

#### **Scenario B: Permission Denied**
```
🚨 [AUTH] CRITICAL: No permission to access 'users' table!
❌ [AUTH] Database query error: { code: 'PGRST301' }
```
**Solution**: Check Supabase RLS policies and API key permissions

#### **Scenario C: Column Missing**
```
❌ [AUTH] Database query error: { code: 'PGRST204', message: "Could not find the 'currencies' column" }
```
**Solution**: Update database schema to match code expectations

#### **Scenario D: User Not Found**
```
🚨 [AUTH] CRITICAL: No rows returned - user not found in database!
❌ [AUTH] Database query error: { code: 'PGRST200' }
```
**Solution**: Check if user exists in the users table

### 3. **Database Connection Test**

The login form now automatically tests database connectivity. Look for:

```
🔍 [LOGIN] Testing database connection on form load...
✅ [LOGIN] Database connection test passed
```

Or if it fails:

```
❌ [LOGIN] Database connection test failed: { error details }
```

### 4. **Step-by-Step Debugging**

1. **Open Browser Console** (F12 → Console)
2. **Navigate to Login Page**
3. **Look for Database Test Results**
4. **Enter Credentials and Click Login**
5. **Follow the Log Flow**:
   - 🚀 Login process starts
   - 🔐 Auth attempt
   - ✅/❌ Auth result
   - 🔍 User data fetch attempt
   - ✅/❌ User data result

### 5. **Environment Variables Check**

Ensure these are set correctly in `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

### 6. **Database Schema Verification**

Run this SQL in your Supabase SQL editor:

```sql
-- Check if users table exists
SELECT EXISTS (
  SELECT FROM information_schema.tables 
  WHERE table_schema = 'public' 
  AND table_name = 'users'
);

-- Check table structure
SELECT column_name, data_type, is_nullable
FROM information_schema.columns
WHERE table_name = 'users'
ORDER BY ordinal_position;

-- Check RLS policies
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'users';
```

### 7. **Manual Database Test**

You can manually test the database connection:

```javascript
// In browser console
import { testDatabaseConnection } from '@/lib/auth';
const result = await testDatabaseConnection();
console.log(result);
```

## Expected Log Flow for Successful Login

```
🔍 [LOGIN] Testing database connection on form load...
✅ [LOGIN] Database connection test passed
🚀 [LOGIN] Starting login process for: user@example.com
🔐 [AUTH] Starting sign in process for email: user@example.com
✅ [AUTH] Supabase auth successful, user ID: abc123
🔍 [AUTH] Checking user status in database for email: user@example.com
✅ [AUTH] User data retrieved: { status: "active", role: "user", kyc_status: "unverified" }
✅ [AUTH] User account is active, login successful
✅ [LOGIN] Sign in successful, setting token and fetching user data
🔍 [LOGIN] Fetching user data for email: user@example.com
✅ [LOGIN] User data retrieved successfully: { id: "abc123", role: "user", status: "active", kyc_status: "unverified" }
🔄 [LOGIN] Checking user role and redirecting
👤 [LOGIN] Regular user, redirecting to: /
```

## Quick Fixes

### **If Table Missing:**
```sql
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE NOT NULL,
  status VARCHAR(20) DEFAULT 'active',
  role VARCHAR(20) DEFAULT 'user',
  kyc_status VARCHAR(20) DEFAULT 'unverified',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### **If Permission Issues:**
```sql
-- Enable RLS
ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Create policy for authenticated users
CREATE POLICY "Users can view own data" ON users
  FOR SELECT USING (auth.uid()::text = id::text);
```

### **If Column Missing:**
```sql
-- Add missing columns
ALTER TABLE users ADD COLUMN IF NOT EXISTS role VARCHAR(20) DEFAULT 'user';
ALTER TABLE users ADD COLUMN IF NOT EXISTS kyc_status VARCHAR(20) DEFAULT 'unverified';
```

## Support Information

When reporting issues, include:

1. **Console Logs** (copy the entire log flow)
2. **Error Codes** (PGRST116, PGRST301, etc.)
3. **Database Schema** (result of schema check)
4. **Environment** (development/production)
5. **Browser** (Chrome, Firefox, etc.)

This enhanced logging will help identify the exact cause of the "Error fetching user status" issue.

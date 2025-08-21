-- Fix users table schema by adding missing columns
-- This script safely adds the missing columns that are causing login failures

-- Add status column if it doesn't exist
DO $$ 
BEGIN 
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'status'
  ) THEN
    ALTER TABLE users ADD COLUMN status VARCHAR(20) DEFAULT 'active';
    RAISE NOTICE 'Added status column to users table';
  ELSE
    RAISE NOTICE 'status column already exists in users table';
  END IF;
END $$;

-- Add kyc_status column if it doesn't exist
DO $$ 
BEGIN 
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'kyc_status'
  ) THEN
    ALTER TABLE users ADD COLUMN kyc_status VARCHAR(20) DEFAULT 'unverified';
    RAISE NOTICE 'Added kyc_status column to users table';
  ELSE
    RAISE NOTICE 'kyc_status column already exists in users table';
  END IF;
END $$;

-- Add role column if it doesn't exist (just in case)
DO $$ 
BEGIN 
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns 
    WHERE table_name = 'users' AND column_name = 'role'
  ) THEN
    ALTER TABLE users ADD COLUMN role VARCHAR(20) DEFAULT 'user';
    RAISE NOTICE 'Added role column to users table';
  ELSE
    RAISE NOTICE 'role column already exists in users table';
  END IF;
END $$;

-- Update existing users to have default values
UPDATE users 
SET 
  status = COALESCE(status, 'active'),
  kyc_status = COALESCE(kyc_status, 'unverified'),
  role = COALESCE(role, 'user')
WHERE 
  status IS NULL 
  OR kyc_status IS NULL 
  OR role IS NULL;

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_status ON users(status);
CREATE INDEX IF NOT EXISTS idx_users_kyc_status ON users(kyc_status);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);

-- Show final table structure
SELECT 
  column_name, 
  data_type, 
  is_nullable, 
  column_default
FROM information_schema.columns 
WHERE table_name = 'users' 
ORDER BY ordinal_position;

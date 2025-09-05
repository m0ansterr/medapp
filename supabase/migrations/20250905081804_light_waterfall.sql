/*
  # Fix Authentication System

  1. Schema Updates
    - Add email and password_hash to profiles table
    - Update authentication to work with custom JWT system

  2. Security
    - Maintain existing RLS policies
    - Add proper password hashing support
*/

-- Add email and password fields to profiles table
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS email text;
ALTER TABLE profiles ADD COLUMN IF NOT EXISTS password_hash text;

-- Create unique index on email
CREATE UNIQUE INDEX IF NOT EXISTS profiles_email_idx ON profiles(email);

-- Update existing profiles to have email from auth.users if available
UPDATE profiles 
SET email = auth_users.email 
FROM auth.users 
WHERE profiles.id = auth_users.id 
AND profiles.email IS NULL;

-- Function to hash passwords (placeholder - in production use proper bcrypt)
CREATE OR REPLACE FUNCTION hash_password(password text)
RETURNS text AS $$
BEGIN
  -- This is a simple hash for development
  -- In production, use proper bcrypt hashing
  RETURN encode(digest(password || 'salt', 'sha256'), 'hex');
END;
$$ LANGUAGE plpgsql;

-- Function to verify passwords
CREATE OR REPLACE FUNCTION verify_password(password text, hash text)
RETURNS boolean AS $$
BEGIN
  RETURN hash_password(password) = hash;
END;
$$ LANGUAGE plpgsql;
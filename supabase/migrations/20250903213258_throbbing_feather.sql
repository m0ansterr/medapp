/*
  # Fix Authentication and RLS Policies

  1. Security Updates
    - Fix profile creation policies to allow proper user registration
    - Update authentication flow to work with JWT tokens
    - Add proper admin access controls

  2. Changes
    - Drop and recreate problematic policies
    - Add service role bypass for registration
    - Fix profile insertion permissions
*/

-- Drop existing problematic policies
DROP POLICY IF EXISTS "Users can insert own profile" ON profiles;
DROP POLICY IF EXISTS "Enable insert for authenticated users" ON profiles;
DROP POLICY IF EXISTS "Users can read own profile" ON profiles;
DROP POLICY IF EXISTS "Users can update own profile" ON profiles;
DROP POLICY IF EXISTS "Service role can manage all profiles" ON profiles;

-- Create new working policies for profiles
CREATE POLICY "Allow profile creation during registration"
  ON profiles FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (auth.uid() = id OR auth.role() = 'service_role');

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (auth.uid() = id OR auth.role() = 'service_role');

-- Allow anon users to create profiles during registration
CREATE POLICY "Allow anon profile creation"
  ON profiles FOR INSERT
  TO anon
  WITH CHECK (true);

-- Service role can do everything
CREATE POLICY "Service role full access"
  ON profiles FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Fix medicines policies
DROP POLICY IF EXISTS "Anyone can read active medicines" ON medicines;
DROP POLICY IF EXISTS "Admins can manage medicines" ON medicines;
DROP POLICY IF EXISTS "Service role can manage medicines" ON medicines;
DROP POLICY IF EXISTS "Authenticated users can manage medicines if admin" ON medicines;

CREATE POLICY "Public can read active medicines"
  ON medicines FOR SELECT
  USING (is_active = true);

CREATE POLICY "Admins can manage all medicines"
  ON medicines FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

CREATE POLICY "Service role can manage medicines"
  ON medicines FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- Fix orders policies
DROP POLICY IF EXISTS "Users can read own orders" ON orders;
DROP POLICY IF EXISTS "Users can create own orders" ON orders;
DROP POLICY IF EXISTS "Admins can read all orders" ON orders;

CREATE POLICY "Users can manage own orders"
  ON orders FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

CREATE POLICY "Admins can read all orders"
  ON orders FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles 
      WHERE id = auth.uid() AND role = 'admin'
    )
  );

-- Fix order_items policies
DROP POLICY IF EXISTS "Users can read own order items" ON order_items;
DROP POLICY IF EXISTS "Users can create order items for own orders" ON order_items;

CREATE POLICY "Users can manage order items for own orders"
  ON order_items FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM orders 
      WHERE id = order_id AND user_id = auth.uid()
    )
  );

-- Fix reviews policies
DROP POLICY IF EXISTS "Anyone can read approved reviews" ON reviews;
DROP POLICY IF EXISTS "Users can create own reviews" ON reviews;
DROP POLICY IF EXISTS "Users can update own reviews" ON reviews;

CREATE POLICY "Public can read approved reviews"
  ON reviews FOR SELECT
  USING (is_approved = true);

CREATE POLICY "Users can manage own reviews"
  ON reviews FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);

-- Fix addresses policies
DROP POLICY IF EXISTS "Users can manage own addresses" ON addresses;

CREATE POLICY "Users can manage own addresses"
  ON addresses FOR ALL
  TO authenticated
  USING (auth.uid() = user_id);
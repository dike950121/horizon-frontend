-- Create countries table if it doesn't exist
CREATE TABLE IF NOT EXISTS countries (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL UNIQUE,
  flag TEXT,
  rate DECIMAL(10,4) DEFAULT 1.0000,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index on name for faster lookups
CREATE INDEX IF NOT EXISTS idx_countries_name ON countries(name);

-- Add some sample data for testing
INSERT INTO countries (name, flag, rate) VALUES
  ('United States', 'https://flagcdn.com/w320/us.png', 1.0000),
  ('Canada', 'https://flagcdn.com/w320/ca.png', 1.3500),
  ('United Kingdom', 'https://flagcdn.com/w320/gb.png', 0.7300),
  ('Eurozone', 'https://flagcdn.com/w320/eu.png', 0.8500),
  ('Japan', 'https://flagcdn.com/w320/jp.png', 110.0000)
ON CONFLICT (name) DO NOTHING;

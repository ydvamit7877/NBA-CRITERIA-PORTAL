/*
  # Educational Portal Database Schema

  1. New Tables
    - `criteria`
      - `id` (uuid, primary key)
      - `title` (text)
      - `description` (text)
      - `total_marks` (integer)
      - `institute_marks` (numeric)
      - `cutoff_info` (text)
      - `requirements` (text)
      - `created_at` (timestamptz)
    
    - `inquiries`
      - `id` (uuid, primary key)
      - `name` (text)
      - `email` (text)
      - `phone` (text)
      - `criteria_id` (uuid, foreign key)
      - `message` (text)
      - `created_at` (timestamptz)
    
    - `chatbot_responses`
      - `id` (uuid, primary key)
      - `keywords` (text[])
      - `response` (text)
      - `category` (text)
      - `created_at` (timestamptz)

  2. Security
    - Enable RLS on all tables
    - Add policies for public read access
    - Add policies for authenticated insert on inquiries
*/

CREATE TABLE IF NOT EXISTS criteria (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  total_marks integer DEFAULT 0,
  institute_marks numeric DEFAULT 0,
  cutoff_info text,
  requirements text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS inquiries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  phone text,
  criteria_id uuid REFERENCES criteria(id),
  message text,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS chatbot_responses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  keywords text[] NOT NULL,
  response text NOT NULL,
  category text DEFAULT 'general',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE criteria ENABLE ROW LEVEL SECURITY;
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE chatbot_responses ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read criteria"
  ON criteria FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can read chatbot responses"
  ON chatbot_responses FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Anyone can submit inquiries"
  ON inquiries FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);
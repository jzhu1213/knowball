-- KnowBall Database Schema
-- Run these commands in your Supabase SQL Editor

-- Enable Row Level Security
ALTER TABLE auth.users ENABLE ROW LEVEL SECURITY;

-- 1. User Profiles Table
CREATE TABLE IF NOT EXISTS profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  username TEXT UNIQUE,
  full_name TEXT,
  avatar_url TEXT,
  bio TEXT,
  total_profit DECIMAL DEFAULT 0,
  total_bets INTEGER DEFAULT 0,
  win_rate DECIMAL DEFAULT 0,
  roi DECIMAL DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. Sports and Teams Tables
CREATE TABLE IF NOT EXISTS sports (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL, -- NBA, NFL, MLB, NHL
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS teams (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  city TEXT,
  abbreviation TEXT,
  sport_id INTEGER REFERENCES sports(id),
  logo_url TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Games Table
CREATE TABLE IF NOT EXISTS games (
  id SERIAL PRIMARY KEY,
  sport_id INTEGER REFERENCES sports(id),
  home_team_id INTEGER REFERENCES teams(id),
  away_team_id INTEGER REFERENCES teams(id),
  game_date TIMESTAMP WITH TIME ZONE,
  status TEXT DEFAULT 'scheduled', -- scheduled, live, completed, postponed
  home_score INTEGER,
  away_score INTEGER,
  quarter_period TEXT, -- Quarter 1, 2nd Half, 7th Inning, etc.
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. Bets Table
CREATE TABLE IF NOT EXISTS bets (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  game_id INTEGER REFERENCES games(id),
  bet_type TEXT NOT NULL, -- spread, moneyline, total, prop
  bet_line TEXT NOT NULL, -- -5.5, +150, Over 48.5, etc.
  stake DECIMAL NOT NULL,
  potential_payout DECIMAL NOT NULL,
  odds DECIMAL,
  status TEXT DEFAULT 'pending', -- pending, won, lost, push, cancelled
  placed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  settled_at TIMESTAMP WITH TIME ZONE,
  profit_loss DECIMAL,
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 5. Social Posts Table
CREATE TABLE IF NOT EXISTS posts (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  bet_id INTEGER REFERENCES bets(id) NULL, -- NULL if not bet-related
  content TEXT NOT NULL,
  likes_count INTEGER DEFAULT 0,
  comments_count INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 6. Post Interactions Tables
CREATE TABLE IF NOT EXISTS post_likes (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  post_id INTEGER REFERENCES posts(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(user_id, post_id)
);

CREATE TABLE IF NOT EXISTS post_comments (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES profiles(id),
  post_id INTEGER REFERENCES posts(id),
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 7. User Follows Table
CREATE TABLE IF NOT EXISTS user_follows (
  id SERIAL PRIMARY KEY,
  follower_id UUID REFERENCES profiles(id),
  following_id UUID REFERENCES profiles(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  UNIQUE(follower_id, following_id)
);

-- 8. AI Predictions Table
CREATE TABLE IF NOT EXISTS ai_predictions (
  id SERIAL PRIMARY KEY,
  game_id INTEGER REFERENCES games(id),
  bet_type TEXT NOT NULL,
  bet_line TEXT NOT NULL,
  confidence_score DECIMAL NOT NULL, -- 0-100
  expected_value DECIMAL,
  analysis TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert Sample Sports
INSERT INTO sports (name, code) VALUES 
  ('Basketball', 'NBA'),
  ('Football', 'NFL'),
  ('Baseball', 'MLB'),
  ('Hockey', 'NHL')
ON CONFLICT (code) DO NOTHING;

-- Insert Sample Teams (NBA)
INSERT INTO teams (name, city, abbreviation, sport_id) VALUES 
  ('Lakers', 'Los Angeles', 'LAL', 1),
  ('Warriors', 'Golden State', 'GSW', 1),
  ('Celtics', 'Boston', 'BOS', 1),
  ('Heat', 'Miami', 'MIA', 1)
ON CONFLICT DO NOTHING;

-- Insert Sample Teams (NFL)
INSERT INTO teams (name, city, abbreviation, sport_id) VALUES 
  ('Chiefs', 'Kansas City', 'KC', 2),
  ('Bills', 'Buffalo', 'BUF', 2),
  ('Cowboys', 'Dallas', 'DAL', 2),
  ('Eagles', 'Philadelphia', 'PHI', 2)
ON CONFLICT DO NOTHING;

-- Row Level Security Policies
-- Profiles are viewable by everyone, but only editable by the user
CREATE POLICY "Profiles are viewable by everyone" ON profiles FOR SELECT USING (true);
CREATE POLICY "Users can update own profile" ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Users can insert own profile" ON profiles FOR INSERT WITH CHECK (auth.uid() = id);

-- Bets are only viewable/editable by the owner
CREATE POLICY "Users can view own bets" ON bets FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own bets" ON bets FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own bets" ON bets FOR UPDATE USING (auth.uid() = user_id);

-- Posts are viewable by everyone, but only editable by the owner
CREATE POLICY "Posts are viewable by everyone" ON posts FOR SELECT USING (true);
CREATE POLICY "Users can insert own posts" ON posts FOR INSERT WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users can update own posts" ON posts FOR UPDATE USING (auth.uid() = user_id);

-- Enable RLS on all tables
ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE bets ENABLE ROW LEVEL SECURITY;
ALTER TABLE posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_likes ENABLE ROW LEVEL SECURITY;
ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_follows ENABLE ROW LEVEL SECURITY;

-- Games, sports, teams are public (no RLS needed for now)

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_bets_user_id ON bets(user_id);
CREATE INDEX IF NOT EXISTS idx_bets_game_id ON bets(game_id);
CREATE INDEX IF NOT EXISTS idx_posts_user_id ON posts(user_id);
CREATE INDEX IF NOT EXISTS idx_games_date ON games(game_date);
CREATE INDEX IF NOT EXISTS idx_user_follows_follower ON user_follows(follower_id);
CREATE INDEX IF NOT EXISTS idx_user_follows_following ON user_follows(following_id);

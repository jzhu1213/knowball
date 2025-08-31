import { supabase } from './supabase'

// Types for our database
export interface Profile {
  id: string
  username?: string
  full_name?: string
  avatar_url?: string
  bio?: string
  total_profit?: number
  total_bets?: number
  win_rate?: number
  roi?: number
}

export interface Bet {
  id?: number
  user_id: string
  game_id: number
  bet_type: 'spread' | 'moneyline' | 'total' | 'prop'
  bet_line: string
  stake: number
  potential_payout: number
  odds?: number
  status: 'pending' | 'won' | 'lost' | 'push' | 'cancelled'
  placed_at?: string
  settled_at?: string
  profit_loss?: number
  notes?: string
}

export interface Game {
  id?: number
  sport_id: number
  home_team_id: number
  away_team_id: number
  game_date: string
  status: 'scheduled' | 'live' | 'completed' | 'postponed'
  home_score?: number
  away_score?: number
  quarter_period?: string
}

export interface Team {
  id: number
  name: string
  city?: string
  abbreviation?: string
  sport_id: number
  logo_url?: string
}

export interface Sport {
  id: number
  name: string
  code: string
}

// Database functions
export const database = {
  // Profile functions
  async getProfile(userId: string) {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (error) throw error
    return data as Profile
  },

  async updateProfile(userId: string, updates: Partial<Profile>) {
    const { data, error } = await supabase
      .from('profiles')
      .update(updates)
      .eq('id', userId)
      .select()
      .single()
    
    if (error) throw error
    return data as Profile
  },

  async createProfile(profile: Profile) {
    const { data, error } = await supabase
      .from('profiles')
      .insert([profile])
      .select()
      .single()
    
    if (error) throw error
    return data as Profile
  },

  // Bet functions
  async getUserBets(userId: string, limit = 50) {
    const { data, error } = await supabase
      .from('bets')
      .select(`
        *,
        games (
          *,
          home_team:teams!games_home_team_id_fkey (name, city, abbreviation),
          away_team:teams!games_away_team_id_fkey (name, city, abbreviation),
          sports (name, code)
        )
      `)
      .eq('user_id', userId)
      .order('placed_at', { ascending: false })
      .limit(limit)
    
    if (error) throw error
    return data
  },

  async createBet(bet: Omit<Bet, 'id'>) {
    const { data, error } = await supabase
      .from('bets')
      .insert([bet])
      .select()
      .single()
    
    if (error) throw error
    return data as Bet
  },

  async updateBet(betId: number, updates: Partial<Bet>) {
    const { data, error } = await supabase
      .from('bets')
      .update(updates)
      .eq('id', betId)
      .select()
      .single()
    
    if (error) throw error
    return data as Bet
  },

  // Game functions
  async getLiveGames() {
    const { data, error } = await supabase
      .from('games')
      .select(`
        *,
        home_team:teams!games_home_team_id_fkey (name, city, abbreviation),
        away_team:teams!games_away_team_id_fkey (name, city, abbreviation),
        sports (name, code)
      `)
      .in('status', ['live', 'scheduled'])
      .order('game_date', { ascending: true })
      .limit(20)
    
    if (error) throw error
    return data
  },

  async getGamesByDate(date: string) {
    const { data, error } = await supabase
      .from('games')
      .select(`
        *,
        home_team:teams!games_home_team_id_fkey (name, city, abbreviation),
        away_team:teams!games_away_team_id_fkey (name, city, abbreviation),
        sports (name, code)
      `)
      .gte('game_date', `${date}T00:00:00`)
      .lt('game_date', `${date}T23:59:59`)
      .order('game_date', { ascending: true })
    
    if (error) throw error
    return data
  },

  // Sports and Teams
  async getSports() {
    const { data, error } = await supabase
      .from('sports')
      .select('*')
      .order('name')
    
    if (error) throw error
    return data as Sport[]
  },

  async getTeamsBySport(sportId: number) {
    const { data, error } = await supabase
      .from('teams')
      .select('*')
      .eq('sport_id', sportId)
      .order('city', { ascending: true })
    
    if (error) throw error
    return data as Team[]
  },

  // Analytics functions
  async getUserStats(userId: string) {
    // Get total bets and calculate stats
    const { data: bets, error } = await supabase
      .from('bets')
      .select('stake, profit_loss, status')
      .eq('user_id', userId)
      .in('status', ['won', 'lost', 'push'])
    
    if (error) throw error
    
    if (!bets || bets.length === 0) {
      return {
        total_bets: 0,
        total_profit: 0,
        win_rate: 0,
        roi: 0,
        total_wagered: 0
      }
    }

    const totalBets = bets.length
    const wonBets = bets.filter(b => b.status === 'won').length
    const totalWagered = bets.reduce((sum, bet) => sum + bet.stake, 0)
    const totalProfit = bets.reduce((sum, bet) => sum + (bet.profit_loss || 0), 0)
    const winRate = totalBets > 0 ? (wonBets / totalBets) * 100 : 0
    const roi = totalWagered > 0 ? (totalProfit / totalWagered) * 100 : 0

    return {
      total_bets: totalBets,
      total_profit: totalProfit,
      win_rate: winRate,
      roi: roi,
      total_wagered: totalWagered
    }
  },

  // Test connection
  async testConnection() {
    try {
      const { data, error } = await supabase
        .from('sports')
        .select('count')
        .limit(1)
      
      if (error) throw error
      return { success: true, message: 'Database connection successful!' }
    } catch (error) {
      return { success: false, message: `Database connection failed: ${error}` }
    }
  }
}

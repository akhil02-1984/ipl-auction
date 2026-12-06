export type Role = 'BAT' | 'BOWL' | 'AR' | 'WK'

export interface Player {
  id: number
  name: string
  role: Role
  country: string
  overseas: boolean
  capped: boolean
  base_price_lakh: number
}

export interface Season {
  id: number
  year: number
  purse_per_team_lakh: number
  auction_type: 'Mega' | 'Mini'
  max_retentions: number
  teams_count: number
}

export interface Team {
  id: number
  name: string
  badge_color: string
}

export interface Room {
  id: number
  code: string
  season_id: number
  status: 'lobby' | 'auction' | 'paused' | 'finished'
}
export interface PlayerAnalysis {
  name: string
  club: string
  reason: string
  positive_points: string[]
  negative_points: string[]
}

export interface Analysis {
  summary: string
  top_3_recommended: PlayerAnalysis[]
  top_3_avoid: PlayerAnalysis[]
}

export type AnalysisData = Analysis

export interface UsageInsights {
  remaining_uses: number
  daily_limit: number
}

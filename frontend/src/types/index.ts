export type PatternType = 'spiral' | 'fractal' | 'wave' | 'circles' | 'voronoi' | 'noise'

export interface DesignParams {
  pattern: PatternType
  seed: number
  iterations: number
  scale: number
  rotation: number
  strokeWidth: number
  opacity: number
  bgColor: string
  palette: string[]
  width: number
  height: number
}

export type ThemeTag = '明快' | '冷静' | '浓烈' | '柔和' | '自然' | '科技'

export interface ColorTheme {
  id: string
  name: string
  colors: string[]
  tags: ThemeTag[]
}

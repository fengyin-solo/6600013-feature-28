import type { ColorTheme } from '../types'

export const THEMES: ColorTheme[] = [
  { id: 'sunset',  name: '日落',    colors: ['#ff6b35','#f7c59f','#efefd0','#004e89','#1a659e'], tags: ['明快', '浓烈'] },
  { id: 'ocean',   name: '海洋',    colors: ['#05445e','#75e6da','#189ab4','#d4f1f9','#22577a'], tags: ['冷静', '自然'] },
  { id: 'neon',    name: '霓虹',    colors: ['#ff00ff','#00ffff','#ffff00','#ff6600','#66ff00'], tags: ['浓烈', '科技', '明快'] },
  { id: 'forest',  name: '森林',    colors: ['#1b4332','#2d6a4f','#40916c','#52b788','#95d5b2'], tags: ['自然', '冷静'] },
  { id: 'mono',    name: '单色',    colors: ['#ffffff','#cccccc','#888888','#444444','#222222'], tags: ['冷静', '科技'] },
  { id: 'pastel',  name: '糖果',    colors: ['#ffadad','#ffd6a5','#caffbf','#9bf6ff','#bdb2ff'], tags: ['柔和', '明快'] },
  { id: 'fire',    name: '火焰',    colors: ['#ff0000','#ff6600','#ffcc00','#ff9900','#ff3300'], tags: ['浓烈', '明快'] },
  { id: 'aurora',  name: '极光',    colors: ['#00ff87','#60efff','#0061ff','#c850c0','#ffcc70'], tags: ['明快', '科技', '浓烈'] },
]

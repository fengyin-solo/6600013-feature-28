import { useState } from 'react'
import { useDesignStore } from '../store/design'
import { THEMES } from '../themes/palettes'
import type { PatternType, ThemeTag } from '../types'

const PATTERNS: { value: PatternType; label: string }[] = [
  { value: 'spiral',  label: '🌀 螺旋' },
  { value: 'fractal', label: '🌳 分形树' },
  { value: 'wave',    label: '🌊 波浪' },
  { value: 'circles', label: '⭕ 圆环' },
  { value: 'noise',   label: '🎲 噪声场' },
]

const TAGS: ThemeTag[] = ['明快', '冷静', '浓烈', '柔和', '自然', '科技']

const TAG_COLORS: Record<ThemeTag, string> = {
  '明快': 'bg-yellow-600',
  '冷静': 'bg-blue-600',
  '浓烈': 'bg-red-600',
  '柔和': 'bg-pink-600',
  '自然': 'bg-green-600',
  '科技': 'bg-purple-600',
}

export default function Sidebar() {
  const store = useDesignStore()
  const [selectedTags, setSelectedTags] = useState<ThemeTag[]>([])

  const toggleTag = (tag: ThemeTag) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    )
  }

  const clearTags = () => setSelectedTags([])

  const filteredThemes = selectedTags.length === 0
    ? THEMES
    : THEMES.filter(t => t.tags.some(tag => selectedTags.includes(tag)))

  const currentTheme = THEMES.find(t => t.colors === store.palette)

  return (
    <div className="w-72 bg-gray-900 border-l border-gray-700 p-4 overflow-y-auto flex flex-col gap-4">
      <h2 className="text-lg font-bold">🎨 SVG 海报设计器</h2>

      {/* Pattern */}
      <div>
        <label className="text-xs text-gray-400 block mb-1">图案类型</label>
        <div className="grid grid-cols-2 gap-2">
          {PATTERNS.map(p => (
            <button key={p.value} onClick={() => store.setPattern(p.value)}
              className={`px-2 py-1.5 rounded text-xs font-medium ${store.pattern===p.value?'bg-indigo-600':'bg-gray-700 hover:bg-gray-600'}`}>
              {p.label}
            </button>
          ))}
        </div>
      </div>

      {/* Theme */}
      <div>
        <div className="flex items-center justify-between mb-1">
          <label className="text-xs text-gray-400">颜色主题</label>
          {currentTheme && (
            <span className="text-xs text-gray-500">当前: {currentTheme.name}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1 mb-2">
          {TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-2 py-0.5 rounded-full text-xs font-medium transition-all ${
                selectedTags.includes(tag)
                  ? `${TAG_COLORS[tag]} text-white`
                  : 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              }`}
            >
              {tag}
            </button>
          ))}
          {selectedTags.length > 0 && (
            <button
              onClick={clearTags}
              className="px-2 py-0.5 rounded-full text-xs font-medium bg-gray-800 text-gray-400 hover:bg-gray-700"
            >
              ✕ 清除
            </button>
          )}
        </div>

        <div className="text-xs text-gray-500 mb-2">
          {filteredThemes.length === 0
            ? '没有匹配的主题'
            : `显示 ${filteredThemes.length}/${THEMES.length} 个主题`}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {filteredThemes.map(t => (
            <button
              key={t.id}
              onClick={() => store.setTheme(t.id)}
              className={`flex flex-col items-start gap-1 px-2 py-2 rounded text-xs transition-all ${
                store.palette === t.colors
                  ? 'bg-indigo-600 ring-2 ring-indigo-400'
                  : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              <div className="flex w-full justify-between items-center">
                <div className="flex">{t.colors.map((c,i) => (
                  <div key={i} style={{background:c}} className="w-3 h-3 rounded-full -ml-0.5 first:ml-0" />
                ))}</div>
                {store.palette === t.colors && (
                  <span className="text-[10px] text-indigo-200">✓</span>
                )}
              </div>
              <div className="flex flex-col gap-1">
                <span className="font-medium">{t.name}</span>
                <div className="flex flex-wrap gap-0.5">
                  {t.tags.map(tag => (
                    <span
                      key={tag}
                      className={`px-1 py-0.5 rounded text-[10px] ${TAG_COLORS[tag]} bg-opacity-60`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Seed */}
      <div>
        <label className="text-xs text-gray-400">种子: {store.seed}</label>
        <div className="flex gap-2 mt-1">
          <input type="range" min={0} max={99999} value={store.seed}
            onChange={e => store.setParam('seed', Number(e.target.value))} className="flex-1 accent-indigo-500" />
          <button onClick={() => store.randomSeed()} className="px-2 bg-indigo-600 rounded text-xs">🎲</button>
        </div>
      </div>

      {/* Iterations */}
      <div>
        <label className="text-xs text-gray-400">迭代数: {store.iterations}</label>
        <input type="range" min={10} max={500} step={10} value={store.iterations}
          onChange={e => store.setParam('iterations', Number(e.target.value))} className="w-full accent-purple-500" />
      </div>

      {/* Scale */}
      <div>
        <label className="text-xs text-gray-400">缩放: {store.scale.toFixed(2)}</label>
        <input type="range" min={0.1} max={3} step={0.1} value={store.scale}
          onChange={e => store.setParam('scale', Number(e.target.value))} className="w-full accent-green-500" />
      </div>

      {/* Rotation */}
      <div>
        <label className="text-xs text-gray-400">旋转: {store.rotation}°</label>
        <input type="range" min={0} max={360} step={5} value={store.rotation}
          onChange={e => store.setParam('rotation', Number(e.target.value))} className="w-full accent-yellow-500" />
      </div>

      {/* Stroke */}
      <div>
        <label className="text-xs text-gray-400">描边: {store.strokeWidth.toFixed(1)}</label>
        <input type="range" min={0.5} max={5} step={0.5} value={store.strokeWidth}
          onChange={e => store.setParam('strokeWidth', Number(e.target.value))} className="w-full accent-orange-500" />
      </div>

      {/* Opacity */}
      <div>
        <label className="text-xs text-gray-400">透明度: {store.opacity.toFixed(2)}</label>
        <input type="range" min={0.1} max={1} step={0.05} value={store.opacity}
          onChange={e => store.setParam('opacity', Number(e.target.value))} className="w-full accent-pink-500" />
      </div>

      {/* Export */}
      <div className="flex gap-2 mt-2">
        <button onClick={() => store.exportSvg()} className="flex-1 py-2 bg-teal-600 rounded text-sm font-medium">⬇ SVG</button>
        <button onClick={() => store.exportPng()} className="flex-1 py-2 bg-rose-600 rounded text-sm font-medium">⬇ PNG</button>
      </div>
    </div>
  )
}

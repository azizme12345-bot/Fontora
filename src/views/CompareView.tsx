import { useState } from 'react';
import { Font } from '../data/fonts';
import { ArrowLeft, Search, Sliders, Check, Copy, Download, Heart } from 'lucide-react';

interface CompareViewProps {
  fonts: Font[];
  favorites: string[];
  onToggleFavorite: (fontId: string, e: React.MouseEvent) => void;
  onSelectFont: (font: Font) => void;
  onDownload: (font: Font, e: React.MouseEvent) => void;
  navigate: (route: string) => void;
}

export function CompareView({
  fonts,
  favorites,
  onToggleFavorite,
  onSelectFont,
  onDownload,
  navigate,
}: CompareViewProps) {
  const [fontAId, setFontAId] = useState<string>(fonts[0]?.id || '');
  const [fontBId, setFontBId] = useState<string>(fonts[1]?.id || '');
  const [customText, setCustomText] = useState('خط خوبصورتی کی زبان ہے - Typography is the art and technique of type');
  const [fontSize, setFontSize] = useState(28);

  const fontA = fonts.find((f) => f.id === fontAId) || fonts[0];
  const fontB = fonts.find((f) => f.id === fontBId) || fonts[1] || fonts[0];

  const isRTL_A = fontA.language === 'Urdu' || fontA.language === 'Arabic';
  const isRTL_B = fontB.language === 'Urdu' || fontB.language === 'Arabic';

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      {/* Back button */}
      <button
        type="button"
        onClick={() => navigate('fonts')}
        className="flex items-center gap-2 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-[#0070F3] dark:hover:text-[#60A5FA] transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Font Library</span>
      </button>

      {/* Header */}
      <div className="border-b border-slate-200 dark:border-[#1B3552] pb-6 space-y-2">
        <span className="text-xs font-semibold text-[#0070F3] dark:text-[#60A5FA] uppercase tracking-wider">
          Interactive Tool
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0A2540] dark:text-white tracking-tight">
          Side-by-Side Font Comparison
        </h1>
        <p className="text-slate-600 dark:text-slate-300 text-sm max-w-2xl leading-relaxed">
          Select any two typefaces from Fontora and compare their ligatures, stroke weights, and proportions simultaneously with synchronized custom text.
        </p>
      </div>

      {/* Controls Card */}
      <div className="fontora-card p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Font A Selector */}
          <div className="space-y-2">
            <label htmlFor="compare-font-a" className="text-xs font-semibold text-[#0A2540] dark:text-slate-200 block">
              Font A (Left Pane)
            </label>
            <select
              id="compare-font-a"
              value={fontAId}
              onChange={(e) => setFontAId(e.target.value)}
              className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg px-4 py-3 text-sm font-semibold text-[#0A2540] dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3]"
            >
              {fonts.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.language} · {f.category})
                </option>
              ))}
            </select>
          </div>

          {/* Font B Selector */}
          <div className="space-y-2">
            <label htmlFor="compare-font-b" className="text-xs font-semibold text-[#0A2540] dark:text-slate-200 block">
              Font B (Right Pane)
            </label>
            <select
              id="compare-font-b"
              value={fontBId}
              onChange={(e) => setFontBId(e.target.value)}
              className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg px-4 py-3 text-sm font-semibold text-[#0A2540] dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3]"
            >
              {fonts.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.name} ({f.language} · {f.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Text Input & Size Slider */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100 dark:border-[#1B3552]">
          <div className="md:col-span-2 space-y-2">
            <label htmlFor="compare-sample-text" className="text-xs font-semibold text-[#0A2540] dark:text-slate-200 block">
              Synchronized Sample Text
            </label>
            <input
              id="compare-sample-text"
              type="text"
              value={customText}
              onChange={(e) => setCustomText(e.target.value)}
              className="w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg px-4 py-2.5 text-sm text-[#0A2540] dark:text-slate-100 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3]"
            />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0A2540] dark:text-slate-200">
              <span>Font Size</span>
              <span className="tabular-nums text-[#0070F3] dark:text-[#60A5FA]">{fontSize}px</span>
            </div>
            <input
              type="range"
              min="16"
              max="64"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              aria-label="Comparison font size"
              className="w-full accent-[#0070F3] cursor-pointer mt-3"
            />
          </div>
        </div>
      </div>

      {/* Side-by-Side Panes */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Pane A */}
        <div className="fontora-card overflow-hidden flex flex-col justify-between">
          <div className="p-5 bg-[#F7F9FC] dark:bg-[#08192B] border-b border-slate-200 dark:border-[#1B3552] flex items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold text-[#0070F3] dark:text-[#60A5FA] uppercase">
                {fontA.language} · {fontA.category}
              </span>
              <h3 className="font-bold text-lg text-[#0A2540] dark:text-white">
                {fontA.name}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => onToggleFavorite(fontA.id, e)}
                className="p-2 rounded-lg bg-white dark:bg-[#0B1E33] border border-slate-200 dark:border-[#1B3552] hover:bg-slate-50 cursor-pointer"
                title="Favorite"
              >
                <Heart className={`w-4 h-4 ${favorites.includes(fontA.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
              </button>
              <button
                type="button"
                onClick={() => onSelectFont(fontA)}
                className="px-3 py-1.5 bg-[#0070F3] text-white rounded-lg text-xs font-semibold hover:bg-[#005CC8] transition-colors cursor-pointer"
              >
                Details
              </button>
            </div>
          </div>

          <div className="p-8 sm:p-10 bg-white dark:bg-[#0B1E33] min-h-[220px] flex items-center justify-center overflow-x-auto flex-1">
            <div
              className="w-full text-center text-[#0A2540] dark:text-slate-100 transition-all break-words"
              style={{
                fontFamily: fontA.cssFontFamily,
                fontSize: `${fontSize}px`,
                lineHeight: isRTL_A ? 2.2 : 1.6,
              }}
              dir={isRTL_A ? 'rtl' : 'ltr'}
            >
              {customText || fontA.previewText}
            </div>
          </div>

          <div className="px-5 py-3 bg-[#F7F9FC]/60 dark:bg-[#08192B] border-t border-slate-200 dark:border-[#1B3552] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{fontA.designer} ({fontA.fontFormat})</span>
            <button
              type="button"
              onClick={(e) => onDownload(fontA, e)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0070F3] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>

        {/* Pane B */}
        <div className="fontora-card overflow-hidden flex flex-col justify-between">
          <div className="p-5 bg-[#F7F9FC] dark:bg-[#08192B] border-b border-slate-200 dark:border-[#1B3552] flex items-center justify-between gap-4">
            <div>
              <span className="text-[11px] font-semibold text-[#0070F3] dark:text-[#60A5FA] uppercase">
                {fontB.language} · {fontB.category}
              </span>
              <h3 className="font-bold text-lg text-[#0A2540] dark:text-white">
                {fontB.name}
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={(e) => onToggleFavorite(fontB.id, e)}
                className="p-2 rounded-lg bg-white dark:bg-[#0B1E33] border border-slate-200 dark:border-[#1B3552] hover:bg-slate-50 cursor-pointer"
                title="Favorite"
              >
                <Heart className={`w-4 h-4 ${favorites.includes(fontB.id) ? 'fill-rose-500 text-rose-500' : 'text-slate-400'}`} />
              </button>
              <button
                type="button"
                onClick={() => onSelectFont(fontB)}
                className="px-3 py-1.5 bg-[#0070F3] text-white rounded-lg text-xs font-semibold hover:bg-[#005CC8] transition-colors cursor-pointer"
              >
                Details
              </button>
            </div>
          </div>

          <div className="p-8 sm:p-10 bg-white dark:bg-[#0B1E33] min-h-[220px] flex items-center justify-center overflow-x-auto flex-1">
            <div
              className="w-full text-center text-[#0A2540] dark:text-slate-100 transition-all break-words"
              style={{
                fontFamily: fontB.cssFontFamily,
                fontSize: `${fontSize}px`,
                lineHeight: isRTL_B ? 2.2 : 1.6,
              }}
              dir={isRTL_B ? 'rtl' : 'ltr'}
            >
              {customText || fontB.previewText}
            </div>
          </div>

          <div className="px-5 py-3 bg-[#F7F9FC]/60 dark:bg-[#08192B] border-t border-slate-200 dark:border-[#1B3552] flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
            <span>{fontB.designer} ({fontB.fontFormat})</span>
            <button
              type="button"
              onClick={(e) => onDownload(fontB, e)}
              className="inline-flex items-center gap-1.5 font-semibold text-[#0070F3] dark:text-[#60A5FA] hover:underline cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

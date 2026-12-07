import { useState, useEffect } from 'react';
import { Font } from '../data/fonts';
import { Type, RotateCcw, Copy, Check, AlignLeft, AlignCenter, AlignRight, Bold, Download, ArrowUpRight } from 'lucide-react';

interface LivePreviewToolProps {
  fonts: Font[];
  selectedFontId?: string;
  onSelectFont: (font: Font) => void;
  onDownload?: (font: Font, e?: React.MouseEvent) => void;
}

function getDefaultSampleForLanguage(font: Font): string {
  if (font.previewText) return font.previewText;
  switch (font.language) {
    case 'Urdu':
      return 'خوشخطی فکر کا خوبصورت اظہار';
    case 'Arabic':
      return 'الخط العربي فن وجمال أصيل';
    case 'Hindi':
      return 'सत्यमेव जयते ज्ञान ही शक्ति';
    case 'Roman Urdu':
      return 'Apni zuban aur apna style';
    default:
      return 'Clean typography for modern interfaces';
  }
}

export function LivePreviewTool({ fonts, selectedFontId, onSelectFont, onDownload }: LivePreviewToolProps) {
  const [activeFontId, setActiveFontId] = useState<string>(
    selectedFontId || fonts[0]?.id || 'jameel-noori-nastaleeq'
  );
  const currentFont = fonts.find((f) => f.id === activeFontId) || fonts[0];
  const isRTL = currentFont.language === 'Urdu' || currentFont.language === 'Arabic';

  const [customText, setCustomText] = useState(() => getDefaultSampleForLanguage(currentFont));
  const [fontSize, setFontSize] = useState(32);
  const [isBold, setIsBold] = useState(false);
  const [textAlign, setTextAlign] = useState<'left' | 'center' | 'right'>(() =>
    isRTL ? 'right' : 'left'
  );
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedFontId && selectedFontId !== activeFontId) {
      const nextFont = fonts.find((f) => f.id === selectedFontId);
      if (nextFont) {
        const nextRTL = nextFont.language === 'Urdu' || nextFont.language === 'Arabic';
        setActiveFontId(nextFont.id);
        setCustomText(getDefaultSampleForLanguage(nextFont));
        setTextAlign(nextRTL ? 'right' : 'left');
      }
    }
  }, [selectedFontId, fonts, activeFontId]);

  const handleFontChange = (fontId: string) => {
    setActiveFontId(fontId);
    const newF = fonts.find((f) => f.id === fontId);
    if (newF) {
      const nextRTL = newF.language === 'Urdu' || newF.language === 'Arabic';
      setCustomText(getDefaultSampleForLanguage(newF));
      setTextAlign(nextRTL ? 'right' : 'left');
    }
  };

  const handleReset = () => {
    setCustomText(getDefaultSampleForLanguage(currentFont));
    setFontSize(32);
    setIsBold(false);
    setTextAlign(isRTL ? 'right' : 'left');
  };

  const handleCopyText = async () => {
    let didCopy = false;
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(customText);
        didCopy = true;
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = customText;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        didCopy = document.execCommand('copy');
        document.body.removeChild(textarea);
      }
    } catch {
      didCopy = false;
    }

    if (didCopy) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200/90 dark:border-neutral-800 shadow-sm overflow-hidden my-4">
      {/* Compact Tool Header */}
      <div className="bg-neutral-900 dark:bg-neutral-950 text-white px-4 py-3 sm:px-5 sm:py-3.5 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white shrink-0 shadow-xs">
            <Type className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-white truncate">Live Font Tester</h2>
            <p className="text-neutral-400 text-[11px] sm:text-xs truncate">
              Preview typefaces with live custom text
            </p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectFont(currentFont)}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 rounded-lg text-xs font-medium border border-neutral-700 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {onDownload && (
            <button
              type="button"
              onClick={(e) => onDownload(currentFont, e)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-xs transition-colors cursor-pointer whitespace-nowrap"
              title={`Download ${currentFont.name}`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          )}
        </div>
      </div>

      {/* Streamlined Responsive Toolbar */}
      <div className="bg-neutral-50/90 dark:bg-neutral-900/90 border-b border-neutral-200 dark:border-neutral-800 px-3.5 py-2.5 sm:px-4 flex flex-col lg:flex-row lg:items-center justify-between gap-2.5 text-xs">
        {/* Font Selector & Size Slider */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 flex-1 min-w-0">
          <select
            aria-label="Select font typeface"
            value={activeFontId}
            onChange={(e) => handleFontChange(e.target.value)}
            className="w-full sm:w-56 md:w-64 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-1.5 text-xs font-semibold focus:outline-hidden focus:ring-2 focus:ring-indigo-500 cursor-pointer truncate"
          >
            {fonts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.language})
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl px-3 py-1.5">
            <span className="font-semibold text-neutral-500 dark:text-neutral-400 text-[11px] uppercase tracking-wider shrink-0">
              Size
            </span>
            <input
              aria-label="Preview font size"
              type="range"
              min="18"
              max="64"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="flex-1 sm:w-28 accent-indigo-600 cursor-pointer h-1.5"
            />
            <span className="text-neutral-700 dark:text-neutral-200 font-mono tabular-nums text-[11px] font-semibold w-9 text-right shrink-0">
              {fontSize}px
            </span>
          </div>
        </div>

        {/* Alignment, Bold & Copy/Reset Actions */}
        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
          <div className="flex items-center gap-1.5">
            {/* Alignment */}
            <div className="flex items-center gap-0.5 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-xl p-0.5">
              <button
                type="button"
                onClick={() => setTextAlign('left')}
                className={`p-1.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  textAlign === 'left'
                    ? 'bg-indigo-600 text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                }`}
                title="Align Left"
                aria-label="Align Left"
              >
                <AlignLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTextAlign('center')}
                className={`p-1.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  textAlign === 'center'
                    ? 'bg-indigo-600 text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                }`}
                title="Align Center"
                aria-label="Align Center"
              >
                <AlignCenter className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTextAlign('right')}
                className={`p-1.5 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
                  textAlign === 'right'
                    ? 'bg-indigo-600 text-white'
                    : 'text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-700'
                }`}
                title="Align Right"
                aria-label="Align Right"
              >
                <AlignRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Bold Toggle */}
            <button
              type="button"
              onClick={() => setIsBold(!isBold)}
              className={`px-2.5 py-1.5 rounded-xl border text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                isBold
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 border-neutral-200 dark:border-neutral-700 hover:bg-neutral-100 dark:hover:bg-neutral-700'
              }`}
            >
              <Bold className="w-3 h-3" />
              <span>Bold</span>
            </button>
          </div>

          {/* Copy & Reset */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleCopyText}
              className="px-2.5 py-1.5 bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors shadow-2xs cursor-pointer whitespace-nowrap"
              title="Copy text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-2.5 py-1.5 bg-white dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-700 rounded-xl text-xs font-semibold flex items-center gap-1 transition-colors shadow-2xs cursor-pointer whitespace-nowrap"
              title="Reset preview"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Language-Aware Editable Textarea (RTL for Urdu/Arabic, LTR for English/Hindi/Roman Urdu) */}
      <div className="p-3 sm:p-4 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800">
        <textarea
          rows={2}
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder={
            isRTL
              ? 'اپنا متن یہاں لکھیں...'
              : 'Type or paste custom text to preview...'
          }
          dir={isRTL ? 'rtl' : 'ltr'}
          className={`w-full bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl px-3.5 py-2.5 text-neutral-800 dark:text-neutral-100 placeholder:text-neutral-400 dark:placeholder:text-neutral-500 focus:outline-hidden focus:ring-2 focus:ring-indigo-500 text-sm resize-none shadow-inner ${
            isRTL ? 'text-right leading-[2.0]' : 'text-left leading-relaxed'
          }`}
        />
      </div>

      {/* Live Display Pane (Non-overlapping caption & full RTL clearance) */}
      <div className="px-4 pt-6 pb-4 sm:px-6 sm:pt-7 sm:pb-5 bg-white dark:bg-neutral-950 min-h-[140px] flex flex-col justify-between gap-4">
        <div
          className={`w-full my-auto text-neutral-900 dark:text-neutral-100 transition-all break-words ${
            textAlign === 'left'
              ? 'text-left'
              : textAlign === 'right'
              ? 'text-right'
              : 'text-center'
          }`}
          style={{
            fontFamily: currentFont.cssFontFamily,
            fontSize: `${fontSize}px`,
            fontWeight: isBold ? 700 : 400,
            lineHeight: 2.2,
          }}
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {customText || 'Type above to preview font...'}
        </div>

        <div className="flex items-center justify-between text-[11px] text-neutral-400 dark:text-neutral-500 font-mono border-t border-neutral-100 dark:border-neutral-900 pt-2.5">
          <span>{isRTL ? 'RTL Script' : 'LTR Script'}</span>
          <span className="truncate ml-2">
            {currentFont.name} · {currentFont.language}
          </span>
        </div>
      </div>
    </div>
  );
}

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
    <div className="fontora-card overflow-hidden my-4">
      {/* Navy Tool Header */}
      <div className="bg-[#0A2540] dark:bg-[#08192B] text-white px-5 py-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/10">
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-8 h-8 rounded-lg bg-[#0070F3] flex items-center justify-center text-white shrink-0">
            <Type className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold !text-white truncate">Live Font Tester</h2>
            <p className="text-slate-300 text-xs truncate">
              Preview typefaces with live custom text
            </p>
          </div>
        </div>

        {/* Header Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onSelectFont(currentFont)}
            className="flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/15 text-slate-100 rounded-lg text-xs font-medium border border-white/15 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span>Details</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>

          {onDownload && (
            <button
              type="button"
              onClick={(e) => onDownload(currentFont, e)}
              className="flex items-center gap-1.5 px-3.5 py-1.5 bg-[#0070F3] hover:bg-[#005CC8] text-white rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
              title={`Download ${currentFont.name}`}
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>
          )}
        </div>
      </div>

      {/* Responsive Toolbar */}
      <div className="bg-[#F7F9FC] dark:bg-[#08192B] border-b border-slate-200 dark:border-[#1B3552] px-4 py-3 sm:px-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3 text-xs">
        <div className="flex flex-col sm:flex-row sm:items-center gap-3 flex-1 min-w-0">
          <select
            aria-label="Select font typeface"
            value={activeFontId}
            onChange={(e) => handleFontChange(e.target.value)}
            className="w-full sm:w-56 md:w-64 bg-white dark:bg-[#0B1E33] text-[#0A2540] dark:text-slate-100 border border-slate-200 dark:border-[#1B3552] rounded-lg px-3 py-2 text-xs font-semibold focus:outline-hidden focus:ring-2 focus:ring-[#0070F3] cursor-pointer truncate"
          >
            {fonts.map((f) => (
              <option key={f.id} value={f.id}>
                {f.name} ({f.language})
              </option>
            ))}
          </select>

          <div className="flex items-center gap-2.5 bg-white dark:bg-[#0B1E33] border border-slate-200 dark:border-[#1B3552] rounded-lg px-3 py-2">
            <span className="font-semibold text-slate-500 dark:text-slate-400 text-[11px] shrink-0">
              Size
            </span>
            <input
              aria-label="Preview font size"
              type="range"
              min="18"
              max="64"
              value={fontSize}
              onChange={(e) => setFontSize(Number(e.target.value))}
              className="flex-1 sm:w-28 accent-[#0070F3] cursor-pointer h-1.5"
            />
            <span className="text-[#0A2540] dark:text-slate-200 font-mono tabular-nums text-[11px] font-semibold w-9 text-right shrink-0">
              {fontSize}px
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between sm:justify-end gap-2 shrink-0">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-0.5 bg-white dark:bg-[#0B1E33] border border-slate-200 dark:border-[#1B3552] rounded-lg p-0.5">
              <button
                type="button"
                onClick={() => setTextAlign('left')}
                className={`p-1.5 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                  textAlign === 'left'
                    ? 'bg-[#0070F3] text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-[#F7F9FC] dark:hover:bg-[#102A45]'
                }`}
                title="Align Left"
                aria-label="Align Left"
              >
                <AlignLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTextAlign('center')}
                className={`p-1.5 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                  textAlign === 'center'
                    ? 'bg-[#0070F3] text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-[#F7F9FC] dark:hover:bg-[#102A45]'
                }`}
                title="Align Center"
                aria-label="Align Center"
              >
                <AlignCenter className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setTextAlign('right')}
                className={`p-1.5 rounded-md flex items-center justify-center transition-colors cursor-pointer ${
                  textAlign === 'right'
                    ? 'bg-[#0070F3] text-white'
                    : 'text-slate-500 dark:text-slate-400 hover:bg-[#F7F9FC] dark:hover:bg-[#102A45]'
                }`}
                title="Align Right"
                aria-label="Align Right"
              >
                <AlignRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setIsBold(!isBold)}
              className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap ${
                isBold
                  ? 'bg-[#0070F3] text-white border-[#0070F3]'
                  : 'bg-white dark:bg-[#0B1E33] text-slate-700 dark:text-slate-200 border-slate-200 dark:border-[#1B3552] hover:bg-[#F7F9FC] dark:hover:bg-[#102A45]'
              }`}
            >
              <Bold className="w-3 h-3" />
              <span>Bold</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyText}
              className="px-3 py-1.5 bg-white dark:bg-[#0B1E33] hover:bg-[#F7F9FC] dark:hover:bg-[#102A45] text-[#0A2540] dark:text-slate-200 border border-slate-200 dark:border-[#1B3552] rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
              title="Copy text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="px-3 py-1.5 bg-white dark:bg-[#0B1E33] hover:bg-[#F7F9FC] dark:hover:bg-[#102A45] text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-[#1B3552] rounded-lg text-xs font-semibold flex items-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
              title="Reset preview"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Reset</span>
            </button>
          </div>
        </div>
      </div>

      {/* Editable Textarea */}
      <div className="p-4 sm:p-5 bg-white dark:bg-[#0B1E33] border-b border-slate-200 dark:border-[#1B3552]">
        <textarea
          rows={2}
          value={customText}
          onChange={(e) => setCustomText(e.target.value)}
          placeholder={isRTL ? 'اپنا متن یہاں لکھیں...' : 'Type or paste custom text to preview...'}
          dir={isRTL ? 'rtl' : 'ltr'}
          className={`w-full bg-[#F7F9FC] dark:bg-[#061322] border border-slate-200 dark:border-[#1B3552] rounded-lg px-4 py-3 text-[#0A2540] dark:text-slate-100 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-[#0070F3] text-sm resize-none ${
            isRTL ? 'text-right leading-[2.0]' : 'text-left leading-relaxed'
          }`}
        />
      </div>

      {/* Live Display Pane */}
      <div className="px-5 pt-7 pb-5 sm:px-7 bg-white dark:bg-[#0B1E33] min-h-[150px] flex flex-col justify-between gap-4">
        <div
          className={`w-full my-auto text-[#0A2540] dark:text-slate-100 transition-all break-words ${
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

        <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 font-mono border-t border-slate-100 dark:border-[#1B3552] pt-3">
          <span>{isRTL ? 'RTL Script' : 'LTR Script'}</span>
          <span className="truncate ml-2">
            {currentFont.name} · {currentFont.language}
          </span>
        </div>
      </div>
    </div>
  );
}

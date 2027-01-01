import { useState, useEffect } from 'react';
import { Font } from '../data/fonts';
import { Check, Sliders } from 'lucide-react';

interface GlyphInspectorProps {
  font: Font;
}

function getDefaultSampleForLanguage(language: Font['language']): string {
  switch (language) {
    case 'Urdu':
      return 'آ ب پ ت ٹ ث ج ح خ د ڈ ذ ر ڑ ز ژ س ش ص ض ط ظ ع غ ف ق ک گ ل م ن و ہ ء ی ے';
    case 'Arabic':
      return 'أ ب ت ث ج ح خ د ذ ر ز س ش ص ض ط ظ ع غ ف ق ك ل م ن هو ي';
    case 'Hindi':
      return 'अ आ इ ई उ ऊ ऋ ए ऐ ओ औ क ख ग घ ङ च छ ज झ ञ ट ठ ड ढ ण त थ द ध न प फ ब भ म य र ल व श ष स ह';
    case 'Roman Urdu':
      return 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z a b c d e f g h i j k l m n o p q r s t u v w x y z 0 1 2 3 4 5 6 7 8 9';
    case 'English':
    default:
      return 'A B C D E F G H I J K L M N O P Q R S T U V W X Y Z a b c d e f g h i j k l m n o p q r s t u v w x y z 0 1 2 3 4 5 6 7 8 9 ! @ # $ % & * + ?';
  }
}

export function GlyphInspector({ font }: GlyphInspectorProps) {
  const [sampleText, setSampleText] = useState(() => getDefaultSampleForLanguage(font.language));

  useEffect(() => {
    setSampleText(getDefaultSampleForLanguage(font.language));
  }, [font.language]);

  const [copiedChar, setCopiedChar] = useState<string | null>(null);

  const characters = sampleText.split(/\s+/).filter(Boolean);

  const handleCopyChar = async (char: string) => {
    try {
      if (
        typeof navigator !== 'undefined' &&
        navigator.clipboard &&
        typeof navigator.clipboard.writeText === 'function'
      ) {
        await navigator.clipboard.writeText(char);
      } else if (typeof document !== 'undefined') {
        const textarea = document.createElement('textarea');
        textarea.value = char;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopiedChar(char);
      setTimeout(() => setCopiedChar(null), 1500);
    } catch {
      // Ignore clipboard error
    }
  };

  const isRTL = font.language === 'Urdu' || font.language === 'Arabic';

  return (
    <div className="fontora-card p-8 sm:p-10 space-y-6">
      <div className="flex items-center gap-3 border-b border-slate-100 dark:border-[#27272A] pb-4">
        <div className="w-9 h-9 rounded-lg bg-[#FAFAFA] dark:bg-[#18181B] text-[#4F46E5] dark:text-[#818CF8] border border-slate-200 dark:border-[#27272A] flex items-center justify-center">
          <Sliders className="w-4 h-4" />
        </div>
        <div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#18181B] dark:text-zinc-100">
            Interactive Character &amp; Glyph Inspector
          </h2>
          <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">
            Click any character card to copy it instantly to your clipboard
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <label
          htmlFor="inspector-custom-input"
          className="text-xs font-semibold text-[#18181B] dark:text-zinc-200 block"
        >
          Customize Character Set / Sample String
        </label>
        <input
          id="inspector-custom-input"
          type="text"
          dir={isRTL ? 'rtl' : 'ltr'}
          value={sampleText}
          onChange={(e) => setSampleText(e.target.value)}
          className={`w-full bg-[#FAFAFA] dark:bg-[#09090B] border border-slate-200 dark:border-[#27272A] rounded-lg px-4 py-2.5 text-sm text-[#18181B] dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-[#4F46E5] ${isRTL ? 'text-right' : 'text-left'}`}
        />
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 md:grid-cols-12 gap-2.5 max-h-[320px] overflow-y-auto p-2 bg-[#FAFAFA] dark:bg-[#09090B] rounded-lg border border-slate-200 dark:border-[#27272A]">
        {characters.map((char, index) => (
          <button
            key={index}
            type="button"
            onClick={() => handleCopyChar(char)}
            className="group relative h-16 bg-white dark:bg-[#121215] border border-slate-200 dark:border-[#27272A] hover:border-[#4F46E5] rounded-lg flex flex-col items-center justify-center p-1 transition-all cursor-pointer shadow-2xs"
            title={`Click to copy: ${char}`}
          >
            <span
              className="text-lg text-[#18181B] dark:text-zinc-100 group-hover:scale-110 transition-transform"
              style={{ fontFamily: font.cssFontFamily }}
              dir={isRTL ? 'rtl' : 'ltr'}
            >
              {char}
            </span>
            <span className="text-[9px] text-slate-400 dark:text-zinc-500 font-mono mt-1">
              U+{(char.codePointAt(0) || 0).toString(16).toUpperCase().padStart(4, '0')}
            </span>
            {copiedChar === char && (
              <span className="absolute inset-0 bg-emerald-600/90 text-white rounded-lg flex items-center justify-center text-[10px] font-semibold">
                <Check className="w-3 h-3" />
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

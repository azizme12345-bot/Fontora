interface FooterProps {
  navigate: (route: string, params?: any) => void;
}

export function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-white dark:bg-[#121215] text-zinc-600 dark:text-zinc-400 border-t border-zinc-200 dark:border-zinc-800 pt-12 pb-8 mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-10 border-b border-zinc-200 dark:border-zinc-800">
          {/* Brand info (text-only wordmark) */}
          <div className="space-y-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className="inline-flex items-center"
            >
              <span className="font-extrabold text-xl text-zinc-900 dark:text-zinc-100 tracking-tight">
                Fontora
              </span>
            </a>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed max-w-xs">
              An open-source typography resource offering curated Urdu, Arabic, Hindi, English, and Roman Urdu fonts with live testing and open-source license info.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-xs uppercase tracking-wider mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/fonts" onClick={(e) => { e.preventDefault(); navigate('fonts'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  All Fonts
                </a>
              </li>
              <li>
                <a href="/categories" onClick={(e) => { e.preventDefault(); navigate('categories'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Font Categories
                </a>
              </li>
              <li>
                <a href="/popular-fonts" onClick={(e) => { e.preventDefault(); navigate('popular-fonts'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Popular Fonts
                </a>
              </li>
              <li>
                <a href="/compare" onClick={(e) => { e.preventDefault(); navigate('compare'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Compare Fonts
                </a>
              </li>
              <li>
                <a href="/guides" onClick={(e) => { e.preventDefault(); navigate('guides'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Typography Guides
                </a>
              </li>
            </ul>
          </div>

          {/* Scripts & Categories */}
          <div>
            <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-xs uppercase tracking-wider mb-4">
              Scripts &amp; Languages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/urdu-fonts" onClick={(e) => { e.preventDefault(); navigate('urdu-fonts'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Urdu Fonts (Nastaleeq &amp; Naskh)
                </a>
              </li>
              <li>
                <a href="/arabic-fonts" onClick={(e) => { e.preventDefault(); navigate('arabic-fonts'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Arabic Fonts (Calligraphy &amp; Modern)
                </a>
              </li>
              <li>
                <a href="/hindi-fonts" onClick={(e) => { e.preventDefault(); navigate('hindi-fonts'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Hindi Fonts (Devanagari)
                </a>
              </li>
              <li>
                <a href="/english-fonts" onClick={(e) => { e.preventDefault(); navigate('english-fonts'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  English Fonts (Serif &amp; Sans)
                </a>
              </li>
              <li>
                <a href="/roman-urdu-fonts" onClick={(e) => { e.preventDefault(); navigate('roman-urdu-fonts'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Roman Urdu Typography
                </a>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h3 className="font-bold text-zinc-900 dark:text-zinc-100 text-xs uppercase tracking-wider mb-4">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/about" onClick={(e) => { e.preventDefault(); navigate('about'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Contact Us &amp; DMCA
                </a>
              </li>
              <li>
                <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); navigate('privacy-policy'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => { e.preventDefault(); navigate('terms'); }} className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                  Terms of Service
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 gap-3">
          <p>© {new Date().getFullYear()} Fontora. All rights reserved.</p>
          <p>Built for fast multilingual typography &amp; open-source creators.</p>
        </div>
      </div>
    </footer>
  );
}

interface FooterProps {
  navigate: (route: string, params?: any) => void;
}

export function Footer({ navigate }: FooterProps) {
  return (
    <footer className="bg-[#0A2540] dark:bg-[#061322] text-slate-300 border-t border-white/10 pt-12 pb-10 mt-16 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-10">
          {/* Brand info */}
          <div className="space-y-4 md:col-span-1">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate('home');
              }}
              className="flex items-center group"
            >
              <span className="font-bold text-xl text-white tracking-tight">
                Fontora
              </span>
            </a>
            <p className="text-sm text-slate-300 leading-relaxed">
              Typography discovery and download platform for Urdu, Arabic, Hindi, English, and Roman Urdu creators.
            </p>
            <div className="text-xs text-slate-400">
              © {new Date().getFullYear()} Fontora. All rights reserved.
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Discovery</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/" onClick={(e) => { e.preventDefault(); navigate('home'); }} className="hover:text-white transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="/fonts" onClick={(e) => { e.preventDefault(); navigate('fonts'); }} className="hover:text-white transition-colors">
                  All Font Library
                </a>
              </li>
              <li>
                <a href="/categories" onClick={(e) => { e.preventDefault(); navigate('categories'); }} className="hover:text-white transition-colors">
                  Font Categories
                </a>
              </li>
              <li>
                <a href="/popular-fonts" onClick={(e) => { e.preventDefault(); navigate('popular-fonts'); }} className="hover:text-white transition-colors">
                  Popular &amp; Top Fonts
                </a>
              </li>
              <li>
                <a href="/guides" onClick={(e) => { e.preventDefault(); navigate('guides'); }} className="hover:text-white transition-colors">
                  Typography Guides
                </a>
              </li>
              <li>
                <a href="/compare" onClick={(e) => { e.preventDefault(); navigate('compare'); }} className="hover:text-white transition-colors">
                  Compare Fonts Tool
                </a>
              </li>
            </ul>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Scripts &amp; Languages</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/urdu-fonts" onClick={(e) => { e.preventDefault(); navigate('urdu-fonts'); }} className="hover:text-white transition-colors">
                  Urdu Fonts (Nastaleeq &amp; Naskh)
                </a>
              </li>
              <li>
                <a href="/arabic-fonts" onClick={(e) => { e.preventDefault(); navigate('arabic-fonts'); }} className="hover:text-white transition-colors">
                  Arabic Fonts (Calligraphy &amp; Modern)
                </a>
              </li>
              <li>
                <a href="/hindi-fonts" onClick={(e) => { e.preventDefault(); navigate('hindi-fonts'); }} className="hover:text-white transition-colors">
                  Hindi Fonts (Devanagari)
                </a>
              </li>
              <li>
                <a href="/english-fonts" onClick={(e) => { e.preventDefault(); navigate('english-fonts'); }} className="hover:text-white transition-colors">
                  English Fonts (Serif &amp; Sans)
                </a>
              </li>
              <li>
                <a href="/roman-urdu-fonts" onClick={(e) => { e.preventDefault(); navigate('roman-urdu-fonts'); }} className="hover:text-white transition-colors">
                  Roman Urdu Typography
                </a>
              </li>
            </ul>
          </div>

          {/* Legal & Information */}
          <div>
            <h3 className="font-semibold text-white text-sm mb-4">Information &amp; Legal</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="/about" onClick={(e) => { e.preventDefault(); navigate('about'); }} className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="/privacy-policy" onClick={(e) => { e.preventDefault(); navigate('privacy-policy'); }} className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="/terms" onClick={(e) => { e.preventDefault(); navigate('terms'); }} className="hover:text-white transition-colors">
                  Terms of Service
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => { e.preventDefault(); navigate('contact'); }} className="hover:text-white transition-colors">
                  Contact Us &amp; DMCA
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p>
            Typography discovery and previewing platform for Urdu, Arabic, Hindi, English, and Roman Urdu.
          </p>
          <p>
            Designed for multilingual creators and publishers
          </p>
        </div>
      </div>
    </footer>
  );
}

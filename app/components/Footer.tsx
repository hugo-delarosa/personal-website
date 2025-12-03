export default function Footer() {
  return (
    <footer className="border-t border-stone-700/50 mt-24">
      <div className="max-w-6xl mx-auto px-6 py-8">
        <div className="flex justify-between items-center text-sm text-neutral-400 flex-wrap gap-4">
          <p>© 2025 Hugo De la Rosa</p>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
            </svg>
            <p>Vancouver, BC 🇨🇦</p>
          </div>
        </div>
      </div>
    </footer>
  );
}

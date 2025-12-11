export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 h-20 bg-blue-600 flex items-center px-8 z-50 border-b-4 border-blue-800">
        <h1 className="text-white font-bold text-4xl">Header</h1>
      </header>

      <div className="flex pt-24 gap-6 p-10 pb-20">
        {/* Sticky Sidebar */}
        <aside className="w-56 bg-slate-800 p-6 rounded-xl sticky top-24 mt-5 h-fit border-3 border-green-500 shadow-lg">
          <h3 className="text-green-400 font-bold text-2xl mb-4">Sidebar</h3>
          <p className="text-slate-300 text-sm leading-relaxed mb-4">
            Sticky positioning - stays visible while scrolling, stays within flex container
          </p>
          <ul className="space-y-3 text-slate-300 text-sm">
            <li>• Relative to scroll</li>
            <li>• Stays on screen</li>
            <li>• Scroll to test</li>
          </ul>
        </aside>

        {/* Main Content with 3 Cards */}
        <main className="flex-1 space-y-6">
          {/* Card 1 */}
          <div className="bg-slate-800 p-8 rounded-xl border-3 border-slate-700 relative h-60 shadow-lg">
            <h2 className="text-white font-bold text-2xl mb-4">Card 1: Absolute Corners</h2>

            <div className="absolute top-3 right-3 w-10 h-10 bg-red-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
              TL
            </div>
            <div className="absolute bottom-3 right-3 w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
              BR
            </div>
            <div className="absolute bottom-3 left-3 w-10 h-10 bg-purple-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
              BL
            </div>
            <div className="absolute top-3 left-3 w-10 h-10 bg-cyan-500 rounded-lg flex items-center justify-center text-white text-xs font-bold">
              TR
            </div>

            <p className="text-slate-400 text-sm text-center pt-4">Four elements positioned at card corners</p>
          </div>

          {/* Card 2 */}
          <div className="bg-slate-800 p-8 rounded-xl border-3 border-slate-700 relative h-60 shadow-lg">
            <h2 className="text-white font-bold text-2xl mb-4">Card 2: Breaking Bounds</h2>

            <div className="absolute -top-5 -left-5 w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              1
            </div>
            <div className="absolute -top-5 -right-5 w-12 h-12 bg-indigo-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              2
            </div>
            <div className="absolute -bottom-5 -right-5 w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              3
            </div>
            <div className="absolute -bottom-5 -left-5 w-12 h-12 bg-lime-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
              4
            </div>

            <p className="text-slate-400 text-sm text-center pt-4">
              Elements can exit card borders with negative values
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-slate-800 p-8 rounded-xl border-3 border-slate-700 relative h-60 shadow-lg">
            <h2 className="text-white font-bold text-2xl mb-4">Card 3: Side Positioning</h2>

            <div className="absolute top-1/2 -left-8 w-8 h-8 bg-teal-500 rounded transform -translate-y-1/2"></div>
            <div className="absolute top-1/2 -right-8 w-8 h-8 bg-rose-500 rounded transform -translate-y-1/2"></div>
            <div className="absolute top-0 left-1/2 w-8 h-8 bg-amber-500 rounded transform -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-1/2 w-8 h-8 bg-sky-500 rounded transform -translate-x-1/2 translate-y-1/2"></div>

            <p className="text-slate-400 text-sm text-center pt-4">Elements positioned at all four sides</p>
          </div>
        </main>
      </div>

      {/* Fixed Telegram Button - Bottom Right */}
      <a
        href="#"
        className="fixed bottom-8 right-8 w-14 h-14 bg-blue-500 text-white rounded-full flex items-center justify-center font-bold text-2xl hover:bg-blue-600 transition z-40 border-3 border-blue-700 shadow-lg"
      >
        ✉
      </a>
    </div>
  )
}

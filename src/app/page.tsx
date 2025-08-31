import Link from 'next/link';

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                KnowBall
              </Link>
            </div>
            
            {/* Navigation Tabs */}
            <div className="hidden md:flex space-x-8">
              <Link href="/" className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 px-1 pb-4 text-sm font-medium">
                News
              </Link>
              <Link href="/bets" className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 px-1 pb-4 text-sm font-medium">
                Bets
              </Link>
              <Link href="/ai" className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 px-1 pb-4 text-sm font-medium">
                AI
              </Link>
              <Link href="/social" className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 px-1 pb-4 text-sm font-medium">
                Social
              </Link>
            </div>
            
            {/* Profile Icon */}
            <div className="flex items-center">
              <button className="bg-gray-800 dark:bg-gray-600 p-1 rounded-full text-gray-400 hover:text-white focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-white">
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Live Games Dashboard */}
            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">
                      Live Games
                    </h3>
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                      Live
                    </span>
                  </div>
                  
                  {/* Sports Leagues */}
                  <div className="space-y-4">
                    {/* NBA */}
                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">NBA</h4>
                        <span className="text-xs text-gray-500 dark:text-gray-400">Quarter 3</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-900 dark:text-white">Lakers vs Warriors</div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">98 - 105</div>
                      </div>
                    </div>
                    
                    {/* NFL */}
                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">NFL</h4>
                        <span className="text-xs text-gray-500 dark:text-gray-400">2nd Half</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-900 dark:text-white">Chiefs vs Bills</div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">21 - 14</div>
                      </div>
                    </div>
                    
                    {/* MLB */}
                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">MLB</h4>
                        <span className="text-xs text-gray-500 dark:text-gray-400">7th Inning</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-900 dark:text-white">Yankees vs Red Sox</div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">4 - 2</div>
                      </div>
                    </div>
                    
                    {/* NHL */}
                    <div className="border border-gray-200 dark:border-gray-600 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-medium text-gray-900 dark:text-white">NHL</h4>
                        <span className="text-xs text-gray-500 dark:text-gray-400">2nd Period</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-900 dark:text-white">Bruins vs Rangers</div>
                        <div className="text-sm font-bold text-gray-900 dark:text-white">2 - 1</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column - Your Bets & Social */}
            <div className="space-y-6">
              
              {/* Your Bets Dashboard */}
              <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                    Your Bets
                  </h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">Lakers -5.5</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">$50 to win $45</div>
                      </div>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200">
                        Live
                      </span>
                    </div>
                    <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <div>
                        <div className="text-sm font-medium text-gray-900 dark:text-white">Chiefs ML</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">$25 to win $18</div>
                      </div>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200">
                        Won
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social Dashboard */}
              <div className="bg-white dark:bg-gray-800 overflow-hidden shadow rounded-lg">
                <div className="px-4 py-5 sm:p-6">
                  <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white mb-4">
                    Social
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center">
                          <span className="text-xs font-medium text-white">JD</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">John Doe</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Just won big on the Lakers game! 🏀</div>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="flex-shrink-0">
                        <div className="h-8 w-8 rounded-full bg-green-500 flex items-center justify-center">
                          <span className="text-xs font-medium text-white">MS</span>
                        </div>
                      </div>
                      <div className="flex-1">
                        <div className="text-sm font-medium text-gray-900 dark:text-white">Mike Smith</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">Chiefs looking strong tonight 🔥</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

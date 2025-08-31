'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { database, Sport } from '@/lib/database'

export default function TestPage() {
  const [connectionStatus, setConnectionStatus] = useState<{success: boolean, message: string} | null>(null)
  const [sports, setSports] = useState<Sport[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    testDatabase()
  }, [])

  const testDatabase = async () => {
    try {
      setLoading(true)
      
      // Test connection
      const connectionTest = await database.testConnection()
      setConnectionStatus(connectionTest)
      
      if (connectionTest.success) {
        // Get sports data
        const sportsData = await database.getSports()
        setSports(sportsData)
      }
    } catch (error) {
      setConnectionStatus({ 
        success: false, 
        message: `Error: ${error}` 
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Navigation Bar */}
      <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex-shrink-0">
              <Link href="/" className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                KnowBall
              </Link>
            </div>
            <div className="text-sm text-gray-500 dark:text-gray-400">Database Test</div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Supabase Connection Test</h1>
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400">Testing your database connection and setup</p>
          </div>

          <div className="space-y-6">
            {/* Connection Status */}
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Connection Status</h2>
              
              {loading ? (
                <div className="flex items-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 mr-2"></div>
                  <span className="text-gray-500 dark:text-gray-400">Testing connection...</span>
                </div>
              ) : connectionStatus ? (
                <div className={`flex items-center p-4 rounded-lg ${
                  connectionStatus.success 
                    ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800' 
                    : 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800'
                }`}>
                  <div className={`flex-shrink-0 ${
                    connectionStatus.success ? 'text-green-500' : 'text-red-500'
                  }`}>
                    {connectionStatus.success ? (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    ) : (
                      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    )}
                  </div>
                  <div className="ml-3">
                    <h3 className={`text-sm font-medium ${
                      connectionStatus.success ? 'text-green-800 dark:text-green-200' : 'text-red-800 dark:text-red-200'
                    }`}>
                      {connectionStatus.success ? 'Connection Successful!' : 'Connection Failed'}
                    </h3>
                    <p className={`text-sm mt-1 ${
                      connectionStatus.success ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'
                    }`}>
                      {connectionStatus.message}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            {/* Sports Data */}
            {connectionStatus?.success && (
              <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">Sample Data</h2>
                
                <div className="mb-4">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">Sports in Database</h3>
                  {sports.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {sports.map((sport) => (
                        <div key={sport.id} className="bg-gray-50 dark:bg-gray-700 p-3 rounded-lg">
                          <div className="text-sm font-medium text-gray-900 dark:text-white">{sport.name}</div>
                          <div className="text-xs text-gray-500 dark:text-gray-400">{sport.code}</div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 dark:text-gray-400">No sports data found. Make sure you&apos;ve run the database schema setup.</p>
                  )}
                </div>
              </div>
            )}

            {/* Next Steps */}
            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-blue-900 dark:text-blue-100 mb-4">Next Steps</h2>
              <div className="space-y-2 text-sm text-blue-800 dark:text-blue-200">
                {!connectionStatus?.success ? (
                  <>
                    <p>• Check your .env.local file has the correct Supabase URL and API key</p>
                    <p>• Make sure your Supabase project is active</p>
                    <p>• Verify the API key has the correct permissions</p>
                  </>
                ) : sports.length === 0 ? (
                  <>
                    <p>• Run the database schema SQL in your Supabase SQL Editor</p>
                    <p>• The schema file is located at: database-schema.sql</p>
                  </>
                ) : (
                  <>
                    <p>✅ Database connection is working perfectly!</p>
                    <p>✅ Sample data is loaded</p>
                    <p>• You can now start adding authentication</p>
                    <p>• Ready to integrate real data into your betting app</p>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

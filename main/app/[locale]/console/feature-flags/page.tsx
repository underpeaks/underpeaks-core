'use client'

import { ThemeProvider } from '../themePage/ThemeContext'
import FeatureFlagsPage from './FeatureFlagsPage'

export default function Page() {
  return (
    <ThemeProvider>
      <div className="h-[calc(100vh-64px)] overflow-y-auto">
        <div className="p-6 max-w-4xl">
          <FeatureFlagsPage />
        </div>
      </div>
    </ThemeProvider>
  )
}
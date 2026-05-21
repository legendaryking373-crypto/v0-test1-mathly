'use client'

import { useState, useEffect } from 'react'
import { LandingPage } from '@/components/landing-page'
import { OnboardingForm } from '@/components/onboarding-form'
import { Dashboard } from '@/components/dashboard'
import { 
  loadUserState, 
  saveUserState, 
  UserProfile, 
  Achievement, 
  TopicProgress,
  UserState 
} from '@/lib/user-store'

type AppView = 'landing' | 'onboarding' | 'dashboard'

export default function MathlyApp() {
  const [view, setView] = useState<AppView>('landing')
  const [userState, setUserState] = useState<UserState | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Load user state on mount
  useEffect(() => {
    const state = loadUserState()
    setUserState(state)
    
    // If user already has a profile, go to dashboard
    if (state.profile) {
      setView('dashboard')
    }
    
    setIsLoaded(true)
  }, [])

  // Save user state whenever it changes
  useEffect(() => {
    if (userState && isLoaded) {
      saveUserState(userState)
    }
  }, [userState, isLoaded])

  const handleGetStarted = () => {
    setView('onboarding')
  }

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserState(prev => ({
      ...prev!,
      profile,
      achievements: [],
      progress: [],
      totalStars: 0,
      currentStreak: 1
    }))
    setView('dashboard')
  }

  const handleLogout = () => {
    setUserState({
      profile: null,
      achievements: [],
      progress: [],
      totalStars: 0,
      currentStreak: 0
    })
    setView('landing')
  }

  const handleUpdateProgress = (topicId: string, correct: number, total: number) => {
    setUserState(prev => {
      if (!prev) return prev
      
      const existingProgress = prev.progress.find(p => p.topicId === topicId)
      
      let updatedProgress: TopicProgress[]
      
      if (existingProgress) {
        updatedProgress = prev.progress.map(p => 
          p.topicId === topicId 
            ? {
                ...p,
                completed: p.completed + 1,
                correct: p.correct + correct,
                total: p.total + total,
                bestScore: Math.max(p.bestScore, Math.round((correct / total) * 100))
              }
            : p
        )
      } else {
        updatedProgress = [
          ...prev.progress,
          {
            topicId,
            completed: 1,
            correct,
            total,
            streak: 1,
            bestScore: Math.round((correct / total) * 100)
          }
        ]
      }
      
      return {
        ...prev,
        progress: updatedProgress
      }
    })
  }

  const handleAddAchievement = (achievement: Achievement) => {
    setUserState(prev => {
      if (!prev) return prev
      return {
        ...prev,
        achievements: [achievement, ...prev.achievements]
      }
    })
  }

  const handleUpdateStars = (stars: number) => {
    setUserState(prev => {
      if (!prev) return prev
      return {
        ...prev,
        totalStars: stars
      }
    })
  }

  // Show loading state
  if (!isLoaded || !userState) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white/20 flex items-center justify-center mb-4 animate-pulse">
            <span className="text-3xl">🎯</span>
          </div>
          <div className="text-white text-xl font-bold">Loading Mathly...</div>
        </div>
      </div>
    )
  }

  return (
    <>
      {view === 'landing' && (
        <LandingPage onGetStarted={handleGetStarted} />
      )}
      
      {view === 'onboarding' && (
        <OnboardingForm 
          onComplete={handleOnboardingComplete}
          onBack={() => setView('landing')}
        />
      )}
      
      {view === 'dashboard' && userState.profile && (
        <Dashboard
          profile={userState.profile}
          achievements={userState.achievements}
          progress={userState.progress}
          totalStars={userState.totalStars}
          currentStreak={userState.currentStreak}
          onLogout={handleLogout}
          onUpdateProgress={handleUpdateProgress}
          onAddAchievement={handleAddAchievement}
          onUpdateStars={handleUpdateStars}
        />
      )}
    </>
  )
}

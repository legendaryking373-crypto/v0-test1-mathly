'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  Star, 
  Trophy, 
  LogOut, 
  ChevronRight, 
  Flame,
  Award,
  BookOpen
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { UserProfile, Achievement, TopicProgress, createAchievement } from '@/lib/user-store'
import { getTopicsForGrade, generateProblems, getRandomGreeting, MathProblem } from '@/lib/math-content'
import { PracticeMode } from './practice-mode'
import { RewardsPanel } from './rewards-panel'

interface DashboardProps {
  profile: UserProfile
  achievements: Achievement[]
  progress: TopicProgress[]
  totalStars: number
  currentStreak: number
  onLogout: () => void
  onUpdateProgress: (topicId: string, correct: number, total: number) => void
  onAddAchievement: (achievement: Achievement) => void
  onUpdateStars: (stars: number) => void
}

export function Dashboard({
  profile,
  achievements,
  progress,
  totalStars,
  currentStreak,
  onLogout,
  onUpdateProgress,
  onAddAchievement,
  onUpdateStars
}: DashboardProps) {
  const [greeting, setGreeting] = useState('')
  const [activeTopic, setActiveTopic] = useState<string | null>(null)
  const [problems, setProblems] = useState<MathProblem[]>([])
  const [showRewards, setShowRewards] = useState(false)
  
  const topics = getTopicsForGrade(profile.grade)

  useEffect(() => {
    setGreeting(getRandomGreeting())
  }, [])

  const handleStartPractice = (topicId: string) => {
    const newProblems = generateProblems(profile.grade, topicId, 5)
    setProblems(newProblems)
    setActiveTopic(topicId)
  }

  const handlePracticeComplete = (correct: number, total: number) => {
    if (activeTopic) {
      onUpdateProgress(activeTopic, correct, total)
      
      // Calculate stars earned
      const percentage = (correct / total) * 100
      let starsEarned = 0
      if (percentage === 100) starsEarned = 5
      else if (percentage >= 80) starsEarned = 4
      else if (percentage >= 60) starsEarned = 3
      else if (percentage >= 40) starsEarned = 2
      else starsEarned = 1
      
      onUpdateStars(totalStars + starsEarned)
      
      // Check for achievement
      const newAchievement = createAchievement(activeTopic, correct, total)
      if (newAchievement) {
        onAddAchievement(newAchievement)
      }
    }
    setActiveTopic(null)
    setProblems([])
  }

  const getTopicProgress = (topicId: string): TopicProgress | undefined => {
    return progress.find(p => p.topicId === topicId)
  }

  if (activeTopic && problems.length > 0) {
    return (
      <PracticeMode
        problems={problems}
        topicName={topics.find(t => t.id === activeTopic)?.name || ''}
        onComplete={handlePracticeComplete}
        onExit={() => {
          setActiveTopic(null)
          setProblems([])
        }}
      />
    )
  }

  if (showRewards) {
    return (
      <RewardsPanel
        profile={profile}
        achievements={achievements}
        totalStars={totalStars}
        onBack={() => setShowRewards(false)}
      />
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-bg text-white">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <span className="text-xl font-bold">Mathly</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button
                onClick={() => setShowRewards(true)}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 rounded-full px-4 py-2 transition-colors"
              >
                <Trophy className="w-5 h-5 text-yellow-300" />
                <span className="font-medium">{achievements.length}</span>
              </button>
              
              <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                <Star className="w-5 h-5 text-yellow-300 fill-yellow-300" />
                <span className="font-medium">{totalStars}</span>
              </div>
              
              <Button
                variant="ghost"
                size="sm"
                onClick={onLogout}
                className="text-white hover:bg-white/10"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Welcome Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card rounded-2xl p-6 mb-8 shadow-sm border border-border"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <motion.h1 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-3xl font-bold text-foreground mb-2"
              >
                {greeting}, {profile.firstName} {profile.lastName}! 👋
              </motion.h1>
              <p className="text-muted-foreground">
                Grade {profile.grade} • {topics.length} topics to explore
              </p>
            </div>
            
            <div className="flex gap-4">
              <div className="text-center px-4 py-2 bg-muted rounded-xl">
                <div className="flex items-center gap-1 text-2xl font-bold text-foreground">
                  <Flame className="w-6 h-6 text-orange-500" />
                  {currentStreak}
                </div>
                <div className="text-xs text-muted-foreground">Day Streak</div>
              </div>
              
              <button 
                onClick={() => setShowRewards(true)}
                className="text-center px-4 py-2 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
              >
                <div className="flex items-center gap-1 text-2xl font-bold text-foreground">
                  <Award className="w-6 h-6 text-primary" />
                  {achievements.length}
                </div>
                <div className="text-xs text-muted-foreground">Rewards</div>
              </button>
            </div>
          </div>
        </motion.div>

        {/* Topics Grid */}
        <div className="mb-8">
          <h2 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-primary" />
            Your Learning Path
          </h2>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <AnimatePresence>
              {topics.map((topic, index) => {
                const topicProgress = getTopicProgress(topic.id)
                const completedProblems = topicProgress?.completed || 0
                const correctRate = topicProgress && topicProgress.total > 0 
                  ? Math.round((topicProgress.correct / topicProgress.total) * 100) 
                  : 0

                return (
                  <motion.div
                    key={topic.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card 
                      className="p-5 hover:shadow-md transition-all cursor-pointer group border-border hover:border-primary/50"
                      onClick={() => handleStartPractice(topic.id)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-2xl">
                          {topic.icon}
                        </div>
                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                      </div>
                      
                      <h3 className="font-bold text-foreground mb-1">{topic.name}</h3>
                      <p className="text-sm text-muted-foreground mb-3">{topic.description}</p>
                      
                      {/* Progress indicator */}
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${correctRate}%` }}
                            transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                            className="h-full bg-primary rounded-full"
                          />
                        </div>
                        <span className="text-xs font-medium text-muted-foreground">
                          {correctRate}%
                        </span>
                      </div>
                      
                      {completedProblems > 0 && (
                        <div className="mt-2 text-xs text-muted-foreground">
                          {completedProblems} problems completed
                        </div>
                      )}
                    </Card>
                  </motion.div>
                )
              })}
            </AnimatePresence>
          </div>
        </div>

        {/* Recent Achievements */}
        {achievements.length > 0 && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground flex items-center gap-2">
                <Trophy className="w-5 h-5 text-yellow-500" />
                Recent Achievements
              </h2>
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setShowRewards(true)}
                className="text-primary"
              >
                View All
              </Button>
            </div>
            
            <div className="flex gap-4 overflow-x-auto pb-2">
              {achievements.slice(0, 5).map((achievement, index) => (
                <motion.div
                  key={achievement.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex-shrink-0 bg-card rounded-xl p-4 border border-border min-w-[200px]"
                >
                  <div className="text-3xl mb-2">{achievement.icon}</div>
                  <h3 className="font-semibold text-foreground text-sm">{achievement.name}</h3>
                  <p className="text-xs text-muted-foreground">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}

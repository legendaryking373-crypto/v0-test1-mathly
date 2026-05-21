export interface UserProfile {
  firstName: string
  lastName: string
  age: number
  grade: number
}

export interface Achievement {
  id: string
  name: string
  description: string
  icon: string
  earnedAt: Date
  topic: string
  score: number
}

export interface TopicProgress {
  topicId: string
  completed: number
  correct: number
  total: number
  streak: number
  bestScore: number
}

export interface UserState {
  profile: UserProfile | null
  achievements: Achievement[]
  progress: TopicProgress[]
  totalStars: number
  currentStreak: number
}

const STORAGE_KEY = 'mathly_user_state'

export function loadUserState(): UserState {
  if (typeof window === 'undefined') {
    return getInitialState()
  }
  
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      // Convert date strings back to Date objects
      if (parsed.achievements) {
        parsed.achievements = parsed.achievements.map((a: Achievement & { earnedAt: string }) => ({
          ...a,
          earnedAt: new Date(a.earnedAt)
        }))
      }
      return parsed
    }
  } catch (e) {
    console.error('Failed to load user state:', e)
  }
  
  return getInitialState()
}

export function saveUserState(state: UserState): void {
  if (typeof window === 'undefined') return
  
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
  } catch (e) {
    console.error('Failed to save user state:', e)
  }
}

export function getInitialState(): UserState {
  return {
    profile: null,
    achievements: [],
    progress: [],
    totalStars: 0,
    currentStreak: 0
  }
}

export function createAchievement(
  topic: string,
  score: number,
  total: number
): Achievement | null {
  const percentage = (score / total) * 100
  
  if (percentage < 60) return null
  
  let tier = ''
  let icon = ''
  
  if (percentage === 100) {
    tier = 'Perfect Score'
    icon = '🏆'
  } else if (percentage >= 80) {
    tier = 'Excellent'
    icon = '🥇'
  } else if (percentage >= 60) {
    tier = 'Good Job'
    icon = '⭐'
  }
  
  const topicNames: Record<string, string> = {
    addition: 'Addition',
    subtraction: 'Subtraction',
    multiplication: 'Multiplication',
    division: 'Division',
    fractions: 'Fractions',
    decimals: 'Decimals',
    percentages: 'Percentages',
    algebra: 'Algebra',
    geometry: 'Geometry'
  }
  
  return {
    id: `${topic}-${Date.now()}`,
    name: `${tier} in ${topicNames[topic] || topic}!`,
    description: `Scored ${score}/${total} (${Math.round(percentage)}%)`,
    icon,
    earnedAt: new Date(),
    topic,
    score: percentage
  }
}

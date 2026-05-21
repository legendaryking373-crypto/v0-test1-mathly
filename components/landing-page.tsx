'use client'

import { motion } from 'framer-motion'
import { Sparkles, Star, Trophy, Zap, BookOpen, Target } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface LandingPageProps {
  onGetStarted: () => void
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  return (
    <div className="min-h-screen gradient-bg overflow-hidden">
      {/* Navigation */}
      <nav className="relative z-10 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
              <span className="text-2xl">🎯</span>
            </div>
            <span className="text-2xl font-bold text-white">Mathly</span>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Button 
              onClick={onGetStarted}
              className="bg-white text-primary hover:bg-white/90 font-semibold px-6"
            >
              Get Started
            </Button>
          </motion.div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative">
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div
            animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-20 left-[10%] text-6xl opacity-30"
          >
            ➕
          </motion.div>
          <motion.div
            animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-40 right-[15%] text-5xl opacity-30"
          >
            ✖️
          </motion.div>
          <motion.div
            animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-40 left-[20%] text-4xl opacity-30"
          >
            ➗
          </motion.div>
          <motion.div
            animate={{ y: [0, 25, 0], rotate: [0, -8, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-60 right-[25%] text-5xl opacity-30"
          >
            ➖
          </motion.div>
          <motion.div
            animate={{ scale: [1, 1.2, 1], rotate: [0, 360] }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            className="absolute top-60 left-[40%] text-3xl opacity-20"
          >
            ⭐
          </motion.div>
        </div>

        <div className="max-w-7xl mx-auto px-6 pt-12 pb-24">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-white/90 text-sm font-medium">Make Math Fun Again!</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-5xl md:text-7xl font-bold text-white mb-6 text-balance leading-tight"
            >
              Level Up Your
              <br />
              <span className="relative">
                Math Skills
                <motion.span
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ delay: 0.8, duration: 0.5 }}
                  className="absolute bottom-2 left-0 h-3 bg-yellow-300/30 -z-10 rounded"
                />
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-white/80 mb-10 max-w-2xl mx-auto text-pretty"
            >
              Join thousands of kids mastering math through fun challenges, 
              earning awesome rewards, and tracking their progress every step of the way!
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <Button 
                onClick={onGetStarted}
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-bold text-lg px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-all"
              >
                <Zap className="w-5 h-5 mr-2" />
                Start Learning Free
              </Button>
              <Button 
                variant="ghost"
                size="lg"
                className="text-white hover:bg-white/10 font-medium text-lg px-8 py-6 rounded-xl"
              >
                See How It Works
              </Button>
            </motion.div>
          </div>

          {/* Features Grid */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="grid md:grid-cols-3 gap-6 mt-24"
          >
            <FeatureCard
              icon={<BookOpen className="w-8 h-8" />}
              title="Personalized Learning"
              description="Content tailored to your grade level and pace. Start where you are, grow at your speed."
              delay={0}
            />
            <FeatureCard
              icon={<Target className="w-8 h-8" />}
              title="Interactive Practice"
              description="Engage with fun problems that adapt to your skill level. Never too easy, never too hard."
              delay={0.1}
            />
            <FeatureCard
              icon={<Trophy className="w-8 h-8" />}
              title="Earn Rewards"
              description="Collect stars, unlock achievements, and print beautiful certificates to celebrate your wins!"
              delay={0.2}
            />
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-wrap justify-center gap-12 mt-20 text-center"
          >
            <StatItem number="9" label="Math Topics" />
            <StatItem number="K-12" label="Grade Levels" />
            <StatItem number="∞" label="Practice Problems" />
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-white/60 text-sm">
            Made with ❤️ for young mathematicians everywhere
          </p>
        </div>
      </footer>
    </div>
  )
}

function FeatureCard({ 
  icon, 
  title, 
  description, 
  delay 
}: { 
  icon: React.ReactNode
  title: string
  description: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8 + delay }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:bg-white/15 transition-colors"
    >
      <div className="w-14 h-14 rounded-xl bg-white/20 flex items-center justify-center text-white mb-4">
        {icon}
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-white/70">{description}</p>
    </motion.div>
  )
}

function StatItem({ number, label }: { number: string; label: string }) {
  return (
    <div>
      <div className="text-4xl font-bold text-white mb-1">{number}</div>
      <div className="text-white/60 text-sm">{label}</div>
    </div>
  )
}

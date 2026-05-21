'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, CheckCircle, XCircle, ArrowRight, Star, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { MathProblem } from '@/lib/math-content'

interface PracticeModeProps {
  problems: MathProblem[]
  topicName: string
  onComplete: (correct: number, total: number) => void
  onExit: () => void
}

export function PracticeMode({ problems, topicName, onComplete, onExit }: PracticeModeProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [correctCount, setCorrectCount] = useState(0)
  const [showResults, setShowResults] = useState(false)
  const [answers, setAnswers] = useState<boolean[]>([])

  const currentProblem = problems[currentIndex]
  const progress = ((currentIndex + (isAnswered ? 1 : 0)) / problems.length) * 100

  const handleSelectAnswer = (answer: number) => {
    if (isAnswered) return
    
    setSelectedAnswer(answer)
    setIsAnswered(true)
    
    const isCorrect = answer === currentProblem.answer
    setAnswers([...answers, isCorrect])
    
    if (isCorrect) {
      setCorrectCount(prev => prev + 1)
    }
  }

  const handleNext = () => {
    if (currentIndex < problems.length - 1) {
      setCurrentIndex(prev => prev + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
    } else {
      setShowResults(true)
    }
  }

  const handleFinish = () => {
    onComplete(correctCount, problems.length)
  }

  if (showResults) {
    const percentage = Math.round((correctCount / problems.length) * 100)
    let message = ''
    let stars = 0
    
    if (percentage === 100) {
      message = "Perfect Score! You're a Math Superstar! 🌟"
      stars = 5
    } else if (percentage >= 80) {
      message = "Excellent Work! Keep it up! 🎉"
      stars = 4
    } else if (percentage >= 60) {
      message = "Good Job! Practice makes perfect! 💪"
      stars = 3
    } else if (percentage >= 40) {
      message = "Nice Try! Keep practicing! 📚"
      stars = 2
    } else {
      message = "Don't give up! Try again! 🌈"
      stars = 1
    }

    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-24 h-24 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-6"
          >
            {percentage >= 60 ? (
              <CheckCircle className="w-12 h-12 text-primary" />
            ) : (
              <Sparkles className="w-12 h-12 text-primary" />
            )}
          </motion.div>

          <h2 className="text-3xl font-bold text-foreground mb-2">
            {message}
          </h2>
          
          <div className="text-6xl font-bold gradient-text my-6">
            {correctCount}/{problems.length}
          </div>
          
          <p className="text-muted-foreground mb-6">
            You scored {percentage}% on {topicName}
          </p>

          {/* Stars earned */}
          <div className="flex justify-center gap-1 mb-8">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0, rotate: -180 }}
                animate={{ 
                  opacity: 1, 
                  scale: i < stars ? 1 : 0.5, 
                  rotate: 0 
                }}
                transition={{ delay: 0.3 + i * 0.1, type: "spring" }}
              >
                <Star 
                  className={`w-8 h-8 ${
                    i < stars 
                      ? 'text-yellow-400 fill-yellow-400' 
                      : 'text-muted'
                  }`} 
                />
              </motion.div>
            ))}
          </div>

          {/* Answer summary */}
          <div className="flex justify-center gap-2 mb-8">
            {answers.map((correct, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.05 }}
                className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  correct ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
                }`}
              >
                {correct ? (
                  <CheckCircle className="w-5 h-5" />
                ) : (
                  <XCircle className="w-5 h-5" />
                )}
              </motion.div>
            ))}
          </div>

          <div className="flex gap-3">
            <Button
              variant="outline"
              onClick={onExit}
              className="flex-1"
            >
              Back to Topics
            </Button>
            <Button
              onClick={handleFinish}
              className="flex-1 bg-primary hover:bg-primary/90"
            >
              Collect Reward
              <Star className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </motion.div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-bg text-white sticky top-0 z-10">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between mb-3">
            <h1 className="font-bold text-lg">{topicName}</h1>
            <Button
              variant="ghost"
              size="sm"
              onClick={onExit}
              className="text-white hover:bg-white/10"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
          
          {/* Progress bar */}
          <div className="h-2 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-white rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
          <div className="text-sm text-white/80 mt-1 text-right">
            {currentIndex + 1} of {problems.length}
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            transition={{ duration: 0.3 }}
          >
            {/* Question Card */}
            <Card className="p-8 mb-6 text-center border-border">
              <div className="text-sm text-muted-foreground mb-2">Question {currentIndex + 1}</div>
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                {currentProblem.question}
              </h2>
            </Card>

            {/* Answer Options */}
            <div className="grid grid-cols-2 gap-4">
              {currentProblem.options.map((option, index) => {
                const isSelected = selectedAnswer === option
                const isCorrect = option === currentProblem.answer
                
                let buttonStyle = 'bg-card border-border hover:border-primary/50 hover:bg-muted/50'
                
                if (isAnswered) {
                  if (isCorrect) {
                    buttonStyle = 'bg-green-50 border-green-500 text-green-700'
                  } else if (isSelected && !isCorrect) {
                    buttonStyle = 'bg-red-50 border-red-500 text-red-700'
                  } else {
                    buttonStyle = 'bg-muted/50 border-border opacity-50'
                  }
                }

                return (
                  <motion.button
                    key={index}
                    whileHover={!isAnswered ? { scale: 1.02 } : {}}
                    whileTap={!isAnswered ? { scale: 0.98 } : {}}
                    onClick={() => handleSelectAnswer(option)}
                    disabled={isAnswered}
                    className={`p-6 rounded-2xl border-2 text-xl font-bold transition-all ${buttonStyle}`}
                  >
                    <span>{option}</span>
                    {isAnswered && isCorrect && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-2 inline-block"
                      >
                        <CheckCircle className="w-6 h-6 inline text-green-600" />
                      </motion.span>
                    )}
                    {isAnswered && isSelected && !isCorrect && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-2 inline-block"
                      >
                        <XCircle className="w-6 h-6 inline text-red-600" />
                      </motion.span>
                    )}
                  </motion.button>
                )
              })}
            </div>

            {/* Feedback & Next Button */}
            <AnimatePresence>
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="mt-6 text-center"
                >
                  <div className={`text-lg font-semibold mb-4 ${
                    selectedAnswer === currentProblem.answer 
                      ? 'text-green-600' 
                      : 'text-red-600'
                  }`}>
                    {selectedAnswer === currentProblem.answer 
                      ? '🎉 Correct! Great job!' 
                      : `❌ Not quite. The answer is ${currentProblem.answer}`
                    }
                  </div>
                  
                  <Button
                    onClick={handleNext}
                    size="lg"
                    className="bg-primary hover:bg-primary/90"
                  >
                    {currentIndex < problems.length - 1 ? 'Next Question' : 'See Results'}
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  )
}

'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, User, Calendar, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { UserProfile } from '@/lib/user-store'

interface OnboardingFormProps {
  onComplete: (profile: UserProfile) => void
  onBack: () => void
}

export function OnboardingForm({ onComplete, onBack }: OnboardingFormProps) {
  const [step, setStep] = useState(1)
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [age, setAge] = useState('')
  const [grade, setGrade] = useState('')
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validateStep1 = () => {
    const newErrors: Record<string, string> = {}
    if (!firstName.trim()) newErrors.firstName = 'First name is required'
    if (!lastName.trim()) newErrors.lastName = 'Last name is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const validateStep2 = () => {
    const newErrors: Record<string, string> = {}
    const ageNum = parseInt(age)
    if (!age || isNaN(ageNum) || ageNum < 4 || ageNum > 18) {
      newErrors.age = 'Please enter an age between 4 and 18'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (step === 1 && validateStep1()) {
      setStep(2)
    } else if (step === 2 && validateStep2()) {
      setStep(3)
    }
  }

  const handleSubmit = () => {
    if (!grade) return
    
    onComplete({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age: parseInt(age),
      grade: parseInt(grade)
    })
  }

  const grades = [
    { value: '1', label: '1st Grade' },
    { value: '2', label: '2nd Grade' },
    { value: '3', label: '3rd Grade' },
    { value: '4', label: '4th Grade' },
    { value: '5', label: '5th Grade' },
    { value: '6', label: '6th Grade' },
    { value: '7', label: '7th Grade' },
    { value: '8', label: '8th Grade' },
    { value: '9', label: '9th Grade' },
    { value: '10', label: '10th Grade' },
    { value: '11', label: '11th Grade' },
    { value: '12', label: '12th Grade' },
  ]

  return (
    <div className="min-h-screen gradient-bg flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md"
      >
        {/* Progress indicator */}
        <div className="flex justify-center gap-2 mb-8">
          {[1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i <= step ? 'bg-white w-8' : 'bg-white/30 w-2'
              }`}
              animate={{ width: i <= step ? 32 : 8 }}
            />
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="gradient-bg p-6 text-center">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="w-16 h-16 mx-auto rounded-full bg-white/20 flex items-center justify-center mb-4"
            >
              {step === 1 && <User className="w-8 h-8 text-white" />}
              {step === 2 && <Calendar className="w-8 h-8 text-white" />}
              {step === 3 && <GraduationCap className="w-8 h-8 text-white" />}
            </motion.div>
            <motion.h2
              key={`title-${step}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-bold text-white"
            >
              {step === 1 && "What's your name?"}
              {step === 2 && "How old are you?"}
              {step === 3 && "What grade are you in?"}
            </motion.h2>
          </div>

          {/* Form Content */}
          <div className="p-6">
            <motion.div
              key={`content-${step}`}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="firstName" className="text-foreground font-medium">
                      First Name
                    </Label>
                    <Input
                      id="firstName"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Enter your first name"
                      className="mt-1.5 h-12 text-lg"
                      autoFocus
                    />
                    {errors.firstName && (
                      <p className="text-destructive text-sm mt-1">{errors.firstName}</p>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="lastName" className="text-foreground font-medium">
                      Last Name
                    </Label>
                    <Input
                      id="lastName"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Enter your last name"
                      className="mt-1.5 h-12 text-lg"
                    />
                    {errors.lastName && (
                      <p className="text-destructive text-sm mt-1">{errors.lastName}</p>
                    )}
                  </div>
                </div>
              )}

              {step === 2 && (
                <div>
                  <Label htmlFor="age" className="text-foreground font-medium">
                    Your Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    min="4"
                    max="18"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter your age"
                    className="mt-1.5 h-12 text-lg text-center"
                    autoFocus
                  />
                  {errors.age && (
                    <p className="text-destructive text-sm mt-1 text-center">{errors.age}</p>
                  )}
                  <p className="text-muted-foreground text-sm text-center mt-2">
                    We use this to personalize your learning experience
                  </p>
                </div>
              )}

              {step === 3 && (
                <div className="grid grid-cols-3 gap-2">
                  {grades.map((g) => (
                    <motion.button
                      key={g.value}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setGrade(g.value)}
                      className={`p-3 rounded-xl font-medium text-sm transition-all ${
                        grade === g.value
                          ? 'bg-primary text-primary-foreground shadow-lg'
                          : 'bg-muted text-foreground hover:bg-muted/80'
                      }`}
                    >
                      {g.label}
                    </motion.button>
                  ))}
                </div>
              )}
            </motion.div>

            {/* Navigation */}
            <div className="flex gap-3 mt-8">
              <Button
                variant="outline"
                onClick={step === 1 ? onBack : () => setStep(step - 1)}
                className="flex-1 h-12"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
              {step < 3 ? (
                <Button
                  onClick={handleNext}
                  className="flex-1 h-12 bg-primary hover:bg-primary/90"
                >
                  Next
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={!grade}
                  className="flex-1 h-12 bg-primary hover:bg-primary/90"
                >
                  Start Learning!
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  )
}

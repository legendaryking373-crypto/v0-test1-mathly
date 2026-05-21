'use client'

import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Download, Printer, Star, Trophy, Award } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { UserProfile, Achievement } from '@/lib/user-store'

interface RewardsPanelProps {
  profile: UserProfile
  achievements: Achievement[]
  totalStars: number
  onBack: () => void
}

export function RewardsPanel({ profile, achievements, totalStars, onBack }: RewardsPanelProps) {
  const certificateRef = useRef<HTMLDivElement>(null)

  const handlePrint = (achievement: Achievement) => {
    const printWindow = window.open('', '_blank')
    if (!printWindow) return

    const certificate = generateCertificateHTML(profile, achievement)
    printWindow.document.write(certificate)
    printWindow.document.close()
    printWindow.print()
  }

  const handleDownload = (achievement: Achievement) => {
    const certificate = generateCertificateHTML(profile, achievement)
    const blob = new Blob([certificate], { type: 'text/html' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `mathly-certificate-${achievement.topic}.html`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="gradient-bg text-white">
        <div className="max-w-6xl mx-auto px-4 py-6">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={onBack}
              className="text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">Your Rewards</h1>
              <p className="text-white/80">Collect and print your achievements!</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <Card className="p-4 text-center border-border">
            <Star className="w-8 h-8 mx-auto text-yellow-500 fill-yellow-500 mb-2" />
            <div className="text-3xl font-bold text-foreground">{totalStars}</div>
            <div className="text-sm text-muted-foreground">Total Stars</div>
          </Card>
          
          <Card className="p-4 text-center border-border">
            <Trophy className="w-8 h-8 mx-auto text-primary mb-2" />
            <div className="text-3xl font-bold text-foreground">{achievements.length}</div>
            <div className="text-sm text-muted-foreground">Achievements</div>
          </Card>
          
          <Card className="p-4 text-center border-border">
            <Award className="w-8 h-8 mx-auto text-accent mb-2" />
            <div className="text-3xl font-bold text-foreground">
              {achievements.filter(a => a.score === 100).length}
            </div>
            <div className="text-sm text-muted-foreground">Perfect Scores</div>
          </Card>
          
          <Card className="p-4 text-center border-border">
            <div className="text-4xl mb-2">🔥</div>
            <div className="text-3xl font-bold text-foreground">
              {new Set(achievements.map(a => a.topic)).size}
            </div>
            <div className="text-sm text-muted-foreground">Topics Mastered</div>
          </Card>
        </div>

        {/* Achievements Grid */}
        {achievements.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-muted flex items-center justify-center mb-4">
              <Trophy className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-xl font-bold text-foreground mb-2">No achievements yet</h2>
            <p className="text-muted-foreground mb-6">
              Complete practice sessions to earn your first achievement!
            </p>
            <Button onClick={onBack}>
              Start Learning
            </Button>
          </motion.div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden border-border hover:border-primary/50 transition-colors">
                  {/* Certificate Preview */}
                  <div className="bg-gradient-to-br from-blue-500 to-purple-600 p-6 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
                    <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
                    
                    <div className="relative text-center">
                      <div className="text-5xl mb-2">{achievement.icon}</div>
                      <div className="text-sm font-medium text-white/80 uppercase tracking-wider mb-1">
                        Certificate of Achievement
                      </div>
                      <div className="text-lg font-bold">
                        {profile.firstName} {profile.lastName}
                      </div>
                    </div>
                  </div>
                  
                  <div className="p-4">
                    <h3 className="font-bold text-foreground mb-1">{achievement.name}</h3>
                    <p className="text-sm text-muted-foreground mb-3">{achievement.description}</p>
                    <p className="text-xs text-muted-foreground mb-4">
                      Earned on {achievement.earnedAt.toLocaleDateString()}
                    </p>
                    
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePrint(achievement)}
                        className="flex-1"
                      >
                        <Printer className="w-4 h-4 mr-1" />
                        Print
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleDownload(achievement)}
                        className="flex-1 bg-primary hover:bg-primary/90"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </Button>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}

function generateCertificateHTML(profile: UserProfile, achievement: Achievement): string {
  return `
<!DOCTYPE html>
<html>
<head>
  <title>Mathly Certificate - ${achievement.name}</title>
  <style>
    * {
      margin: 0;
      padding: 0;
      box-sizing: border-box;
    }
    
    body {
      font-family: 'Georgia', serif;
      background: white;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      padding: 20px;
    }
    
    .certificate {
      width: 800px;
      height: 600px;
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 50%, #a855f7 100%);
      border-radius: 20px;
      padding: 8px;
      box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
    }
    
    .certificate-inner {
      background: white;
      border-radius: 16px;
      height: 100%;
      padding: 40px;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      text-align: center;
      position: relative;
      overflow: hidden;
    }
    
    .corner-decoration {
      position: absolute;
      width: 120px;
      height: 120px;
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      opacity: 0.1;
      border-radius: 50%;
    }
    
    .corner-tl { top: -40px; left: -40px; }
    .corner-tr { top: -40px; right: -40px; }
    .corner-bl { bottom: -40px; left: -40px; }
    .corner-br { bottom: -40px; right: -40px; }
    
    .logo {
      font-size: 48px;
      margin-bottom: 10px;
    }
    
    .title {
      font-size: 14px;
      text-transform: uppercase;
      letter-spacing: 4px;
      color: #6b7280;
      margin-bottom: 20px;
    }
    
    .award-title {
      font-size: 32px;
      font-weight: bold;
      background: linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      margin-bottom: 30px;
    }
    
    .presented-to {
      font-size: 14px;
      color: #9ca3af;
      margin-bottom: 10px;
    }
    
    .name {
      font-size: 42px;
      font-weight: bold;
      color: #1f2937;
      margin-bottom: 20px;
      font-family: 'Brush Script MT', cursive;
    }
    
    .achievement {
      font-size: 18px;
      color: #4b5563;
      margin-bottom: 10px;
    }
    
    .score {
      font-size: 24px;
      font-weight: bold;
      color: #8b5cf6;
      margin-bottom: 30px;
    }
    
    .date {
      font-size: 14px;
      color: #9ca3af;
    }
    
    .stars {
      font-size: 32px;
      margin: 20px 0;
    }
    
    .footer {
      position: absolute;
      bottom: 30px;
      display: flex;
      align-items: center;
      gap: 8px;
      font-size: 18px;
      font-weight: bold;
      color: #8b5cf6;
    }
    
    @media print {
      body {
        padding: 0;
        background: white;
      }
      .certificate {
        box-shadow: none;
      }
    }
  </style>
</head>
<body>
  <div class="certificate">
    <div class="certificate-inner">
      <div class="corner-decoration corner-tl"></div>
      <div class="corner-decoration corner-tr"></div>
      <div class="corner-decoration corner-bl"></div>
      <div class="corner-decoration corner-br"></div>
      
      <div class="logo">${achievement.icon}</div>
      <div class="title">Certificate of Achievement</div>
      <div class="award-title">${achievement.name}</div>
      
      <div class="presented-to">This certificate is proudly presented to</div>
      <div class="name">${profile.firstName} ${profile.lastName}</div>
      
      <div class="achievement">For outstanding performance in mathematics</div>
      <div class="score">${achievement.description}</div>
      
      <div class="stars">⭐ ⭐ ⭐ ⭐ ⭐</div>
      
      <div class="date">Awarded on ${achievement.earnedAt.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      })}</div>
      
      <div class="footer">
        <span>🎯</span>
        <span>Mathly</span>
      </div>
    </div>
  </div>
</body>
</html>
  `
}

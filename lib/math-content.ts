export interface MathProblem {
  id: string
  question: string
  answer: number
  options: number[]
  topic: string
  difficulty: 'easy' | 'medium' | 'hard'
}

export interface MathTopic {
  id: string
  name: string
  icon: string
  description: string
  problems: MathProblem[]
}

export interface GradeContent {
  grade: string
  topics: MathTopic[]
}

// Generate random math problems based on grade level
export function generateProblems(grade: number, topic: string, count: number = 5): MathProblem[] {
  const problems: MathProblem[] = []
  
  for (let i = 0; i < count; i++) {
    const problem = generateSingleProblem(grade, topic, i)
    problems.push(problem)
  }
  
  return problems
}

function generateSingleProblem(grade: number, topic: string, index: number): MathProblem {
  let question = ''
  let answer = 0
  let a = 0, b = 0
  
  // Adjust difficulty based on grade
  const maxNum = Math.min(10 + (grade * 5), 100)
  const minNum = grade <= 2 ? 1 : Math.min(grade * 2, 20)
  
  switch (topic) {
    case 'addition':
      a = Math.floor(Math.random() * maxNum) + minNum
      b = Math.floor(Math.random() * maxNum) + minNum
      question = `What is ${a} + ${b}?`
      answer = a + b
      break
      
    case 'subtraction':
      a = Math.floor(Math.random() * maxNum) + minNum + 10
      b = Math.floor(Math.random() * Math.min(a - 1, maxNum)) + 1
      question = `What is ${a} - ${b}?`
      answer = a - b
      break
      
    case 'multiplication':
      const multMax = grade <= 3 ? 10 : grade <= 5 ? 12 : 15
      a = Math.floor(Math.random() * multMax) + 1
      b = Math.floor(Math.random() * multMax) + 1
      question = `What is ${a} × ${b}?`
      answer = a * b
      break
      
    case 'division':
      b = Math.floor(Math.random() * 10) + 2
      answer = Math.floor(Math.random() * 10) + 1
      a = b * answer
      question = `What is ${a} ÷ ${b}?`
      break
      
    case 'fractions':
      const denom = [2, 3, 4, 5, 6, 8, 10][Math.floor(Math.random() * 7)]
      const num1 = Math.floor(Math.random() * (denom - 1)) + 1
      const num2 = Math.floor(Math.random() * (denom - 1)) + 1
      question = `What is ${num1}/${denom} + ${num2}/${denom}? (Write as improper fraction numerator)`
      answer = num1 + num2
      break
      
    case 'decimals':
      a = Math.floor(Math.random() * 100) / 10
      b = Math.floor(Math.random() * 100) / 10
      question = `What is ${a.toFixed(1)} + ${b.toFixed(1)}?`
      answer = Math.round((a + b) * 10) / 10
      break
      
    case 'percentages':
      const percent = [10, 20, 25, 50, 75, 100][Math.floor(Math.random() * 6)]
      const total = Math.floor(Math.random() * 10) * 20 + 20
      question = `What is ${percent}% of ${total}?`
      answer = (percent / 100) * total
      break
      
    case 'algebra':
      answer = Math.floor(Math.random() * 20) + 1
      b = Math.floor(Math.random() * 10) + 1
      const result = answer + b
      question = `If x + ${b} = ${result}, what is x?`
      break
      
    case 'geometry':
      const shapes = ['square', 'rectangle', 'triangle']
      const shape = shapes[Math.floor(Math.random() * shapes.length)]
      if (shape === 'square') {
        a = Math.floor(Math.random() * 10) + 2
        question = `What is the area of a square with side ${a}?`
        answer = a * a
      } else if (shape === 'rectangle') {
        a = Math.floor(Math.random() * 10) + 2
        b = Math.floor(Math.random() * 10) + 2
        question = `What is the area of a rectangle with length ${a} and width ${b}?`
        answer = a * b
      } else {
        a = Math.floor(Math.random() * 10) + 2
        b = Math.floor(Math.random() * 10) + 2
        question = `What is the area of a triangle with base ${a} and height ${b}?`
        answer = (a * b) / 2
      }
      break
      
    default:
      a = Math.floor(Math.random() * 10) + 1
      b = Math.floor(Math.random() * 10) + 1
      question = `What is ${a} + ${b}?`
      answer = a + b
  }
  
  // Generate wrong options
  const options = generateOptions(answer)
  
  return {
    id: `${topic}-${index}-${Date.now()}`,
    question,
    answer,
    options,
    topic,
    difficulty: grade <= 3 ? 'easy' : grade <= 6 ? 'medium' : 'hard'
  }
}

function generateOptions(correctAnswer: number): number[] {
  const options = new Set<number>([correctAnswer])
  
  while (options.size < 4) {
    let offset = Math.floor(Math.random() * 10) - 5
    if (offset === 0) offset = Math.random() > 0.5 ? 1 : -1
    
    let wrongAnswer = correctAnswer + offset
    if (wrongAnswer < 0) wrongAnswer = Math.abs(wrongAnswer)
    
    // Round to match correct answer's precision
    if (!Number.isInteger(correctAnswer)) {
      wrongAnswer = Math.round(wrongAnswer * 10) / 10
    }
    
    if (wrongAnswer !== correctAnswer && wrongAnswer >= 0) {
      options.add(wrongAnswer)
    }
  }
  
  return Array.from(options).sort(() => Math.random() - 0.5)
}

export function getTopicsForGrade(grade: number): MathTopic[] {
  const allTopics: MathTopic[] = [
    {
      id: 'addition',
      name: 'Addition',
      icon: '➕',
      description: 'Learn to add numbers together',
      problems: []
    },
    {
      id: 'subtraction',
      name: 'Subtraction',
      icon: '➖',
      description: 'Learn to subtract numbers',
      problems: []
    },
    {
      id: 'multiplication',
      name: 'Multiplication',
      icon: '✖️',
      description: 'Learn to multiply numbers',
      problems: []
    },
    {
      id: 'division',
      name: 'Division',
      icon: '➗',
      description: 'Learn to divide numbers',
      problems: []
    },
    {
      id: 'fractions',
      name: 'Fractions',
      icon: '🔢',
      description: 'Work with parts of numbers',
      problems: []
    },
    {
      id: 'decimals',
      name: 'Decimals',
      icon: '🔣',
      description: 'Work with decimal numbers',
      problems: []
    },
    {
      id: 'percentages',
      name: 'Percentages',
      icon: '💯',
      description: 'Calculate percentages',
      problems: []
    },
    {
      id: 'algebra',
      name: 'Algebra',
      icon: '🔤',
      description: 'Solve equations with variables',
      problems: []
    },
    {
      id: 'geometry',
      name: 'Geometry',
      icon: '📐',
      description: 'Learn about shapes and areas',
      problems: []
    }
  ]
  
  // Filter topics based on grade level
  if (grade <= 1) {
    return allTopics.filter(t => ['addition', 'subtraction'].includes(t.id))
  } else if (grade <= 2) {
    return allTopics.filter(t => ['addition', 'subtraction', 'multiplication'].includes(t.id))
  } else if (grade <= 3) {
    return allTopics.filter(t => ['addition', 'subtraction', 'multiplication', 'division'].includes(t.id))
  } else if (grade <= 4) {
    return allTopics.filter(t => ['addition', 'subtraction', 'multiplication', 'division', 'fractions'].includes(t.id))
  } else if (grade <= 5) {
    return allTopics.filter(t => ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals'].includes(t.id))
  } else if (grade <= 6) {
    return allTopics.filter(t => ['addition', 'subtraction', 'multiplication', 'division', 'fractions', 'decimals', 'percentages'].includes(t.id))
  } else {
    return allTopics
  }
}

export const greetings = [
  'Hello',
  'Salutations',
  'Greetings',
  'Welcome',
  'Hey there',
  'Howdy',
  'Hi',
  'Good to see you',
  'What\'s up',
  'Yo',
  'Ahoy',
  'Hiya',
  'Aloha',
  'Bonjour',
  'Hola',
  'Ciao',
  'Namaste'
]

export function getRandomGreeting(): string {
  return greetings[Math.floor(Math.random() * greetings.length)]
}

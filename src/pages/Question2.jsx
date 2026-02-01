import QuestionLayout from '../components/QuestionLayout'

// Edit this content to add your answer for Question 2
// Supports full Markdown syntax including code blocks with syntax highlighting
const questionContent = ``

export default function Question2() {
  return (
    <QuestionLayout
      questionNumber={2}
      title="Question 2"
      content={questionContent}
      prevQuestion={{ title: 'Question 1', href: '/question-1' }}
      nextQuestion={{ title: 'Question 3', href: '/question-3' }}
    />
  )
}

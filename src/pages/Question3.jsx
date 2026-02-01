import QuestionLayout from '../components/QuestionLayout'

// Edit this content to add your answer for Question 3
// Supports full Markdown syntax including code blocks with syntax highlighting
const questionContent = ``

export default function Question3() {
  return (
    <QuestionLayout
      questionNumber={3}
      title="Question 3"
      content={questionContent}
      prevQuestion={{ title: 'Question 2', href: '/question-2' }}
      nextQuestion={null}
    />
  )
}

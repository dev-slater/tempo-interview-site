import QuestionLayout from '../components/QuestionLayout'

// Edit this content to add your answer for Question 1
// Supports full Markdown syntax including code blocks with syntax highlighting
const questionContent = ``

export default function Question1() {
  return (
    <QuestionLayout
      questionNumber={1}
      title="Question 1"
      content={questionContent}
      prevQuestion={null}
      nextQuestion={{ title: 'Question 2', href: '/question-2' }}
    />
  )
}

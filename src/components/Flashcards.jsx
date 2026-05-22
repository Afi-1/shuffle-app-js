import { useState } from "react"

function Flashcard({ card }) {
  const [showAnswer, setShowAnswer] = useState(false)
   const toggleAnswer = () => {
   setShowAnswer(!showAnswer)
    }

  return (
    <div
      onClick={() => setShowAnswer(!showAnswer)}
      className="card"
    >
      <h2>
        {showAnswer ? card.answer : card.question}
      </h2>

      <p>
        Click to reveal answer
      </p>
    </div>
  )
   
  
}

export default Flashcard
import { useState } from "react"
<input
  type="text"
  placeholder="Search flashcards..."
  className="search-input"
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
/>
function Flashcard({ card }) {
  const [showAnswer, setShowAnswer] = useState(false)
  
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
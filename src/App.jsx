import { useState } from "react"
import flashcards from "./data/flashcards"
import "./App.css";


function App() {
  const [cards, setCards] = useState(flashcards)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAnswer, setShowAnswer] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
   const resetCards = () => {
  setCurrentIndex(0)
  setShowAnswer(false) }
     const [hideMastered, setHideMastered] = useState(false);

    const filteredCards = hideMastered
    ? cards.filter((card) => !card.mastered)
    : cards;



  // Mark as mastered
  const markAsMastered = () => {
    const updatedCards = cards.map((card) =>
      card.id === currentCard.id
        ? { ...card, mastered: true }
        : card
    );

    setCards(updatedCards);
    setShowAnswer(false);

    // Move safely
    if (currentIndex >= filteredCards.length - 1) {
      setCurrentIndex(0);
    }
  };

  // Reset everything
  const resetProgress = () => {
    const resetCards = cards.map((card) => ({
      ...card,
      mastered: false,
    }));

    setCards(resetCards);
    setHideMastered(false);
    setCurrentIndex(0);
  };

    const shuffleCards = () => {
  const shuffled = [...cards].sort(() => Math.random() - 0.5)

  setCards(shuffled)
  setCurrentIndex(0)
}

  const toggleAnswer = ()  => {
                  setShowAnswer(!showAnswer)
 }
 
  // Statistics
  const totalCards = cards.length;
  const masteredCount = cards.filter((c) => c.mastered).length;
  const inProgress = totalCards - masteredCount;


  //Next card
  const nextCard = () => {
    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setShowAnswer(false)
    }
  }
   //Previuos card
  const prevCard = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1)
      setShowAnswer(false)
    }
  }
  // Toggle dark mode
  const toggleTheme = () => {
  setDarkMode(!darkMode)
}
   
  const currentCard = filteredCards[currentIndex]
  


     return (
    <div className="container">

      {/* LEFT SIDE */}
      <div>

        <div className="top-controls">
          <label>
            <input
              type="checkbox"
              checked={hideMastered}
              onChange={() =>
                setHideMastered(!hideMastered)
              }
            />
            Hide Mastered
          </label>
        </div>
        <h1 className="">Flashcards</h1>
        {filteredCards.length > 0 ? (
          <>
            <div
              className="flashcard"
              onClick={() => setShowAnswer(!showAnswer)}
            >
              <span className="category">
                {currentCard.category}
              </span>

              <h1>
                {showAnswer
                  ? currentCard.answer
                  : currentCard.question}
              </h1>

              <p>
                Click to reveal{" "}
                {showAnswer ? "question" : "answer"}
              </p>
            </div>

            <div className="button-group">
              <button onClick={markAsMastered}>
                I Know This
              </button>

              <button onClick={resetProgress}>
                Reset Progress
              </button>
            </div>

            <div className="navigation">
              <button onClick={prevCard}>
                Previous
              </button>

              <p>
                Card {currentIndex + 1} of{" "}
                {filteredCards.length}
              </p>

              <button onClick={nextCard}>
                Next
              </button>
            </div>
          </>
        ) : (
          <div className="empty-message">
            <h2>All cards mastered 🎉</h2>

            <button onClick={resetProgress}>
              Reset Progress
            </button>
          </div>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div className="stats-section">
        <h2>Study Statistics</h2>

        <div className="stat-card">
          <h3>Total Cards</h3>
          <p>{totalCards}</p>
        </div>

        <div className="stat-card">
          <h3>Mastered</h3>
          <p>{masteredCount}</p>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <p>{inProgress}</p>
        </div>
      </div>
    </div>
  );
}




export default App
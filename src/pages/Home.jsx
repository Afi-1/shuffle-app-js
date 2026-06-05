import { Link } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function Home({ cards, setCards }) {

  const [currentIndex, setCurrentIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);

  const [darkMode, setDarkMode] = useState(false);
  const [hideMastered, setHideMastered] = useState(false);

  const filteredCards = hideMastered
    ? cards.filter((card) => !card.mastered)
    : cards;

  const currentCard =
    filteredCards[currentIndex] || filteredCards[0];

  const markAsMastered = () => {

    const updatedCards = cards.map((card) =>
      card.id === currentCard.id
        ? { ...card, mastered: true }
        : card
    );

    setCards(updatedCards);

    setShowAnswer(false);

    if (currentIndex >= filteredCards.length - 1) {
      setCurrentIndex(0);
    }
  };

  const resetProgress = () => {

    setCards(
      cards.map((card) => ({
        ...card,
        mastered: false
      }))
    );

    setHideMastered(false);

    setCurrentIndex(0);
  };

  const nextCard = () => {

    if (currentIndex < filteredCards.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setShowAnswer(false);
    }
  };

  const prevCard = () => {

    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setShowAnswer(false);
    }
  };

  const totalCards = cards.length;

  const masteredCount =
    cards.filter((c) => c.mastered).length;

  const inProgress =
    totalCards - masteredCount;

  return (

    <div className={`app-container ${darkMode ? "dark" : ""}`}>

      {/* LEFT SIDE */}

      <div className="flashcard-section">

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

          <button
            className="theme-btn"
            onClick={() =>
              setDarkMode(!darkMode)
            }
          >
            {darkMode
              ? "☀️ Light Mode"
              : "🌙 Dark Mode"}
          </button>

        </div>

        <h1>Flashcards</h1>

        <Link to="/all-cards">

          <button className="view-btn">
            View All Cards
          </button>

        </Link>

        {filteredCards.length > 0 ? (

          <>

            <div
              className={`flashcard ${
                showAnswer ? "flipped" : ""
              }`}
              onClick={() =>
                setShowAnswer(!showAnswer)
              }
            >

              <div className="card-inner">

                <div className="card-front">

                  <span className="category">
                    {currentCard.category}
                  </span>

                  <h2>{currentCard.question}</h2>

                  <p className="click">
                    Click to reveal answer
                  </p>

                </div>

                <div className="card-back">

                  <h2>{currentCard.answer}</h2>

                  <p className="click">
                    Click to see question
                  </p>

                </div>

              </div>

            </div>

            <div className="button">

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
          <div className="icons">
            <img src="../src/assets/layers.svg" alt="Total Cards"></img>
          </div>
        </div>

        <div className="stat-card">
          <h3>Mastered</h3>
          <p>{masteredCount}</p>
          <div className="icons">
            <img src="../src/assets/brain.svg"alt="mastered"></img> </div>
        </div>

        <div className="stat-card">
          <h3>In Progress</h3>
          <p>{inProgress}</p>
          <div className="icons">
          <img src="../src/assets/book-open.svg"alt="In progress"></img>
          </div>
        </div>

      </div>

    </div>
  );
}

export default Home;
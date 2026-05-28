import { Link } from "react-router-dom";
import { useState } from "react";
import "../App.css";

function AllCards({ cards, setCards }) {

  const [searchTerm, setSearchTerm] = useState("");

  const [deletedCards, setDeletedCards] = useState([]);

  const [showModal, setShowModal] = useState(false);

  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");
  const [newCategory, setNewCategory] = useState("");
  const [darkMode, setDarkMode] = useState(false);

  const filteredCards = cards.filter((card) =>
    card.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.answer.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addCard = () => {

    if (!newQuestion || !newAnswer || !newCategory) {
      return;
    }

    const newCard = {
      id: Date.now(),
      question: newQuestion,
      answer: newAnswer,
      category: newCategory,
      mastered: false
    };

    setCards([...cards, newCard]);

    setNewQuestion("");
    setNewAnswer("");
    setNewCategory("");

    setShowModal(false);
  };

  const deleteCard = (id) => {

    const cardToDelete =
      cards.find((card) => card.id === id);

    setDeletedCards([
      ...deletedCards,
      cardToDelete
    ]);

    const updatedCards =
      cards.filter((card) => card.id !== id);

    setCards(updatedCards);
  };

  const restoreCards = () => {

    setCards([
      ...cards,
      ...deletedCards
    ]);

    setDeletedCards([]);
  };


    return (
  <div className={`app-container allcards-page ${darkMode ? "dark" : ""}`}>
    <div className="allcards-page">
       

      <div className="top-bar">

        <h1>All Flashcards</h1>

        <div className="top-buttons">

          <button
            onClick={() => setShowModal(true)}
          >
            + Add Card
          </button>

          <button onClick={restoreCards}>
            Restore Deleted
          </button>

          <Link to="/">
            <button>Back To Study</button>
          </Link>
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
      </div>

      <input
        type="text"
        placeholder="Search flashcards..."
        className="search-input"
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }
      />

      <div className="grid-container">

        {filteredCards.map((card) => (

          <div
            className="grid-card"
            key={card.id}
          >

            <span className="grid-category">
              {card.category}
            </span>

            <h3>{card.question}</h3>

            <p>{card.answer}</p>

            <button
              className="delete-btn"
              onClick={() => deleteCard(card.id)}
            >
              🗑️ delete
            </button>

          </div>
        ))}

      </div>

      {showModal && (

        <div className="modal-overlay">

          <div className="modal">

            <h2>Add New Card</h2>

            <input
              type="text"
              placeholder="Question"
              value={newQuestion}
              onChange={(e) =>
                setNewQuestion(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Answer"
              value={newAnswer}
              onChange={(e) =>
                setNewAnswer(e.target.value)
              }
            />

            <input
              type="text"
              placeholder="Category"
              value={newCategory}
              onChange={(e) =>
                setNewCategory(e.target.value)
              }
            />

            <div className="modal-buttons">

              <button onClick={addCard}>
                Save Card
              </button>

              <button
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
    </div>
  );
}

export default AllCards;
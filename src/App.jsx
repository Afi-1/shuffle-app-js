import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState } from "react";

import Home from "./pages/Home";
import AllCards from "./pages/AllCards";

import flashcards from "./data/flashcards";

function App() {

  const [cards, setCards] = useState(flashcards);

  return (
    <BrowserRouter>

      <Routes>

        <Route
          path="/"
          element={
            <Home
              cards={cards}
              setCards={setCards}
            />
          }
        />

        <Route
          path="/all-cards"
          element={
            <AllCards
  cards={cards}
  setCards={setCards}
/>
          }
        />

      </Routes>

    </BrowserRouter>
  );
}





export default App;
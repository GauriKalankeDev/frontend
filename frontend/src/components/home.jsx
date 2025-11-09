import { useAuth } from "../providers/AuthProvider";
import { useState } from "react";
import { Heart, HeartFill } from 'react-bootstrap-icons';

const Home = () => {
     const initialQuotes = [
    { id: 1, text: "Stay hungry, stay foolish -steve jobs", favorite: false },
    { id: 2, text: "When you want something from your heart, the whole universe conspires in  helping you to achieve it. - paulo coelho", favorite: false },
    { id: 3, text: "Every moment is a fresh beginning.", favorite: false },
  ];

  const [quotes, setQuotes] = useState(initialQuotes);
  const [activeTab, setActiveTab] = useState("all");

  const toggleFavorite = (id) => {
    setQuotes(
      quotes.map(q =>
        q.id === id ? { ...q, favorite: !q.favorite } : q
      )
    );
  };

  const filteredQuotes = activeTab === "all"
    ? quotes
    : quotes.filter(q => q.favorite);

  return (
    <div style={{ width: "80%", margin: "auto", paddingTop: "30px" }}>

      {/* Tabs */}
      <div style={{ display: "flex", gap: "20px", marginBottom: "20px", cursor: "pointer" }}>
        <span 
          onClick={() => setActiveTab("all")}
          style={{ fontWeight: activeTab === "all" ? "bold" : "normal" }}
        >
          All 
        </span>
        <span 
          onClick={() => setActiveTab("favorite")}
          style={{ fontWeight: activeTab === "favorite" ? "bold" : "normal" }}
        >
          Favorites
        </span>
      </div>

      {/* Quote Cards */}
      <div style={{ display: "grid", gap: "15px" }}>
        {filteredQuotes.map((quote) => (
          <div 
            key={quote.id} 
            style={{ 
              padding: "15px", 
              border: "1px solid #ccc", 
              borderRadius: "8px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}
          >
            <p style={{ margin: 0 }}>{quote.text}</p>

            {/* Heart Icon */}
            <div
              onClick={() => toggleFavorite(quote.id)}
              style={{ cursor: "pointer" }}
            >
              {quote.favorite ? (
                // Filled heart for favorite quotes
                <HeartFill color="red" size={20} />
              ) : (
                // Outline heart for non-favorite quotes
                <Heart color="gray" size={20} />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;


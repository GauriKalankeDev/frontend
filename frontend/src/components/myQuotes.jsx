import React, { useState } from 'react';
import { X } from 'react-bootstrap-icons';
import AddQuoteForm from './addQuoteForm.jsx'; 

const MyQuotes = () => {
  const [myQuotes, setMyQuotes] = useState([
    { id: 1, author: "Me", text: "My first custom quote!" },
    { id: 2, author: "Myself", text: "Another great thought." },
  ]);

  const [showAddForm, setShowAddForm] = useState(false);

  const handleAddQuote = ({ author, text }) => {
    const newQuote = {
      id: Date.now(), 
      author: author,
      text: `${text} - ${author}`, 
    };
    setMyQuotes([...myQuotes, newQuote]);
    setShowAddForm(false); 
  };

  const handleDeleteQuote = (id) => {
    setMyQuotes(myQuotes.filter(quote => quote.id !== id));
  };

  return (
    <div style={{ width: "80%", margin: "auto", paddingTop: "30px" }}>
      
      <button 
        onClick={() => setShowAddForm(!showAddForm)}
        className='btn btn-primary mb-3'
      >
        {showAddForm ? 'Cancel Add Quote' : 'Add New Quote'}
      </button>

      {showAddForm && <AddQuoteForm onAddQuote={handleAddQuote} />}

      <div style={{ display: "grid", gap: "15px" }}>
        {myQuotes.map((quote) => (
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

            <div
              onClick={() => handleDeleteQuote(quote.id)}
              style={{ cursor: "pointer", color: "red" }}
            >
              <X size={20} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MyQuotes

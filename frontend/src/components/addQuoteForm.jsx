import React, { useState } from 'react';

const AddQuoteForm = ({ onAddQuote }) => {
  // State for input fields
  const [author, setAuthor] = useState('');
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    // Ensure both fields are filled before submitting
    if (author.trim() === '' || text.trim() === '') {
      alert("Please enter both author and quote text.");
      return;
    }
    
    // Call the parent function to add the new quote
    onAddQuote({ author, text });

    // Clear the form fields after submission
    setAuthor('');
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: '20px', padding: '15px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="Author Name"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <div style={{ marginBottom: '10px' }}>
        <textarea
          placeholder="Quote here"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={3}
          style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
        />
      </div>
      <button type="submit" style={{ padding: '8px 15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
        Add Quote
      </button>
    </form>
  );
};

export default AddQuoteForm;

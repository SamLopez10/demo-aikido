import React, { useState } from 'react';

function App() {
  const [comment, setComment] = useState('');
  const [submittedComment, setSubmittedComment] = useState('');

  const handleSubmit = () => {
    // VULNERABILITY: XSS (Cross-Site Scripting)
    // Using dangerouslySetInnerHTML allows malicious script execution
    setSubmittedComment(comment);
  };

  return (
    <div className="App">
      <h1>Aikido Security Demo Store</h1>
      <div>
        <h3>Leave a comment:</h3>
        <input 
          type="text" 
          onChange={(e) => setComment(e.target.value)} 
          placeholder="I love this store!" 
        />
        <button onClick={handleSubmit}>Submit</button>
      </div>

      <div style={{ marginTop: '20px', border: '1px solid red', padding: '10px' }}>
        <h4>User Comments:</h4>
        {/* VULNERABILITY: XSS Render */}
        <div dangerouslySetInnerHTML={{ __html: submittedComment }} />
      </div>

      {/* VULNERABILITY: Exposed fake AWS Key for testing Secrets Detection */}
      <div style={{ display: 'none' }}>
        API_KEY=AKIAIMNO88SAK7EXAMPLE
      </div>
    </div>
  );
}

export default App;

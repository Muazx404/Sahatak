import React, { useState, useEffect, useRef } from 'react';

function ChatSystem({ currentUser, receiverName, messages, onSendMessage }) {
  const [input, setInput] = useState('');
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const newMessage = {
      sender: currentUser.name,
      text: input,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    onSendMessage(newMessage);
    setInput('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '450px', backgroundColor: 'white', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }}>
      <div style={{ background: '#2c3e50', color: 'white', padding: '15px', fontWeight: 'bold' }}>
        {receiverName}
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '15px', background: '#f8f9fa' }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ 
            textAlign: msg.sender === currentUser.name ? 'right' : 'left',
            marginBottom: '10px' 
          }}>
            <div style={{ 
              display: 'inline-block', 
              padding: '10px 14px', 
              borderRadius: '18px', 
              maxWidth: '80%',
              backgroundColor: msg.sender === currentUser.name ? '#3498db' : '#ffffff',
              color: msg.sender === currentUser.name ? 'white' : '#333',
              boxShadow: '0 1px 2px rgba(0,0,0,0.1)'
            }}>
              <div style={{ fontSize: '10px', marginBottom: '2px', opacity: 0.8 }}>{msg.sender}</div>
              {msg.text}
              <div style={{ fontSize: '9px', marginTop: '4px', textAlign: 'right', opacity: 0.7 }}>{msg.time}</div>
            </div>
          </div>
        ))}
        <div ref={chatEndRef} />
      </div>

      <form onSubmit={handleSend} style={{ display: 'flex', padding: '10px', background: 'white', borderTop: '1px solid #eee' }}>
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your message..."
          style={{ flex: 1, border: '1px solid #ddd', borderRadius: '20px', padding: '10px 15px', outline: 'none' }}
        />
        <button type="submit" style={{ marginLeft: '10px', background: '#3498db', color: 'white', border: 'none', borderRadius: '50%', width: '40px', height: '40px', cursor: 'pointer' }}>
          ➤
        </button>
      </form>
    </div>
  );
}

export default ChatSystem;

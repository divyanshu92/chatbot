import React, { useState, useEffect, useRef } from 'react';
import { EncryptionService } from './encryption';
import './App.css';

function App() {
  const [secretKey, setSecretKey] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [peerId, setPeerId] = useState('');
  const [myId] = useState(Math.random().toString(36).substr(2, 9));
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleAuth = () => {
    if (secretKey.trim()) {
      setIsAuthenticated(true);
    }
  };

  const sendMessage = async () => {
    if (!inputMessage.trim() || !peerId.trim()) return;

    const encrypted = await EncryptionService.encrypt(inputMessage, secretKey);
    const messageData = {
      id: Date.now(),
      sender: myId,
      recipient: peerId,
      encrypted,
      timestamp: new Date().toLocaleTimeString()
    };

    setMessages(prev => [...prev, {
      ...messageData,
      decrypted: inputMessage,
      isSent: true
    }]);
    
    setInputMessage('');
    
    // Simulate receiving encrypted message (in real app, this would be via WebRTC/WebSocket)
    setTimeout(async () => {
      try {
        const response = await simulateResponse(inputMessage);
        const responseEncrypted = await EncryptionService.encrypt(response, secretKey);
        const responseMessage = {
          id: Date.now() + 1,
          sender: peerId,
          recipient: myId,
          encrypted: responseEncrypted,
          timestamp: new Date().toLocaleTimeString(),
          decrypted: response,
          isSent: false
        };
        setMessages(prev => [...prev, responseMessage]);
      } catch (error) {
        console.error('Decryption failed:', error);
      }
    }, 1000);
  };

  const simulateResponse = (message) => {
    const responses = [
      "I understand your message.",
      "That's interesting!",
      "Can you tell me more?",
      "I see what you mean.",
      "Thanks for sharing that."
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  if (!isAuthenticated) {
    return (
      <div className="auth-container">
        <div className="auth-box">
          <h2>Encrypted Chat</h2>
          <input
            type="password"
            placeholder="Enter secret key"
            value={secretKey}
            onChange={(e) => setSecretKey(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAuth()}
          />
          <button onClick={handleAuth}>Connect</button>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <div className="chat-header">
        <h3>Encrypted Chat</h3>
        <div className="peer-input">
          <input
            type="text"
            placeholder="Peer ID"
            value={peerId}
            onChange={(e) => setPeerId(e.target.value)}
          />
        </div>
        <span className="my-id">Your ID: {myId}</span>
      </div>
      
      <div className="messages-container">
        {messages.map((msg) => (
          <div key={msg.id} className={`message ${msg.isSent ? 'sent' : 'received'}`}>
            <div className="message-content">{msg.decrypted}</div>
            <div className="message-time">{msg.timestamp}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      
      <div className="input-container">
        <input
          type="text"
          placeholder="Type your message..."
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}

export default App;
import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import io from 'socket.io-client';

const socket = io('http://localhost:5000');

export default function Chat() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const userData = JSON.parse(localStorage.getItem('user')); // ← Renamed
  const messagesEndRef = useRef(null);

  useEffect(() => {
    socket.emit('join-room', 'general');

    socket.on('receive-message', (msg) => {
      setMessages(prev => [...prev, msg]);
    });

    return () => socket.off('receive-message');
  }, []);

  const sendMessage = () => {
    if (!input.trim()) return;

    const message = {
      roomId: 'general',
      text: input,
      user: { id: userData.id, name: userData.name }, // ← Changed to userData
      timestamp: new Date().toLocaleTimeString()
    };

    socket.emit('send-message', message);
    setInput('');
  };

  return (
    <div className="chat-container" style={styles.container}>
      <h2>Live Chat - {userData?.name}</h2>
      <div className="messages" style={styles.messages}>
        {messages.map((msg, i) => (
          <div
            key={i}
            style={{
              ...styles.message,
              alignSelf: msg.user.id === userData.id ? 'flex-end' : 'flex-start',
              backgroundColor: msg.user.id === userData.id ? '#007BFF' : '#f1f1f1',
              color: msg.user.id === userData.id ? 'white' : 'black'
            }}
          >
            <div><strong>{msg.user.name}</strong></div>
            <div>{msg.text}</div>
            <div style={{ fontSize: '0.8em', opacity: 0.7 }}>{msg.timestamp}</div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>
      <div style={styles.inputContainer}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && sendMessage()}
          placeholder="Type a message..."
          style={styles.input}
        />
        <button onClick={sendMessage} style={styles.button}>
          Send
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
    maxWidth: '600px',
    margin: '0 auto',
    border: '1px solid #ddd',
    borderRadius: '8px',
    backgroundColor: '#fff'
  },
  messages: {
    height: '400px',
    overflowY: 'scroll',
    border: '1px solid #eee',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '4px',
    backgroundColor: '#f9f9f9'
  },
  message: {
    padding: '10px',
    borderRadius: '8px',
    maxWidth: '70%',
    marginBottom: '10px',
    wordWrap: 'break-word'
  },
  inputContainer: {
    display: 'flex',
    gap: '10px'
  },
  input: {
    flex: 1,
    padding: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '16px'
  },
  button: {
    padding: '10px 20px',
    backgroundColor: '#007BFF',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer'
  }
};
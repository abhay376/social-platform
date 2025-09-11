import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));

    axios.get('http://localhost:5000/api/posts')
      .then(res => setPosts(res.data))
      .catch(err => console.log(err));
  }, []);

  const handlePost = async () => {
    if (!text.trim()) return;
    try {
      const res = await axios.post('http://localhost:5000/api/posts', { text });
      setPosts([res.data, ...posts]);
      setText('');
    } catch (err) {
      alert('Post failed');
    }
  };

  return (
    <div className="home">
      <h1>News Feed</h1>
      <div className="create-post">
        <textarea value={text} onChange={e => setText(e.target.value)} placeholder="What's on your mind?" />
        <button onClick={handlePost}>Post</button>
      </div>

      {/* Chat Icon */}
      <div style={{ position: 'fixed', bottom: '20px', right: '20px' }}>
        <a href="/chat" style={{
          backgroundColor: '#007BFF',
          color: 'white',
          padding: '10px',
          borderRadius: '50%',
          width: '50px',
          height: '50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          textDecoration: 'none',
          fontSize: '20px'
        }}>
          💬
        </a>
      </div>

      {posts.map(post => (
        <div key={post._id} className="post">
          <h3>{post.user.name}</h3>
          <p>{post.text}</p>
          <button onClick={() => alert('Liked')}>Like</button>
        </div>
      ))}
    </div>
  );
}
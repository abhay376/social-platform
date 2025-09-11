import React, { useState, useEffect } from 'react';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [text, setText] = useState('');

  useEffect(() => {
    // Simulate posts
    setPosts([
      { id: 1, user: "Alice", text: "Hello everyone! This is my first post." },
      { id: 2, user: "Bob", text: "Love this platform!" }
    ]);
  }, []);

  const handleLike = (id) => {
    alert(`Liked post ${id}`);
  };

return (
  <div className="home">
    <h1>News Feed</h1>
    <div className="create-post">
      <textarea value={text} onChange={e => setText(e.target.value)} placeholder="What's on your mind?" />
      <button onClick={handlePost}>Post</button>
    </div>

    {posts.map(post => (
      <div key={post._id} className="post">
        <h3>{post.user.name}</h3>
        <p>{post.text}</p>
        <button onClick={() => alert('Liked')}>Like</button>
      </div>
    ))}

    {/* Floating Chat Button */}
    <a href="/chat" className="chat-button">💬</a>
  </div>
);
}
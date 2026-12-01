import React from 'react';

const PostList = ({ posts, onSelectPost, onDeletePost }) => {
  return (
    <div>
      <h2>Posts</h2>
      {posts.map(post => (
        <div key={post.id} onClick={() => onSelectPost(post.id)} style={{ border: '1px solid #ccc', padding: '10px', margin: '10px 0', cursor: 'pointer' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>{post.name}</h3>
            <button
              onClick={(e) => {
                e.stopPropagation(); // don't also open the post (the click would reach the card's onClick)
                onDeletePost(post.id);
              }}
              style={{ background: '#e53935' }}
            >
              Delete
            </button>
          </div>
          <p>{post.content}</p>
        </div>
      ))}
    </div>
  );
};

export default PostList;

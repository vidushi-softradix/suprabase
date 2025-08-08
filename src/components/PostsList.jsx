import React from "react";
import { usePosts } from "../hooks/usePosts";
import { fetchPosts } from "../api/posts";

const PostsList = () => {
  const { data: posts, isLoading, error, isError } = usePosts(
    "fetchPosts",
    fetchPosts,
    {
      _limit: 6, // Changed from 'limit' to '_limit' for JSONPlaceholder API
    }
  );

  if (isLoading) {
    return (
      <div className="loading">
        <h3>Loading posts...</h3>
        <div className="spinner"></div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="error">
        <h3>Error loading posts</h3>
        <p>{error.message}</p>
      </div>
    );
  }

  return (
    <div className="posts-list">
      <h2>Posts</h2>
      <div className="posts-grid">
        {posts?.slice(0, 10).map((post) => (
          <div key={post.id} className="post-card">
            <h3>{post.title}</h3>
            <p>{post.body.substring(0, 100)}...</p>
            <small>Post ID: {post.id}</small>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PostsList;

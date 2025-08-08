import React, { useState } from "react";
import { useCreatePost } from "../hooks/usePosts";

const CreatePost = () => {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [userId, setUserId] = useState(1);

  const createPostMutation = useCreatePost();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim() || !body.trim()) {
      alert("Please fill in all fields");
      return;
    }

    createPostMutation.mutate({
      title: title.trim(),
      body: body.trim(),
      userId: parseInt(userId),
    });

    // Reset form
    setTitle("");
    setBody("");
    setUserId(1);
  };

  return (
    <div className="create-post">
      <h2>Create New Post</h2>
      <form onSubmit={handleSubmit} className="post-form">
        <div className="form-group">
          <label htmlFor="title">Title:</label>
          <input
            type="text"
            id="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter post title"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="body">Content:</label>
          <textarea
            id="body"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder="Enter post content"
            rows="4"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="userId">User ID:</label>
          <input
            type="number"
            id="userId"
            value={userId}
            onChange={(e) => setUserId(e.target.value)}
            min="1"
            max="10"
          />
        </div>

        <button
          type="submit"
          disabled={createPostMutation.isPending}
          className="submit-btn"
        >
          {createPostMutation.isPending ? "Creating..." : "Create Post"}
        </button>

        {createPostMutation.isError && (
          <div className="error">Error: {createPostMutation.error.message}</div>
        )}

        {createPostMutation.isSuccess && (
          <div className="success">Post created successfully!</div>
        )}
      </form>
    </div>
  );
};

export default CreatePost;

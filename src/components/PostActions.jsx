import React, { useState } from "react";
import { useUpdatePost, useDeletePost } from "../hooks/usePosts";

const PostActions = ({ post }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(post.title);
  const [editBody, setEditBody] = useState(post.body);

  const updatePostMutation = useUpdatePost();
  const deletePostMutation = useDeletePost();

  const handleUpdate = (e) => {
    e.preventDefault();

    if (!editTitle.trim() || !editBody.trim()) {
      alert("Please fill in all fields");
      return;
    }

    updatePostMutation.mutate({
      id: post.id,
      title: editTitle.trim(),
      body: editBody.trim(),
      userId: post.userId,
    });

    setIsEditing(false);
  };

  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this post?")) {
      deletePostMutation.mutate(post.id);
    }
  };

  if (isEditing) {
    return (
      <div className="post-edit-form">
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <label>Title:</label>
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label>Content:</label>
            <textarea
              value={editBody}
              onChange={(e) => setEditBody(e.target.value)}
              rows="3"
              required
            />
          </div>
          <div className="form-actions">
            <button type="submit" disabled={updatePostMutation.isPending}>
              {updatePostMutation.isPending ? "Updating..." : "Update"}
            </button>
            <button
              type="button"
              onClick={() => setIsEditing(false)}
              className="cancel-btn"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="post-actions">
      <button onClick={() => setIsEditing(true)} className="edit-btn">
        Edit
      </button>
      <button
        onClick={handleDelete}
        disabled={deletePostMutation.isPending}
        className="delete-btn"
      >
        {deletePostMutation.isPending ? "Deleting..." : "Delete"}
      </button>

      {updatePostMutation.isError && (
        <div className="error">
          Error updating: {updatePostMutation.error.message}
        </div>
      )}

      {deletePostMutation.isError && (
        <div className="error">
          Error deleting: {deletePostMutation.error.message}
        </div>
      )}
    </div>
  );
};

export default PostActions;

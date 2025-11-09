import React, { useState } from "react";

const CommentSection = ({ comments, addComment }) => {
  const [newComment, setNewComment] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addComment(newComment);
    setNewComment("");
  };

  return (
    <div>
      <form onSubmit={handleSubmit} className="mb-3">
        <textarea
          className="form-control mb-2"
          placeholder="Write your comment..."
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
        ></textarea>
        <button className="btn btn-primary">Post Comment</button>
      </form>

      <ul className="list-group">
        {comments.length === 0 ? (
          <p>No comments yet. Be the first to comment!</p>
        ) : (
          comments.map((comment, idx) => (
            <li key={idx} className="list-group-item">
              {comment}
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default CommentSection;

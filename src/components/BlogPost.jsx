import React, { useState } from "react";
import CommentSection from "./CommentSection";

const BlogPost = () => {
  const [comments, setComments] = useState([]);

  const handleAddComment = (newComment) => {
    setComments([...comments, newComment]);
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-sm p-4">
        <h2 className="mb-3">🌿 Healthy South Indian Recipes</h2>
        <p>
          Explore the richness of South Indian cuisine with simple and healthy recipes 
          to boost your energy and keep you fit every day.
        </p>

        <hr />
        <h5>Comments</h5>
        <CommentSection comments={comments} addComment={handleAddComment} />
      </div>
    </div>
  );
};

export default BlogPost;

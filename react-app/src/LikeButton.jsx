// src/LikeButton.jsx
import { useState } from "react";

export default function LikeButton() {
  const [liked, setLiked] = useState(false);
  const [count, setCount] = useState(0);

  const handleLike = () => {
    setLiked(!liked);        // toggle liked
    setCount(count + 1);     // increase count
  };

  return (
    <button
      onClick={handleLike}
      style={{
        padding: "10px 18px",
        border: "none",
        borderRadius: "8px",
        fontSize: "16px",
        cursor: "pointer",
        backgroundColor: liked ? "#ff4d4d" : "#ddd",
        color: liked ? "white" : "black",
        transition: "0.3s",
        margin: "10px",
      }}
    >
      {liked ? "❤️ Liked" : "🤍 Like"} ({count})
    </button>
  );
}

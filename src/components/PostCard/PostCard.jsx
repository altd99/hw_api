import "./PostCard.css";

function PostCard({ title, body }) {
  return (
    <div className="post-card">
      <h2 className="post-card__title">{title}</h2>
      <p className="post-card__text">{body}</p>
    </div>
  );
}

export default PostCard;

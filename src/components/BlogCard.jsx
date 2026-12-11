function BlogCard({ blog, onEdit, onDelete, onView }) {
  const handleDelete = () => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      onDelete(blog.id);
    }
  };

  return (
    <article className="blog-card">
      {blog.image && (
        <img src={blog.image} alt={blog.title} className="blog-image" />
      )}

      <div className="blog-card-content">
        <span className="blog-category">
          {blog.category || "General"}
        </span>

        <h3>{blog.title}</h3>

        <p className="blog-description">
          {blog.content.slice(0, 120)}
          {blog.content.length > 120 ? "..." : ""}
        </p>

        <div className="blog-card-actions">
          <button onClick={() => onView(blog)}>Read More</button>
          <button onClick={() => onEdit(blog)}>Edit</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;
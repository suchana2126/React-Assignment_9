function BlogDetails({ blog, onClose }) {
  if (!blog) {
    return null;
  }

  return (
    <div className="blog-details-overlay">
      <div className="blog-details">
        <button className="close-button" onClick={onClose}>
          ✕
        </button>

        <span className="blog-category">
          {blog.category || "General"}
        </span>

        <h2>{blog.title}</h2>

        {blog.image && (
          <img
            src={blog.image}
            alt={blog.title}
            className="details-image"
          />
        )}

        <p className="details-content">{blog.content}</p>

        {blog.video && (
          <div className="video-container">
            <h3>Related Video</h3>
            <a href={blog.video} target="_blank" rel="noreferrer">
              Watch Video
            </a>
          </div>
        )}

        <button className="close-details" onClick={onClose}>
          Close Blog
        </button>
      </div>
    </div>
  );
}

export default BlogDetails;
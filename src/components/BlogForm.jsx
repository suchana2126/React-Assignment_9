import { useEffect, useState } from "react";

function BlogForm({ onSubmit, editingBlog, onCancel }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [content, setContent] = useState("");
  const [image, setImage] = useState("");
  const [video, setVideo] = useState("");

  useEffect(() => {
    if (editingBlog) {
      setTitle(editingBlog.title || "");
      setCategory(editingBlog.category || "");
      setContent(editingBlog.content || "");
      setImage(editingBlog.image || "");
      setVideo(editingBlog.video || "");
    } else {
      setTitle("");
      setCategory("");
      setContent("");
      setImage("");
      setVideo("");
    }
  }, [editingBlog]);

  const wordCount = content.trim()
    ? content.trim().split(/\s+/).length
    : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (wordCount > 1000) {
      alert("Blog content cannot exceed 1000 words.");
      return;
    }

    onSubmit({ title, category, content, image, video });
  };

  return (
    <section className="blog-form-section" id="create-blog">
      <h2>{editingBlog ? "Edit Blog" : "Create New Blog"}</h2>

      <form className="blog-form" onSubmit={handleSubmit}>
        <label>Blog Title</label>
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter blog title"
          required
        />

        <label>Category</label>
        <input
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          placeholder="Enter category"
          required
        />

        <label>Blog Content</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your blog here..."
          rows="7"
          required
        />

        <p className={wordCount > 1000 ? "word-limit-error" : "word-count"}>
          {wordCount}/1000 words
        </p>

        <label>Image URL (Optional)</label>
        <input
          type="url"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Enter image URL"
        />

        <label>Video URL (Optional)</label>
        <input
          type="url"
          value={video}
          onChange={(e) => setVideo(e.target.value)}
          placeholder="Enter video URL"
        />

        <div className="form-actions">
          <button type="submit" disabled={wordCount > 1000}>
            {editingBlog ? "Update Blog" : "Publish Blog"}
          </button>

          {editingBlog && (
            <button type="button" onClick={onCancel}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default BlogForm;
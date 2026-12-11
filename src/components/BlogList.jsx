import BlogCard from "./BlogCard";

function BlogList({ blogs, onEdit, onDelete, onView }) {
  if (blogs.length === 0) {
    return (
      <div className="empty-state" id="blogs">
        <h3>No Blogs Available</h3>
        <p>There are no blog posts yet. Create your first blog!</p>
      </div>
    );
  }

  return (
    <section className="blog-list" id="blogs">
      <div className="section-heading">
        <h2>Explore Blogs</h2>
        <span>{blogs.length} Posts</span>
      </div>

      <div className="blogs-grid">
        {blogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onEdit={onEdit}
            onDelete={onDelete}
            onView={onView}
          />
        ))}
      </div>
    </section>
  );
}

export default BlogList;
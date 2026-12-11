import { useEffect, useMemo, useState } from "react";
import Header from "./components/Header";
import BlogList from "./components/BlogList";
import BlogForm from "./components/BlogForm";
import BlogDetails from "./components/BlogDetails";
import SearchBar from "./components/SearchBar";
import Loader from "./components/Loader";
import "./App.css";

const API_URL = "http://localhost:3000/blogs";

function App() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [editingBlog, setEditingBlog] = useState(null);
  const [selectedBlog, setSelectedBlog] = useState(null);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch blogs. Please try again.");
      }

      const data = await response.json();
      setBlogs(data);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  const handleSubmit = async (blogData) => {
    try {
      const url = editingBlog
        ? `${API_URL}/${editingBlog.id}`
        : API_URL;

      const response = await fetch(url, {
        method: editingBlog ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...blogData,
          updatedAt: new Date().toISOString()
        })
      });

      if (!response.ok) {
        throw new Error("Unable to save blog. Please try again.");
      }

      setEditingBlog(null);
      await fetchBlogs();

      document.getElementById("blogs")?.scrollIntoView({
        behavior: "smooth"
      });
    } catch (err) {
      setError(err.message || "Unable to save blog.");
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setSelectedBlog(null);

    document.getElementById("create-blog")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Unable to delete blog.");
      }

      setSelectedBlog(null);
      await fetchBlogs();
    } catch (err) {
      setError(err.message || "Unable to delete blog.");
    }
  };

  const filteredBlogs = useMemo(() => {
    const keyword = search.toLowerCase().trim();

    if (!keyword) return blogs;

    return blogs.filter((blog) =>
      [blog.title, blog.category, blog.content]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(keyword))
    );
  }, [blogs, search]);

  return (
    <div className="app" id="home">
      <Header />

      <main>
        <section className="hero-section">
          <div className="hero-content">
            <span className="hero-tag">✦ YOUR SPACE. YOUR STORIES.</span>

            <h2>
              Every story
              <br />
              deserves to be <span>told.</span>
            </h2>

            <p>
              Discover fresh perspectives, share your ideas, and turn your
              thoughts into stories worth reading.
            </p>

            <a href="#create-blog" className="hero-button">
              Start Writing <span>↗</span>
            </a>
          </div>

          <div className="hero-art">
            <div className="art-circle circle-one"></div>
            <div className="art-circle circle-two"></div>

            <div className="art-note">
              <span>✍</span>
              <h3>Write freely.</h3>
              <p>Inspire someone today.</p>
            </div>

            <div className="floating-star">✳</div>
            <div className="floating-heart">♡</div>

            <div className="art-small-card">
              <span>YOUR NEXT CHAPTER</span>
              <strong>Starts here.</strong>
            </div>
          </div>
        </section>

        <section className="content-section">
          <div className="section-intro">
            <div>
              <span className="eyebrow">THE COMMUNITY</span>
              <h2>
                Stories to explore<span>.</span>
              </h2>
              <p>Ideas, experiences and inspiration from our writers.</p>
            </div>

            <div className="post-total">
              <strong>{blogs.length}</strong>
              <span>Published stories</span>
            </div>
          </div>

          <SearchBar search={search} setSearch={setSearch} />

          {error && (
            <div className="error-message">
              <span>⚠</span>
              <p>{error}</p>
              <button onClick={fetchBlogs}>Try Again</button>
            </div>
          )}

          {loading ? (
            <Loader />
          ) : (
            <BlogList
              blogs={filteredBlogs}
              onEdit={handleEdit}
              onDelete={handleDelete}
              onView={setSelectedBlog}
            />
          )}
        </section>

        <section className="create-section" id="create-blog">
          <div className="create-intro">
            <span className="eyebrow">LET YOUR VOICE BE HEARD</span>

            <h2>
              Have a story?
              <br />
              <span>Make it happen.</span>
            </h2>

            <p>
              Your experiences matter. Create a post, share your thoughts
              and let the world read your story.
            </p>

            <div className="writing-tip">
              <span>✦</span>
              <p>Great stories begin with a single word.</p>
            </div>
          </div>

          <BlogForm
            onSubmit={handleSubmit}
            editingBlog={editingBlog}
            onCancel={() => setEditingBlog(null)}
          />
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <span className="footer-logo">B</span>
          <span>BlogSpace</span>
        </div>

        <p>Made for stories that matter.</p>
        <span>© 2026 BlogSpace. All rights reserved.</span>
      </footer>

      {selectedBlog && (
        <BlogDetails
          blog={selectedBlog}
          onClose={() => setSelectedBlog(null)}
        />
      )}
    </div>
  );
}

export default App;
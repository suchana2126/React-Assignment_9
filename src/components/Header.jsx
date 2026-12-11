function Header() {
  return (
    <header className="header">
      <div className="header-brand">
        <div className="brand-icon">B</div>
        <div>
          <h1>BlogSpace</h1>
          <p>Share your thoughts with the world</p>
        </div>
      </div>

      <nav className="header-nav">
        <a href="#home">Home</a>
        <a href="#blogs">Explore Blogs</a>
        <a href="#create-blog">Create Blog</a>
      </nav>
    </header>
  );
}

export default Header;
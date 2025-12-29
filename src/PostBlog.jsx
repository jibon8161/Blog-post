import React, { useState, useEffect } from "react";
import "./PostBlog.css";

const PostBlog = () => {
  const [form, setForm] = useState({
    title: "",
    slug: "",
    excerpt: "",
    coverImage: "",
    date: "",
    content: "",
    author: "",
    authorImage: "",
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [password, setPassword] = useState("");
  const [authorized, setAuthorized] = useState(false);
  const [passwordError, setPasswordError] = useState("");

  // Get environment variables (Vite uses import.meta.env)
  // const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";
  const PASSWORD = import.meta.env.VITE_PASSWORD || "jibonasdf";

    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

    // Add this to see what URL is being used
    console.log("API_URL:", API_URL);
    console.log("VITE_API_URL from env:", import.meta.env.VITE_API_URL);

  // Check if already authorized (from sessionStorage)
  useEffect(() => {
    const isAuth = sessionStorage.getItem("blogAuthorized");
    if (isAuth === "true") {
      setAuthorized(true);
    }
  }, []);

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle blog form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const res = await fetch(`${API_URL}/postblogs`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        setMessage("✅ Blog posted successfully!");
        setForm({
          title: "",
          slug: "",
          excerpt: "",
          coverImage: "",
          date: "",
          content: "",
          author: "",
          authorImage: "",
        });
      } else {
        setMessage(
          "❌ Failed to post blog: " + (data.message || "Unknown error")
        );
      }
    } catch (err) {
      setMessage("⚠️ Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle password submit
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === PASSWORD) {
      setAuthorized(true);
      sessionStorage.setItem("blogAuthorized", "true");
      setPasswordError("");
      setPassword("");
    } else {
      setPasswordError("Wrong password! Try again 😅");
      setPassword("");
    }
  };

  // Handle logout
  const handleLogout = () => {
    setAuthorized(false);
    sessionStorage.removeItem("blogAuthorized");
  };

  // If not authorized, show password input
  if (!authorized) {
    return (
      <div className="container">
        <h1>🔐 Admin Access Required</h1>
        <p className="password-subtitle">Enter password to post blogs</p>
        {passwordError && (
          <div className="message error-message">{passwordError}</div>
        )}
        <form onSubmit={handlePasswordSubmit} className="password-form">
          <input
            type="password"
            placeholder="Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoFocus
            className="password-input"
          />
          <button type="submit" className="password-submit-btn">
            Submit
          </button>
        </form>
      </div>
    );
  }

  // If authorized, show blog posting form
  return (
    <div className="container">
      <div className="header-row">
        <h1>📝 Post a New Blog</h1>
        <button onClick={handleLogout} className="logout-btn">
          🔓 Logout
        </button>
      </div>

      {message && (
        <div
          className={`message ${
            message.includes("✅") ? "success-message" : "error-message"
          }`}
        >
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="blog-form">
        <div className="form-row">
          <div className="form-group">
            <label>📌 Title *</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              required
              placeholder="Blog title"
            />
          </div>

          <div className="form-group">
            <label>🔗 Slug *</label>
            <input
              type="text"
              name="slug"
              value={form.slug}
              onChange={handleChange}
              required
              placeholder="blog-post-url"
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label>📄 Excerpt *</label>
          <input
            type="text"
            name="excerpt"
            value={form.excerpt}
            onChange={handleChange}
            required
            placeholder="Short description of the blog"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>🖼️ Cover Image URL *</label>
            <input
              type="text"
              name="coverImage"
              value={form.coverImage}
              onChange={handleChange}
              required
              placeholder="https://example.com/image.jpg"
            />
          </div>

          <div className="form-group">
            <label>📅 Date *</label>
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group full-width">
          <label>📝 Content (HTML allowed) *</label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows="8"
            required
            placeholder="Write your blog content here..."
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>👤 Author Name</label>
            <input
              type="text"
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Author name"
            />
          </div>

          <div className="form-group">
            <label>🖼️ Author Image URL</label>
            <input
              type="text"
              name="authorImage"
              value={form.authorImage}
              onChange={handleChange}
              placeholder="https://example.com/author.jpg"
            />
          </div>
        </div>

        <button type="submit" disabled={loading} className="submit-btn">
          {loading ? "⏳ Posting..." : "🚀 Publish Blog"}
        </button>
      </form>
    </div>
  );
};

export default PostBlog;

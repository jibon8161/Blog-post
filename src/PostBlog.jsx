import React, { useState } from "react";
import "./PostBlog.css";

const PASSWORD = "jibonasdf"; // Fixed password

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
      const res = await fetch("http://localhost:5000/postblogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (data.success) {
        setMessage("Blog posted successfully!");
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
        setMessage("Failed to post blog: " + data.message);
      }
    } catch (err) {
      setMessage("Error: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  // Handle password submit
  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (password === PASSWORD) {
      setAuthorized(true);
      setPasswordError("");
    } else {
      setPasswordError("Wrong password! Try again 😅");
    }
  };

  // If not authorized, show password input
  if (!authorized) {
    return (
      <div className="container">
        <h1>Kire Password koi Thakle de Nahoy vag 😎</h1>
        {passwordError && <div className="message">{passwordError}</div>}
        <form
          onSubmit={handlePasswordSubmit}
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "15px",
            marginTop: "20px",
          }}
        >
          <input
            type="password"
            placeholder="Enter password..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{
              padding: "12px",
              fontSize: "16px",
              borderRadius: "8px",
              border: "1px solid #ccc",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px",
              fontSize: "16px",
              backgroundColor: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
            }}
          >
            Submit
          </button>
        </form>
      </div>
    );
  }

  // If authorized, show blog posting form
  return (
    <div className="container">
      <h1>Post a New Blog</h1>
      {message && <div className="message">{message}</div>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Slug</label>
          <input
            type="text"
            name="slug"
            value={form.slug}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full-width">
          <label>Excerpt</label>
          <input
            type="text"
            name="excerpt"
            value={form.excerpt}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Cover Image URL</label>
          <input
            type="text"
            name="coverImage"
            value={form.coverImage}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Date</label>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group full-width">
          <label>Content (HTML allowed)</label>
          <textarea
            name="content"
            value={form.content}
            onChange={handleChange}
            rows="6"
          />
        </div>

        <div className="form-group">
          <label>Author Name</label>
          <input
            type="text"
            name="author"
            value={form.author}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Author Image URL</label>
          <input
            type="text"
            name="authorImage"
            value={form.authorImage}
            onChange={handleChange}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? "Posting..." : "Post Blog"}
        </button>
      </form>
    </div>
  );
};

export default PostBlog;

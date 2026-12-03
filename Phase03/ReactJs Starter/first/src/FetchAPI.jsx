import { useEffect, useState } from "react";

const API_URL = "https://jsonplaceholder.typicode.com/posts";

const FetchAPI = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    fetch(API_URL, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }
        return response.json();
      })
      .then((data) => {
        setPosts(data);
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") {
          setError(err.message);
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  return (
    <section className="example-section">
      <h2>🌐 Fetch API Example</h2>

      {loading && <p className="status-text">Loading posts...</p>}
      {error && <p className="error">Failed to load posts: {error}</p>}

      {!loading && !error && (
        <ul className="post-list">
          {posts.map((post) => (
            <li key={post.id} className="post-item">
              <span className="post-id">#{post.id}</span>
              <span>{post.title}</span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
};

export default FetchAPI;

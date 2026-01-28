import { useEffect, useState } from "react";

export function InfiniteScrolling() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const ITEMS_PER_PAGE = 10;
  const TOTAL_ITEMS = 100;

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true);

        const start = (page - 1) * ITEMS_PER_PAGE;

        const response = await fetch(
          fetch('/api/users?page=${start}&_limit=${ITEMS_PER_PAGE}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch items");
        }

        const newItems = await response.json();

        setItems((prevItems) => [...prevItems, ...newItems]);

        if (
          newItems.length === 0 ||
          newItems.length < ITEMS_PER_PAGE ||
          start + newItems.length >= TOTAL_ITEMS
        ) {
          setHasMore(false);
        }

        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (hasMore) {
      fetchItems();
    }
  }, [page, hasMore]);

  useEffect(() => {
    const handleScroll = () => {
      if (loading || !hasMore) return;

      const scrollTop = window.scrollY;
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;

      if (scrollTop + windowHeight >= documentHeight - 200) {
        setPage((prev) => prev + 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [loading, hasMore]);

  return (
    <div>
      <h2>Infinite Scrolling List</h2>

      {error && <p>Error: {error}</p>}

      <div className="post-list">
        {items.map((item, index) => (
          <div key={item.id} className="post-card">
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginBottom: "8px",
              }}
            >
              <span style={{ color: "#888", fontWeight: "bold" }}>
                #{index + 1}
              </span>
              <span
                style={{
                  background: "#f0f0f0",
                  padding: "2px 8px",
                  borderRadius: "10px",
                  fontSize: "0.85em",
                }}
              >
                Post ID: {item.id}
              </span>
            </div>

            <h4>{item.title}</h4>
            <p>{item.body}</p>
          </div>
        ))}

        {loading && <p>Loading more posts...</p>}

        {!loading && hasMore && (
          <>
            <button onClick={() => setPage((p) => p + 1)}>
              Load More Posts
            </button>
            <p>Scroll down to load more posts</p>
          </>
        )}

        {!hasMore && <h3>No more posts to load</h3>}
      </div>
    </div>
  );
}

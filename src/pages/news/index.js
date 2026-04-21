import { useState, useEffect } from "react";
function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      style={{
        position: "fixed",
        bottom: "2rem",
        right: "2rem",
        background: "#1a1a2e",
        color: "white",
        padding: "1rem 1.5rem",
        borderRadius: "8px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
        zIndex: 1000,
        maxWidth: "350px",
        animation: "slideIn 0.3s ease",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ marginRight: "1rem" }}>{message}</span>
        <button
          onClick={onClose}
          style={{
            background: "none",
            border: "none",
            color: "white",
            cursor: "pointer",
            fontSize: "1.2rem",
            lineHeight: 1,
          }}
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default function NewsPage({ news, fetchedAt }) {
  const [toasts, setToasts] = useState([]);

  // Show a random news toast on load
  useEffect(() => {
    if (news.length > 0) {
      const random = news[Math.floor(Math.random() * news.length)];
      setToasts([{ id: Date.now(), message: `📰 ${random.title}` }]);
    }
  }, []);

  const showRandomToast = () => {
    const random = news[Math.floor(Math.random() * news.length)];
    setToasts((prev) => [
      ...prev,
      { id: Date.now(), message: `📰 ${random.title}` },
    ]);
  };

  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>📰 Latest News</h1>
      <p style={{ color: "#888", fontSize: "0.85rem" }}>
        SSR — rendered at: {new Date(fetchedAt).toLocaleString()} (every
        request is fresh)
      </p>

      <button
        onClick={showRandomToast}
        style={{
          padding: "0.6rem 1.2rem",
          background: "#0070f3",
          color: "white",
          border: "none",
          borderRadius: "6px",
          cursor: "pointer",
          marginBottom: "1.5rem",
        }}
      >
        🔔 Show Random News Toast
      </button>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {news.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #eee",
              borderRadius: "8px",
              padding: "1rem",
              background: "#fafafa",
            }}
          >
            <h3 style={{ margin: "0 0 0.5rem" }}>{item.title}</h3>
            <p style={{ color: "#555", margin: 0 }}>{item.body}</p>
          </div>
        ))}
      </div>

      {toasts.map((toast) => (
        <Toast
          key={toast.id}
          message={toast.message}
          onClose={() => removeToast(toast.id)}
        />
      ))}

      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}


export async function getServerSideProps() {
  try {
    // Using JSONPlaceholder as fallback news source
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
    const news = await res.json();

   
    const shuffled = news.sort(() => Math.random() - 0.5);

    return {
      props: {
        news: shuffled,
        fetchedAt: new Date().toISOString(),
      },
    };
  } catch {
    return {
      props: { news: [], fetchedAt: new Date().toISOString() },
    };
  }
}
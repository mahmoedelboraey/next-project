import "@/styles/globals.css";
import "bootstrap/dist/css/bootstrap.min.css";
import { useEffect, useState, useCallback } from "react";
import { SessionProvider, useSession } from "next-auth/react";
import NavBar from "./components/NavBar";
import Footer from "./components/Footer";

function Toast({ message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div style={{
      position: "fixed",
      bottom: "2rem",
      right: "2rem",
      background: "#1a1a2e",
      color: "white",
      padding: "1rem 1.5rem",
      borderRadius: "8px",
      boxShadow: "0 4px 20px rgba(0,0,0,0.3)",
      zIndex: 9999,
      maxWidth: "350px",
      animation: "slideIn 0.3s ease",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
        <span style={{ marginRight: "1rem" }}>{message}</span>
        <button onClick={onClose} style={{
          background: "none", border: "none", color: "white",
          cursor: "pointer", fontSize: "1.2rem", lineHeight: 1,
        }}>×</button>
      </div>
      <style>{`
        @keyframes slideIn {
          from { transform: translateX(100px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
}

function NewsToast({ setToasts }) {
  const { data: session } = useSession();

  useEffect(() => {
    // ✅ بس لو في session
    if (!session) return;

    fetch("https://jsonplaceholder.typicode.com/posts?_limit=10")
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          const random = data[Math.floor(Math.random() * data.length)];
          setToasts([{ id: Date.now(), message: ` ${random.title}` }]);
        }
      })
      .catch(() => {});
  }, [session]); 

  return null;
}

export default function App({ Component, pageProps: { session, ...pageProps } }) {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js");
  }, []);

  const getLayout = Component.getLayout || ((page) => (
    <>
      <NavBar />
      {page}
      <Footer />
    </>
  ));

  return (
    <SessionProvider session={session}>
     
      <NewsToast setToasts={setToasts} />

      {getLayout(<Component {...pageProps} />)}

     
      {toasts.map(toast => (
        <Toast
          key={toast.id}
          message={toast.message}
          onClose={() => removeToast(toast.id)}
        />
      ))}
    </SessionProvider>
  );
}
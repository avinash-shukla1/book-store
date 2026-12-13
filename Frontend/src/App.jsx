import { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import { Moon, Sun, BookOpen, Bookmark } from "lucide-react";
import Library from "./components/Library";
import Account from "./components/Account";
import { read, save } from "./catalog";
export default function App() {
  const [user, setUser] = useState(() => {
    const reader = read("Users", null);
    return reader?._id ? reader : null;
  });
  const [dark, setDark] = useState(() => read("leaf.dark", false));
  const navigate = useNavigate();
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    save("leaf.dark", dark);
  }, [dark]);
  function change(user) {
    save("Users", user);
    setUser(user);
    navigate("/", { replace: true });
  }
  return (
    <>
      <header>
        <Link className="logo" to="/">
          <BookOpen /> Leaf &amp; Lore
        </Link>
        <nav>
          <Link to="/shelf">
            <Bookmark size={17} /> My shelf
          </Link>
          <button aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </button>
          {user ? (
            <button onClick={() => change(null)}>Sign out</button>
          ) : (
            <Link className="primary" to="/login">
              Sign in
            </Link>
          )}
        </nav>
      </header>
      <main>
        <Routes>
          <Route
            path="/"
            element={<Library user={user} key={user?._id || "guest"} />}
          />
          <Route
            path="/shelf"
            element={<Library shelf user={user} key="shelf" />}
          />
          <Route
            path="/course"
            element={<Navigate to={user ? "/" : "/signup"} replace />}
          />
          <Route
            path="/login"
            element={<Account key="login" onSuccess={change} />}
          />
          <Route
            path="/signup"
            element={<Account key="signup" register onSuccess={change} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </>
  );
}

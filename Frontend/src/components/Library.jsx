import { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bookmark, Search, X, ArrowDown } from "lucide-react";
import { filterBooks, samples, read, save, api } from "../catalog";

function Cover({ book, index }) {
  const [broken, setBroken] = useState(false);
  if (book.image && !broken)
    return (
      <img
        className="cover"
        alt=""
        src={book.image}
        onError={() => setBroken(true)}
      />
    );
  return (
    <div aria-hidden="true" className={"cover art" + (index % 4)}>
      <b>{book.name}</b>
      <i />
      <em>{book.author || book.category}</em>
    </div>
  );
}
function price(book) {
  return book.price ? "₹" + book.price : "Free";
}
export default function Library({ user, shelf }) {
  const key = "leaf.shelf." + (user?._id || "guest");
  const [saved, setSaved] = useState(() => {
    const ids = read(key, []);
    return Array.isArray(ids) ? ids : [];
  });
  const [catalog, setCatalog] = useState(samples),
    [source, setSource] = useState("Loading catalogue…");
  const [search, setSearch] = useState(""),
    [category, setCategory] = useState("All");
  const [active, setActive] = useState(null);
  const dialog = useRef(null);
  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(api + "/book", {
          signal: controller.signal,
        });
        if (!response.ok) throw Error();
        const books = await response.json();
        if (!Array.isArray(books)) throw Error();
        if (books.length) {
          setCatalog(books);
          setSource("");
        } else setSource("Sample collection · Your catalogue is empty");
      } catch {
        if (!controller.signal.aborted)
          setSource("Sample collection · Catalogue offline");
      }
    }
    load();
    return () => controller.abort();
  }, []);
  const filtered = filterBooks(
    shelf ? catalog.filter((b) => saved.includes(b._id)) : catalog,
    search,
    category,
  );
  const categories = [
    ...new Set([
      "All",
      ...catalog
        .map((b) => b.category)
        .filter((c) => c && c.toLowerCase() !== "free"),
      "Free",
    ]),
  ];
  function toggle(id) {
    const next = saved.includes(id)
      ? saved.filter((x) => x !== id)
      : [...saved, id];
    setSaved(next);
    save(key, next);
  }
  return (
    <>
      {!shelf && (
        <section className="hero">
          <div>
            <small>LEAF &amp; LORE BOOKSHOP</small>
            <h1>
              Find your next
              <br />
              <em>favourite book.</em>
            </h1>
            <a href="#browse" className="primary">
              Browse books <ArrowDown size={17} />
            </a>
          </div>
          <div className="display" aria-hidden="true">
            {samples.slice(0, 3).map((book, index) => (
              <Cover book={book} key={index} index={index} />
            ))}
          </div>
        </section>
      )}
      <section id="browse">
        <div className="toolbar">
          <h2>{shelf ? "My shelf" : "Explore books"}</h2>
          <label className="search">
            <Search size={18} />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title or author"
              aria-label="Search books"
            />
          </label>
        </div>
        <div className="filters">
          {categories.map((c) => (
            <button
              key={c}
              aria-pressed={category === c}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>
        {source && (
          <p className="source" role="status">
            {source}
          </p>
        )}
        <div className="books">
          {filtered.map((book) => (
            <article key={book._id}>
              <button
                className="details"
                onClick={() => {
                  setActive(book);
                  dialog.current.showModal();
                }}
              >
                <div className="paper">
                  <Cover book={book} index={catalog.indexOf(book)} />
                </div>
                <h3>{book.name}</h3>
                <span>{book.author || book.category}</span>
                <strong>{price(book)}</strong>
              </button>
              <button
                className="save"
                onClick={() => toggle(book._id)}
                aria-label={"Save " + book.name}
                aria-pressed={saved.includes(book._id)}
              >
                <Bookmark
                  size={18}
                  fill={saved.includes(book._id) ? "currentColor" : "none"}
                />
              </button>
            </article>
          ))}
        </div>
        {!filtered.length && (
          <div className="empty">
            <h3>
              {shelf && !saved.length
                ? "Your shelf is empty."
                : "No matching books."}
            </h3>
            <button
              onClick={() => {
                setCategory("All");
                setSearch("");
              }}
            >
              Clear filters
            </button>{" "}
            · <Link to="/">All books</Link>
          </div>
        )}
        <p className="source">
          Your shelf is stored in this browser
          {user ? " for " + user.fullname : " as a guest"}.
        </p>
      </section>
      <dialog ref={dialog} aria-label="Book details">
        {active && (
          <>
            <button
              className="save"
              aria-label="Close"
              onClick={() => dialog.current.close()}
            >
              <X />
            </button>
            <small>{active.category}</small>
            <h2>{active.name}</h2>
            <p>
              {active.author} · {price(active)}
            </p>
            <p>{active.title}</p>
            <button className="primary" onClick={() => toggle(active._id)}>
              {saved.includes(active._id)
                ? "Remove from shelf"
                : "Save to shelf"}
            </button>
          </>
        )}
      </dialog>
    </>
  );
}

import { useState } from "react";
import { Link } from "react-router-dom";
import { api } from "../catalog";
export default function Account({ register, onSuccess }) {
  const [message, setMessage] = useState(""),
    [busy, setBusy] = useState(false);
  async function submit(e) {
    e.preventDefault();
    setMessage("");
    setBusy(true);
    try {
      const response = await fetch(
        api + "/user/" + (register ? "signup" : "login"),
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(
            Object.fromEntries(new FormData(e.currentTarget)),
          ),
        },
      );
      const data = await response.json();
      if (!response.ok) return setMessage(data.message);
      onSuccess(data.user);
    } catch {
      setMessage("Could not reach the book API. Please try again.");
    } finally {
      setBusy(false);
    }
  }
  return (
    <form onSubmit={submit}>
      <small>READER ACCOUNT</small>
      <h1>{register ? "Join the library" : "Welcome back"}</h1>
      {register && (
        <label>
          Full name
          <input name="fullname" autoComplete="name" maxLength={80} required />
        </label>
      )}
      <label>
        Email
        <input name="email" type="email" autoComplete="email" required />
      </label>
      <label>
        Password
        <input
          name="password"
          type="password"
          minLength={register ? 8 : 1}
          autoComplete={register ? "new-password" : "current-password"}
          required
        />
      </label>
      {message && <p role="alert">{message}</p>}
      <button disabled={busy} className="primary">
        {busy ? "Please wait…" : register ? "Create account" : "Sign in"}
      </button>
      <Link to={register ? "/login" : "/signup"}>
        {register
          ? "Already a member? Sign in"
          : "New reader? Create an account"}
      </Link>
    </form>
  );
}

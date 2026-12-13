import User from "../model/user.model.js";
import bcrypt from "bcryptjs";

function credentials(body) {
  const email =
    typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = body?.password;
  if (
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    email.length > 254 ||
    typeof password !== "string" ||
    !password ||
    Buffer.byteLength(password) > 72
  )
    return null;
  return { email, password };
}
function profile({ _id, fullname, email }) {
  return { _id, fullname, email };
}
export async function signup(req, res) {
  const values = credentials(req.body);
  const fullname =
    typeof req.body?.fullname === "string" ? req.body.fullname.trim() : "";
  if (
    !values ||
    !fullname ||
    fullname.length > 80 ||
    values.password.length < 8
  )
    return res
      .status(400)
      .json({
        message:
          "Use a name, valid email and a password of at least 8 characters (up to 72 bytes).",
      });
  try {
    const user = await User.create({
      fullname,
      email: values.email,
      password: await bcrypt.hash(values.password, 12),
    });
    res.status(201).json({ user: profile(user), message: "Account created" });
  } catch (error) {
    if (error.code === 11000)
      return res
        .status(409)
        .json({ message: "This email is already registered." });
    res.status(500).json({ message: "Could not create your account." });
  }
}
export async function login(req, res) {
  const values = credentials(req.body);
  const invalid = () =>
    res.status(401).json({ message: "Incorrect email or password." });
  if (!values) return invalid();
  try {
    const user = await User.findOne({ email: values.email }).collation({
      locale: "en",
      strength: 2,
    });
    if (!user || !(await bcrypt.compare(values.password, user.password)))
      return invalid();
    res.json({ user: profile(user), message: "Welcome back" });
  } catch {
    res.status(500).json({ message: "Sign in is unavailable." });
  }
}

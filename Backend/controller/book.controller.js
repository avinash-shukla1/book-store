import Book from "../model/book.model.js";
export async function getBook(req, res) {
  try {
    res.json(await Book.find().lean());
  } catch {
    res.status(500).json({ message: "The catalogue is unavailable." });
  }
}

import express from "express";

const app = express();
app.use(express.json());

// Handle malformed JSON early
app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && "body" in err) {
    return res.status(400).json({ error: "Malformed JSON" });
  }
  next(err);
});

// In-memory data
let memes = [
  { id: 1, title: "Distracted Boyfriend", url: "https://i.imgur.com/example1.jpg" },
  { id: 2, title: "Success Kid", url: "https://i.imgur.com/example2.jpg" }
];

// GET /memes → return all memes
app.get("/memes", (req, res) => {
  res.json(memes);
});

// POST /memes → add a meme (uses async and destructuring)
app.post("/memes", async (req, res) => {
  const { title, url } = req.body ?? {};

  // Basic validation (non-empty strings)
  if (typeof title !== "string" || typeof url !== "string" || !title.trim() || !url.trim()) {
    return res.status(400).json({ error: "title and url are required" });
  }

  const newMeme = {
    id: memes.length ? Math.max(...memes.map(m => m.id)) + 1 : 1,
    title: title.trim(),
    url: url.trim()
  };

  memes.push(newMeme);
  return res.status(201).json(newMeme);
});

// Health check
app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

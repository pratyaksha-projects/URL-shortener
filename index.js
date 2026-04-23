const express = require("express");
const { nanoid } = require("nanoid");

const app = express();
app.use(express.json());

// I'm just storing links in memory for now, no database needed
const links = {};

// Home route
app.get("/", (req, res) => {
  res.send("URL Shortener API is running!");
});

// Shorten a URL
app.post("/shorten", (req, res) => {
  const { url } = req.body;

  if (!url) {
    return res.status(400).json({ error: "Please provide a URL" });
  }

  const id = nanoid(6); // generates something like "abc123"
  links[id] = url;

  res.json({
    shortCode: id,
    shortUrl: `http://localhost:3000/${id}`,
    originalUrl: url,
  });
});

// Redirect to original URL
app.get("/:code", (req, res) => {
  const { code } = req.params;
  const originalUrl = links[code];

  if (!originalUrl) {
    return res.status(404).json({ error: "Short URL not found" });
  }

  res.redirect(originalUrl);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

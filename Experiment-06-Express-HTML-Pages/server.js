import express from "express";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const publicDir = path.join(__dirname, "public");

const app = express();
const PORT = process.env.PORT || 3000;

async function sendHtmlPage(fileName, res) {
  try {
    const filePath = path.join(publicDir, fileName);
    const html = await readFile(filePath, "utf-8");
    res.status(200).type("html").send(html);
  } catch (error) {
    console.error(`Failed to read ${fileName}:`, error.message);
    res.status(500).send("Internal Server Error");
  }
}

app.get("/", (req, res) => sendHtmlPage("index.html", res));
app.get("/about", (req, res) => sendHtmlPage("about.html", res));
app.get("/contact", (req, res) => sendHtmlPage("contact.html", res));

app.use((req, res) => {
  res.status(404).send("Page not found");
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

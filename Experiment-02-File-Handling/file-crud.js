import { writeFile, readFile, appendFile, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const filePath = path.join(__dirname, "notes.txt");

async function runFileCrud() {
  try {
    // CREATE
    await writeFile(filePath, "FSD Workshop-I\n", "utf-8");
    console.log("File created.");

    // READ (original)
    const originalContent = await readFile(filePath, "utf-8");
    console.log("Original content:");
    console.log(originalContent.trimEnd());

    // UPDATE (append)
    await appendFile(filePath, "Learning Node.js file system module.\n", "utf-8");

    // READ (updated)
    const updatedContent = await readFile(filePath, "utf-8");
    console.log("\nUpdated content:");
    console.log(updatedContent.trimEnd());

    // DELETE
    await unlink(filePath);
    console.log("\nFile deleted.");
    console.log("Verification: notes.txt is no longer present after the program completes.");
  } catch (error) {
    console.error("File operation failed:", error.message);
    process.exitCode = 1;
  }
}

runFileCrud();

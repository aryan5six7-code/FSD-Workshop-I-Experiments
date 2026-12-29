# Experiment 10: Version Control and GitHub Submission

**Course Outcome:** CO5 | **Knowledge Level:** K6

## Aim
Manage the Express + MongoDB Student REST API project with Git and push it to GitHub using a proper `README.md`, `.gitignore`, and clean folder structure without exposing secrets or `node_modules`.

## Steps to Run (Commands Used)
1. Create a new empty GitHub repository named `FSD-Workshop-I-Experiments` (without initializing a README on GitHub if one already exists locally).
2. Ensure `.gitignore` excludes `node_modules/` and `.env` (and keep only `.env.example` in Git).
3. Initialize the repository and commit each experiment sequentially:
   ```bash
   git init -b main
   git add .
   git commit -m "Experiment 01: Node.js event loop"
   ```
4. Link your GitHub remote and push:
   ```bash
   git remote add origin https://github.com/<USERNAME>/FSD-Workshop-I-Experiments.git
   git push -u origin main
   ```
5. Verify commit history and tracked files:
   ```bash
   git log --oneline
   git ls-files | findstr /I ".env node_modules"
   ```
   (Only `.env.example` should appear; `.env` and `node_modules/` must never be tracked.)

## Verification Checklist
- [ ] `README.md`, `.gitignore`, `package.json`, `.env.example`, and source files are visible on GitHub.
- [ ] `.env`, real MongoDB credentials, API keys, and `node_modules/` are NOT present on GitHub.
- [ ] Commit history shows experiment-by-experiment progress from Experiment 01 to Experiment 12.

## Result
The repository was initialized with Git, configured with a `.gitignore` and documentation, and prepared/pushed to GitHub with a clean folder structure and sequential commit history.

## Screenshot
Save the GitHub repository & `git log --oneline` screenshot as `../output/Experiment-10.png`.

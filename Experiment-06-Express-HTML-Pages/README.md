# Experiment 6: Express Server Serving Separate HTML Pages

**Course Outcome:** CO3 | **Knowledge Level:** K3

## Aim
Create an Express.js server that reads and serves separate HTML files for `/`, `/about`, and `/contact` using the promise-based `fs` module, and returns status `404` for unknown routes.

## Steps to Run
```bash
cd Experiment-06-Express-HTML-Pages
npm install
node server.js
```
Visit these URLs in a browser:
- `http://localhost:3000/` → Home Page
- `http://localhost:3000/about` → About Page
- `http://localhost:3000/contact` → Contact Page
- `http://localhost:3000/services` → `Page not found` (`404`)

## Result
The Express.js application successfully read `index.html`, `about.html`, and `contact.html` asynchronously using `node:fs/promises`, served them with HTML content type, and returned HTTP `404` for unmatched paths.

## Screenshot
Save the browser output screenshot as `../output/Experiment-06.png`.

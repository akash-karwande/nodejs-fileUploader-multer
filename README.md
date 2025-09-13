# File Upload (Node.js + Express + Multer)

A minimal Express app that demonstrates single-file upload using Multer with an EJS front-end form. Files are stored on disk under ./uploads with a timestamped filename, and the app redirects back to the home page after a successful upload.

## Features
- Single file upload via POST /files
- Front-end form suggests .pdf, .jpeg, .png (accept attribute)
- Disk storage using Multer with unique filenames (Date.now() + "-" + originalname)
- EJS templated home page with upload form
- uploads folder is git-ignored

## Tech Stack
- Node.js (recommend v18+)
- Express 5.x
- Multer 2.x
- EJS 3.x
- Nodemon (for development)

## Project Structure
- index.js — Express app setup, EJS config, base route, and /files router mount
- routes/files.js — Multer disk storage config and POST /files route
- controller/files.js — Upload handler (currently redirects to "/")
- view/homePage.ejs — Simple upload form page
- .gitignore — Ignores /node_modules and /uploads
- package.json — Dependencies and scripts

## Prerequisites
- Node.js installed (v18+ recommended)
- Create the uploads directory before running (Multer does not auto-create it)

On Windows (cmd or PowerShell):
- mkdir uploads

On macOS/Linux:
- mkdir -p uploads

## Installation
1. Install dependencies:
   npm install

2. Create the uploads directory:
   mkdir uploads

## Running
- Start the development server:
  npm start

- Open in a browser:
  http://localhost:8000

The server listens on port 8000 (hardcoded in index.js).

## Usage

### Web UI
1. Visit http://localhost:8000
2. Choose a file (the UI suggests .pdf, .jpeg, .png)
3. Click Upload
4. On success, you will be redirected back to the home page

Uploaded files are saved to ./uploads with a timestamped filename, for example:
1736465923456-sample.pdf

### API (cURL)
- Windows (PowerShell):
  curl -F "profilePic=@C:\full\path\to\file.png" http://localhost:8000/files

- macOS/Linux:
  curl -F "profilePic=@/full/path/to/file.png" http://localhost:8000/files

Endpoint details:
- Method: POST
- Path: /files
- Content-Type: multipart/form-data
- Field name: profilePic
- Success: 302 redirect to /

## How It Works
- index.js:
  - Sets EJS as the view engine and points views to ./view
  - GET / renders view/homePage.ejs
  - Mounts /files router

- routes/files.js:
  - Configures Multer diskStorage with:
    - destination: ./uploads/
    - filename: Date.now() + "-" + file.originalname
  - Exposes POST / (mounted at /files), handling a single file field named "profilePic"

- controller/files.js:
  - handleFileUpload currently just redirects to "/"

## Important Notes and Limitations
- The front-end accept attribute is not security — server currently does not validate file types. Consider adding a Multer fileFilter for server-side validation.
- No upload size limits are set. Consider adding limits to prevent large uploads.
- The uploads folder must exist. If missing, Multer will throw an ENOENT error.
- Uploaded files are not served statically; this app does not expose files for download.
- Error handling is minimal; add centralized error handling for production use.

## Extending (Examples)

Add size limits and MIME-type filtering in routes/files.js:
```js
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter(req, file, cb) {
    const allowed = ["image/jpeg", "image/png", "application/pdf"];
    if (!allowed.includes(file.mimetype)) {
      return cb(new Error("Invalid file type"), false);
    }
    cb(null, true);
  },
});
```

Add a simple error handler in index.js:
```js
app.use((err, req, res, next) => {
  if (err) {
    console.error(err);
    return res.status(400).send(err.message || "Upload error");
  }
  next();
});
```

Serve uploaded files (optional, carefully consider security):
```js
app.use("/uploads", express.static(path.resolve("./uploads")));
```

## Troubleshooting
- ENOENT: no such file or directory: Create the ./uploads folder.
- MulterError: Unexpected field: Ensure the form field name is exactly "profilePic".
- Port in use: Change the port in index.js or stop the process using 8000.

## License
ISC

## Author
Akash Karwande

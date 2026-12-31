# SceneSolver Project Documentation

## 1. Project Overview

SceneSolver is a full-stack computer-vision application for analyzing crime-related images and surveillance videos. It combines a React user interface, an Express/MongoDB authentication service, and a Flask AI service.

The system accepts an image or video from the browser, extracts or processes visual information, uses CLIP for zero-shot scene and evidence classification, and uses a BART summarization model to create a textual scene report.

### 1.1 Primary Objectives

- Provide a web interface for uploading CCTV footage or evidence images.
- Detect a broad crime category for each analyzed image or video.
- Identify visual evidence and scene characteristics.
- Match frames with generalized scene captions.
- Produce a natural-language summary of the selected content.
- Support operator registration and login.

### 1.2 Current Implementation Status

The repository contains an end-to-end prototype:

- React provides the dashboard, authentication screens, and media-analysis page.
- Express provides signup, login, JWT middleware, and MongoDB persistence.
- Flask receives uploaded media and exposes an analysis endpoint.
- OpenCV extracts video frames.
- CLIP performs crime classification and evidence matching.
- BART summarizes selected captions.
- A training notebook documents and implements CLIP fine-tuning.

Some UI names and descriptions describe advanced capabilities that are not currently implemented as separate models or services. In particular, person tracking, pose estimation, trajectory reconstruction, real-time monitoring, and automated law-enforcement alerts should be treated as conceptual features rather than verified behavior.

---

## 2. System Architecture

```text
React Frontend
  |  HTTP signup/login
  v
Express Authentication Server
  |  MongoDB
  v
Users Collection

React Media Tool
  |  multipart/form-data
  v
Flask AI API
  |  save upload
  v
Scene Analysis Pipeline
  |-- Image mode
  |   |-- CLIP crime classification
  |   |-- CLIP evidence classification
  |   |-- CLIP caption selection
  |   `-- BART summarization
  |
  `-- Video mode
      |-- OpenCV frame extraction
      |-- Per-frame classification
      |-- Majority crime voting
      |-- Evidence frequency counting
      |-- Caption selection
      `-- BART summarization
```

The Express and Flask services run independently and communicate with the React application over HTTP.

---

## 3. Technology Stack

### 3.1 Frontend

| Technology | Purpose |
|---|---|
| React 18 | Component-based user interface |
| React Router 6 | Application routing |
| Axios | Flask media upload requests |
| Fetch API | Express authentication requests |
| React Toastify | Authentication notifications |
| Tailwind CSS/PostCSS | Utility styling and build integration |
| React Scripts | Development server and production build |

### 3.2 Authentication Backend

| Technology | Purpose |
|---|---|
| Node.js | JavaScript runtime |
| Express 5 | HTTP server and routing |
| MongoDB/Mongoose 9 | User persistence |
| bcryptjs | Password hashing and verification |
| JSON Web Tokens | Stateless login sessions |
| Joi | Signup and login request validation |
| dotenv | Environment configuration |
| CORS | Cross-origin browser access |
| body-parser | JSON request parsing |

### 3.3 AI Backend

| Technology | Purpose |
|---|---|
| Python | AI pipeline implementation |
| Flask | REST API for media analysis |
| Flask-CORS | React-to-Flask cross-origin access |
| PyTorch | Model execution |
| Torchvision | Vision-related utilities and transforms |
| Hugging Face Transformers | CLIP and BART loading/inference |
| OpenAI CLIP `clip-vit-base-patch32` | Image-text classification |
| Facebook BART `bart-large-cnn` | Text summarization |
| OpenCV | Video decoding and frame extraction |
| Pillow | Image loading and RGB conversion |
| tqdm | Frame-processing progress output |

---

## 4. Repository Structure

```text
scenesolver/
|-- README.md
|-- PROJECT_DOCUMENTATION.md
|-- train_model.ipynb
|-- Video_Data/
|   |-- CCTV 1.mp4
|   `-- CCTV 2.mp4
|-- backend/
|   |-- app.py
|   |-- pipeline.py
|   |-- generalized_captions_generalized.txt
|   |-- index.js
|   |-- package.json
|   |-- .env
|   |-- uploads/
|   |-- frames/
|   |-- Controller/
|   |   `-- AuthController.js
|   |-- Middlewares/
|   |   |-- Auth.js
|   |   `-- AuthValidation.js
|   |-- Models_db/
|   |   |-- db.js
|   |   `-- User.js
|   `-- Routes/
|       |-- AuthRouter.js
|       `-- ProductRouter.js
`-- frontend/
    |-- package.json
    |-- public/
    `-- src/
        |-- App.js
        |-- index.js
        |-- utils.js
        |-- components/
        `-- pages/
```

Generated directories such as `node_modules`, `__pycache__`, uploads, frame images, model weights, and environment variables are excluded or should be kept out of version control.

---

## 5. Frontend Behavior

### 5.1 Routes

| Route | Component | Purpose |
|---|---|---|
| `/` | Redirect | Redirects to `/login` |
| `/login` | `Login` | Existing-user authentication |
| `/signup` | `SignUp` | New-user registration |
| `/dashboard` | `Dashboard` | Landing page and feature overview |
| `/tool` | `ToolPage` | Image/video upload and AI analysis |

### 5.2 Authentication Flow

1. The signup page validates that username, email, and password are present.
2. The browser posts signup data to `POST /auth/signup`.
3. Express validates the request with Joi.
4. Express checks for an existing email and bcrypt-hashes the new password.
5. The user document is saved in MongoDB.
6. The login page posts email and password to `POST /auth/login`.
7. Express verifies the password and creates a JWT valid for 24 hours.
8. The browser stores the token and a logged-in username in `localStorage`.
9. The dashboard and tool navigation are available in the user interface.

The frontend stores a token, but route protection is currently presentation-only. `/dashboard` and `/tool` are not wrapped in a React authentication guard. API calls to protected Express routes must include the JWT in the `Authorization` header.

### 5.3 Media Analysis Flow

1. The user selects an image or video.
2. The browser creates a temporary object URL for preview.
3. The file is added to a `FormData` object under the field name `media`.
4. React sends `POST /analyze` to the Flask server.
5. Flask saves the file in `backend/uploads`.
6. Flask calls `analyze_media()`.
7. The response contains:

```json
{
  "crime": "fight",
  "evidence": ["punches", "falls", "brawl"],
  "final_summary": "Generated scene summary"
}
```

The exact crime and evidence values depend on the selected model and frame contents.

### 5.4 Frontend Configuration

- `REACT_APP_NODE_URL` configures the Express server URL.
- `REACT_APP_FLASK_URL` configures the Flask server URL.
- Defaults are `http://localhost:8080` and `http://127.0.0.1:5000`.

Create React environment variables in a `.env` file within `frontend/`, and restart the development server after changing them.

---

## 6. Express Authentication Service

The Node server entry point is `backend/index.js`.

### 6.1 Server Configuration

- Loads environment variables using `dotenv`.
- Defaults to port `8080`.
- Enables CORS for browser requests.
- Parses JSON request bodies.
- Mounts authentication routes at `/auth`.
- Mounts product/demo routes at `/products`.
- Provides `GET /ping` for a basic health check.

### 6.2 Environment Variables

| Variable | Purpose |
|---|---|
| `MONGO_CONN` | MongoDB connection URI |
| `JWT_SECRET` | Secret used to sign and verify JWTs |
| `PORT` | Optional Express listening port |

Do not commit real secrets or the `.env` file. Use unique secrets in deployed environments and rotate a secret if it is exposed.

### 6.3 User Model

The `Users` collection stores:

| Field | Validation |
|---|---|
| `username` | Required, minimum 3 and maximum 100 characters in signup validation |
| `email` | Required, valid email, unique in MongoDB |
| `password` | Required; stored as a bcrypt hash |

The password is not stored in plaintext.

### 6.4 API Routes

#### Health Check

```http
GET /ping
```

Response: `Pong!`

#### Signup

```http
POST /auth/signup
Content-Type: application/json

{
  "username": "investigator",
  "email": "investigator@example.com",
  "password": "securepassword"
}
```

#### Login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "investigator@example.com",
  "password": "securepassword"
}
```

Successful login returns `jwtToken`, `email`, and `username`.

#### Protected Demo Route

```http
GET /products
Authorization: <JWT>
```

The route verifies the JWT and returns a static list of sample products. It is not a SceneSolver media-analysis endpoint.

### 6.5 Authentication Middleware

The middleware reads the raw `Authorization` header, verifies the JWT with `JWT_SECRET`, and puts decoded claims in `req.user`. It does not use the standard `Bearer <token>` scheme unless the header includes the exact token format expected by the middleware.

---

## 7. Flask AI Service

The Flask service is implemented in `backend/app.py`, and the complete media pipeline is in `backend/pipeline.py`.

### 7.1 API Endpoint

```http
POST /analyze
Content-Type: multipart/form-data
```

The multipart field name must be `media`.

### 7.2 Server Responses

| Status | Meaning |
|---|---|
| `200` | Media was analyzed successfully |
| `400` | Missing file or empty filename |
| `500` | Analysis exception |

The Flask server enables CORS and runs on the default Flask development port `5000`.

### 7.3 Upload Handling

- Uploads are stored in `backend/uploads`.
- The original filename is used as the output filename.
- Existing files with the same name are overwritten.
- The upload directory is relative to the process working directory. Run Flask from `backend/` for the expected paths.

For production use, the service should generate collision-safe filenames, validate file types and size, scan uploads, and avoid executing in Flask debug mode.

---

## 8. AI Pipeline

### 8.1 Model Initialization

At module import time, `pipeline.py`:

1. Selects CUDA when available, otherwise CPU.
2. Loads CLIP base model `openai/clip-vit-base-patch32`.
3. Loads the CLIP processor.
4. Looks for `backend/clip_crime_classifier1.pt`.
5. Loads matching state values into CLIP if the file exists.
6. Loads `facebook/bart-large-cnn`.
7. Loads its tokenizer.
8. Reads generalized captions from `generalized_captions_generalized.txt`.

The custom CLIP weight file is ignored by Git. If it is absent, the pipeline prints a warning and uses the base CLIP model. The pipeline does not require a label-encoder file.

### 8.2 Crime Labels

The crime classifier compares one image against:

- robbery
- explosion
- shoplifting
- shooting
- fight
- normal action

For each image, it applies the text/image softmax scores and retains the highest-scoring crime label.

### 8.3 Evidence Labels

The evidence set contains several categories of objects and actions, including:

- Fire, smoke, blast, damage, debris, and evacuation
- Punches, kicks, grabs, grappling, tackling, and weapons
- Handguns, rifles, ammunition, shell casings, and shooting
- Cash, jewelry, loot, cash registers, and shoplifting
- Crowd panic, screams, blood, injuries, and emergency response
- Normal actions such as walking, talking, shopping, and waiting

The implementation calculates the top three evidence labels for an individual frame.

### 8.4 Generalized Captions

The file `generalized_captions_generalized.txt` contains candidate descriptions. CLIP compares an image against these descriptions in chunks of up to 50 entries. The caption with the highest image/text probability is selected for that frame.

Chunking prevents the entire candidate list from being sent to the model in one large batch.

### 8.5 Image Analysis

For an image:

1. CLIP selects the top crime label.
2. CLIP selects the top three evidence labels.
3. CLIP selects the best matching generalized caption.
4. BART summarizes the one selected caption.
5. The API returns `crime`, `evidence`, and `final_summary`.

### 8.6 Video Frame Extraction

The video function:

- Deletes existing `.jpg` files from `backend/frames`.
- Opens the video with OpenCV.
- Reads the source frame rate.
- Samples approximately once per second.
- Saves at most 30 frames.
- Names frames from `frame_000.jpg` to `frame_029.jpg`.

Because `frame_interval = original_fps // fps`, very low frame-rate or unusual metadata may affect sampling accuracy.

### 8.7 Video Analysis

For every extracted frame:

1. CLIP predicts the crime category.
2. CLIP predicts the top three evidence labels.
3. Evidence labels are counted across all frames.
4. CLIP selects a generalized caption.

The final crime is determined by majority vote. The final evidence list contains the ten most frequently occurring labels. All selected captions are deduplicated during text summarization, joined, truncated to 1024 tokens, and passed to BART.

### 8.8 BART Summarization

The summarizer settings are:

- Maximum summary length: 150 tokens
- Minimum summary length: 10 tokens
- Beam count: 2
- Early stopping: enabled

BART is loaded as `bart-large-cnn`, which is designed for news-style abstractive summarization. In this project it receives scene descriptions rather than source news text.

---

## 9. Training Notebook

`train_model.ipynb` documents the CLIP fine-tuning process.

### 9.1 Dataset Loading

The notebook expected a local dataset at:

```text
C:\crimescenesolver-main\dataset
```

It scans class directories whose names follow patterns such as `G437-Shooting` and derives a normalized class name from the final hyphen-separated segment.

For a subdirectory, it:

- Reads `captions.json`.
- Matches frame keys such as `frame_0000.png`.
- Loads the corresponding RGB image.
- Stores class, video, frame path, caption, and PIL image.

The saved notebook output indicates that 7,353 valid frames were loaded.

### 9.2 Training Configuration

The notebook uses:

- CLIP `openai/clip-vit-base-patch32`
- `scikit-learn` `LabelEncoder`
- An 80/20 train/validation split
- Random seed `42`
- PyTorch `AdamW`
- Learning rate `5e-6`
- Four recorded epochs

The output reports:

| Epoch | Training Loss | Training Accuracy | Validation Accuracy |
|---|---:|---:|---:|
| 1 | 52.0953 | 0.9623 | 1.0000 |
| 2 | 1.7657 | 0.9997 | 0.9993 |
| 3 | 1.2849 | 0.9995 | 0.9980 |
| 4 | 9.9433 | 0.9935 | 0.9980 |

These are notebook-run measurements, not independently verified benchmarks. A high validation score should be interpreted cautiously if the dataset has duplicate frames, related clips across splits, or limited class diversity.

### 9.3 Saved Artifacts

The notebook saves:

- `clip_crime_classifier1.pt`
- `label_encoder.pt`

The runtime pipeline looks for `clip_crime_classifier1.pt` but does not load `label_encoder.pt`. The repository `.gitignore` excludes `*.pt` and `*.pth`, so model weights must be distributed or restored separately.

---

## 10. Installation

### 10.1 Prerequisites

- Python 3.10 or a compatible supported Python environment
- Node.js and npm
- MongoDB running locally or a reachable MongoDB connection
- Internet access for the first download of Hugging Face CLIP and BART models
- A sufficiently large disk and memory allowance for model weights
- CUDA and compatible PyTorch packages for GPU acceleration; CPU is supported

The repository does not currently include a Python dependency manifest or a lock file. The required packages must be installed explicitly.

### 10.2 Clone and Install

```bash
git clone <repository-url>
cd scenesolver
```

Install the Express dependencies:

```bash
cd backend
npm install
```

Install the React dependencies:

```bash
cd ../frontend
npm install
```

Create a Python environment and install the documented pipeline dependencies:

```bash
cd ../backend
python -m venv .venv
```

Windows activation:

```powershell
.venv\Scripts\Activate.ps1
```

Install packages:

```bash
pip install flask flask-cors torch torchvision transformers pillow opencv-python tqdm
```

Install PyTorch using the official CPU or CUDA command appropriate to the target machine if the generic package is unsuitable.

### 10.3 Configure Express

Create `backend/.env` if it does not exist:

```dotenv
MONGO_CONN=mongodb://127.0.0.1:27017/scenesolver
JWT_SECRET=<generate-a-strong-random-secret>
PORT=8080
```

Do not reuse the example secret in a real deployment.

### 10.4 Configure React

Optional `frontend/.env`:

```dotenv
REACT_APP_NODE_URL=http://localhost:8080
REACT_APP_FLASK_URL=http://127.0.0.1:5000
```

---

## 11. Running the Project

Run all services from separate terminals.

### 11.1 MongoDB

Start MongoDB locally or ensure the value in `MONGO_CONN` is reachable.

### 11.2 Express Server

```bash
cd backend
node index.js
```

Expected port: `8080`.

Health check:

```bash
curl http://localhost:8080/ping
```

### 11.3 Flask AI Server

From `backend/`:

```bash
python app.py
```

Expected port: `5000`.

On startup, the pipeline downloads or loads CLIP and BART and prints warm-up status messages.

### 11.4 React Server

```bash
cd frontend
npm start
```

The React development server normally opens at `http://localhost:3000`.

---

## 12. Manual Test Workflow

1. Start MongoDB.
2. Start the Express server.
3. Start the Flask server and wait for model warm-up.
4. Start React.
5. Open the login page.
6. Create a user through the signup page.
7. Log in with the new account.
8. Open the dashboard.
9. Select `Analyze Media`.
10. Upload a JPG, PNG, MP4, or another browser-supported image/video.
11. Confirm preview rendering.
12. Select `Run Diagnostics`.
13. Verify the crime classification, evidence labels, and summary response.

For API testing:

```bash
curl -X POST http://127.0.0.1:5000/analyze -F "media=@C:\path\to\evidence.mp4"
```

---

## 13. Limitations and Known Issues

### 13.1 Model and AI Accuracy

- CLIP zero-shot or fine-tuned results may misclassify ambiguous scenes.
- Zero-shot labels are constrained to fixed category and evidence lists.
- BART summarizes generalized captions, not directly verified image pixels.
- Frame majority voting can be dominated by transient or visually similar frames.
- The evidence list is a set of raw label matches, not an evidence-quality confidence report.
- The system does not produce bounding boxes, timestamps, tracks, or per-frame structured reports.
- A high notebook validation score does not by itself prove generalization to new cameras or scenes.

### 13.2 Runtime and Performance

- Model warm-up occurs at Flask module import and can require substantial memory.
- BART is much heavier than CLIP and can be slow on CPU.
- Videos are limited to 30 extracted frames.
- Frame extraction assumes a valid OpenCV-readable source and a usable FPS metadata value.
- The pipeline performs a separate CLIP caption comparison for every frame against a large label/caption set.
- There is no queue, worker pool, or asynchronous job status API.
- Concurrent Flask requests may reuse and overwrite the shared `frames/` directory.
- The pipeline has no GPU memory management or request cancellation.

### 13.3 File Handling

- Upload filenames are not sanitized or made unique.
- There is no enforced file-size limit.
- Uploaded media is retained in `backend/uploads`.
- Extracted frames are retained and regenerated in `backend/frames`.
- Unsupported formats produce a server-side `ValueError`.
- The UI lists JPG, PNG, and MP4 but pipeline fallback MIME detection can support additional formats.

### 13.4 Authentication

- The React route protection relies only on local storage state.
- Protected Express routes require a raw JWT rather than a formal bearer-token implementation.
- Password policy is moderate and no account lockout, rate limiting, MFA, or password-reset workflow exists.
- JWT claims do not include an explicit role or permission model.
- CORS is unrestricted.

### 13.5 Deployment

- Flask uses debug mode by default.
- There is no production WSGI server configuration.
- Express and Flask do not have Docker or compose configuration.
- There is no CI/CD workflow in the repository.
- There is no Python requirements file.
- There is no backend test suite or frontend test suite beyond Create React App defaults.

---

## 14. Security and Privacy Guidance

SceneSolver analyzes potentially sensitive footage. It should not be presented as a definitive investigative system.

Recommended controls include:

- Obtain consent and follow applicable surveillance and privacy laws.
- Restrict access to the tool and uploaded evidence.
- Encrypt evidence in transit and at rest.
- Add file-size, MIME, extension, and content validation.
- Generate random server-side filenames and isolate user uploads.
- Delete uploads and generated frames according to a retention policy.
- Add audit logs for login and analysis activity.
- Replace unrestricted CORS with explicit frontend origins.
- Use standard `Bearer` authorization and HTTP-only secure cookies where appropriate.
- Add rate limiting and login-abuse controls.
- Keep secrets outside source control and Git history.
- Add role-based access for analysis and evidence-management features.
- Human-review all AI classifications, especially decisions that may affect people.
- Explain model limitations and avoid automated accusations or action solely from model output.

---

## 15. Recommended Improvements

### 15.1 Reliability

- Add `requirements.txt` or `pyproject.toml`.
- Add `backend/.env.example` and `frontend/.env.example`.
- Pin Python and npm dependency versions.
- Add model artifact verification and a documented download process.
- Replace shared frame storage with a per-request temporary directory.
- Use random upload filenames.
- Add health endpoints for Express and Flask.

### 15.2 Security

- Implement protected React routes.
- Move JWT storage to secure HTTP-only cookies or a clearly documented bearer-token flow.
- Add per-user authorization.
- Add input limits and file validation.
- Add rate limiting and security headers.
- Restrict CORS origins.

### 15.3 AI and Analysis

- Return confidence scores for crime and evidence labels.
- Return frame-level predictions and timestamps.
- Preserve each frame's extracted evidence rather than only aggregated values.
- Add object detection and person/weapon tracking.
- Add pose estimation and trajectory reconstruction if these are actual requirements.
- Improve caption quality and domain-specific summarization.
- Add model version metadata and result provenance.
- Measure accuracy with a separate test set and leakage checks.
- Provide calibrated uncertainty and human-review workflows.

### 15.4 Product Architecture

- Introduce a background-job queue for video analysis.
- Add progress and job-result endpoints.
- Add persistent case and evidence records.
- Store only approved metadata rather than duplicating sensitive media.
- Containerize the frontend, Express, Flask, and MongoDB services.
- Add automated tests and CI.
- Add structured JSON logging and metrics.

---

## 16. Data and API Reference

### 16.1 Flask Request

```text
POST /analyze
multipart field: media=<file>
```

### 16.2 Flask Success Response

```json
{
  "crime": "robbery",
  "evidence": ["gunman", "demand", "cash"],
  "final_summary": "A concise generated summary."
}
```

### 16.3 Flask Error Response

```json
{
  "error": "No media uploaded"
}
```

### 16.4 Express Signup Success

```json
{
  "message": "Signup successful",
  "success": true
}
```

### 16.5 Express Login Success

```json
{
  "message": "Login successful",
  "success": true,
  "jwtToken": "<token>",
  "email": "investigator@example.com",
  "username": "investigator"
}
```

---

## 17. Contribution and Maintenance Notes

- Use descriptive branch names and focused commits.
- Keep the React, Express, and Flask responsibilities separate.
- Add tests with any behavior change.
- Do not commit secrets, generated uploads, frame directories, model weights, or dependencies.
- Reproduce the `.env` requirements through `.env.example` files.
- Document model and dependency versions when changing AI components.
- When changing the API response, update `ToolPage.jsx` and this document together.
- Validate the full signup, login, upload, and analysis workflow before deployment.

---

## 18. Ethical and Intended-Use Statement

SceneSolver is suitable as an educational, research, and prototyping system for computer-vision understanding. It should not be used to make legal conclusions or automatically accuse or detain a person. All model output should be reviewed by qualified investigators and validated against reliable evidence and applicable policy.

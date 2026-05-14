# 🕵️ SceneSolver - Crime Video Analysis AI

> AI-Powered Crime Scene Understanding & Video Intelligence System

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/Flask-000000?style=for-the-badge&logo=flask&logoColor=white" />
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" />
  <img src="https://img.shields.io/badge/OpenAI_CLIP-412991?style=for-the-badge" />
  <img src="https://img.shields.io/badge/BART-FF6F00?style=for-the-badge" />
  <img src="https://img.shields.io/badge/AI-Powered-red?style=for-the-badge" />
</p>

---

# 📌 Overview

SceneSolver is an AI-powered crime video analysis platform designed to intelligently analyze CCTV or surveillance footage using state-of-the-art computer vision and NLP models.

The system can:

- 🎞️ Extract important video frames
- 🧠 Detect crime categories using CLIP
- 📋 Identify visual evidence from scenes
- ✍️ Generate automated scene summaries using BART
- 🌐 Provide a full-stack interactive interface using Flask and React

---

# ✨ Features

## 🎥 Video Processing
- Upload CCTV or surveillance videos
- Automatic frame extraction
- Representative scene selection

## 🧠 Crime Classification
- Zero-shot classification using CLIP
- Detects:
  - Robbery
  - Fighting
  - Explosion
  - Violence
  - Theft
  - Suspicious activity

## 📋 Evidence Detection
- Fine-grained evidence labeling
- Frame-wise analysis
- Context-aware visual understanding

## ✍️ AI Story Generation
- Generates natural language summaries
- Uses BART for scene narration
- Converts visual understanding into readable reports

## 🌐 Full Stack Integration
- Flask backend API
- React frontend interface
- Smooth user interaction workflow

---

# 🏗️ Tech Stack

| Category | Technologies |
|----------|--------------|
| Frontend | React.js |
| Backend | Flask |
| AI Models | CLIP, BART |
| Language | Python |
| Video Processing | OpenCV |
| Machine Learning | PyTorch |
| API Communication | REST APIs |

---

# 🧩 AI Pipeline

```text
             ┌─────────────────────┐
             │  Upload Crime Video │
             └──────────┬──────────┘
                        │
                        ▼
             ┌─────────────────────┐
             │  Frame Extraction   │
             └──────────┬──────────┘
                        │
                        ▼
             ┌─────────────────────┐
             │ CLIP Classification │
             └──────────┬──────────┘
                        │
                        ▼
             ┌─────────────────────┐
             │ Evidence Detection  │
             └──────────┬──────────┘
                        │
                        ▼
             ┌─────────────────────┐
             │ BART Story Summary  │
             └──────────┬──────────┘
                        │
                        ▼
             ┌─────────────────────┐
             │ Final AI Analysis   │
             └─────────────────────┘
```

---

# 📦 Folder Structure

```text
scenesolver/
├── backend/                  
│   └── app.py                
│
├── frontend/                 
│   └── src/pages/ToolPage.jsx
│
├── best_model.pth
├── generalized_captions_general.txt
├── train_model.ipynb
├── frames/
├── README.md
└── .gitignore
```

---

# ⚙️ Installation

## 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/scenesolver.git
cd scenesolver
```

---

## 2️⃣ Install Backend Dependencies

```bash
cd backend

pip install -r requirements.txt
```

---

## 3️⃣ Install Frontend Dependencies

```bash
cd ../frontend

npm install
```

---

# ▶️ Running the Project

## 🔹 Start Flask Backend

```bash
python app.py
```

---

## 🔹 Start React Frontend

```bash
npm start
```

---

# 🧠 AI Models Used

## 🔹 CLIP (Contrastive Language–Image Pretraining)
Used for:
- Zero-shot crime classification
- Visual understanding
- Scene interpretation

## 🔹 BART
Used for:
- Story generation
- Scene summarization
- Automated narration

---

# 📸 Screenshots

## 🏠 Upload Interface

```md
(Add Screenshot Here)
```

---

## 🎥 Video Analysis

```md
(Add Screenshot Here)
```

---

## 📋 Evidence Detection

```md
(Add Screenshot Here)
```

---

## ✍️ AI Story Summary

```md
(Add Screenshot Here)
```

---

# 🚀 Future Improvements

- 🔴 Real-time CCTV monitoring
- 🤖 Multi-modal AI reasoning
- 🧠 Transformer-based event detection
- ☁️ Cloud deployment support
- 📱 Mobile responsive UI
- 🎯 Person/object tracking
- 🚨 Automatic alert generation

---

# 🔒 Security & Ethics

This project is developed strictly for:
- Educational purposes
- Research
- AI experimentation
- Surveillance understanding

⚠️ Not intended for harmful surveillance or privacy violations.

---

# 🧪 Performance Highlights

✅ Zero-shot classification capability

✅ Automated scene summarization

✅ Multi-stage AI pipeline

✅ Real-time frame processing support

✅ End-to-end full-stack integration

---

# 🤝 Contributing

Contributions are welcome!

```bash
# Fork Repository

# Create New Branch
git checkout -b feature-name

# Commit Changes
git commit -m "Added new feature"

# Push Changes
git push origin feature-name
```

Then create a Pull Request 🚀

---

# 👨‍💻 Author

## Krishna

AI & Full Stack Developer passionate about:
- Computer Vision
- NLP
- System Design
- Real-Time AI Applications

---

# ⭐ Support

If you like this project:

⭐ Star the repository  
🍴 Fork the project  
📢 Share with developers  

---

<p align="center">
  <b>🧠 Built with AI, Computer Vision & Modern Web Technologies 🚀</b>
</p>

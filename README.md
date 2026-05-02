# 📸 AI Photobooth

> **A modern, AI-powered photobooth application that brings intelligence to your captured moments.**

Photobooth is a web-based photography application designed to capture images and leverage the Gemini API to analyze, process, or enhance photos in real-time. Whether you are adding filters, generating descriptive metadata, or using AI to suggest creative edits, this project provides a clean, responsive interface for a seamless user experience.

## ✨ Features

* **🚀 Real-Time Capture:** Access your webcam directly in the browser to capture high-quality snapshots.
* **🧠 AI-Enhanced Processing:** Integrates with the Google Gemini API to analyze images, generate creative captions, or apply intelligent edits.
* **⚡ Modern Tech Stack:** Built with Vite and TypeScript for a blazing-fast development and production experience.
* **🎨 Clean UI:** Minimalist design allowing users to focus on the photography experience.

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3, JavaScript/TypeScript
* **Build Tool:** Vite
* **AI Integration:** Google Gemini API (via AI Studio)
* **Runtime:** Node.js

## 🚀 Getting Started

Follow these steps to set up and run the Photobooth on your local machine.

### Prerequisites
* [Node.js](https://nodejs.org/) (v16 or higher)
* A [Google Gemini API Key](https://aistudio.google.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/Blessy7-eng/Photobooth.git](https://github.com/Blessy7-eng/Photobooth.git)
   cd Photobooth

2. **Install dependencies:**

   ```Bash
   npm install
   ```
   
3. **Configure Environment:**

   Create a file named .env.local in the root directory.

   Add your Gemini API key:
   
   ```Code snippet
   GEMINI_API_KEY=your_actual_api_key_here
   ```
4. **Launch the development server:**
   
   ```Bash
   npm run dev
   ```
   The application will launch in your browser at http://localhost:5173.

**📁 Project Structure**
```Plaintext
Photobooth/
├── src/                  # Main logic and source code
├── public/               # Static assets
├── index.html            # Entry HTML file
├── vite.config.ts        # Vite configuration
├── .env.example          # Template for environment variables
└── package.json          # Project dependencies
```
**🔒 Security Note**
API Keys: Never commit your .env.local file to version control. Ensure it is listed in your .gitignore file to prevent exposing your Gemini API credentials.

Permissions: This app requires browser permission to access the camera. Ensure the user is prompted and grants access upon loading the application.

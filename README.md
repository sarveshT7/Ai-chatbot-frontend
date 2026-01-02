# 🤖 AI Asset Chatbot

A modern, production-ready AI chatbot for managing and querying asset information with an intuitive conversational interface.

![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.x-38B2AC?logo=tailwind-css&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18.x-339933?logo=node.js&logoColor=white)
![Google Gemini](https://img.shields.io/badge/Google-Gemini-4285F4?logo=google&logoColor=white)

## ✨ Features

- 💬 **Natural Language Processing** - Ask questions in plain English
- 📋 **Asset Management** - List, search, and update asset information
- 🎨 **Modern UI** - Beautiful, responsive design with Tailwind CSS
- ⚡ **Real-time Updates** - Instant responses with loading states
- 🔄 **Status Tracking** - Visual status badges for asset monitoring
- 📱 **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern UI library with hooks
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful icon library

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **Google Gemini AI** - Advanced language model for natural conversations

## 🚀 Getting Started

### Prerequisites
- Node.js 18.x or higher
- npm or yarn
- Google Gemini API key

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd ai-asset-chatbot
```

2. **Install dependencies**

Frontend:
```bash
cd client
npm install
```

Backend:
```bash
cd server
npm install
```

3. **Configure environment variables**

Create `.env` file in the server directory:
```env
PORT=8000
GEMINI_API_KEY=your_gemini_api_key_here
```

4. **Start the application**

Backend:
```bash
cd server
npm start
```

Frontend:
```bash
cd client
npm run dev
```

5. **Open your browser**
```
http://localhost:5173
```

## 📁 Project Structure

```
ai-asset-chatbot/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── ChatBot.jsx
│   │   │   ├── AssetListCard.jsx
│   │   │   ├── AssetDetailCard.jsx
│   │   │   └── MaintenanceUpdateCard.jsx
│   │   └── App.jsx
│   └── package.json

```

## 💡 Usage Examples

**List all assets:**
```
Show all assets
```

**Find specific asset:**
```
Find asset ID 1023
Tell me about the Dell laptop
```

**Update maintenance status:**
```
Fix the Dell laptop
Put HP Printer under maintenance
```

## 🎨 UI Components

### Asset List Card
Displays all assets in a clean, organized card layout with status badges.

### Asset Detail Card
Shows comprehensive information about a specific asset including:
- Asset name and ID
- Current status
- Owner information
- Location (if available)

### Maintenance Update Card
Confirmation card shown when an asset's status is updated.

## 🔧 API Response Format

```json
{
  "type": "list | detail | update | text",
  "message": "Response message",
  "data": {
    // Asset data or array of assets
  }
}
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🙏 Acknowledgments

- Google Gemini AI for natural language processing
- Tailwind CSS for the beautiful UI components
- Lucide React for the icon library

---

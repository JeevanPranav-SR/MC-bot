# Ad HC BOT - India Healthcare Assistant

A professional AI-powered chatbot that provides comprehensive information about Indian healthcare schemes, benefits, eligibility criteria, discounts, and policies.

## 🏥 Features

- **Comprehensive Healthcare Information**: Get detailed answers about Ayushman Bharat, CGHS, state schemes, insurance coverage, and more
- **Eligibility & Application Guidance**: Understand who can apply and how to apply for various healthcare schemes
- **Discount & Benefit Details**: Learn about discounts, coverage, and benefits available
- **Chat History**: All conversations are saved locally in your browser
- **Modern UI**: Beautiful, responsive design that works on all devices
- **Quick Actions**: Pre-built questions for common healthcare queries

## 🚀 Quick Start

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Groq API Key

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:
   ```env
   GROQ_API_KEY=your_groq_api_key_here
   PORT=3000
   ```

4. Run the bot:
   ```bash
   # Web version
   npm run web

   # CLI version
   npm start
   ```

5. Open your browser to `http://localhost:3000`

## 📁 Project Structure

```
HC Bot/
├── public/
│   └── index.html          # Web interface
├── ad-hc-bot.js            # CLI version
├── server.js               # Express web server
├── hc-ai.js               # AI integration module
├── package.json           # Dependencies
└── .env                   # Environment variables (create this)
```

## 🌐 Deployment Options

See [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed deployment instructions.

### Quick Deploy Options:

1. **Render** (Recommended for beginners)
   - Free tier available
   - Automatic deployments from GitHub
   - Easy environment variable setup

2. **Vercel**
   - Great for static + serverless
   - Free tier with generous limits
   - Zero-config deployment

3. **Railway**
   - Simple deployment
   - Free tier available
   - Great for Node.js apps

4. **Heroku**
   - Classic platform
   - Free tier (with limitations)
   - Easy to use

## 📱 Usage

### Web Interface
- Ask questions in natural language
- Use quick action buttons for common queries
- View your chat history (saved automatically)
- Clear history anytime with the button in header
- **Mobile Access:** Open URL on any device - works on phones/tablets!

### Mobile Access
- **Direct URL:** Open link in mobile browser
- **QR Code:** Scan QR code to open instantly
- **Add to Home:** Install as app-like icon
- See [MOBILE_ACCESS.md](./MOBILE_ACCESS.md) for complete guide

### CLI Version
- Run `npm start` in terminal
- Type your questions
- Type `exit` to quit

## 🔧 Configuration

### Environment Variables

- `GROQ_API_KEY`: Your Groq API key (required)
- `PORT`: Server port (default: 3000)

## 📝 Example Questions

- "What is Ayushman Bharat Yojana?"
- "Who is eligible for CGHS benefits?"
- "What health benefits do senior citizens get?"
- "How to apply for government health insurance?"
- "What discounts are available for BPL families?"

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

## 📄 License

ISC

## 🙏 Acknowledgments

- Built with Groq AI
- Uses Express.js for the web server
- Modern UI with vanilla JavaScript

---

**Made with ❤️ for Indian Healthcare Awareness**



# Encrypted Chatbot

A React-based chatbot with end-to-end encryption for secure communication.

## Features

- **End-to-end encryption** using AES-GCM
- **Secret key authentication** (same key required for both users)
- **No chat history saved** (messages only exist in memory)
- **GitHub Pages deployment** ready

## Setup

1. Install dependencies:
```bash
npm install
```

2. Update `package.json` homepage URL with your GitHub username:
```json
"homepage": "https://yourusername.github.io/chatbot"
```

3. Start development server:
```bash
npm start
```

## Deployment

1. Create GitHub repository
2. Push code to `main` branch
3. Enable GitHub Pages in repository settings
4. GitHub Actions will automatically deploy on push

## Usage

1. Both users enter the same secret key
2. Share your generated ID with the other user
3. Enter their ID in the "Peer ID" field
4. Start chatting securely

All messages are encrypted with AES-GCM and no history is stored.
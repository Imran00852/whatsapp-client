# 📱 WhatsApp Web Clone – Full Stack Developer Evaluation Task

This is a fully functional **WhatsApp Web-like interface** built as part of the **Full Stack Developer Evaluation Task**. The app mimics WhatsApp's UI and supports message rendering, status updates, and simulated message sending using MongoDB and a webhook payload processor.

### 🌐 Live Demo

🔗 [Click here to view the deployed application](https://whatsapp-client-jade.vercel.app)

---

## 📂 Repositories

- **Client (Frontend – React + MUI):**  
  🔗 [https://github.com/Imran00852/whatsapp-client](https://github.com/Imran00852/whatsapp-client)

- **Server (Backend – Node.js + Express + MongoDB):**  
  🔗 [https://github.com/Imran00852/whatsapp-server](https://github.com/Imran00852/whatsapp-server)

---

## ✅ Features

### 🔄 Webhook Payload Processor

- Reads `.json` files from the `/payloads` directory.
- Parses incoming messages and status updates.
- Inserts messages into MongoDB (`processed_messages` collection).
- Updates message status: `sent`, `delivered`, or `read`.

### 💬 WhatsApp Web UI

- Real-time chat UI with WhatsApp-like styling using Material UI.
- Sidebar displays recent chats grouped by `wa_id`.
- Message bubbles show timestamps and ✅ status ticks (like WhatsApp).
- Smart “last seen” logic based on last incoming user message.
- Message scroll view with auto-scroll to bottom on new messages.

### 📝 Send Message (Simulation)

- Input box for typing a message.
- On send, message appears instantly in chat UI.
- Saved to MongoDB with current timestamp and `sent` status.

---

## 💡 Tech Stack

| Layer      | Technology                       |
| ---------- | -------------------------------- |
| Frontend   | React.js, Material UI, Moment.js |
| Backend    | Node.js, Express.js              |
| Database   | MongoDB                          |
| Deployment | Vercel (Client), Render (API)    |

---

## ⚙️ Setup Instructions

### 🔧 Backend

```bash
git clone https://github.com/Imran00852/whatsapp-server
cd whatsapp-server
npm install

# Create a .env file with the following
MONGO_URI=your_mongo_connection_string

# Start the server
node index.js
```

### 💻 Frontend

```bash
git clone https://github.com/Imran00852/whatsapp-client
cd whatsapp-client
npm install
npm run dev  # or npm start
```

---

## 🙋‍♂️ Author

**Imran Bhat**  
🔗 [LinkedIn](https://www.linkedin.com/in/imran00852)  
📧 [Email](mailto:bhatimran9797@gmail.com)

---

## 🏁 Status

✅ **Assignment Completed**

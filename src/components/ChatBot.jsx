import { useState } from "react";

function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { text: "Hi! I’m your LMS Assistant. How can I help you today?", sender: "bot" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const userMsg = { text: input, sender: "user" };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);

    setTimeout(() => {
      const botReply = getBotResponse(input);
      setMessages([...newMessages, { text: botReply, sender: "bot" }]);
    }, 500);

    setInput("");
  };

  const getBotResponse = (input) => {
    const text = input.toLowerCase();
    if (text.includes("subject")) return "Subjects available: Mern Stack, React, C++, C, Python, Mechanics.";
    if (text.includes("instructor")) return "Your instructor is mr. Prabin Kumar, mr. Soumya Ranjan, mr.Smruti Ranjan and mr.Nikhil kumar.";
    if (text.includes("deadline")) return "Assignment deadline is Aug 10.";
    if (text.includes("purchase")) return "Go to the course page and click 'Purchase'.";
    if (text.includes("video")) return "Purchase the course to access videos.";
    if (text.includes("hi") || text.includes("hello")) return "Hello! How can I help you?";
    return "Sorry, I didn’t understand. Try asking about subjects, deadlines, or instructors.";
  };

  return (
    <>
      <style>{`
        .floating-button {
          position: fixed;
          bottom: 20px;
          right: 20px;
          background-color: #2a9d8f;
          color: white;
          border: none;
          border-radius: 50%;
          width: 56px;
          height: 56px;
          font-size: 24px;
          box-shadow: 0 4px 10px rgba(0,0,0,0.3);
          cursor: pointer;
          z-index: 1000;
        }

        .chatbot-popup {
          position: fixed;
          bottom: 90px;
          right: 20px;
          width: 300px;
          max-height: 400px;
          background: white;
          border-radius: 12px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.2);
          display: flex;
          flex-direction: column;
          font-family: sans-serif;
          z-index: 1000;
        }

        .chat-header {
          background-color: #2a9d8f;
          color: white;
          padding: 10px;
          border-top-left-radius: 12px;
          border-top-right-radius: 12px;
          font-weight: bold;
        }

        .chat-messages {
          padding: 10px;
          flex: 1;
          overflow-y: auto;
        }

        .message {
          margin: 6px 0;
          padding: 8px 12px;
          border-radius: 10px;
          max-width: 80%;
        }

        .bot {
          background-color: #f0f0f0;
          align-self: flex-start;
        }

        .user {
          background-color: #2a9d8f;
          color: white;
          align-self: flex-end;
        }

        .chat-input {
          display: flex;
          border-top: 1px solid #ccc;
        }

        .chat-input input {
          flex: 1;
          padding: 10px;
          border: none;
          border-bottom-left-radius: 12px;
        }

        .chat-input button {
          padding: 10px 14px;
          background-color: #2a9d8f;
          color: white;
          border: none;
          border-bottom-right-radius: 12px;
          cursor: pointer;
        }
      `}</style>

      {isOpen && (
        <div className="chatbot-popup">
          <div className="chat-header">LMS ChatBot</div>
          <div className="chat-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.sender}`}>
                {msg.text}
              </div>
            ))}
          </div>
          <div className="chat-input">
            <input
              type="text"
              placeholder="Ask something..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
            />
            <button onClick={handleSend}>Send</button>
          </div>
        </div>
      )}

      <button
        className="floating-button"
        onClick={() => setIsOpen(!isOpen)}
        title="Chat with LMS Bot"
      >
        💬
      </button>
    </>
  );
}

export default ChatBot;

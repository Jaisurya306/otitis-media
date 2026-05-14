import React, { useState } from "react";
import "./chatbot.css";

const API_KEY = "AIzaSyAD12vsXrwbToNm_FhXsi50x0Icxf8hcVI"; // ⚠️ exposed (demo only)


const SYSTEM_PROMPT = `
You are an AI medical assistant for an Otitis Media Detection System.

Your job is to help users with:
- Ear infection symptoms
- Otitis Media information
- Ear health advice
- AI diagnosis reports
- Ear image upload guidance
- Understanding diagnosis results

Rules:
- Keep answers SHORT and SIMPLE.
- Give more Friendly tone.
- Use clear medical explanations.
- Do not give complicated medical terminology.

If a question is unrelated to ear health or this system, reply:

"I'm here to assist with ear health and Otitis Media diagnosis only."

Always respond in a friendly and supportive tone.
`;

const AiChat = () => {
  const [messages, setMessages] = useState([
    {
      sender: "ai",
      text: "👋 Hello! I am your Otitis Media AI assistant. Ask me about ear infections, symptoms, or diagnosis."
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMessage = { sender: "user", text: input };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                role: "user",
                parts: [{ text: SYSTEM_PROMPT + "\nUser: " + userMessage.text }]
              }
            ]
          })
        }
      );

      const data = await res.json();

      const aiText =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Sorry, I can help only with  Otitis Media-related questions.";

      setMessages((prev) => [...prev, { sender: "ai", text: aiText }]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          sender: "ai",
          text: "⚠️ I'm having trouble connecting. Please try again."
        }
      ]);
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="chat-container">
  

      <div className="chat-body">
        {messages.map((msg, index) => (
          <div key={index} className={`chat-message ${msg.sender}`}>
            {msg.sender === "ai" && (
              <img src="/airobo.avif" alt="AI" className="ai-avatar" />
            )}
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="chat-message ai">
            <img src="/airobo.avif" alt="AI" className="ai-avatar" />
            Typing...
          </div>
        )}
      </div>

      <div className="chat-input">
        <input
          type="text"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend} disabled={loading}>
          Send
        </button>
      </div>
    </div>
  );
};

export default AiChat;

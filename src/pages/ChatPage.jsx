import { useState, useRef, useEffect } from "react";
import "../css/ChatPage.css";

export default function ChatPage() {
  const [messages, setMessages] = useState([
    { id: 1, text: "Olá, seja bem-vindo! Como posso ajudar você hoje?", sender: "other", time: "09:12" },
    { id: 2, text: "Oi! Quero saber sobre meu pedido.", sender: "user", time: "09:13" },
  ]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef(null);

  // Scroll automático para a última mensagem
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const trimmed = newMessage.trim();
    if (trimmed === "") return;

    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    const newMsg = {
      id: messages.length + 1,
      text: trimmed,
      sender: "user",
      time: `${hh}:${mm}`,
    };

    setMessages([...messages, newMsg]);
    setNewMessage("");
  };

  return (
    <div className="chat-container" role="main" aria-label="Conversa com o atendente">
      {/* Header */}
      <header className="chat-header">
        <div className="chat-header-info">
          <img src="https://i.pravatar.cc/40" alt="avatar" className="chat-avatar" />
          <div className="chat-title-wrap">
            <span className="chat-title">Atendente</span>
            <span className="chat-subtitle">Online agora</span>
          </div>
        </div>
      </header>

      {/* Mensagens */}
      <div className="chat-messages" role="log" aria-live="polite" aria-relevant="additions">
        {messages.map((msg) => (
          <div key={msg.id} className={`chat-row ${msg.sender === "user" ? "right" : "left"}`}>
            <div className={`chat-bubble ${msg.sender === "user" ? "user" : "other"}`}>
              <span className="bubble-text">{msg.text}</span>
              <span className="bubble-meta">{msg.time}</span>
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Input (dentro do mesmo container do chat) */}
      <div className="chat-input-area">
        <input
          type="text"
          placeholder="Digite sua mensagem..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend} disabled={newMessage.trim() === ""} aria-disabled={newMessage.trim() === ""} aria-label="Enviar mensagem">➤</button>
      </div>
    </div>
  );
}

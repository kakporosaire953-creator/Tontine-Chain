import { useState, FormEvent } from 'react';
import DashboardLayout from '../components/DashboardLayout';
import { chatWithAi } from '../services/api';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const AssistantYaoPage: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Bonjour ! Je suis YAO, votre assistant IA. Comment puis-je vous aider aujourd\'hui ?',
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage: Message = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setLoading(true);

    try {
      const response = await chatWithAi({ message: input });
      const aiMessage: Message = {
        role: 'assistant',
        content: response.data.data?.response || 'Désolé, je n\'ai pas pu traiter votre demande.',
      };
      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', content: 'Erreur de connexion avec l\'assistant.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="page-header">
        <h1 className="page-title">Assistant YAO</h1>
        <p className="page-subtitle">Votre conseiller financier IA</p>
      </div>

      <div className="chat-container">
        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={idx} className={`chat-message chat-message-${msg.role === 'user' ? 'user' : 'bot'}`}>
              <div className="chat-message-avatar">
                <i className={`fas fa-${msg.role === 'user' ? 'user' : 'robot'}`}></i>
              </div>
              <div className="chat-message-bubble">{msg.content}</div>
            </div>
          ))}
          {loading && (
            <div className="chat-message chat-message-bot">
              <div className="chat-message-avatar">
                <i className="fas fa-robot"></i>
              </div>
              <div className="chat-message-bubble">...</div>
            </div>
          )}
        </div>

        <form className="chat-input-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="chat-input"
            placeholder="Posez votre question..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
          />
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <i className="fas fa-paper-plane"></i>
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default AssistantYaoPage;

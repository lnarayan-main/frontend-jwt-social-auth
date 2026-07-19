import React, { useRef, useEffect } from 'react';
import { FaComments, FaExpand, FaCompress, FaTimes } from 'react-icons/fa';
import { useChatbot } from '../../context/ChatbotContext';
import ChatMessage from './ChatMessage';
import ChatInput from './ChatInput';
import './Chatbot.css';

const Chatbot = () => {
  const {
    isOpen,
    isExpanded,
    messages,
    isLoading,
    sessionId,
    hasError,
    toggleChat,
    toggleExpand,
    sendMessage,
    clearMessages
  } = useChatbot();

  const messagesEndRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Handle escape key to close
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape' && isOpen) {
        toggleChat();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, toggleChat]);

  return (
    <>
      {/* Floating Icon (Minimized) */}
      {!isOpen && (
        <button
          className="chatbot-toggle-btn"
          onClick={toggleChat}
          aria-label="Open chat"
        >
          <FaComments size={24} />
          <span className="chatbot-badge">
            {messages.filter(m => m.role === 'bot').length || 0}
          </span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`chatbot-window ${isExpanded ? 'expanded' : ''}`}>
          {/* Header */}
          <div className="chatbot-header">
            <div className="chatbot-header-left">
              <span className="chatbot-icon">🤖</span>
              <div>
                <h5 className="chatbot-title">MyBot</h5>
                <small className="chatbot-status">
                  <span className="status-dot"></span>
                  Online
                </small>
              </div>
            </div>
            <div className="chatbot-header-right">
              <button
                className="chatbot-header-btn"
                onClick={toggleExpand}
                aria-label={isExpanded ? 'Compress' : 'Expand'}
                title={isExpanded ? 'Compress' : 'Expand'}
              >
                {isExpanded ? <FaCompress /> : <FaExpand />}
              </button>
              <button
                className="chatbot-header-btn close-btn"
                onClick={toggleChat}
                aria-label="Close chat"
              >
                <FaTimes />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="chatbot-messages">
            {messages.length === 0 ? (
              <div className="chatbot-empty">
                <div className="chatbot-empty-icon">🤖</div>
                <h6>Welcome to MyBot!</h6>
                <p className="text-muted">
                  Ask me anything about Rentifai policies, rentals, or ownership.
                </p>
                <div className="chatbot-suggestions">
                  <button
                    className="suggestion-btn"
                    onClick={() => sendMessage("What is the bond?")}
                  >
                    What is the bond?
                  </button>
                  <button
                    className="suggestion-btn"
                    onClick={() => sendMessage("How do I list a car?")}
                  >
                    How do I list a car?
                  </button>
                  <button
                    className="suggestion-btn"
                    onClick={() => sendMessage("What is the cancellation policy?")}
                  >
                    Cancellation policy?
                  </button>
                </div>
              </div>
            ) : (
              <>
                {messages.map((msg) => (
                  <ChatMessage key={msg.id} message={msg} />
                ))}
                {isLoading && (
                  <div className="chat-loading">
                    <div className="typing-indicator">
                      <span></span>
                      <span></span>
                      <span></span>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input */}
          <div className="chatbot-input-area">
            <ChatInput
              onSend={sendMessage}
              isLoading={isLoading}
              disabled={!sessionId || hasError}
            />
            {messages.length > 0 && (
              <button
                className="chat-clear-btn"
                onClick={clearMessages}
                title="Clear chat"
              >
                <FaTimes size={12} />
              </button>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Chatbot;
import React from 'react';
import { FaRobot, FaUser, FaCheck, FaClock } from 'react-icons/fa';

const ChatMessage = ({ message }) => {
  const isUser = message.role === 'user';
  const isBot = message.role === 'bot';

  return (
    <div className={`chat-message ${isUser ? 'user-message' : 'bot-message'}`}>
      <div className="message-avatar">
        {isUser ? <FaUser /> : <FaRobot />}
      </div>
      <div className="message-content">
        <div className="message-bubble">
          {message.content}
          {message.sources && message.sources.length > 0 && (
            <div className="message-sources">
              <small className="text-muted">
                Sources: {message.sources.join(', ')}
              </small>
            </div>
          )}
          {message.isCached && (
            <div className="message-meta">
              <FaCheck size={10} className="text-success" />
              <small className="text-muted ms-1">Cached</small>
            </div>
          )}
        </div>
        <div className="message-time">
          <small className="text-muted">
            {new Date(message.timestamp).toLocaleTimeString()}
          </small>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
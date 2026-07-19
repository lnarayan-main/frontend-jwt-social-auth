import React, { createContext, useContext, useState, useEffect } from 'react';
import { chatApi } from '../api/chatApi';

const ChatbotContext = createContext();

export const useChatbot = () => useContext(ChatbotContext);

export const ChatbotProvider = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [sessionId, setSessionId] = useState(null);
  const [hasError, setHasError] = useState(false);

  // Initialize session on mount
  useEffect(() => {
    const initSession = async () => {
      try {
        const session = await chatApi.createSession();
        setSessionId(session.session_id);
        // Store token for future requests
        localStorage.setItem('chat_token', session.token);
        console.log('✅ Chat session created:', session.session_id);
      } catch (error) {
        console.error('Failed to create chat session:', error);
        setHasError(true);
      }
    };

    initSession();
  }, []);

  // Toggle chat open/close
  const toggleChat = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      // If opening, reset expanded state
      setIsExpanded(false);
    }
  };

  // Toggle expanded mode
  const toggleExpand = () => {
    setIsExpanded(!isExpanded);
  };

  // Send a message
  const sendMessage = async (question) => {
    if (!question.trim() || isLoading) return;

    // Add user message
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: question,
      timestamp: new Date()
    };
    setMessages(prev => [...prev, userMessage]);
    setIsLoading(true);

    try {
      // Get token
      const token = localStorage.getItem('chat_token');
      
      // Call API
      const response = await chatApi.sendMessage(sessionId, question);
      
      // Add bot response
      const botMessage = {
        id: Date.now() + 1,
        role: 'bot',
        content: response.answer || 'Sorry, I could not process your request.',
        sources: response.sources || [],
        isCached: response.cached || false,
        needsClarification: response.needs_clarification || false,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);

      // If clarification needed, add a follow-up prompt
      if (response.needs_clarification) {
        // The bot message already contains the clarification question
        // The user can respond normally
      }

    } catch (error) {
      console.error('Chat error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        role: 'bot',
        content: 'Sorry, I encountered an error. Please try again later.',
        isError: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Clear messages
  const clearMessages = () => {
    setMessages([]);
  };

  const value = {
    isOpen,
    isExpanded,
    messages,
    isLoading,
    sessionId,
    hasError,
    toggleChat,
    toggleExpand,
    sendMessage,
    clearMessages,
    setIsOpen
  };

  return (
    <ChatbotContext.Provider value={value}>
      {children}
    </ChatbotContext.Provider>
  );
};
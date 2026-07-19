import axiosInstance from './axiosConfig';

export const chatApi = {
  // Create a new chat session
  createSession: async () => {
    const response = await axiosInstance.post('/session');
    return response.data;
  },

  // Send a message and get response
  sendMessage: async (sessionId, question) => {
    const response = await axiosInstance.post('/chat', {
      session_id: sessionId,
      question: question
    });
    return response.data;
  },

  // Send a message and get streamed response (for future use)
  sendMessageStream: async (sessionId, question, onChunk) => {
    const response = await fetch(`${import.meta.env.VITE_API_URL}/chat/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`
      },
      body: JSON.stringify({
        session_id: sessionId,
        question: question
      })
    });

    const reader = response.body.getReader();
    const decoder = new TextDecoder();

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value);
      const lines = chunk.split('\n');
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const data = line.slice(6);
          if (data === '[DONE]') return;
          try {
            const parsed = JSON.parse(data);
            if (parsed.token) {
              onChunk(parsed.token);
            }
          } catch (e) {
            // Ignore parse errors
          }
        }
      }
    }
  }
};
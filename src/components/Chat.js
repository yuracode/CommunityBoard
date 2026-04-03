import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Avatar,
} from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

function Chat({ username }) {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const wsRef = useRef(null);
  const bottomRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!username) {
      navigate('/login');
      return;
    }

    const ws = new WebSocket(`ws://${window.location.hostname}:2999`);
    wsRef.current = ws;

    ws.onopen = () => {
      ws.send(JSON.stringify({ type: 'join', name: username }));
    };

    ws.onmessage = (event) => {
      const msg = JSON.parse(event.data);
      setMessages((prev) => [...prev, msg]);
    };

    ws.onclose = () => {
      setMessages((prev) => [
        ...prev,
        { type: 'system', text: 'サーバーから切断されました' },
      ]);
    };

    return () => {
      ws.close();
    };
  }, [username, navigate]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!newMessage.trim() || !wsRef.current) return;
    wsRef.current.send(JSON.stringify({ type: 'message', text: newMessage.trim() }));
    setNewMessage('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const getInitial = (name) => name ? name[0].toUpperCase() : '?';

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '70vh' }}>
      <Typography variant="h4" sx={{ mb: 2 }}>
        チャットルーム
        {username && (
          <Typography component="span" variant="body1" sx={{ ml: 2, color: 'text.secondary' }}>
            {username} としてログイン中
          </Typography>
        )}
      </Typography>

      <Paper
        elevation={2}
        sx={{
          flexGrow: 1,
          p: 2,
          overflowY: 'auto',
          bgcolor: '#F0F4F8',
          borderRadius: '16px',
        }}
      >
        {messages.length === 0 && (
          <Typography sx={{ color: '#999', textAlign: 'center', mt: 4 }}>
            メッセージを送ってみよう！
          </Typography>
        )}

        {messages.map((msg, i) => {
          if (msg.type === 'system') {
            return (
              <Box key={i} sx={{ textAlign: 'center', my: 1 }}>
                <Typography variant="caption" sx={{ color: '#999' }}>
                  {msg.text}
                </Typography>
              </Box>
            );
          }

          const isMe = msg.sender === username;
          return (
            <Box
              key={msg.id ?? i}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: isMe ? 'flex-end' : 'flex-start',
                mb: 2,
              }}
            >
              {!isMe && (
                <Typography variant="caption" sx={{ ml: 6, mb: 0.5, color: '#555' }}>
                  {msg.sender}
                </Typography>
              )}
              <Box sx={{ display: 'flex', alignItems: 'flex-end', width: '100%', justifyContent: isMe ? 'flex-end' : 'flex-start' }}>
                {!isMe && (
                  <Avatar sx={{ mr: 1, width: 36, height: 36, bgcolor: 'primary.main' }}>
                    {getInitial(msg.sender)}
                  </Avatar>
                )}
                <Paper
                  elevation={1}
                  sx={{
                    p: 1.5,
                    maxWidth: '80%',
                    bgcolor: isMe ? '#C9F0FF' : 'white',
                    borderRadius: isMe ? '20px 20px 5px 20px' : '20px 20px 20px 5px',
                    wordBreak: 'break-word',
                  }}
                >
                  <Typography variant="body1">{msg.text}</Typography>
                </Paper>
              </Box>
            </Box>
          );
        })}
        <div ref={bottomRef} />
      </Paper>

      <Box sx={{ display: 'flex', mt: 2 }}>
        <TextField
          fullWidth
          variant="outlined"
          placeholder="メッセージを入力… (Enterで送信)"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={!username}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: '20px' } }}
        />
        <Button
          variant="contained"
          color="primary"
          onClick={handleSend}
          disabled={!newMessage.trim() || !username}
          sx={{ ml: 1, borderRadius: '20px' }}
        >
          <SendIcon />
        </Button>
      </Box>
    </Box>
  );
}

export default Chat;

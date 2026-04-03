import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
} from '@mui/material';

function Login({ onLogin }) {
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleLogin = () => {
    const trimmed = name.trim();
    if (!trimmed) return;
    onLogin(trimmed);
    navigate('/chat');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') handleLogin();
  };

  return (
    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 8 }}>
      <Paper elevation={3} sx={{ p: 4, width: 360 }}>
        <Typography variant="h4" sx={{ mb: 3, textAlign: 'center' }}>
          ログイン
        </Typography>
        <TextField
          fullWidth
          label="名前"
          placeholder="あなたの名前を入力"
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={handleKeyDown}
          sx={{ mb: 2 }}
          autoFocus
        />
        <Button
          fullWidth
          variant="contained"
          color="primary"
          onClick={handleLogin}
          disabled={!name.trim()}
        >
          チャットに参加
        </Button>
      </Paper>
    </Box>
  );
}

export default Login;

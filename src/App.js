import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link as RouterLink, useLocation, useNavigate } from 'react-router-dom';
import Header from './components/Header';
import Timeline from './components/Timeline';
import FriendList from './components/FriendList';
import Chat from './components/Chat';
import Login from './components/Login';
import {
  Container,
  Box,
  Button,
  createTheme,
  ThemeProvider,
  CssBaseline,
} from '@mui/material';
import './App.css';

const theme = createTheme({
  palette: {
    primary: {
      main: '#FF5722',
    },
    secondary: {
      main: '#FFC107',
    },
    background: {
      default: '#FFF3E0',
    },
  },
  typography: {
    fontFamily: "'M PLUS Rounded 1c', sans-serif",
    fontSize: 16,
    h4: {
      fontWeight: 800,
      fontSize: '2.5rem',
    },
    h6: {
      fontWeight: 700,
      fontSize: '1.5rem',
    },
    body1: {
      fontSize: '1.1rem',
    },
    button: {
      fontSize: '1rem',
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          textTransform: 'none',
          fontWeight: 'bold',
          padding: '10px 20px',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
          backgroundColor: '#FF7043',
        }
      }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
          transition: 'transform 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-5px)',
          }
        }
      }
    }
  },
});

function AppContent({ username, onLogin, onLogout }) {
  const location = useLocation();
  const isChat = location.pathname === '/chat';
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/');
  };

  return (
    <>
      <Header />
      <Container maxWidth={isChat ? 'lg' : 'md'}>
        <Box sx={{ my: 2, borderBottom: 1, borderColor: 'divider', display: 'flex', alignItems: 'center' }}>
          <Button component={RouterLink} to="/" sx={{ mr: 1 }}>
            タイムライン
          </Button>
          <Button component={RouterLink} to="/friends" sx={{ mr: 1 }}>
            フレンド
          </Button>
          <Button component={RouterLink} to="/chat" sx={{ mr: 1 }}>
            チャット
          </Button>
          <Box sx={{ ml: 'auto', display: 'flex', alignItems: 'center', gap: 1 }}>
            {username ? (
              <>
                <Button component={RouterLink} to="/login" variant="text">
                  {username}
                </Button>
                <Button variant="outlined" color="primary" onClick={handleLogout} size="small">
                  ログアウト
                </Button>
              </>
            ) : (
              <Button component={RouterLink} to="/login" variant="contained" color="primary">
                ログイン
              </Button>
            )}
          </Box>
        </Box>
        <Routes>
          <Route path="/" element={<Timeline username={username} />} />
          <Route path="/friends" element={<FriendList username={username} />} />
          <Route path="/chat" element={<Chat username={username} />} />
          <Route path="/login" element={<Login onLogin={onLogin} />} />
        </Routes>
      </Container>
    </>
  );
}

function App() {
  const [username, setUsername] = React.useState(() => localStorage.getItem('cb_username') || '');

  const handleLogin = (name) => {
    setUsername(name);
    localStorage.setItem('cb_username', name);
  };

  const handleLogout = () => {
    setUsername('');
    localStorage.removeItem('cb_username');
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppContent username={username} onLogin={handleLogin} onLogout={handleLogout} />
      </Router>
    </ThemeProvider>
  );
}

export default App;

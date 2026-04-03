import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link as RouterLink, useLocation } from 'react-router-dom';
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
      main: '#FF5722', // Deep Orange for energetic feel
    },
    secondary: {
      main: '#FFC107', // Amber for a cheerful accent
    },
    background: {
      default: '#FFF3E0', // Light orange/cream background
    },
  },
  typography: {
    fontFamily: "'M PLUS Rounded 1c', sans-serif",
    fontSize: 16, // Base font size slightly larger
    h4: {
      fontWeight: 800,
      fontSize: '2.5rem', // Significantly larger
    },
    h6: {
      fontWeight: 700,
      fontSize: '1.5rem', // Larger
    },
    body1: {
      fontSize: '1.1rem', // Make body text slightly larger
    },
    button: {
      fontSize: '1rem', // Make button text slightly larger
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
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)', // Add subtle shadow for AppBar
          backgroundColor: '#FF7043', // Warmer AppBar background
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

function AppContent({ username, setUsername }) {
  const location = useLocation();
  const isChat = location.pathname === '/chat';

  return (
    <>
      <Header />
      <Container maxWidth={isChat ? 'lg' : 'md'}>
        <Box sx={{ my: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Button component={RouterLink} to="/" sx={{ mr: 1 }}>
            タイムライン
          </Button>
          <Button component={RouterLink} to="/friends" sx={{ mr: 1 }}>
            フレンド
          </Button>
          <Button component={RouterLink} to="/chat" sx={{ mr: 1 }}>
            チャット
          </Button>
          <Button component={RouterLink} to="/login" sx={{ mr: 1, float: 'right' }}>
            {username ? `${username}` : 'ログイン'}
          </Button>
        </Box>
        <Routes>
          <Route path="/" element={<Timeline />} />
          <Route path="/friends" element={<FriendList />} />
          <Route path="/chat" element={<Chat username={username} />} />
          <Route path="/login" element={<Login onLogin={setUsername} />} />
        </Routes>
      </Container>
    </>
  );
}

function App() {
  const [username, setUsername] = React.useState('');

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <AppContent username={username} setUsername={setUsername} />
      </Router>
    </ThemeProvider>
  );
}

export default App;

import React, { useState } from 'react';
import {
  List,
  ListItem,
  ListItemAvatar,
  Avatar,
  ListItemText,
  Typography,
  Badge,
  Box,
  Button,
  Snackbar,
  Alert,
} from '@mui/material';
import { PersonAdd, PersonRemove } from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const allFriends = [
  {
    id: 1,
    name: '佐藤 翼',
    online: true,
    avatar: '/static/images/avatar/1.jpg',
    major: '経済学部3年 / バスケサークル',
    status: '最近はゼミ論文で図書館に籠りがち。週末は大会の準備中。',
    lastActive: '3分前',
  },
  {
    id: 2,
    name: '鈴木 楓',
    online: false,
    avatar: '/static/images/avatar/2.jpg',
    major: '法学部2年 / ボランティア部',
    status: '春休みに海外フィールドワークを計画中。資料を集めています。',
    lastActive: '1時間前',
  },
  {
    id: 3,
    name: '高橋 大地',
    online: true,
    avatar: '/static/images/avatar/3.jpg',
    major: '情報学部4年 / 起業サークル',
    status: '卒論でUI/UXのユーザーリサーチを実施中。インターン募集中。',
    lastActive: 'オンライン',
  },
  {
    id: 4,
    name: '田中 美咲',
    online: true,
    avatar: '/static/images/avatar/4.jpg',
    major: '教育学部3年 / 吹奏楽団',
    status: '次の演奏会でフルートのソロを担当。練習頑張り中。',
    lastActive: '10分前',
  },
  {
    id: 5,
    name: '渡辺 陽菜',
    online: false,
    avatar: '/static/images/avatar/5.jpg',
    major: '文学部1年 / 写真サークル',
    status: '桜並木の撮影にハマり中。新しいレンズを検討しています。',
    lastActive: '半日前',
  },
];

const StyledBadge = styled(Badge)(({ theme, online }) => ({
  '& .MuiBadge-badge': {
    backgroundColor: online ? '#44b700' : '#D3D3D3',
    color: online ? '#44b700' : '#D3D3D3',
    boxShadow: `0 0 0 2px ${theme.palette.background.paper}`,
    '&::after': {
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      borderRadius: '50%',
      animation: online ? 'ripple 1.2s infinite ease-in-out' : 'none',
      border: '1px solid currentColor',
      content: '""',
    },
  },
  '@keyframes ripple': {
    '0%': {
      transform: 'scale(.8)',
      opacity: 1,
    },
    '100%': {
      transform: 'scale(2.4)',
      opacity: 0,
    },
  },
}));

function getFriendIds() {
  try {
    return JSON.parse(localStorage.getItem('cb_friends') || '[]');
  } catch {
    return [];
  }
}

function FriendList({ username }) {
  const [friendIds, setFriendIds] = useState(getFriendIds);
  const [loginAlert, setLoginAlert] = useState(false);

  const toggleFriend = (id) => {
    if (!username) {
      setLoginAlert(true);
      return;
    }
    setFriendIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      localStorage.setItem('cb_friends', JSON.stringify(next));
      return next;
    });
  };

  const myFriends = allFriends.filter((f) => friendIds.includes(f.id));
  const suggestions = allFriends.filter((f) => !friendIds.includes(f.id));

  const renderFriendItem = (friend, isFriend) => (
    <ListItem key={friend.id} alignItems="flex-start" divider>
      <ListItemAvatar>
        <StyledBadge
          overlap="circular"
          anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
          variant="dot"
          online={friend.online}
        >
          <Avatar alt={friend.name} src={friend.avatar} />
        </StyledBadge>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Box display="flex" alignItems="center" justifyContent="space-between">
            <Typography variant="subtitle1" fontWeight="bold">
              {friend.name}
            </Typography>
            <Box display="flex" alignItems="center" gap={1}>
              <Typography variant="caption" color="text.secondary">
                {friend.lastActive}
              </Typography>
              <Button
                size="small"
                variant={isFriend ? 'outlined' : 'contained'}
                color={isFriend ? 'error' : 'primary'}
                startIcon={isFriend ? <PersonRemove /> : <PersonAdd />}
                onClick={() => toggleFriend(friend.id)}
                sx={{ minWidth: 120, borderRadius: 8 }}
              >
                {isFriend ? 'フレンド解除' : 'フレンド追加'}
              </Button>
            </Box>
          </Box>
        }
        secondary={
          <>
            <Typography component="span" variant="body2" color="text.secondary">
              {friend.major}
            </Typography>
            <Typography variant="body2" sx={{ mt: 0.5 }}>
              {friend.status}
            </Typography>
          </>
        }
      />
    </ListItem>
  );

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2, fontFamily: "'M PLUS Rounded 1c', sans-serif" }}>
        フレンド
      </Typography>

      {myFriends.length > 0 && (
        <>
          <Typography variant="h6" sx={{ mb: 1, color: 'text.secondary' }}>
            フレンド ({myFriends.length})
          </Typography>
          <List
            sx={{
              width: '100%',
              bgcolor: 'background.paper',
              borderRadius: '16px',
              boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
              px: { xs: 1, sm: 2 },
              mb: 3,
            }}
          >
            {myFriends.map((f) => renderFriendItem(f, true))}
          </List>
        </>
      )}

      <Typography variant="h6" sx={{ mb: 1, color: 'text.secondary' }}>
        おすすめユーザー
      </Typography>
      <List
        sx={{
          width: '100%',
          bgcolor: 'background.paper',
          borderRadius: '16px',
          boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          px: { xs: 1, sm: 2 },
        }}
      >
        {suggestions.length === 0 ? (
          <ListItem>
            <ListItemText primary="全員フレンドです！" />
          </ListItem>
        ) : (
          suggestions.map((f) => renderFriendItem(f, false))
        )}
      </List>

      <Snackbar
        open={loginAlert}
        autoHideDuration={3000}
        onClose={() => setLoginAlert(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="warning" onClose={() => setLoginAlert(false)}>
          フレンド機能を使うにはログインが必要です
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default FriendList;

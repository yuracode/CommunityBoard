import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  IconButton,
  Box,
  Avatar,
  CardHeader,
  Snackbar,
  Alert,
} from '@mui/material';
import { Favorite, FavoriteBorder, Star, StarBorder, ChatBubbleOutline } from '@mui/icons-material';

const initialPosts = [
  {
    id: 1,
    author: '伊藤 さくら',
    avatar: 'S',
    content: '明日のプログラミング応用の授業、休講だって！',
    likes: 15,
  },
  {
    id: 2,
    author: '中村 健太',
    avatar: 'K',
    content: '誰か第一体育館の空き状況わかる人いませんか？バスケしたい！',
    likes: 28,
  },
  {
    id: 3,
    author: '山田 優子',
    avatar: 'Y',
    content: '学園祭の実行委員、募集してるみたいだよ。一緒にやらない？',
    likes: 8,
  },
];

function getLikedIds() {
  try {
    return JSON.parse(localStorage.getItem('cb_likes') || '[]');
  } catch {
    return [];
  }
}

function getFavoritedIds() {
  try {
    return JSON.parse(localStorage.getItem('cb_favorites') || '[]');
  } catch {
    return [];
  }
}

function Timeline({ username }) {
  const [posts, setPosts] = useState(() => {
    const likedIds = getLikedIds();
    const favoritedIds = getFavoritedIds();
    return initialPosts.map((p) => ({
      ...p,
      isLiked: likedIds.includes(p.id),
      isFavorited: favoritedIds.includes(p.id),
    }));
  });
  const [loginAlert, setLoginAlert] = useState(false);

  const handleLike = (id) => {
    if (!username) {
      setLoginAlert(true);
      return;
    }
    setPosts((prev) => {
      const updated = prev.map((post) =>
        post.id === id
          ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 }
          : post
      );
      const likedIds = updated.filter((p) => p.isLiked).map((p) => p.id);
      localStorage.setItem('cb_likes', JSON.stringify(likedIds));
      return updated;
    });
  };

  const handleFavorite = (id) => {
    if (!username) {
      setLoginAlert(true);
      return;
    }
    setPosts((prev) => {
      const updated = prev.map((post) =>
        post.id === id ? { ...post, isFavorited: !post.isFavorited } : post
      );
      const favoritedIds = updated.filter((p) => p.isFavorited).map((p) => p.id);
      localStorage.setItem('cb_favorites', JSON.stringify(favoritedIds));
      return updated;
    });
  };

  return (
    <Box>
      <Typography variant="h4" sx={{ mb: 2, fontFamily: "'M PLUS Rounded 1c', sans-serif" }}>
        タイムライン
      </Typography>
      {posts.map((post) => (
        <Card
          key={post.id}
          sx={{
            mb: 2,
            borderRadius: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
          }}
        >
          <CardHeader
            avatar={
              <Avatar sx={{ bgcolor: 'orange' }}>
                {post.avatar}
              </Avatar>
            }
            title={post.author}
            subheader="5分前"
          />
          <CardContent>
            <Typography variant="body1" color="text.primary">
              {post.content}
            </Typography>
          </CardContent>
          <CardActions disableSpacing>
            <IconButton onClick={() => handleLike(post.id)} title={username ? 'いいね' : 'ログインが必要です'}>
              {post.isLiked ? <Favorite color="error" /> : <FavoriteBorder />}
            </IconButton>
            <Typography>{post.likes}</Typography>
            <IconButton onClick={() => handleFavorite(post.id)} title={username ? 'お気に入り' : 'ログインが必要です'}>
              {post.isFavorited ? <Star color="warning" /> : <StarBorder />}
            </IconButton>
            <IconButton sx={{ ml: 'auto' }}>
              <ChatBubbleOutline />
            </IconButton>
          </CardActions>
        </Card>
      ))}
      <Snackbar
        open={loginAlert}
        autoHideDuration={3000}
        onClose={() => setLoginAlert(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="warning" onClose={() => setLoginAlert(false)}>
          いいね・お気に入りにはログインが必要です
        </Alert>
      </Snackbar>
    </Box>
  );
}

export default Timeline;

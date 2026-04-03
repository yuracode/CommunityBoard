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
} from '@mui/material';
import { Favorite, FavoriteBorder, Star, StarBorder, ChatBubbleOutline } from '@mui/icons-material';

const initialPosts = [
  {
    id: 1,
    author: '伊藤 さくら',
    avatar: 'S',
    content: '明日のプログラミング応用の授業、休講だって！',
    likes: 15,
    isLiked: false,
    isFavorited: false,
  },
  {
    id: 2,
    author: '中村 健太',
    avatar: 'K',
    content: '誰か第一体育館の空き状況わかる人いませんか？バスケしたい！',
    likes: 28,
    isLiked: true,
    isFavorited: false,
  },
  {
    id: 3,
    author: '山田 優子',
    avatar: 'Y',
    content: '学園祭の実行委員、募集してるみたいだよ。一緒にやらない？',
    likes: 8,
    isLiked: false,
    isFavorited: true,
  },
];

function Timeline() {
  const [posts, setPosts] = useState(initialPosts);

  const handleLike = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, isLiked: !post.isLiked, likes: post.isLiked ? post.likes - 1 : post.likes + 1 } : post
      )
    );
  };

  const handleFavorite = (id) => {
    setPosts(
      posts.map((post) =>
        post.id === id ? { ...post, isFavorited: !post.isFavorited } : post
      )
    );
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
            boxShadow: '0 4px 12px rgba(0,0,0,0.08)'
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
            <IconButton onClick={() => handleLike(post.id)}>
              {post.isLiked ? <Favorite color="error" /> : <FavoriteBorder />}
            </IconButton>
            <Typography>{post.likes}</Typography>
            <IconButton onClick={() => handleFavorite(post.id)}>
              {post.isFavorited ? <Star color="warning" /> : <StarBorder />}
            </IconButton>
            <IconButton sx={{ ml: 'auto' }}>
              <ChatBubbleOutline />
            </IconButton>
          </CardActions>
        </Card>
      ))}
    </Box>
  );
}

export default Timeline;

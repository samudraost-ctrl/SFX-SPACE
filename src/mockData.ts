/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { User, Post, Comment, ChatMessage, NotificationItem } from './types';

export const mockUsers: Record<string, User> = {
  current: {
    id: 'user_me',
    name: 'Samudra Ost',
    username: 'samudra_ost',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    role: 'owner', // Starts with Owner privileges so user can play with the Owner Dashboard!
    bio: 'Trading is a journey of discipline and focus. Learning everyday.',
    country: 'Indonesia',
    followers: 432,
    following: 128,
    postsCount: 15,
    interests: ['Trading', 'Investasi', 'Forex', 'Crypto'],
  },
  rizkyfx: {
    id: 'user_rizkyfx',
    name: 'Rizkyfx',
    username: 'rizkyfx',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    role: 'member',
    bio: 'Trader | Analyst | Sharing is Caring. Keep Learning, Keep Growing.',
    country: 'Indonesia',
    followers: 1200,
    following: 320,
    postsCount: 120,
    interests: ['Trading', 'Forex', 'Commodity'],
    isFollowing: true,
  },
  traderk: {
    id: 'user_traderk',
    name: 'TraderK',
    username: 'traderk',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    role: 'member',
    bio: 'Professional FX swinger. Focus on Major Pairs.',
    country: 'Singapore',
    followers: 980,
    following: 450,
    postsCount: 88,
    interests: ['Forex', 'Interest Rates'],
    isFollowing: false,
  },
  marketqueen: {
    id: 'user_marketqueen',
    name: 'MarketQueen',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    username: 'market_queen',
    role: 'member',
    followers: 5400,
    following: 210,
    postsCount: 310,
  },
  forexwolf: {
    id: 'user_forexwolf',
    name: 'ForexWolf',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80',
    username: 'forex_wolf',
    role: 'member',
    followers: 12000,
    following: 95,
    postsCount: 750,
  }
};

export const initialPosts: Post[] = [
  {
    id: 'post_1',
    userId: 'user_rizkyfx',
    user: {
      name: 'Rizkyfx',
      username: 'rizkyfx',
      avatar: mockUsers.rizkyfx.avatar,
    },
    type: 'OUTLOOK',
    pair: 'XAUUSD',
    action: 'BUY LIMIT',
    content: 'Analisa simple untuk hari ini, area buy limit di 1920-1925. Target 1935 - 1945, SL 1910. Good luck guys! 👍📈',
    chartPath: 'M 10 90 L 40 80 L 80 110 L 120 70 L 160 130 L 200 110 L 240 140 L 280 80 L 320 50 L 360 20', // beautiful ascending wave
    likes: 128,
    commentsCount: 64,
    shares: 32,
    tags: ['XAUUSD', 'Trading', 'Outlook'],
    isLikedByMe: false,
    isBookmarkedByMe: false,
    timeAgo: '2 jam yang lalu',
  },
  {
    id: 'post_2',
    userId: 'user_forexwolf',
    user: {
      name: 'ForexWolf',
      username: 'forex_wolf',
      avatar: mockUsers.forexwolf.avatar,
    },
    type: 'OUTLOOK',
    pair: 'EURUSD',
    action: 'SELL LIMIT',
    content: 'EURUSD berpotensi retest supply zone di 1.0920 sebelum melanjutkan penurunan. Siapkan swing positions.',
    chartPath: 'M 10 20 L 60 40 L 120 25 L 180 75 L 240 60 L 300 120 L 360 150', // descending wave
    likes: 95,
    commentsCount: 22,
    shares: 14,
    tags: ['EURUSD', 'Forex', 'TechnicalAnalysis'],
    isLikedByMe: true,
    isBookmarkedByMe: true,
    timeAgo: '4 jam yang lalu',
  }
];

export const initialComments: Comment[] = [
  {
    id: 'c_1',
    postId: 'post_1',
    username: 'traderk',
    userAvatar: mockUsers.traderk.avatar,
    content: 'Mantap analisa nya bro! 🙌🔥 setuju sekali sama zone demand ini.',
    timeAgo: '1 jam yang lalu',
  },
  {
    id: 'c_2',
    postId: 'post_1',
    username: 'market_queen',
    userAvatar: mockUsers.marketqueen.avatar,
    content: 'Saya sudah pasang limit buy di 1922. Semoga jemput lurus ke target!',
    timeAgo: '45 menit yang lalu',
  }
];

export const initialMessages: ChatMessage[] = [
  {
    id: 'm_1',
    senderId: 'user_traderk',
    text: 'Bro, mau tanya untuk analisa EURUSD hari ini gimana?',
    timestamp: '10:30'
  },
  {
    id: 'm_2',
    senderId: 'user_traderk',
    text: 'Menurutku masih bisa lanjut uptrend bang, liat area 1.0850',
    timestamp: '10:32'
  },
  {
    id: 'm_3',
    senderId: 'user_me',
    text: 'Siap, thanks insightnya! 👍🏼 Let me check the chart',
    timestamp: '10:34'
  },
  {
    id: 'm_4',
    senderId: 'user_traderk',
    isVoice: true,
    voiceDuration: '0:15',
    timestamp: '10:34'
  }
];

export const initialNotifications: NotificationItem[] = [
  {
    id: 'n_1',
    type: 'like',
    sender: {
      name: 'Rizkyfx',
      avatar: mockUsers.rizkyfx.avatar,
    },
    message: 'menyukai postingan Anda',
    timeAgo: '2 menit yang lalu',
    category: 'Interaksi',
    read: false,
  },
  {
    id: 'n_2',
    type: 'comment',
    sender: {
      name: 'TraderK',
      avatar: mockUsers.traderk.avatar,
    },
    message: 'mengomentari postingan Anda',
    timeAgo: '5 menit yang lalu',
    category: 'Interaksi',
    read: false,
  },
  {
    id: 'n_3',
    type: 'follow',
    sender: {
      name: 'MarketQueen',
      avatar: mockUsers.marketqueen.avatar,
    },
    message: 'mulai mengikuti Anda',
    timeAgo: '10 menit yang lalu',
    category: 'Interaksi',
    read: false,
  },
  {
    id: 'n_4',
    type: 'new_outlook',
    sender: {
      name: 'ForexWolf',
      avatar: mockUsers.forexwolf.avatar,
    },
    message: 'New Outlook dari ForexWolf: XAUUSD outlook terbaru',
    timeAgo: '20 menit yang lalu',
    category: 'Semua',
    read: true,
  },
  {
    id: 'n_5',
    type: 'system',
    sender: {
      name: 'SFX SPACE Official',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
    },
    message: 'Welcome to SFX SPACE community! Temukan teman trading tangguh Anda.',
    timeAgo: '1 jam yang lalu',
    category: 'Sistem',
    read: true,
  },
  {
    id: 'n_6',
    type: 'like',
    sender: {
      name: 'Rizkyfx',
      avatar: mockUsers.rizkyfx.avatar,
    },
    message: 'membagikan postingan Anda',
    timeAgo: '2 jam yang lalu',
    category: 'Interaksi',
    read: true,
  }
];

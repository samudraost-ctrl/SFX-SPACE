/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  role: 'member' | 'owner' | 'moderator';
  bio?: string;
  country?: string;
  followers: number;
  following: number;
  postsCount: number;
  interests?: string[];
  isFollowing?: boolean;
}

export interface Post {
  id: string;
  userId: string;
  user: {
    name: string;
    username: string;
    avatar: string;
  };
  type: 'OUTLOOK' | 'DISCUSSION' | 'INSIGHT';
  pair: string;
  action: 'BUY LIMIT' | 'SELL LIMIT' | 'BUY' | 'SELL' | 'NONE';
  entryPrice?: string;
  targetPrice?: string;
  stopLoss?: string;
  content: string;
  chartPath?: string; // custom design line path coordinates
  likes: number;
  commentsCount: number;
  shares: number;
  tags: string[];
  isLikedByMe?: boolean;
  isBookmarkedByMe?: boolean;
  timeAgo: string;
}

export interface Comment {
  id: string;
  postId: string;
  username: string;
  userAvatar: string;
  content: string;
  timeAgo: string;
}

export interface ChatMessage {
  id: string;
  senderId: string;
  text?: string;
  isVoice?: boolean;
  voiceDuration?: string;
  timestamp: string;
}

export interface NotificationItem {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'system' | 'new_outlook';
  sender?: {
    name: string;
    avatar: string;
  };
  message: string;
  timeAgo: string;
  category: 'Semua' | 'Interaksi' | 'Sistem';
  read: boolean;
}

export type AppScreen =
  | 'SPLASH'
  | 'ONBOARDING_1'
  | 'ONBOARDING_2'
  | 'ONBOARDING_3'
  | 'LOGIN'
  | 'REGISTER'
  | 'VERIFICATION'
  | 'SETUP_PROFILE'
  | 'HOME_FEED'
  | 'DETAIL_POST'
  | 'CHAT_DM'
  | 'NOTIFICATIONS'
  | 'USER_PROFILE'
  | 'DASHBOARD_OWNER';

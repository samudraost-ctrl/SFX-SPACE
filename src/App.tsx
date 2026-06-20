/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  ArrowRight, ChevronRight, Search, Bookmark, Bell, User, Plus, Heart, 
  MessageSquare, Share2, Send, Mic, Phone, Video, Info, Settings, LogOut, 
  Users, BarChart3, Layers, Globe, Sliders, CheckCircle, Home, X, ArrowLeft, 
  TrendingUp, Sparkles, Check, Play, Square, Volume2, ShieldAlert, Laptop
} from 'lucide-react';
import { PhoneFrame } from './components/PhoneFrame';
import { ChartWidget } from './components/ChartWidget';
import { mockUsers, initialPosts, initialComments, initialMessages, initialNotifications } from './mockData';
import { AppScreen, Post, Comment, ChatMessage, NotificationItem } from './types';

export default function App() {
  // Global States representing Database / Backend simulation
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('SPLASH');
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  
  // Navigation & UI States
  const [activePostId, setActivePostId] = useState<string>('post_1');
  const [activeNotificationTab, setActiveNotificationTab] = useState<'Semua' | 'Interaksi' | 'Sistem'>('Semua');
  const [chatInput, setChatInput] = useState('');
  const [commentInput, setCommentInput] = useState('');
  const [isPlayingVoice, setIsPlayingVoice] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false);

  // Form inputs
  const [loginEmail, setLoginEmail] = useState('samudra_ost@gmail.com');
  const [loginPassword, setLoginPassword] = useState('password123');
  const [regName, setRegName] = useState('');
  const [regUsername, setRegUsername] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regConfirmPassword, setRegConfirmPassword] = useState('');
  
  // Verification field state
  const [verificationCode, setVerificationCode] = useState(['4', '5', '1', '2', '9', '0']);
  
  // Setup profile inputs
  const [profileAvatar, setProfileAvatar] = useState(mockUsers.current.avatar);
  const [profileName, setProfileName] = useState(mockUsers.current.name);
  const [profileUsername, setProfileUsername] = useState(mockUsers.current.username);
  const [profileBio, setProfileBio] = useState(mockUsers.current.bio || '');
  const [profileCountry, setProfileCountry] = useState('Indonesia');
  const [profileInterests, setProfileInterests] = useState<string[]>(['Trading', 'Forex', 'Crypto']);

  // Admin Broadcast form
  const [broadcastTitle, setBroadcastTitle] = useState('Analisa Teknikal Mingguan Terbuka 📊');
  const [broadcastBody, setBroadcastBody] = useState('Dapatkan detail setup forex major pairs & gold premium yang baru saja dirilis oleh Owner!');
  const [broadcastTarget, setBroadcastTarget] = useState<'Semua' | 'Sistem'>('Semua');

  // Custom Outlook Creator inside Owner Dashboard
  const [newPair, setNewPair] = useState('BTCUSD');
  const [newAction, setNewAction] = useState<'BUY LIMIT' | 'SELL LIMIT' | 'BUY' | 'SELL'>('BUY LIMIT');
  const [newContent, setNewContent] = useState('Formasi double bottom dikonfirmasi di area support kuat. Target terdekat $67,500.');

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll chat list
  useEffect(() => {
    if (currentScreen === 'CHAT_DM' && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [currentScreen, messages]);

  // Handle Likes Toggle
  const toggleLike = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const isLiked = !p.isLikedByMe;
        return {
          ...p,
          isLikedByMe: isLiked,
          likes: isLiked ? p.likes + 1 : p.likes - 1
        };
      }
      return p;
    }));

    // Trigger feedback notification occasionally
    const targetPost = posts.find(p => p.id === postId);
    if (targetPost && !targetPost.isLikedByMe) {
      const newNotif: NotificationItem = {
        id: `n_like_${Date.now()}`,
        type: 'like',
        sender: {
          name: 'Rizkyfx',
          avatar: mockUsers.rizkyfx.avatar
        },
        message: 'liked your outlook post on ' + targetPost.pair,
        timeAgo: 'Sekarang',
        category: 'Interaksi',
        read: false
      };
      setNotifications(prev => [newNotif, ...prev]);
    }
  };

  // Handle Bookmarks Toggle
  const toggleBookmark = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          isBookmarkedByMe: !p.isBookmarkedByMe
        };
      }
      return p;
    }));
  };

  // Add Comment Flow
  const handleAddComment = (postId: string) => {
    if (!commentInput.trim()) return;
    const newComment: Comment = {
      id: `c_${Date.now()}`,
      postId: postId,
      username: 'samudra_ost',
      userAvatar: profileAvatar,
      content: commentInput,
      timeAgo: 'Baru saja'
    };

    setComments(prev => [...prev, newComment]);
    
    // Increment count on post
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, commentsCount: p.commentsCount + 1 };
      }
      return p;
    }));

    setCommentInput('');

    // Simulate reply after 1.5 seconds if commenting on active chat/community
    setTimeout(() => {
      const companionReply: Comment = {
        id: `c_reply_${Date.now()}`,
        postId: postId,
        username: 'traderk',
        userAvatar: mockUsers.traderk.avatar,
        content: 'Mantap bang, mari kita pantau ketat zone ini! 🚀🔥',
        timeAgo: '1 menit yang lalu'
      };
      setComments(prev => [...prev, companionReply]);
      setPosts(prev => prev.map(p => {
        if (p.id === postId) {
          return { ...p, commentsCount: p.commentsCount + 1 };
        }
        return p;
      }));
    }, 1500);
  };

  // Add Chat Message Flow
  const sendChatMessage = (text?: string) => {
    const textToSend = text || chatInput;
    if (!textToSend.trim()) return;

    const newM: ChatMessage = {
      id: `m_${Date.now()}`,
      senderId: 'user_me',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newM]);
    setChatInput('');

    // Trigger instant simulation reply from TraderK
    setTimeout(() => {
      const replyM: ChatMessage = {
        id: `m_reply_${Date.now()}`,
        senderId: 'user_traderk',
        text: 'Oke siaaap bro! Mantap masuk akal plan-nya. Pantau candle H4 jam 11 ini ya.',
        timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, replyM]);
    }, 1800);
  };

  // Add Voice Note Simulation
  const sendVoiceNote = () => {
    const voiceM: ChatMessage = {
      id: `m_voice_${Date.now()}`,
      senderId: 'user_me',
      isVoice: true,
      voiceDuration: '0:08',
      timestamp: new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })
    };
    setMessages(prev => [...prev, voiceM]);
  };

  // Create Custom Outlook Post (Owner Mode)
  const handleCreatePost = () => {
    if (!newPair.trim() || !newContent.trim()) return;

    const newPostItem: Post = {
      id: `post_${Date.now()}`,
      userId: 'user_me',
      user: {
        name: profileName,
        username: profileUsername,
        avatar: profileAvatar,
      },
      type: 'OUTLOOK',
      pair: newPair.toUpperCase(),
      action: newAction,
      content: newContent,
      chartPath: 'M 10 120 L 80 130 L 150 70 L 220 50 L 290 80 L 360 30', // custom wave design
      likes: 12,
      commentsCount: 0,
      shares: 1,
      tags: [newPair.toUpperCase(), 'Trading', 'OwnerSetup'],
      isLikedByMe: false,
      isBookmarkedByMe: false,
      timeAgo: 'Baru saja',
    };

    setPosts(prev => [newPostItem, ...prev]);
    // Notify in system notifications list
    const systemNotification: NotificationItem = {
      id: `n_broadcast_${Date.now()}`,
      type: 'new_outlook',
      sender: {
        name: 'SFx SPACE Official',
        avatar: profileAvatar
      },
      message: `Owner merilis outlook baru: ${newPair.toUpperCase()} ${newAction}!`,
      timeAgo: 'Baru saja',
      category: 'Sistem',
      read: false
    };
    setNotifications(prev => [systemNotification, ...prev]);

    // Go to home feed screen to let user inspect
    setCurrentScreen('HOME_FEED');
    alert(`Sukses merilis Outlook trading ${newPair.toUpperCase()} ke feed komunitas! 🎉`);
  };

  // Broadcast Notification Flow (Owner Dashboard)
  const handleBroadcast = () => {
    if (!broadcastTitle || !broadcastBody) return;

    const newNotifItem: NotificationItem = {
      id: `n_broad_${Date.now()}`,
      type: 'system',
      sender: {
        name: 'SFX SPACE Official',
        avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
      },
      message: `${broadcastTitle}: ${broadcastBody}`,
      timeAgo: 'Baru saja',
      category: broadcastTarget === 'Sistem' ? 'Sistem' : 'Semua',
      read: false
    };

    setNotifications(prev => [newNotifItem, ...prev]);
    alert('Notifikasi Pengumuman berhasil disebarkan ke semua pengguna SFX Space! 📣');
    setBroadcastBody('');
  };

  // List of all 14 Specced Screens in Design Deck to allow instant hot jumps
  const screensIndex: { id: AppScreen; name: string; number: number }[] = [
    { id: 'SPLASH', name: 'Splash Screen', number: 1 },
    { id: 'ONBOARDING_1', name: 'Onboarding 1', number: 2 },
    { id: 'ONBOARDING_2', name: 'Onboarding 2', number: 3 },
    { id: 'ONBOARDING_3', name: 'Onboarding 3', number: 4 },
    { id: 'LOGIN', name: 'Login Screen', number: 5 },
    { id: 'REGISTER', name: 'Register Screen', number: 6 },
    { id: 'VERIFICATION', name: 'Verifikasi Email', number: 7 },
    { id: 'SETUP_PROFILE', name: 'Setup Profil', number: 8 },
    { id: 'HOME_FEED', name: 'Home Feed', number: 9 },
    { id: 'DETAIL_POST', name: 'Detail Post (Rizkyfx)', number: 10 },
    { id: 'CHAT_DM', name: 'Chat / DM (TraderK)', number: 11 },
    { id: 'NOTIFICATIONS', name: 'Notifications Center', number: 12 },
    { id: 'USER_PROFILE', name: 'User Profile', number: 13 },
    { id: 'DASHBOARD_OWNER', name: 'Dashboard Owner / Admin', number: 14 }
  ];

  // Helper filter posts
  const filteredPosts = posts.filter(post => {
    const matchesSearch = post.pair.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.content.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    if (bookmarkedOnly) {
      return matchesSearch && post.isBookmarkedByMe;
    }
    return matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#020408] text-slate-100 font-sans flex flex-col md:flex-row shadow-inner select-none relative overflow-hidden">
      
      {/* Background Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 bg-repeat opacity-[0.03] pointer-events-none z-0" 
        style={{ backgroundImage: `url('data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20"%3E%3Crect width="20" height="20" fill="none" stroke="%2310b981" stroke-width="1"/%3E%3C/svg%3E')` }}
      />
      
      {/* LEFT/RIGHT DESIGN PANEL FOR THE COCKPIT ON LARGE SCREENS */}
      <div className="w-full md:w-[350px] lg:w-[420px] bg-[#060913]/95 border-r border-[#1e293b]/50 p-6 flex flex-col justify-between overflow-y-auto max-h-screen relative z-10 shrink-0 shadow-2xl backdrop-blur-xl">
        <div>
          {/* Logo Brand Title */}
          <div className="flex items-center gap-3 mb-6 bg-slate-950/80 p-3.5 rounded-2xl border border-emerald-500/10 shadow-[0_4px_25px_rgba(16,185,129,0.05)]">
            <div className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(16,185,129,0.3)] font-black tracking-widest text-[#070A10] text-lg font-display">
              SFX
            </div>
            <div>
              <h1 className="text-sm font-bold tracking-tight text-white flex items-center gap-1.5 font-display uppercase">
                SFx Space Index
              </h1>
              <p className="text-[10px] text-emerald-400 font-mono tracking-widest uppercase">PROTOTYPE DECK v1.4</p>
            </div>
          </div>

          <p className="text-[11.5px] text-slate-400 leading-relaxed mb-5 bg-[#030611]/80 p-4 rounded-xl border border-[#1e293b]/50 shadow-inner">
            💡 <strong className="text-emerald-400">Pilih Layar Instan:</strong> Klik tombol layar di bawah ini untuk langsung memuat dan menginspeksi desain visual masing-masing dari 14 lembar screen sesuai gambar master anda:
          </p>

          {/* Screen Check List Controller */}
          <div className="space-y-2 scrollbar-thin max-h-[350px] overflow-y-auto pr-1">
            {screensIndex.map(screen => {
              const isActive = currentScreen === screen.id;
              return (
                <button
                  key={screen.id}
                  id={`btn-screen-${screen.number}`}
                  onClick={() => {
                    setCurrentScreen(screen.id);
                    if (screen.id === 'DETAIL_POST') {
                      setActivePostId('post_1');
                    }
                  }}
                  className={`w-full text-left px-3.5 py-3 rounded-xl text-xs font-medium flex items-center justify-between transition-all duration-200 group relative ${
                    isActive
                      ? 'bg-gradient-to-r from-emerald-950/40 to-teal-950/20 text-[#10B981] border border-emerald-500/30 shadow-[0_2px_12px_rgba(16,185,129,0.08)]'
                      : 'bg-[#03060c] text-slate-400 hover:text-white hover:bg-slate-900/60 border border-[#1e293b]/30'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className={`w-5.0 h-5.0 rounded-lg flex items-center justify-center text-[10px] font-mono font-bold transition-all duration-200 ${
                      isActive ? 'bg-[#10B981] text-[#070A10]' : 'bg-slate-900 text-slate-500 group-hover:bg-slate-800'
                    }`}>
                      {screen.number.toString().padStart(2, '0')}
                    </span>
                    <span className="font-sans font-semibold tracking-wide text-[11.5px]">{screen.name}</span>
                  </div>
                  <ChevronRight className={`w-3.5 h-3.5 transition-transform duration-200 ${isActive ? 'translate-x-0.5 text-[#10B981]' : 'text-slate-600 group-hover:text-slate-400'}`} />
                  
                  {isActive && (
                    <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-1.5 h-6 bg-gradient-to-b from-emerald-400 to-teal-500 rounded-r-md"></span>
                  )}
                </button>
              );
            })}
          </div>

          <div className="mt-5 pt-5 border-t border-[#1e293b]/40">
            <h3 className="text-xs font-bold uppercase tracking-widest text-[#10B981] mb-2 font-display">Simulasi Interaktif & Data</h3>
            <p className="text-[11.5px] text-slate-400 leading-relaxed mb-3">
              Prototype ini memiliki simulasi state yang saling terhubung:
            </p>
            <ul className="text-[11px] space-y-2 text-slate-350 list-disc list-inside bg-slate-950/50 p-3.5 rounded-xl border border-[#1e293b]/30">
              <li><strong>Tambah Postingan:</strong> Masuk ke <span className="text-emerald-400">Dashboard Owner (14)</span> untuk merilis setup baru ke Home Feed secara real-time!</li>
              <li><strong>Kirim Pesan:</strong> Lawan bicara <span className="text-emerald-400">TraderK (11)</span> akan otomatis membalas chat Anda.</li>
              <li><strong>Broadcasting:</strong> Siarkan info penting dari dashboard untuk diinjeksikan langsung ke Pusat Notifikasi (12).</li>
              <li><strong>Interaksi Sosial:</strong> Cobalah memberi Like, mengisi Komentar pada postingan Rizkyfx, atau mengeklik tombol Ikuti.</li>
            </ul>
          </div>
        </div>

        {/* Footer info inside controller */}
        <div className="mt-6 pt-5 border-t border-[#1e293b]/30 text-[10.5px] text-slate-500 space-y-1">
          <p className="font-mono text-[9px] text-[#10B981]/80">Active User: samudra_ost@sfx.space</p>
          <p className="text-slate-500 font-sans">SFX SPACE Platform • Premium Immersive Prototype</p>
        </div>
      </div>


      {/* MIDDLE CONTAINER FOR EMULATOR APP VIEWPORT */}
      <div className="flex-1 flex flex-col items-center justify-center p-4 md:p-8 bg-gradient-to-b from-[#060914] via-[#020408] to-[#010204] relative overflow-hidden">
        {/* Absolute Glowing Grid Highlights */}
        <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-emerald-500/5 rounded-full blur-[150px] pointer-events-none z-0"></div>
        <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[150px] pointer-events-none z-0"></div>

        {/* Quick Header Navigation for Mobile/Tablet users to quickly swap screen without list */}
        <div className="mb-4 block md:hidden bg-[#0a0f1d] border border-slate-800 rounded-xl p-2.5 max-w-[390px] w-full relative z-20">
          <label className="block text-[11px] text-slate-500 font-bold mb-1 ml-1 uppercase">Pilih Layar Desain:</label>
          <select 
            value={currentScreen}
            onChange={(e) => setCurrentScreen(e.target.value as AppScreen)}
            className="w-full bg-[#03060c] text-emerald-400 border border-slate-800 rounded-lg p-2 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-emerald-500"
          >
            {screensIndex.map(s => (
              <option key={s.id} value={s.id}>{s.number}. {s.name}</option>
            ))}
          </select>
        </div>

        {/* HIGH FIDELITY MOBILE PHONE EMULATOR WRAPPER */}
        <div className="relative z-10 w-full flex justify-center">
          <PhoneFrame>
            
            {/* 1. SPLASH SCREEN */}
            {currentScreen === 'SPLASH' && (
              <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#0C1220] via-[#080B13] to-[#05070D]">
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  {/* Glowing SFX Splash Logo */}
                  <div className="w-24 h-24 mb-6 rounded-3xl bg-slate-900 border-2 border-emerald-500/40 relative flex flex-col items-center justify-center shadow-[0_0_50px_rgba(16,185,129,0.15)] animate-bounce">
                    <span className="text-3xl font-black tracking-widest text-emerald-400 font-sans">SFX</span>
                    <span className="text-[9px] text-[#00F5A0] font-mono tracking-[4px] mt-0.5 py-0.5 px-2 bg-emerald-500/10 rounded-full font-bold">SPACE</span>
                    <div className="absolute -inset-0.5 bg-emerald-500 rounded-3xl filter blur opacity-20 -z-10 animate-pulse"></div>
                  </div>
                  
                  <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">
                    SFX <span className="text-[#10B981]">SPACE</span>
                  </h2>
                  <p className="text-slate-400 text-sm mt-2 max-w-[220px]">
                    Connect. Share. Grow.
                  </p>
                </div>
                
                <div className="pb-6 flex flex-col gap-3">
                  <p className="text-[11px] text-slate-500 text-center font-serif italic mb-2">
                    "The Best Place To Grow As A Trader"
                  </p>
                  <button 
                    onClick={() => setCurrentScreen('ONBOARDING_1')}
                    className="w-full bg-[#10B981] hover:bg-emerald-500 text-slate-950 font-bold py-3.5 px-4 rounded-xl text-xs transition duration-200 cursor-pointer flex items-center justify-center gap-2 shadow-[0_12px_24px_-8px_rgba(16,185,129,0.5)]"
                  >
                    <span>Masuk ke Onboarding</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => setCurrentScreen('LOGIN')}
                    className="w-full bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold py-3 px-4 rounded-xl text-xs border border-slate-800/60 text-center"
                  >
                    Lewati & Login Langsung
                  </button>
                </div>
              </div>
            )}


            {/* 2. ONBOARDING 1 */}
            {currentScreen === 'ONBOARDING_1' && (
              <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#0c1220] via-[#080b13] to-[#04060d]">
                {/* Header */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 bg-[#10B981] text-slate-950 rounded flex items-center justify-center text-[10px] font-black font-display shadow-sm shadow-emerald-500/20">S</div>
                    <span className="text-[11px] font-bold text-white tracking-widest font-display">SFX SPACE</span>
                  </div>
                  <button 
                    onClick={() => setCurrentScreen('LOGIN')}
                    className="text-xs text-slate-400 hover:text-white font-medium transition"
                  >
                    Lewati
                  </button>
                </div>

                {/* Subtitle / Big Title */}
                <div className="my-auto py-4">
                  <div className="relative w-full aspect-square max-w-[210px] mx-auto mb-8 flex items-center justify-center">
                    {/* Ring Visual Mock */}
                    <div className="absolute inset-0 rounded-full border border-emerald-500/10 flex items-center justify-center">
                      <div className="w-[140px] h-[140px] rounded-full border border-dashed border-emerald-500/20 flex items-center justify-center">
                        <div className="w-20 h-20 rounded-full bg-emerald-500/10 flex items-center justify-center shadow-inner">
                          <Users className="w-8 h-8 text-emerald-400" />
                        </div>
                      </div>
                    </div>
                    {/* Tiny user bubbles rotating around matching screenshot */}
                    <div className="absolute top-4 left-6 w-10 h-10 rounded-full overflow-hidden border-2 border-emerald-500 shadow-lg">
                      <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80" className="object-cover w-full h-full" alt="avatar" />
                    </div>
                    <div className="absolute bottom-5 right-4 w-9 h-9 rounded-full overflow-hidden border-2 border-teal-400 shadow-lg">
                      <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80" className="object-cover w-full h-full" alt="avatar" />
                    </div>
                    <div className="absolute bottom-2 left-6 w-8 h-8 rounded-full overflow-hidden border border-emerald-300 shadow-lg">
                      <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=80&q=80" className="object-cover w-full h-full" alt="avatar" />
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-white tracking-tight leading-snug font-display">
                    Temukan <br />
                    Komunitas Trader <br />
                    <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent font-extrabold">Terbaik</span>
                  </h3>
                  <p className="text-slate-400 text-xs mt-3 leading-relaxed font-sans">
                    Bergabung, terhubung, dan tumbuh bersama trader lainnya secara kolaboratif demi profit konsisten.
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-900/40">
                  {/* Dots indicator */}
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                  </div>
                  
                  {/* Arrow Action Button */}
                  <button 
                    onClick={() => setCurrentScreen('ONBOARDING_2')}
                    className="w-11 h-11 rounded-full bg-gradient-to-r from-[#10B981] to-emerald-400 text-[#0c1220] flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4 text-slate-950 font-bold" strokeWidth={3} />
                  </button>
                </div>
              </div>
            )}


            {/* 3. ONBOARDING 2 */}
            {currentScreen === 'ONBOARDING_2' && (
              <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#0c1220] via-[#080b13] to-[#04060d]">
                {/* Header */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 bg-[#10B981] text-slate-950 rounded flex items-center justify-center text-[10px] font-black font-display shadow-sm shadow-emerald-500/20">S</div>
                    <span className="text-[11px] font-bold text-white tracking-widest font-display">SFX SPACE</span>
                  </div>
                  <button 
                    onClick={() => setCurrentScreen('LOGIN')}
                    className="text-xs text-slate-400 hover:text-white font-medium transition"
                  >
                    Lewati
                  </button>
                </div>

                {/* Main Content Info */}
                <div className="my-auto py-2">
                  <div className="mb-6 scale-95 origin-center">
                    {/* Embedded interactive mini chart inside onboarding! */}
                    <ChartWidget 
                      pair="XAUUSD" 
                      action="BUY LIMIT" 
                      chartPath="M 10 110 L 60 120 L 120 70 L 180 50 L 240 100 L 300 70 L 380 30"
                      showDetails={false} 
                    />
                  </div>

                  <h3 className="text-2xl font-black text-white tracking-tight leading-snug font-display">
                    Berbagi Insight <br />
                    dan <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent font-extrabold">Outlook</span>
                  </h3>
                  <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                    Bagikan analisa, strategi teknikal, dan outlook market forex atau crypto Anda secara instan dengan mudah ke sesama rekan.
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-900/40">
                  {/* Dots indicator */}
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                    <span className="w-5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                  </div>
                  
                  {/* Arrow Action Button */}
                  <button 
                    onClick={() => setCurrentScreen('ONBOARDING_3')}
                    className="w-11 h-11 rounded-full bg-gradient-to-r from-[#10B981] to-emerald-400 text-[#0c1220] flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4 text-slate-950 font-bold" strokeWidth={3} />
                  </button>
                </div>
              </div>
            )}


            {/* 4. ONBOARDING 3 */}
            {currentScreen === 'ONBOARDING_3' && (
              <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#0c1220] via-[#080b13] to-[#04060d]">
                {/* Header */}
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-1.5">
                    <div className="w-6 h-6 bg-[#10B981] text-slate-950 rounded flex items-center justify-center text-[10px] font-black font-display shadow-sm shadow-emerald-500/20">S</div>
                    <span className="text-[11px] font-bold text-white tracking-widest font-display">SFX SPACE</span>
                  </div>
                  <button 
                    onClick={() => setCurrentScreen('LOGIN')}
                    className="text-xs text-slate-400 hover:text-white font-medium transition"
                  >
                    Lewati
                  </button>
                </div>

                {/* Main Content Area */}
                <div className="my-auto py-2">
                  {/* Message rows mockups inside onboarding */}
                  <div className="space-y-3 mb-6">
                    <div className="bg-[#0f172a] p-3 rounded-2xl border border-slate-800/80 max-w-[230px] ml-auto shadow-md">
                      <p className="text-[10px] text-emerald-400 font-bold font-mono uppercase mb-0.5">TraderK • SG 🇸🇬</p>
                      <p className="text-[10.5px] text-white">Bro, mau tanya area demand EURUSD valid?</p>
                    </div>
                    <div className="bg-emerald-500/10 p-3 rounded-2xl border border-emerald-500/20 max-w-[210px] mr-auto shadow-md">
                      <p className="text-[10px] text-teal-300 font-bold font-display uppercase mb-0.5">Samudra Ost • ID 🇮🇩</p>
                      <p className="text-[10.5px] text-white">Sangat valid bro, resist breakout retest zone.</p>
                    </div>
                  </div>

                  <h3 className="text-2xl font-black text-white tracking-tight leading-snug font-display">
                    Belajar Bersama <br />
                    <span className="bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent font-extrabold">Trader Lain</span>
                  </h3>
                  <p className="text-slate-400 text-xs mt-3 leading-relaxed">
                    Diskusi, tanya jawab, sharing, dan belajar bareng komunitas trader terpercaya setiap hari dengan data real-time.
                  </p>
                </div>

                {/* Footer Controls */}
                <div className="flex justify-between items-center pt-4 border-t border-slate-900/40">
                  {/* Dots indicator */}
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-800" />
                    <span className="w-5 h-1.5 rounded-full bg-gradient-to-r from-emerald-500 to-teal-400" />
                  </div>
                  
                  {/* Arrow Action Button */}
                  <button 
                    onClick={() => setCurrentScreen('LOGIN')}
                    className="w-11 h-11 rounded-full bg-gradient-to-r from-[#10B981] to-emerald-400 text-[#0c1220] flex items-center justify-center shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95 transition cursor-pointer"
                  >
                    <ArrowRight className="w-4 h-4 text-slate-950 font-bold" strokeWidth={3} />
                  </button>
                </div>
              </div>
            )}


            {/* 5. LOGIN SCREEN */}
            {currentScreen === 'LOGIN' && (
              <div className="flex-1 flex flex-col justify-between p-6 bg-gradient-to-b from-[#0c1220] via-[#080b13] to-[#04060d]">
                <div className="my-auto space-y-6">
                  {/* Header Logo */}
                  <div className="flex flex-col items-center text-center">
                    <div className="w-14 h-14 mb-3 rounded-2xl bg-[#0f172a] border border-emerald-500/25 flex flex-col items-center justify-center shadow-[0_4px_20px_rgba(16,185,129,0.1)]">
                      <span className="text-xl font-black tracking-widest text-[#10B981] font-display">SFX</span>
                    </div>
                    <h2 className="text-xl font-extrabold text-white font-display">Selamat Datang Kembali 👋</h2>
                    <p className="text-[11.5px] text-slate-400 mt-1">Login untuk mengakses komunitas premium kami</p>
                  </div>

                  {/* Input form */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-[10.5px] font-bold text-emerald-400/80 uppercase tracking-widest mb-1.5 font-mono">Email atau Username</label>
                      <input 
                        type="text" 
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        placeholder="masukkan email atau username"
                        className="w-full bg-[#03060c] border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-550 focus:outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/55 transition"
                      />
                    </div>

                    <div>
                      <div className="flex justify-between mb-1.5">
                        <label className="block text-[10.5px] font-bold text-emerald-400/80 uppercase tracking-widest font-mono">Password</label>
                        <a href="#" onClick={(e) => e.preventDefault()} className="text-[11px] text-[#10B981] hover:underline font-semibold">Lupa Password?</a>
                      </div>
                      <input 
                        type="password" 
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        placeholder="masukkan password"
                        className="w-full bg-[#03060c] border border-slate-800/80 rounded-xl px-4 py-3 text-xs text-white placeholder-slate-550 focus:outline-none focus:border-[#10B981] focus:ring-1 focus:ring-[#10B981]/55 transition"
                      />
                    </div>

                    {/* Remember me */}
                    <div className="flex items-center justify-between pt-0.5">
                      <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer user-select-none">
                        <input type="checkbox" defaultChecked className="rounded border-slate-800 text-[#10B981] focus:ring-[#10B981] bg-slate-900 w-4 h-4 cursor-pointer" />
                        <span className="font-medium text-slate-300">Ingat saya</span>
                      </label>
                    </div>
                  </div>

                  {/* Sign in actions */}
                  <div className="space-y-3">
                    <button 
                      onClick={() => setCurrentScreen('SETUP_PROFILE')}
                      className="w-full bg-gradient-to-r from-emerald-500 to-teal-400 text-[#0c1220] font-extrabold py-3.5 px-4 rounded-xl text-xs transition-all duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer text-center shadow-[0_4px_20px_rgba(16,185,129,0.2)]"
                    >
                      Login Akun
                    </button>
                    
                    <div className="relative flex py-2 items-center">
                      <div className="flex-grow border-t border-slate-800/80"></div>
                      <span className="flex-shrink mx-3 text-[9.5px] text-slate-500 uppercase font-mono tracking-widest">atau masuk dengan</span>
                      <div className="flex-grow border-t border-slate-800/80"></div>
                    </div>

                    <button 
                      onClick={() => setCurrentScreen('HOME_FEED')}
                      className="w-full bg-[#090d16] hover:bg-slate-900 text-slate-350 hover:text-white font-bold py-3 px-4 rounded-xl text-xs border border-slate-800/65 flex items-center justify-center gap-2 transition"
                    >
                      {/* Simulated Google Logo */}
                      <span className="font-black text-red-500 font-sans text-xs">G</span>
                      <span>Lanjutkan dengan Google</span>
                    </button>
                  </div>
                </div>

                <div className="text-center pt-4 border-t border-slate-900/60">
                  <p className="text-xs text-slate-400">
                    Belum punya akun?{' '}
                    <button 
                      onClick={() => setCurrentScreen('REGISTER')}
                      className="text-[#10B981] font-extrabold hover:underline"
                    >
                      Daftar gratis
                    </button>
                  </p>
                </div>
              </div>
            )}


            {/* 6. REGISTER SCREEN */}
            {currentScreen === 'REGISTER' && (
              <div className="flex-1 flex flex-col justify-between p-5 bg-gradient-to-b from-[#0c1220] via-[#080b13] to-[#04060d]">
                <div className="my-auto space-y-4">
                  {/* Header */}
                  <div>
                    <h2 className="text-lg font-black text-white font-display">Buat Akun Baru</h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">Gabung untuk bersinergi dan berdiskusi secara profesional</p>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-3">
                    <div>
                      <label className="block text-[9.5px] font-bold text-emerald-450/80 uppercase tracking-widest mb-1 font-mono">Nama Lengkap</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: Samudra Ost"
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        className="w-full bg-[#03060c] border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#10B981] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[9.5px] font-bold text-emerald-450/80 uppercase tracking-widest mb-1 font-mono">Username</label>
                      <input 
                        type="text" 
                        placeholder="Contoh: samudra_ost"
                        value={regUsername}
                        onChange={(e) => setRegUsername(e.target.value)}
                        className="w-full bg-[#03060c] border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#10B981] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[9.5px] font-bold text-emerald-450/80 uppercase tracking-widest mb-1 font-mono">Email</label>
                      <input 
                        type="email" 
                        placeholder="Contoh: samudra@gmail.com"
                        value={regEmail}
                        onChange={(e) => setRegEmail(e.target.value)}
                        className="w-full bg-[#03060c] border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#10B981] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[9.5px] font-bold text-emerald-450/80 uppercase tracking-widest mb-1 font-mono">Password</label>
                      <input 
                        type="password" 
                        placeholder="Min 8 karakter"
                        value={regPassword}
                        onChange={(e) => setRegPassword(e.target.value)}
                        className="w-full bg-[#03060c] border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#10B981] transition"
                      />
                    </div>

                    <div>
                      <label className="block text-[9.5px] font-bold text-emerald-450/80 uppercase tracking-widest mb-1 font-mono">Konfirmasi Password</label>
                      <input 
                        type="password" 
                        placeholder="Ulangi password"
                        value={regConfirmPassword}
                        onChange={(e) => setRegConfirmPassword(e.target.value)}
                        className="w-full bg-[#03060c] border border-slate-800 rounded-lg px-3.5 py-2.5 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-[#10B981] transition"
                      />
                    </div>

                    <label className="flex items-start gap-2 text-[10px] text-slate-400 pt-1 cursor-pointer">
                      <input type="checkbox" defaultChecked className="mt-0.5 rounded border-slate-800 text-[#10B981] bg-[#03060c] w-3.5 h-3.5" />
                      <span className="leading-tight text-slate-300">Saya setuju dengan <strong className="text-emerald-400">Syarat & Ketentuan</strong> serta Kebijakan Privasi SFX.</span>
                    </label>
                  </div>

                  {/* Actions */}
                  <button 
                    onClick={() => {
                      if (!regEmail) setRegEmail('samudra_ost@gmail.com');
                      setCurrentScreen('VERIFICATION');
                    }}
                    className="w-full bg-gradient-to-r from-emerald-500 to-teal-400 text-[#0c1220] font-extrabold py-3 px-4 rounded-xl text-xs transition duration-200 hover:brightness-110 active:scale-[0.98] cursor-pointer text-center shadow-[0_4px_20px_rgba(16,185,129,0.15)]"
                  >
                    Daftar Akun
                  </button>
                </div>

                <div className="text-center pt-3 border-t border-[#1e293b]/40 text-xs">
                  <p className="text-slate-400">
                    Sudah memiliki akun?{' '}
                    <button 
                      onClick={() => setCurrentScreen('LOGIN')}
                      className="text-[#10B981] font-bold hover:underline font-display"
                    >
                      Login Di Sini
                    </button>
                  </p>
                </div>
              </div>
            )}


            {/* 7. EMAIL VERIFICATION SCREEN */}
            {currentScreen === 'VERIFICATION' && (
              <div className="flex-1 flex flex-col justify-between p-6 bg-[#080B14]">
                {/* Back Link */}
                <button 
                  onClick={() => setCurrentScreen('REGISTER')} 
                  className="self-start text-xs text-slate-400 flex items-center gap-1 hover:text-white"
                >
                  <ArrowLeft className="w-4 h-4" /> Kembali
                </button>

                <div className="my-auto space-y-6 text-center">
                  {/* Lock Message Graphic */}
                  <div className="relative w-20 h-20 mx-auto bg-emerald-500/10 rounded-full flex items-center justify-center border border-emerald-500/20">
                    <div className="absolute inset-0 bg-emerald-500/5 rounded-full animate-ping"></div>
                    <span className="text-3xl">📧</span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-white">Verifikasi Email Anda</h3>
                    <p className="text-xs text-slate-400 mt-2 max-w-[240px] mx-auto leading-relaxed">
                      Kami telah mengirimkan kode verifikasi berupa 6 digit angka ke alamat email:
                      <br />
                      <strong className="text-white text-[11px] font-mono mt-1 block">{regEmail || 'example@email.com'}</strong>
                    </p>
                  </div>

                  {/* Numeric verification fields widget matching design */}
                  <div className="flex justify-center gap-2">
                    {verificationCode.map((char, index) => (
                      <input
                        key={index}
                        type="text"
                        maxLength={1}
                        value={char}
                        onChange={(e) => {
                          const val = e.target.value;
                          const nextCode = [...verificationCode];
                          nextCode[index] = val;
                          setVerificationCode(nextCode);
                        }}
                        className="w-10 h-12 bg-slate-900 border border-slate-800 text-center rounded-xl text-emerald-400 font-bold font-mono text-base focus:border-emerald-550 focus:ring-1 focus:ring-emerald-500 outline-none"
                      />
                    ))}
                  </div>

                  <div>
                    <span className="text-[11px] text-slate-500 block">Kirim ulang kode verifikasi dalam</span>
                    <span className="text-xs text-emerald-400 font-mono font-bold mt-1 block">00:45</span>
                  </div>
                </div>

                <button 
                  onClick={() => setCurrentScreen('SETUP_PROFILE')}
                  className="w-full bg-[#10B981] hover:bg-emerald-500 text-slate-950 font-bold py-3.5 px-4 rounded-xl text-[12.5px] transition duration-200 cursor-pointer text-center"
                >
                  Verifikasi
                </button>
              </div>
            )}


            {/* 8. SETUP PROFILE SCREEN */}
            {currentScreen === 'SETUP_PROFILE' && (
              <div className="flex-1 flex flex-col justify-between p-5 bg-[#080B14] scrollbar-thin">
                <div>
                  {/* Top Bar Back */}
                  <button onClick={() => setCurrentScreen('VERIFICATION')} className="text-neutral-400 hover:text-white flex items-center gap-1 text-xs">
                    <ArrowLeft className="w-3.5 h-3.5" /> Kembali
                  </button>

                  <div className="mt-4 mb-5">
                    <h2 className="text-lg font-black text-white">Lengkapi Profil Anda</h2>
                    <p className="text-[11px] text-slate-400 mt-0.5">Lengkapi data diri dan minat untuk pengalaman terbaik</p>
                  </div>

                  {/* Interactive Profile Picture upload visual */}
                  <div className="flex flex-col items-center mb-5">
                    <div className="relative group">
                      <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#10B981] bg-slate-900 shadow-md">
                        <img src={profileAvatar} className="w-full h-full object-cover" alt="Profile avatar" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-[#10B981] text-slate-950 rounded-full p-1.5 border-2 border-slate-950">
                        <Plus className="w-3.5 h-3.5 font-bold" />
                      </div>
                    </div>
                    {/* Pre-selectable alternative visual portraits list bar */}
                    <div className="flex items-center gap-2 mt-3.5">
                      <span className="text-[10px] text-zinc-500 uppercase font-bold mr-1">Pilih Avatar:</span>
                      {[
                        'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=100&q=80',
                        'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80',
                        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
                        'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=100&q=80'
                      ].map((img, i) => (
                        <button
                          key={i}
                          onClick={() => setProfileAvatar(img)}
                          className={`w-7 h-7 rounded-full overflow-hidden border transition ${
                            profileAvatar === img ? 'border-emerald-400 scale-110' : 'border-slate-800'
                          }`}
                        >
                          <img src={img} className="w-full h-full object-cover" alt="Avatar option" />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Form fields */}
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Nama Lengkap</label>
                      <input 
                        type="text" 
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        placeholder="Masukkan nama lengkap"
                        className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Username</label>
                      <input 
                        type="text" 
                        value={profileUsername}
                        onChange={(e) => setProfileUsername(e.target.value)}
                        placeholder="Masukkan username"
                        className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3.5 py-2 text-xs text-white font-mono outline-none focus:border-emerald-500"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1">Bio</label>
                      <textarea
                        value={profileBio}
                        onChange={(e) => setProfileBio(e.target.value)}
                        placeholder="Ceritakan tentang diri Anda sebagai trader..."
                        rows={2}
                        className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3.5 py-2 text-xs text-white outline-none focus:border-emerald-500 resize-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1 font-sans">Negara</label>
                      <select 
                        value={profileCountry}
                        onChange={(e) => setProfileCountry(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-850 rounded-lg px-3 py-2 text-xs text-white outline-none"
                      >
                        <option value="Indonesia">🇮🇩 Indonesia</option>
                        <option value="Singapore">🇸🇬 Singapore</option>
                        <option value="Malaysia">🇲🇾 Malaysia</option>
                        <option value="USA">🇺🇸 United States</option>
                      </select>
                    </div>

                    {/* Interest Tag Items */}
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase mb-1.5">Minat</label>
                      <div className="flex flex-wrap gap-1.5">
                        {['Trading', 'Investasi', 'Forex', 'Crypto', 'Stocks', 'Commodity'].map(tag => {
                          const isSel = profileInterests.includes(tag);
                          return (
                            <button
                              key={tag}
                              onClick={() => {
                                if (isSel) {
                                  setProfileInterests(prev => prev.filter(p => p !== tag));
                                } else {
                                  setProfileInterests(prev => [...prev, tag]);
                                }
                              }}
                              className={`text-[10px] px-2.5 py-1 rounded-full border font-bold transition flex items-center gap-1 ${
                                isSel 
                                  ? 'bg-emerald-500/25 text-emerald-300 border-emerald-500/40' 
                                  : 'bg-slate-950 text-slate-500 border-slate-800'
                              }`}
                            >
                              <span>{tag}</span>
                              {isSel ? <Check className="w-2.5 h-2.5" /> : <span>+</span>}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-900">
                  <button 
                    onClick={() => {
                      // Apply changes to current user state mock
                      mockUsers.current = {
                        ...mockUsers.current,
                        avatar: profileAvatar,
                        name: profileName,
                        username: profileUsername,
                        bio: profileBio,
                        country: profileCountry,
                        interests: profileInterests
                      };
                      setCurrentScreen('HOME_FEED');
                    }}
                    className="w-full bg-[#10B981] hover:bg-emerald-500 text-slate-950 font-bold py-3 px-4 rounded-xl text-xs transition duration-200 cursor-pointer text-center"
                  >
                    Simpan & Lanjut
                  </button>
                </div>
              </div>
            )}


            {/* 9. HOME FEED SCREEN */}
            {currentScreen === 'HOME_FEED' && (
              <div className="flex-1 flex flex-col justify-between bg-[#080B14]">
                {/* Header Navbar */}
                <div className="bg-slate-950/80 backdrop-blur-md sticky top-0 z-30 px-4 py-3 border-b border-slate-900 flex justify-between items-center">
                  <div className="flex items-center gap-1.5 cursor-pointer" onClick={() => setCurrentScreen('SPLASH')}>
                    <span className="text-md font-black tracking-widest text-[#10B981] font-display">SFX</span>
                    <span className="text-[8px] bg-slate-900 font-bold px-1.5 py-0.5 text-zinc-400 rounded">SPACE</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <button 
                      onClick={() => setBookmarkedOnly(!bookmarkedOnly)}
                      className={`p-1.5 rounded-lg border transition ${
                        bookmarkedOnly ? 'bg-amber-500/20 text-amber-400 border-amber-500/30' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}
                      title="Filter Bookmarks"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                    {/* Notification Alert Icon Bell with Badge */}
                    <button onClick={() => setCurrentScreen('NOTIFICATIONS')} className="relative p-1.5 bg-slate-900 border border-slate-800 rounded-lg text-slate-400 hover:text-white">
                      <Bell className="w-4 h-4" />
                      {notifications.some(n => !n.read) && (
                        <span className="absolute top-1 right-1 w-2 h-2 bg-emerald-400 rounded-full animate-ping"></span>
                      )}
                    </button>
                    {/* Avatar directly linked into setup/profile */}
                    <button 
                      onClick={() => setCurrentScreen('USER_PROFILE')} 
                      className="w-7 h-7 rounded-full overflow-hidden border border-emerald-500/30"
                    >
                      <img src={profileAvatar} className="w-full h-full object-cover" alt="Me" />
                    </button>
                  </div>
                </div>

                {/* Main Content Feed Area */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {/* Search Bar matching design */}
                  <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                      <Search className="h-3.5 w-3.5 text-slate-500" />
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Cari outlook, pair (e.g. XAUUSD)..."
                      className="w-full bg-slate-900/90 border border-slate-850 rounded-xl pl-9 pr-4 py-2 text-xs text-white placeholder-slate-550 outline-none focus:border-emerald-500"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="absolute inset-y-0 right-0 flex items-center pr-3">
                        <X className="w-3.5 h-3.5 text-slate-500 hover:text-white" />
                      </button>
                    )}
                  </div>

                  {/* Stories Slider Widget */}
                  <div>
                    <h5 className="text-[10px] uppercase tracking-wider font-bold text-slate-500 mb-2.5">Stories Terbaru</h5>
                    <div className="flex gap-2.5 overflow-x-auto pb-1 scrollbar-none">
                      {/* Your Story */}
                      <div className="flex flex-col items-center shrink-0">
                        <div className="relative">
                          <button 
                            onClick={() => setCurrentScreen('SETUP_PROFILE')}
                            className="w-11 h-11 rounded-full overflow-hidden border-2 border-slate-800"
                          >
                            <img src={profileAvatar} className="w-full h-full object-cover" alt="You" />
                          </button>
                          <div className="absolute -bottom-0.5 -right-0.5 bg-[#10B981] text-slate-950 rounded-full p-0.5 border border-slate-950">
                            <Plus className="w-2.5 h-2.5 font-bold" />
                          </div>
                        </div>
                        <span className="text-[9.5px] font-medium text-slate-400 mt-1">Cerita Anda</span>
                      </div>

                      {/* Other dynamic mock users stories */}
                      {Object.values(mockUsers).filter(u => u.id !== 'current').map(usr => (
                        <div 
                          key={usr.id} 
                          onClick={() => {
                            if (usr.id === 'user_rizkyfx') setCurrentScreen('USER_PROFILE');
                          }}
                          className="flex flex-col items-center shrink-0 cursor-pointer"
                        >
                          <div className="w-11 h-11 rounded-full p-0.5 border-2 border-emerald-500 flex items-center justify-center">
                            <img src={usr.avatar} className="w-full h-full object-cover rounded-full" alt={usr.name} />
                          </div>
                          <span className="text-[9.5px] font-medium text-slate-400 mt-1">{usr.name}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Posts Lists Cards */}
                  <div className="space-y-4">
                    {filteredPosts.length === 0 ? (
                      <div className="text-center py-8 bg-slate-900/40 rounded-xl border border-slate-850">
                        <p className="text-xs text-slate-500 font-mono">Setup outlook tidak ditemukan.</p>
                      </div>
                    ) : (
                      filteredPosts.map(post => {
                        const isMe = post.userId === 'user_me';
                        return (
                          <div key={post.id} className="bg-slate-900/60 border border-slate-850/80 rounded-2xl p-3.5 space-y-3">
                            {/* Card Top Creator detail */}
                            <div className="flex justify-between items-center">
                              <div 
                                onClick={() => {
                                  if (post.userId === 'user_rizkyfx') {
                                    setCurrentScreen('USER_PROFILE');
                                  }
                                }}
                                className="flex items-center gap-2.5 cursor-pointer"
                              >
                                <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-800">
                                  <img src={isMe ? profileAvatar : post.user.avatar} className="w-full h-full object-cover" alt="Avatar" />
                                </div>
                                <div>
                                  <div className="text-xs font-bold text-white flex items-center gap-1">
                                    <span>{isMe ? profileName : post.user.name}</span>
                                    {isMe && <span className="text-[8px] bg-emerald-500/15 text-emerald-400 px-1 rounded font-bold uppercase">Owner</span>}
                                  </div>
                                  <span className="text-[9.5px] text-slate-550 font-mono">@{isMe ? profileUsername : post.user.username} • {post.timeAgo}</span>
                                </div>
                              </div>
                              <button className="text-slate-600 hover:text-white">•••</button>
                            </div>

                            {/* Action badge info */}
                            <div>
                              <p className="text-xs text-slate-350 leading-relaxed font-sans">
                                {post.content}
                              </p>
                            </div>

                            {/* Built-in Custom chart visualization match screenshot! */}
                            <div 
                              onClick={() => {
                                setActivePostId(post.id);
                                setCurrentScreen('DETAIL_POST');
                              }}
                              className="cursor-pointer transition hover:opacity-95"
                            >
                              <ChartWidget 
                                pair={post.pair} 
                                action={post.action} 
                                chartPath={post.chartPath}
                              />
                            </div>

                            {/* Tags list */}
                            <div className="flex flex-wrap gap-1.5 pt-1.5">
                              {post.tags.map(tag => (
                                <span key={tag} className="text-[10px] text-emerald-400 font-mono font-medium">
                                  #{tag}
                                </span>
                              ))}
                            </div>

                            {/* Live interactions actions footer matching screen 9 details */}
                            <div className="flex items-center justify-between pt-2 border-t border-slate-850/50 text-[11px] text-slate-500 font-semibold font-mono">
                              <button 
                                onClick={() => toggleLike(post.id)}
                                className={`flex items-center gap-1.5 transition-colors ${post.isLikedByMe ? 'text-red-400' : 'hover:text-red-400 text-slate-400'}`}
                              >
                                <Heart className={`w-4 h-4 ${post.isLikedByMe ? 'fill-red-400 text-red-0' : ''}`} />
                                <span>{post.likes}</span>
                              </button>

                              <button 
                                onClick={() => {
                                  setActivePostId(post.id);
                                  setCurrentScreen('DETAIL_POST');
                                }}
                                className="flex items-center gap-1.5 hover:text-emerald-400 text-slate-400"
                              >
                                <MessageSquare className="w-4 h-4" />
                                <span>{post.commentsCount}</span>
                              </button>

                              <button 
                                onClick={() => {
                                  toggleBookmark(post.id);
                                  alert('Berhasil menyimpan outlook ' + post.pair);
                                }}
                                className={`flex items-center gap-1.5 transition-colors ${post.isBookmarkedByMe ? 'text-amber-400' : 'hover:text-amber-400 text-slate-400'}`}
                              >
                                <Bookmark className={`w-4 h-4 ${post.isBookmarkedByMe ? 'fill-amber-400 text-amber-0' : ''}`} />
                              </button>

                              <button 
                                onClick={() => {
                                  alert('Link disalin ke clipboard! Bagikan analisa anda ke luar.');
                                }}
                                className="flex items-center gap-1.5 hover:text-teal-400 text-slate-400"
                              >
                                <Share2 className="w-4 h-4" />
                                <span>{post.shares}</span>
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                {/* Persistent Bottom Tab Navigation Bar with safe icons check */}
                <div className="bg-slate-950 border-t border-slate-900 py-2 px-6 flex justify-between items-center relative z-20">
                  <button onClick={() => setCurrentScreen('HOME_FEED')} className="flex flex-col items-center gap-0.5 text-emerald-400">
                    <Home className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans font-bold">Beranda</span>
                  </button>

                  <button onClick={() => setCurrentScreen('CHAT_DM')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Komunitas</span>
                  </button>

                  {/* Quick Admin floating plus action tab */}
                  <button 
                    onClick={() => setCurrentScreen('DASHBOARD_OWNER')} 
                    className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-full flex items-center justify-center text-slate-950 shadow-lg -translate-y-2.5 active:scale-95"
                    title="Menu Owner & Rilis Target"
                  >
                    <Plus className="w-5 h-5 font-black" strokeWidth={3} />
                  </button>

                  <button onClick={() => setCurrentScreen('NOTIFICATIONS')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <Bell className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Notifikasi</span>
                  </button>

                  <button onClick={() => setCurrentScreen('USER_PROFILE')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <User className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Profil</span>
                  </button>
                </div>
              </div>
            )}


            {/* 10. DETAIL POST SCREEN */}
            {currentScreen === 'DETAIL_POST' && (
              <div className="flex-1 flex flex-col justify-between bg-[#080B14]">
                {/* Header back */}
                <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-900 flex justify-between items-center sticky top-0 z-30">
                  <button 
                    onClick={() => setCurrentScreen('HOME_FEED')} 
                    className="text-slate-400 hover:text-white flex items-center gap-1.5 text-xs font-semibold"
                  >
                    <ArrowLeft className="w-4 h-4" /> Kembali
                  </button>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider">Post Detail</h4>
                  <div className="w-6 h-6"></div>
                </div>

                {/* Content area: Scrollable details */}
                <div className="flex-grow overflow-y-auto p-4 space-y-4">
                  {(() => {
                    const post = posts.find(p => p.id === activePostId) || posts[0];
                    const isMe = post.userId === 'user_me';
                    return (
                      <div className="space-y-4">
                        {/* Author details */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <div className="w-9 h-9 rounded-full overflow-hidden border border-slate-800">
                              <img src={isMe ? profileAvatar : post.user.avatar} className="w-full h-full object-cover" alt="Author" />
                            </div>
                            <div>
                              <div className="text-xs font-bold text-white flex items-center gap-1">
                                <span>{isMe ? profileName : post.user.name}</span>
                                {isMe && <span className="text-[8px] bg-emerald-500/10 text-emerald-400 px-1 rounded font-bold uppercase">Owner</span>}
                              </div>
                              <span className="text-[9.5px] text-zinc-500 font-mono">@{isMe ? profileUsername : post.user.username} • {post.timeAgo}</span>
                            </div>
                          </div>
                          <span className="bg-[#10B981]/15 border border-emerald-500/20 text-emerald-400 font-bold text-[9px] px-2 py-0.5 rounded-full uppercase">
                            Outlook
                          </span>
                        </div>

                        {/* Analysis ContentText */}
                        <p className="text-xs text-slate-300 leading-relaxed font-sans">
                          {post.content}
                        </p>

                        {/* Chart card detail */}
                        <div>
                          <ChartWidget 
                            pair={post.pair} 
                            action={post.action} 
                            chartPath={post.chartPath}
                          />
                        </div>

                        {/* Shared stat badges */}
                        <div className="grid grid-cols-3 gap-2 text-center bg-slate-900/50 p-2 border border-slate-850/70 rounded-xl">
                          <div>
                            <span className="text-[9px] block text-zinc-500">Likes</span>
                            <span className="text-xs font-bold text-white font-mono">{post.likes}</span>
                          </div>
                          <div>
                            <span className="text-[9px] block text-zinc-500">Comments</span>
                            <span className="text-xs font-bold text-white font-mono">{comments.filter(c => c.postId === post.id).length}</span>
                          </div>
                          <div>
                            <span className="text-[9px] block text-zinc-500">Shares</span>
                            <span className="text-xs font-bold text-white font-mono">{post.shares}</span>
                          </div>
                        </div>

                        {/* Comments section title */}
                        <div className="pt-2 border-t border-slate-850">
                          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-0.5 mb-2.5">
                            Diskusi Komentar ({comments.filter(c => c.postId === post.id).length})
                          </h4>
                          
                          {/* Rich comments thread match list */}
                          <div className="space-y-3">
                            {comments.filter(c => c.postId === post.id).map(cmt => (
                              <div key={cmt.id} className="bg-slate-900/40 p-2.5 rounded-2xl border border-slate-850/50 space-y-1">
                                <div className="flex items-center justify-between">
                                  <div className="flex items-center gap-2">
                                    <img src={cmt.userAvatar} className="w-5 h-5 rounded-full object-cover" alt="Avatar" />
                                    <span className="text-[11px] font-bold text-white font-sans">
                                      {cmt.username === 'samudra_ost' ? profileName : cmt.username}
                                    </span>
                                    <span className="text-[10px] text-zinc-500 font-mono">@{cmt.username}</span>
                                  </div>
                                  <span className="text-[9px] text-[#10B981] font-mono">{cmt.timeAgo}</span>
                                </div>
                                <p className="text-[11px] text-slate-300 leading-relaxed font-sans pl-1">
                                  {cmt.content}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })()}
                </div>

                {/* Footer text comments compiler */}
                <div className="bg-slate-950 p-2.5 border-t border-slate-900 sticky bottom-0 sticky-safe z-30 flex items-center gap-2">
                  <input
                    type="text"
                    value={commentInput}
                    onChange={(e) => setCommentInput(e.target.value)}
                    placeholder="Tulis komentar kamu..."
                    className="flex-1 bg-slate-900 border border-slate-850 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-emerald-500"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleAddComment(activePostId);
                    }}
                  />
                  <button 
                    onClick={() => handleAddComment(activePostId)}
                    className="p-2 bg-[#10B981] hover:bg-emerald-500 text-slate-950 rounded-xl transition shadow-lg shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}


            {/* 11. CHAT / DM SCREEN */}
            {currentScreen === 'CHAT_DM' && (
              <div className="flex-1 flex flex-col justify-between bg-[#080B14]">
                {/* Navbar Header TraderK details */}
                <div className="bg-slate-950/95 border-b border-slate-900 px-4 py-3 sticky top-0 z-30 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <button onClick={() => setCurrentScreen('HOME_FEED')} className="text-slate-400 hover:text-white">
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    {/* TraderK Avatar Details */}
                    <div className="relative cursor-pointer" onClick={() => setCurrentScreen('USER_PROFILE')}>
                      <img src={mockUsers.traderk.avatar} className="w-8 h-8 rounded-full border border-slate-800 object-cover" alt="TraderK" />
                      <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border border-slate-950 block"></span>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide">TraderK</h4>
                      <span className="text-[9px] text-[#10B981] font-mono tracking-wider font-semibold">Online</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3.5 text-slate-400">
                    <button onClick={() => alert('Simulator Call: TraderK is sleeping in Singapore. Try again later!')} className="hover:text-emerald-400">
                      <Phone className="w-4 h-4" />
                    </button>
                    <button onClick={() => alert('Simulator Video: Video stream is inactive.')} className="hover:text-emerald-450">
                      <Video className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Conversation Body Lists */}
                <div className="flex-grow overflow-y-auto p-4 space-y-3 scrollbar-thin">
                  <div className="text-center py-2">
                    <span className="bg-slate-900 border border-slate-850 px-3 py-1 rounded-full text-[9px] font-mono text-zinc-500">
                      Hari ini, 10:30
                    </span>
                  </div>

                  {messages.map((m) => {
                    const isMe = m.senderId === 'user_me';
                    return (
                      <div key={m.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[260px] rounded-2xl p-3 ${
                          isMe 
                            ? 'bg-emerald-500/20 border border-emerald-500/25 text-white rounded-tr-none' 
                            : 'bg-slate-900/90 border border-slate-850 text-white rounded-tl-none'
                        }`}>
                          {m.text && <p className="text-xs leading-relaxed font-sans">{m.text}</p>}
                          
                          {/* Audio Voice Player Waveform simulator match screen 11 screenshot */}
                          {m.isVoice && (
                            <div className="flex items-center gap-2.5 py-1 min-w-[130px]">
                              <button 
                                onClick={() => {
                                  setIsPlayingVoice(!isPlayingVoice);
                                }}
                                className="w-7 h-7 rounded-full bg-[#10B981] text-slate-950 flex items-center justify-center cursor-pointer shadow-md"
                              >
                                {isPlayingVoice ? (
                                  <Square className="w-3 h-3 fill-slate-950" />
                                ) : (
                                  <Play className="w-3 h-3 fill-slate-950 translate-x-0.5" />
                                )}
                              </button>
                              <div className="flex-1 flex items-center gap-0.5">
                                {/* Visual Waveform lines bar */}
                                {[3, 6, 8, 4, 9, 2, 8, 4, 6, 7, 3, 5, 2, 4, 5, 8].map((lvl, index) => (
                                  <span 
                                    key={index} 
                                    className={`w-0.5 rounded-full ${
                                      isPlayingVoice ? 'bg-[#10B981] animate-pulse' : 'bg-zinc-600'
                                    }`}
                                    style={{ height: `${lvl * 2}px` }}
                                  />
                                ))}
                              </div>
                              <span className="text-[8.5px] font-mono text-slate-400">{m.voiceDuration}</span>
                            </div>
                          )}

                          <span className="text-[8px] font-mono text-slate-500 mt-1 block text-right">
                            {m.timestamp}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                  <div ref={chatEndRef}></div>
                </div>

                {/* Simulated Quick responses suggestions tags */}
                <div className="flex gap-2 px-4 py-1.5 overflow-x-auto bg-[#080B14] scrollbar-none border-t border-slate-900/30">
                  <button onClick={() => sendChatMessage('Support valid!')} className="text-[10px] px-2.5 py-1 bg-slate-900 rounded-full border border-slate-850 text-slate-350 shrink-0">
                    "Support valid!"
                  </button>
                  <button onClick={() => sendChatMessage('Target SL aman bang?')} className="text-[10px] px-2.5 py-1 bg-slate-900 rounded-full border border-slate-850 text-slate-350 shrink-0">
                    "Target SL aman bang?"
                  </button>
                  <button onClick={() => sendChatMessage('Terimakasih banyak infonya 📈')} className="text-[10px] px-2.5 py-1 bg-slate-900 rounded-full border border-slate-850 text-slate-350 shrink-0">
                    "Terimakasih banyak!"
                  </button>
                </div>

                {/* Message Compiler Input Bar */}
                <div className="bg-slate-950 border-t border-slate-900 p-2.5 flex items-center gap-2 relative z-20">
                  <button 
                    onClick={sendVoiceNote}
                    className="p-2 border border-slate-850 bg-slate-900 hover:bg-slate-800 text-[#10B981] hover:text-white rounded-xl transition shrink-0"
                    title="Simulasi Kirim Voice Note"
                  >
                    <Mic className="w-4 h-4" />
                  </button>
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ketik pesan..."
                    className="flex-1 bg-slate-900 border border-slate-850 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-600 outline-none focus:border-emerald-500"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') sendChatMessage();
                    }}
                  />
                  <button 
                    onClick={() => sendChatMessage()}
                    className="p-2 bg-[#10B981] text-slate-950 rounded-xl hover:bg-emerald-550 shrink-0 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}


            {/* 12. NOTIFICATIONS CENTER SCREEN */}
            {currentScreen === 'NOTIFICATIONS' && (
              <div className="flex-1 flex flex-col justify-between bg-[#080B14]">
                {/* Header navbar matching design */}
                <div className="bg-slate-950 border-b border-slate-900 px-4 py-3 flex items-center justify-between sticky top-0 z-30">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentScreen('HOME_FEED')} className="text-zinc-400 hover:text-white">
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Notifikasi</h3>
                  </div>

                  <button 
                    onClick={() => {
                      setNotifications(prev => prev.map(n => ({...n, read: true})));
                      alert('Semua notifikasi ditandai telah dibaca!');
                    }} 
                    className="text-[10px] text-emerald-400 hover:underline"
                  >
                    Tandai Semua Dibaca
                  </button>
                </div>

                {/* Tab selections matching screenshot: Semua | Interaksi | Sistem */}
                <div className="bg-slate-950 border-b border-slate-900/40 p-2 flex gap-1.5 relative z-20">
                  {(['Semua', 'Interaksi', 'Sistem'] as const).map(tab => {
                    const isSel = activeNotificationTab === tab;
                    return (
                      <button
                        key={tab}
                        onClick={() => setActiveNotificationTab(tab)}
                        className={`flex-1 py-1.5 rounded-lg text-[10.5px] font-bold tracking-wide transition ${
                          isSel 
                            ? 'bg-[#10B981] text-slate-950 shadow-md' 
                            : 'bg-slate-900 text-slate-400 border border-slate-850'
                        }`}
                      >
                        {tab}
                      </button>
                    );
                  })}
                </div>

                {/* Notifications Lists scrolling */}
                <div className="flex-grow overflow-y-auto p-4 space-y-2.5">
                  {notifications
                    .filter(n => activeNotificationTab === 'Semua' || n.category === activeNotificationTab)
                    .map(item => (
                      <div 
                        key={item.id} 
                        className={`p-3 rounded-2xl border transition-all ${
                          item.read 
                            ? 'bg-slate-900/30 border-slate-900/60 text-slate-400' 
                            : 'bg-slate-900/90 border-slate-800 text-white shadow-md'
                        }`}
                      >
                        <div className="flex gap-3 items-start">
                          <div className="relative">
                            <img 
                              src={item.sender?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=100&q=80'} 
                              className="w-8 h-8 rounded-full border border-slate-850 object-cover" 
                              alt="Sender avatar" 
                            />
                            {!item.read && (
                              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 bg-[#10B981] border border-slate-900 rounded-full"></span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[11px] leading-relaxed">
                              <strong className="text-white hover:underline cursor-pointer">{item.sender?.name}</strong>{' '}
                              {item.message}
                            </p>
                            <span className="text-[9.5px] text-[#10B981] font-mono mt-1 block">
                              {item.timeAgo}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}

                  {notifications.filter(n => activeNotificationTab === 'Semua' || n.category === activeNotificationTab).length === 0 && (
                    <div className="text-center py-10 bg-slate-900/30 rounded-xl border border-dashed border-slate-850 text-slate-500">
                      <p className="text-xs font-mono">Belum ada notifikasi baru.</p>
                    </div>
                  )}
                </div>

                {/* Fixed App Footer navigation bar */}
                <div className="bg-slate-950 border-t border-slate-900 py-2.5 px-6 flex justify-between items-center relative z-20">
                  <button onClick={() => setCurrentScreen('HOME_FEED')} className="flex flex-col items-center gap-0.5 text-slate-500">
                    <Home className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Beranda</span>
                  </button>

                  <button onClick={() => { setCurrentScreen('CHAT_DM') }} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Komunitas</span>
                  </button>

                  {/* Owner Plus floating controller shortcut */}
                  <button 
                    onClick={() => setCurrentScreen('DASHBOARD_OWNER')} 
                    className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-full flex items-center justify-center text-slate-950 shadow-lg -translate-y-2"
                  >
                    <Plus className="w-5 h-5 font-black" strokeWidth={3} />
                  </button>

                  <button onClick={() => setCurrentScreen('NOTIFICATIONS')} className="flex flex-col items-center gap-0.5 text-[#10B981]">
                    <Bell className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans font-bold">Notifikasi</span>
                  </button>

                  <button onClick={() => setCurrentScreen('USER_PROFILE')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <User className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Profil</span>
                  </button>
                </div>
              </div>
            )}


            {/* 13. USER PROFILE SCREEN */}
            {currentScreen === 'USER_PROFILE' && (
              <div className="flex-1 flex flex-col justify-between bg-[#080B14]">
                {/* Header back & navigation deck */}
                <div className="bg-slate-950/80 px-4 py-3 border-b border-slate-900 flex justify-between items-center sticky top-0 z-30">
                  <button onClick={() => setCurrentScreen('HOME_FEED')} className="text-zinc-550 hover:text-white flex items-center gap-1.5 text-xs font-semibold">
                    <ArrowLeft className="w-4 h-4" /> Kembali
                  </button>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">Profile - Rizkyfx</h4>
                  <button className="text-slate-400 hover:text-white" onClick={() => alert('Settings menu: Coming soon!')}>
                    <Settings className="w-4 h-4" />
                  </button>
                </div>

                {/* Internal User details scroll container */}
                <div className="flex-grow overflow-y-auto">
                  
                  {/* Top glowing graphic header matching user profile banner details */}
                  <div className="relative h-24 bg-gradient-to-r from-emerald-900/30 to-slate-900 border-b border-slate-900 flex items-end px-4 pb-2">
                    <div className="absolute top-3 right-3 bg-emerald-500/10 border border-emerald-500/20 text-[#10B981] font-bold text-[8px] font-mono py-0.5 px-2 rounded-full uppercase">
                      PRO Trader
                    </div>
                  </div>

                  {/* Profile Info Summary section card */}
                  <div className="px-4 -mt-10 relative space-y-3.5">
                    {/* Portrait Avatar alignment */}
                    <div className="flex justify-between items-end">
                      <div className="w-20 h-20 rounded-2xl overflow-hidden border-2 border-[#10B981] bg-slate-900 shadow-xl">
                        <img src={mockUsers.rizkyfx.avatar} className="w-full h-full object-cover" alt="Rizkyfx" />
                      </div>
                      <div className="flex gap-1.5">
                        <button 
                          onClick={() => {
                            // Toggle follow state
                            mockUsers.rizkyfx.isFollowing = !mockUsers.rizkyfx.isFollowing;
                            alert(mockUsers.rizkyfx.isFollowing ? 'Mengikuti Rizkyfx!' : 'Batal mengikuti Rizkyfx!');
                          }}
                          className={`px-3 py-1.5 rounded-lg text-[10.5px] font-bold transition ${
                            mockUsers.rizkyfx.isFollowing 
                              ? 'bg-slate-900/50 border border-slate-800 text-emerald-400' 
                              : 'bg-[#10B981] text-slate-950 font-bold hover:bg-emerald-500'
                          }`}
                        >
                          {mockUsers.rizkyfx.isFollowing ? 'Mengikuti ✔' : 'Ikuti +'}
                        </button>
                        <button 
                          onClick={() => setCurrentScreen('CHAT_DM')} 
                          className="px-3 py-1.5 bg-slate-900 text-slate-350 border border-slate-800 rounded-lg text-[10.5px] font-bold hover:text-white"
                        >
                          Kirim Pesan
                        </button>
                      </div>
                    </div>

                    {/* Meta Names */}
                    <div>
                      <h3 className="text-lg font-black text-white flex items-center gap-1.5 leading-tight">
                        Rizkyfx
                        <span className="text-[10px] px-1.5 text-yellow-500 bg-yellow-500/10 font-bold uppercase rounded">
                          ★ 4.9
                        </span>
                      </h3>
                      <p className="text-[10.5px] text-teal-400 font-mono font-semibold">@rizkyfx • Indonesia 🇮🇩</p>
                    </div>

                    {/* Bio Description from image mockup */}
                    <p className="text-[11.5px] text-slate-400 leading-relaxed font-sans mt-1">
                      Trader | Analyst | Sharing is caring. Keep learning, keep growing. Tetap disiplin demi konsisten cuan!
                    </p>

                    {/* Community Metrics statistics match screen 13 specs */}
                    <div className="grid grid-cols-3 gap-2 py-3 border-y border-slate-900/80 text-center text-xs">
                      <div>
                        <span className="text-[9px] block text-zinc-550 uppercase font-mono tracking-wider font-semibold">Postingan</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5 block">120</span>
                      </div>
                      <div>
                        <span className="text-[9px] block text-zinc-550 uppercase font-mono tracking-wider font-semibold">Pengikut</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5 block">1.2K</span>
                      </div>
                      <div>
                        <span className="text-[9px] block text-zinc-550 uppercase font-mono tracking-wider font-semibold">Mengikuti</span>
                        <span className="text-sm font-black text-white font-mono mt-0.5 block">320</span>
                      </div>
                    </div>
                  </div>

                  {/* Historical Tabs options */}
                  <div className="border-b border-slate-900/60 bg-slate-950 mt-4 px-3 flex gap-2">
                    <p className="border-b-2 border-[#10B981] text-emerald-400 text-[10.5px] font-bold px-3 py-2">
                      Outlook Terkini
                    </p>
                    <p className="text-slate-500 text-[10.5px] font-bold px-3 py-2 cursor-pointer hover:text-slate-200">
                      Media
                    </p>
                    <p className="text-slate-500 text-[10.5px] font-bold px-3 py-2 cursor-pointer hover:text-slate-200">
                      Disukai
                    </p>
                  </div>

                  {/* Profile Bento Grid past setup visualizations */}
                  <div className="p-4 space-y-4">
                    <p className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mb-2">Setup Aktif</p>
                    <ChartWidget 
                      pair="XAUUSD" 
                      action="BUY LIMIT" 
                      chartPath="M 10 90 L 40 80 L 80 110 L 120 70 L 160 130 L 200 110 L 240 140 L 280 80 L 320 50 L 360 20"
                    />

                    <div className="grid grid-cols-2 gap-3 mt-3">
                      <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-850">
                        <span className="text-[9px] font-bold font-mono text-emerald-400 uppercase tracking-widest">VALID</span>
                        <h4 className="text-xs font-bold text-white mt-1">EURUSD BUY LIMIT</h4>
                        <span className="text-[9px] text-[#10B981] font-mono mt-2 block">+145 Pips</span>
                      </div>
                      <div className="bg-slate-900/60 p-3 rounded-2xl border border-slate-850">
                        <span className="text-[9px] font-bold font-mono text-rose-500 uppercase tracking-widest">STOPLOSS</span>
                        <h4 className="text-xs font-bold text-white mt-1">GBPUSD SELL</h4>
                        <span className="text-[9px] text-rose-400 font-mono mt-2 block">-30 Pips</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Persistent App Footer */}
                <div className="bg-slate-950 border-t border-slate-900 py-2.5 px-6 flex justify-between items-center relative z-20">
                  <button onClick={() => setCurrentScreen('HOME_FEED')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <Home className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Beranda</span>
                  </button>

                  <button onClick={() => setCurrentScreen('CHAT_DM')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Komunitas</span>
                  </button>

                  {/* Owner Plus tab action link */}
                  <button 
                    onClick={() => setCurrentScreen('DASHBOARD_OWNER')} 
                    className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-full flex items-center justify-center text-slate-950 shadow-lg -translate-y-2 active:scale-95"
                    title="Menu Owner & Rilis Target"
                  >
                    <Plus className="w-5 h-5 font-black" strokeWidth={3} />
                  </button>

                  <button onClick={() => setCurrentScreen('NOTIFICATIONS')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <Bell className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Notifikasi</span>
                  </button>

                  <button onClick={() => setCurrentScreen('USER_PROFILE')} className="flex flex-col items-center gap-0.5 text-emerald-450 text-[#10B981]">
                    <User className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans font-bold">Profil</span>
                  </button>
                </div>
              </div>
            )}


            {/* 14. ADMIN/OWNER DASHBOARD SCREEN */}
            {currentScreen === 'DASHBOARD_OWNER' && (
              <div className="flex-1 flex flex-col justify-between bg-[#080B14] scrollbar-thin">
                {/* Header title */}
                <div className="bg-slate-950 p-4 border-b border-slate-900 sticky top-0 z-30 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setCurrentScreen('HOME_FEED')} className="text-zinc-400 hover:text-white">
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    <div>
                      <h4 className="text-xs font-bold text-white tracking-wide uppercase">Dashboard Owner</h4>
                      <p className="text-[9.5px] text-[#10B981]">SFX Space Administrator Workspace</p>
                    </div>
                  </div>
                  
                  {/* Glowing Status dot */}
                  <span className="text-[8.5px] bg-[#10B981]/15 text-[#10B981] px-2 py-0.5 border border-emerald-500/20 font-bold rounded-full font-mono">
                    LIVE
                  </span>
                </div>

                {/* Dashboard analytics scroll content */}
                <div className="flex-grow overflow-y-auto p-4 space-y-4">
                  {/* Stats summaries from screenshot details */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-850">
                      <span className="text-[9px] text-zinc-550 block font-mono font-bold uppercase">Member</span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-lg font-black text-white font-mono">1,248</span>
                        <span className="text-[9.5px] text-emerald-400 font-mono font-bold">+12%</span>
                      </div>
                    </div>
                    <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-850">
                      <span className="text-[9px] text-zinc-550 block font-mono font-bold uppercase">Outlook</span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-lg font-black text-white font-mono">356</span>
                        <span className="text-[9.5px] text-[#10B981] font-mono font-semibold">+0.5%</span>
                      </div>
                    </div>
                    <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-850">
                      <span className="text-[9px] text-zinc-550 block font-mono font-bold uppercase">Postingan</span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-lg font-black text-white font-mono">789</span>
                        <span className="text-[9.5px] text-emerald-400 font-mono font-bold">+15%</span>
                      </div>
                    </div>
                    <div className="bg-slate-900/80 p-3 rounded-2xl border border-slate-850">
                      <span className="text-[9px] text-zinc-550 block font-mono font-bold uppercase">Aktivitas</span>
                      <div className="flex items-baseline gap-1.5 mt-1">
                        <span className="text-lg font-black text-white font-mono">2,456</span>
                        <span className="text-[9.5px] text-emerald-400 font-mono font-bold">+10%</span>
                      </div>
                    </div>
                  </div>

                  {/* Section Title: Broadcast Notification Interactive form */}
                  <div className="bg-slate-900/60 p-3.5 border border-slate-850/80 rounded-2xl space-y-3">
                    <h5 className="text-[10px] text-emerald-400 uppercase font-mono font-black tracking-widest flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" /> Broadcast Notifikasi Baru
                    </h5>
                    
                    <div className="space-y-2">
                      <input 
                        type="text" 
                        value={broadcastTitle}
                        onChange={(e) => setBroadcastTitle(e.target.value)}
                        placeholder="Judul Pengumuman..."
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-xs text-white"
                      />
                      <textarea
                        value={broadcastBody}
                        onChange={(e) => setBroadcastBody(e.target.value)}
                        placeholder="Isi pesan penyebaran..."
                        rows={2}
                        className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-2 text-xs text-white resize-none"
                      />
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-[9px] text-zinc-500">Target: Semua pengguna SFx Space</span>
                        <button 
                          onClick={handleBroadcast}
                          className="px-3.5 py-1.5 bg-[#10B981] hover:bg-emerald-555 text-slate-950 font-bold rounded-lg text-[10.5px] tracking-wide"
                        >
                          Kirim & Siarkan 📣
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Create New Outlook Interactive Section (Injected dynamically into feed!) */}
                  <div className="bg-slate-900/60 p-3.5 border border-slate-850/80 rounded-2xl space-y-3">
                    <h5 className="text-[10px] text-emerald-400 uppercase font-mono font-black tracking-widest flex items-center gap-1">
                      👑 Rilis Outlook Baru Ke Feed
                    </h5>
                    
                    <div className="space-y-2 text-xs">
                      <div className="flex gap-2">
                        <div className="flex-1">
                          <label className="block text-[9px] text-slate-500 uppercase font-bold mb-1">Pair</label>
                          <input 
                            type="text" 
                            value={newPair}
                            onChange={(e) => setNewPair(e.target.value)}
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-1.5 font-bold uppercase text-[#10B981]"
                          />
                        </div>
                        <div className="flex-1">
                          <label className="block text-[9px] text-slate-500 uppercase font-bold mb-1">Aksi</label>
                          <select 
                            value={newAction} 
                            onChange={(e) => setNewAction(e.target.value as any)}
                            className="w-full bg-slate-950 border border-slate-850 rounded-lg px-2 py-1.5 font-bold text-white"
                          >
                            <option value="BUY LIMIT">🟢 BUY LIMIT</option>
                            <option value="SELL LIMIT">🔴 SELL LIMIT</option>
                            <option value="BUY">🟢 BUY</option>
                            <option value="SELL">🔴 SELL</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-[9px] text-slate-500 uppercase font-bold mb-1">Isi Analisa Teknis</label>
                        <textarea
                          value={newContent}
                          onChange={(e) => setNewContent(e.target.value)}
                          rows={2}
                          className="w-full bg-slate-950 border border-slate-850 rounded-lg px-3 py-1.5 text-xs text-white resize-none"
                        />
                      </div>

                      <button 
                        onClick={handleCreatePost}
                        className="w-full mt-1 bg-gradient-to-r from-emerald-500 to-teal-400 text-[#070A10] font-black py-2.5 rounded-xl uppercase tracking-wider text-[11px] hover:brightness-110 active:scale-[0.98] transition cursor-pointer"
                      >
                        Publish Setup & Gambar Chart 📈
                      </button>
                    </div>
                  </div>

                  {/* Menu Owner list matching mockup screen 14 details */}
                  <div className="space-y-1 pt-1.5">
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider ml-0.5 mb-2">Kelola Komunitas</p>
                    
                    {[
                      { icon: Users, label: 'Kelola Member', actionText: 'Detail member list' },
                      { icon: Layers, label: 'Kelola Outlook', actionText: 'Moderate posts' },
                      { icon: Settings, label: 'Kelola Postingan', actionText: 'Flag posts' },
                      { icon: BarChart3, label: 'Laporan & Statistik', actionText: 'Performance graph' },
                      { icon: Globe, label: 'Pengaturan Komunitas', actionText: 'Rules & Tags' },
                    ].map((menu, idx) => (
                      <button 
                        key={idx}
                        onClick={() => alert(`Simulasi Kelola Menu: Anda memiliki akses penuh ke menu ${menu.label}!`)}
                        className="w-full text-left bg-slate-900 border border-slate-850/65 hover:border-[#10B981]/50 p-3 rounded-xl flex items-center justify-between text-xs hover:text-white transition group"
                      >
                        <div className="flex items-center gap-2 text-slate-350 group-hover:text-white">
                          <menu.icon className="w-4 h-4 text-[#10B981]" />
                          <span className="font-semibold">{menu.label}</span>
                        </div>
                        <span className="text-[9.5px] font-mono text-zinc-650 group-hover:text-emerald-400">{menu.actionText}</span>
                      </button>
                    ))}
                  </div>

                  {/* Log Out */}
                  <button 
                    onClick={() => {
                      setCurrentScreen('LOGIN');
                      alert('Anda telah log out dari workspace owner.');
                    }}
                    className="w-full mt-4 py-3 bg-red-950/20 border border-red-900/30 text-rose-400 font-bold rounded-xl text-xs hover:bg-rose-900/20 transition text-center"
                  >
                    Logout Dari Workspace Owner
                  </button>
                </div>

                {/* Shared App Footer Persistent layout */}
                <div className="bg-slate-950 border-t border-slate-900 py-2.5 px-6 flex justify-between items-center relative z-20">
                  <button onClick={() => setCurrentScreen('HOME_FEED')} className="flex flex-col items-center gap-0.5 text-slate-550 hover:text-white-target">
                    <Home className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Beranda</span>
                  </button>

                  <button onClick={() => setCurrentScreen('CHAT_DM')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <MessageSquare className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Komunitas</span>
                  </button>

                  {/* Owner Plus highlighted */}
                  <button 
                    onClick={() => setCurrentScreen('DASHBOARD_OWNER')} 
                    className="w-10 h-10 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-full flex items-center justify-center text-slate-950 shadow-lg -translate-y-2 text-[#070A10]"
                  >
                    <Plus className="w-5 h-5 font-black animate-spin-once" strokeWidth={3} />
                  </button>

                  <button onClick={() => setCurrentScreen('NOTIFICATIONS')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <Bell className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Notifikasi</span>
                  </button>

                  <button onClick={() => setCurrentScreen('USER_PROFILE')} className="flex flex-col items-center gap-0.5 text-slate-500 hover:text-white transition">
                    <User className="w-5 h-5" />
                    <span className="text-[8.5px] font-sans">Profil</span>
                  </button>
                </div>
              </div>
            )}

          </PhoneFrame>
        </div>


        {/* DETAILED SCREEN CAPTION FOR BETTER VISIBILITY */}
        <div className="mt-6 text-center max-w-[390px] w-full">
          <p className="text-[11.5px] text-slate-500 uppercase font-mono tracking-wider">
            Layar Aktif saat ini:
          </p>
          <div className="mt-1 bg-slate-900/60 rounded-xl p-2.5 border border-slate-800 text-xs text-white font-bold tracking-wide flex items-center justify-center gap-2 shadow-sm">
            <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse"></span>
            <span>{screensIndex.find(s => s.id === currentScreen)?.number}. {screensIndex.find(s => s.id === currentScreen)?.name}</span>
          </div>
          <p className="text-[10px] text-zinc-550 mt-2 font-mono leading-relaxed">
            Klik tombol berhologram di samping kiri untuk melompati layar manapun seketika!
          </p>
        </div>
      </div>
      
    </div>
  );
}

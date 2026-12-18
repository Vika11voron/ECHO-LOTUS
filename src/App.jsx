import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  MapPin, Users, Compass, MessageSquare, Bell, User, Settings, Search,
  Heart, Star, Plus, Filter, List, Map as MapIcon, Shield, ShieldCheck,
  Music, Sparkles, Send, Check, CheckCircle2, Globe, Volume2, VolumeX,
  Download, Smartphone, Monitor, X, ExternalLink, Clock, Tag, Flame,
  Radio, Eye, EyeOff, Lock, AlertTriangle, ChevronRight, Trash2, Edit3
} from 'lucide-react';

// ============================================================================
// 1. ТИПОГРАФИЧЕСКИЕ СТИЛИ (АДАПТИРОВАНЫ ПОД КИРИЛЛИЦУ И ВСЕ 8 ЯЗЫКОВ)
// ============================================================================
const FONT_STYLES = {
  pixel: {
    id: 'pixel',
    label: 'CYRILLIC PIXEL',
    family: "'Press Start 2P', 'DotGothic16', 'ZCOOL KuaiLe', monospace",
    scale: '0.78em',
    shadow: 'none'
  },
  bitmap: {
    id: 'bitmap',
    label: 'MINI BITMAP',
    family: "'Silkscreen', 'Press Start 2P', 'DotGothic16', 'M PLUS 1 Code', monospace",
    scale: '0.80em',
    shadow: 'none'
  },
  block3d: {
    id: 'block3d',
    label: 'BLOCK 3D PIXEL',
    family: "'Russo One', 'Press Start 2P', 'DotGothic16', sans-serif",
    scale: '0.96em',
    shadow: '2px 2px 0px rgba(0,0,0,0.85)'
  },
  graffiti: {
    id: 'graffiti',
    label: 'GRAFFITI 3D',
    family: "'Rubik Wet Paint', 'Yuji Syuku', 'ZCOOL KuaiLe', cursive",
    scale: '1.02em',
    shadow: '2px 2px 0px #000000'
  },
  led: {
    id: 'led',
    label: '7-SEGMENT LED',
    family: "'Orbitron', 'Tektur', 'Share Tech Mono', 'M PLUS 1 Code', monospace",
    scale: '0.95em',
    shadow: '0 0 8px currentColor'
  },
  matrix: {
    id: 'matrix',
    label: 'DOT MATRIX',
    family: "'Tiny5', 'Rubik Pixels', 'Press Start 2P', 'DotGothic16', 'ZCOOL KuaiLe', monospace",
    scale: '0.96em',
    shadow: 'none'
  },
  crt: {
    id: 'crt',
    label: 'CRT GLITCH',
    family: "'VT323', 'Rubik Glitch', 'Press Start 2P', 'DotGothic16', 'M PLUS 1 Code', monospace",
    scale: '0.96em',
    shadow: '-1px 0 #ff2a85, 1px 0 #00e5ff'
  },
  scratch: {
    id: 'scratch',
    label: 'SCRATCH INK',
    family: "'Pangolin', 'Permanent Marker', 'Yuji Syuku', cursive",
    scale: '1.04em',
    shadow: 'none'
  },
  serif: {
    id: 'serif',
    label: 'VINTAGE SERIF',
    family: "'Cormorant Garamond', 'Playfair Display', 'Yuji Syuku', serif",
    scale: '1.12em',
    shadow: 'none'
  }
};

// ============================================================================
// 2. ТЕМАТИЧЕСКИЕ НАБОРЫ СТИКЕРОВ (ТОЛЬКО ДЛЯ ПОДХОДЯЩИХ ПО СТИЛЮ ПАЛИТР)
// ============================================================================
const STICKER_PACKS = {
  angelcore: {
    name: 'Angelcore & Swan',
    items: ['🕊️', '🕯️', '🦢', '🌙', '🎀', '🤍']
  },
  angel90: {
    name: '90% Angel Y2K',
    items: ['👼', '👑', '💗', '☁️', '✨', '🌷']
  },
  lofi: {
    name: 'Lo-Fi Vinyl & Error',
    items: ['💿', '📼', '📷', '💀', '🎧', '📟']
  },
  vintage: {
    name: 'Vintage Brushes & Ticket',
    items: ['🎟️', '🎨', '🕰️', '🥀', '☕', '🌕']
  },
  webcore: {
    name: 'Webcore Pixel Cat',
    items: ['🐱', '🖤', '🎹', '✝️', '🎀', '💻']
  },
  sanctum: {
    name: 'Ethereal Sanctum',
    items: ['🪶', '🐇', '🏛️', '📼', '🌑', '🦋']
  },
  manga: {
    name: 'Manga XIII & Pochita',
    items: ['⛓️', '🐕', '🖤', '✂️', '🩸', '📑']
  },
  weird: {
    name: 'Stay Weird & Gothic',
    items: ['🐈‍⬛', '☠️', '🧪', '🕯️', '⭐', '🖤']
  },
  scenekid: {
    name: 'Scene Kid & Bunny',
    items: ['🌈', '🐰', '💚', '👾', '🧸', '⚡']
  }
};

// ============================================================================
// 3. 57 АВТОРСКИХ ЦВЕТОВЫХ ПАЛИТР ПО КАТЕГОРИЯМ
// ============================================================================
const PALETTES = [
  // --- Категория 1: Атмосферные и кибер-палитры ---
  {
    id: 'speak-to-me',
    name: 'SPEAK TO ME',
    category: 'cyber',
    isDark: true,
    fontStyle: 'matrix',
    stickerPack: 'angel90',
    swatches: ['#f6a593', '#f4438e', '#9a3673', '#522959', '#161a30'],
    vars: { bg: '#161a30', surface: '#232442', surfaceAlt: '#322b52', text: '#f6d8d2', accent: '#f4438e', accentText: '#ffffff', secondary: '#f6a593', border: '#522959' }
  },
  {
    id: 'menace',
    name: 'MENACE',
    category: 'cyber',
    isDark: true,
    fontStyle: 'crt',
    stickerPack: 'lofi',
    swatches: ['#9ee8f5', '#8f2d34', '#8cd9d0', '#7ca193', '#231719'],
    vars: { bg: '#231719', surface: '#322124', surfaceAlt: '#452b30', text: '#e3f6f8', accent: '#9ee8f5', accentText: '#1a1214', secondary: '#8f2d34', border: '#5c383e' }
  },
  {
    id: 'encased',
    name: 'ENCASED',
    category: 'cyber',
    isDark: true,
    fontStyle: 'scratch',
    stickerPack: 'scenekid',
    swatches: ['#a7d47b', '#76b59c', '#4e694d', '#3e4a2c', '#2b2427'],
    vars: { bg: '#2b2427', surface: '#363233', surfaceAlt: '#3e4a2c', text: '#e7f3dc', accent: '#a7d47b', accentText: '#1f1c1d', secondary: '#76b59c', border: '#4e694d' }
  },
  {
    id: 'day-by-day',
    name: 'DAY BY DAY',
    category: 'cyber',
    isDark: false,
    fontStyle: 'serif',
    stickerPack: 'angelcore',
    swatches: ['#f7f5f7', '#f3e5f0', '#f5c6d6', '#c79796', '#8a6267'],
    vars: { bg: '#f7f5f7', surface: '#ffffff', surfaceAlt: '#f3e5f0', text: '#4a3236', accent: '#8a6267', accentText: '#ffffff', secondary: '#f5c6d6', border: '#d9b8be' }
  },
  {
    id: 'never',
    name: 'NEVER',
    category: 'cyber',
    isDark: true,
    fontStyle: 'led',
    stickerPack: null,
    swatches: ['#1ef2b3', '#23a6d5', '#17b890', '#2b586e', '#262b26'],
    vars: { bg: '#1e2422', surface: '#262f2d', surfaceAlt: '#2b3d3d', text: '#dcfcf2', accent: '#1ef2b3', accentText: '#121c19', secondary: '#23a6d5', border: '#2b586e' }
  },
  {
    id: 'welcome',
    name: 'WELCOME',
    category: 'cyber',
    isDark: true,
    fontStyle: 'graffiti',
    stickerPack: null,
    swatches: ['#fcd462', '#f59227', '#cf530c', '#821807', '#3b0704'],
    vars: { bg: '#2b0604', surface: '#3b0c08', surfaceAlt: '#54130a', text: '#fdeac2', accent: '#fcd462', accentText: '#2b0604', secondary: '#f59227', border: '#821807' }
  },
  {
    id: 'unchanging',
    name: 'UNCHANGING',
    category: 'cyber',
    isDark: true,
    fontStyle: 'pixel',
    stickerPack: 'webcore',
    swatches: ['#f4f2f7', '#dfd4f2', '#d97ae6', '#91388b', '#38093b'],
    vars: { bg: '#29072b', surface: '#38093b', surfaceAlt: '#4f1252', text: '#f4f2f7', accent: '#d97ae6', accentText: '#220524', secondary: '#dfd4f2', border: '#91388b' }
  },
  {
    id: 'paradise',
    name: 'PARADISE',
    category: 'cyber',
    isDark: true,
    fontStyle: 'graffiti',
    stickerPack: 'angel90',
    swatches: ['#fae69e', '#f29f4b', '#eb759b', '#bd5b4a', '#8c1456'],
    vars: { bg: '#300b21', surface: '#451130', surfaceAlt: '#5e1841', text: '#fcf0cb', accent: '#eb759b', accentText: '#260719', secondary: '#fae69e', border: '#8c1456' }
  },
  {
    id: 'existence',
    name: 'EXISTENCE',
    category: 'cyber',
    isDark: true,
    fontStyle: 'graffiti',
    stickerPack: null,
    swatches: ['#f7d9c4', '#f7b538', '#db7c26', '#d8572a', '#780116'],
    vars: { bg: '#2e040c', surface: '#450712', surfaceAlt: '#5e0b1a', text: '#fae5d7', accent: '#f7b538', accentText: '#2e040c', secondary: '#db7c26', border: '#780116' }
  },
  {
    id: 'honor',
    name: 'HONOR',
    category: 'cyber',
    isDark: false,
    fontStyle: 'serif',
    stickerPack: 'vintage',
    swatches: ['#f2e2c4', '#d4a87c', '#b38d82', '#b57b7b', '#7a4954'],
    vars: { bg: '#f2e2c4', surface: '#faf2e4', surfaceAlt: '#e8d2ae', text: '#42252b', accent: '#7a4954', accentText: '#ffffff', secondary: '#b57b7b', border: '#c7a48b' }
  },
  {
    id: 'mimic',
    name: 'MIMIC',
    category: 'cyber',
    isDark: true,
    fontStyle: 'crt',
    stickerPack: 'weird',
    swatches: ['#f2ccc3', '#d9988f', '#d46a64', '#ad342b', '#6e0b06'],
    vars: { bg: '#2b0503', surface: '#3d0906', surfaceAlt: '#540e0a', text: '#f7dcd6', accent: '#d46a64', accentText: '#210302', secondary: '#f2ccc3', border: '#ad342b' }
  },
  {
    id: 'friendly-fire',
    name: 'FRIENDLY FIRE',
    category: 'cyber',
    isDark: true,
    fontStyle: 'led',
    stickerPack: null,
    swatches: ['#d9f7e8', '#14d49b', '#0a7a5c', '#5e2750', '#59082b'],
    vars: { bg: '#1a0611', surface: '#290b1b', surfaceAlt: '#3b1228', text: '#d9f7e8', accent: '#14d49b', accentText: '#09241c', secondary: '#5e2750', border: '#59082b' }
  },
  {
    id: 'always',
    name: 'ALWAYS',
    category: 'cyber',
    isDark: false,
    fontStyle: 'serif',
    stickerPack: 'angel90',
    swatches: ['#f5eccd', '#f2cf9b', '#eb5e4b', '#b8253c', '#910958'],
    vars: { bg: '#f5eccd', surface: '#fcf8ea', surfaceAlt: '#f2dfba', text: '#420729', accent: '#910958', accentText: '#ffffff', secondary: '#eb5e4b', border: '#d9b589' }
  },
  {
    id: 'sunrise',
    name: 'SUNRISE',
    category: 'cyber',
    isDark: true,
    fontStyle: 'graffiti',
    stickerPack: null,
    swatches: ['#fae06b', '#eb9c52', '#eb5b49', '#9e3e4b', '#4d232b'],
    vars: { bg: '#2b1318', surface: '#3d1c22', surfaceAlt: '#52262e', text: '#fcf0b8', accent: '#fae06b', accentText: '#2b1318', secondary: '#eb5b49', border: '#9e3e4b' }
  },
  {
    id: 'sentry',
    name: 'SENTRY',
    category: 'cyber',
    isDark: true,
    fontStyle: 'led',
    stickerPack: null,
    swatches: ['#f5fa6b', '#3b82c4', '#1668a6', '#103b66', '#1f0808'],
    vars: { bg: '#0c1c2e', surface: '#102b47', surfaceAlt: '#163b61', text: '#f5f8d6', accent: '#f5fa6b', accentText: '#141705', secondary: '#3b82c4', border: '#1668a6' }
  },
  {
    id: 'hollow',
    name: 'HOLLOW',
    category: 'cyber',
    isDark: true,
    fontStyle: 'pixel',
    stickerPack: 'scenekid',
    swatches: ['#b8f5a6', '#9cf235', '#2ec492', '#17759c', '#2a123b'],
    vars: { bg: '#1d0d29', surface: '#2a123b', surfaceAlt: '#381a4f', text: '#e3fce0', accent: '#9cf235', accentText: '#172407', secondary: '#2ec492', border: '#17759c' }
  },
  {
    id: 'origin',
    name: 'ORIGIN',
    category: 'cyber',
    isDark: true,
    fontStyle: 'pixel',
    stickerPack: 'webcore',
    swatches: ['#ccf2f4', '#eb7ef2', '#1ad1a3', '#614763', '#0d4a32'],
    vars: { bg: '#092e20', surface: '#0d4a32', surfaceAlt: '#155e41', text: '#e6fafa', accent: '#eb7ef2', accentText: '#260829', secondary: '#1ad1a3', border: '#614763' }
  },
  {
    id: 'creations',
    name: 'CREATIONS',
    category: 'cyber',
    isDark: true,
    fontStyle: 'matrix',
    stickerPack: null,
    swatches: ['#f5f2c6', '#f2e879', '#e39e68', '#f23568', '#42091b'],
    vars: { bg: '#290510', surface: '#42091b', surfaceAlt: '#5c0f27', text: '#faf8dc', accent: '#f23568', accentText: '#ffffff', secondary: '#f2e879', border: '#87183b' }
  },
  {
    id: 'cybercore-77',
    name: 'CYBERCORE // 77',
    category: 'cyber',
    isDark: true,
    fontStyle: 'bitmap',
    stickerPack: 'lofi',
    swatches: ['#243459', '#383b73', '#2342c7', '#6da1f2', '#d7e5fc'],
    vars: { bg: '#0f1324', surface: '#1a2342', surfaceAlt: '#243459', text: '#d7e5fc', accent: '#6da1f2', accentText: '#0b1226', secondary: '#2342c7', border: '#383b73' }
  },

  // --- Категория 2: Природные и скандинавские ---
  {
    id: 'nordic-mist',
    name: 'NORDIC MIST',
    category: 'nordic',
    isDark: false,
    fontStyle: 'serif',
    stickerPack: 'angelcore',
    swatches: ['#8db9dc', '#bcd4e9', '#dde9ea', '#ccdbd1', '#48655e'],
    vars: { bg: '#dde9ea', surface: '#f4f9f9', surfaceAlt: '#ccdbd1', text: '#243632', accent: '#48655e', accentText: '#ffffff', secondary: '#8db9dc', border: '#a3bdb6' }
  },
  {
    id: 'fjord-slate',
    name: 'FJORD SLATE',
    category: 'nordic',
    isDark: true,
    fontStyle: 'led',
    stickerPack: null,
    swatches: ['#7ca48c', '#68948c', '#507c84', '#40646c', '#304c54'],
    vars: { bg: '#22363b', surface: '#304c54', surfaceAlt: '#40646c', text: '#e3f0eb', accent: '#7ca48c', accentText: '#14211e', secondary: '#68948c', border: '#507c84' }
  },
  {
    id: 'dusty-rose-clay',
    name: 'DUSTY ROSE & CLAY',
    category: 'nordic',
    isDark: true,
    fontStyle: 'scratch',
    stickerPack: 'vintage',
    swatches: ['#c3beae', '#a39e9e', '#8e786a', '#704454', '#36343c'],
    vars: { bg: '#2a282e', surface: '#36343c', surfaceAlt: '#47434d', text: '#ebe7dc', accent: '#c3beae', accentText: '#242226', secondary: '#704454', border: '#8e786a' }
  },
  {
    id: 'lotus-scroll',
    name: 'LOTUS SCROLL',
    category: 'nordic',
    isDark: false,
    fontStyle: 'serif',
    stickerPack: 'angelcore',
    swatches: ['#54616b', '#6b654b', '#bfb8a3', '#e3adb3', '#a66d79'],
    vars: { bg: '#ede8da', surface: '#f7f4eb', surfaceAlt: '#dfd8c5', text: '#343b40', accent: '#a66d79', accentText: '#ffffff', secondary: '#6b654b', border: '#bfb8a3' }
  },

  // --- Категория 3: Меланхолия и урбан ---
  {
    id: 'misty-woods',
    name: 'MISTY WOODS',
    category: 'urban',
    isDark: true,
    fontStyle: 'scratch',
    stickerPack: 'sanctum',
    swatches: ['#8c918c', '#4b524d', '#343833', '#232928', '#111412'],
    vars: { bg: '#111412', surface: '#1c211f', surfaceAlt: '#29302e', text: '#d6dbd6', accent: '#8c918c', accentText: '#111412', secondary: '#4b524d', border: '#343833' }
  },
  {
    id: 'via-mirabilis',
    name: 'VIA MIRABILIS',
    category: 'urban',
    isDark: true,
    fontStyle: 'crt',
    stickerPack: 'sanctum',
    swatches: ['#2b362b', '#2c3d59', '#596d94', '#8596c7', '#a6b5e8'],
    vars: { bg: '#141924', surface: '#1e2738', surfaceAlt: '#2c3d59', text: '#dce4fa', accent: '#a6b5e8', accentText: '#121826', secondary: '#596d94', border: '#3d5178' }
  },
  {
    id: 'panelka-winter',
    name: 'PANELKA WINTER',
    category: 'urban',
    isDark: true,
    fontStyle: 'block3d',
    stickerPack: 'lofi',
    swatches: ['#3a3938', '#4e4d4e', '#626264', '#262422', '#9899a1'],
    vars: { bg: '#262422', surface: '#3a3938', surfaceAlt: '#4e4d4e', text: '#e3e4e8', accent: '#9899a1', accentText: '#1a1918', secondary: '#79797d', border: '#626264' }
  },
  {
    id: 'nightmare-lab',
    name: 'NIGHTMARE LAB',
    category: 'urban',
    isDark: true,
    fontStyle: 'block3d',
    stickerPack: 'weird',
    swatches: ['#d6d3de', '#6e6070', '#48404d', '#4f383e', '#26232b'],
    vars: { bg: '#26232b', surface: '#36313d', surfaceAlt: '#48404d', text: '#e6e3ed', accent: '#d6d3de', accentText: '#221f26', secondary: '#6e6070', border: '#594b5c' }
  },

  // --- Категория 4: Пиксельные карточки (30 палитр) ---
  {
    id: 'black-cherry',
    name: 'BLACK CHERRY',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'pixel',
    stickerPack: 'weird',
    swatches: ['#d95338', '#ab2b31', '#7d1e33', '#4f162b', '#2b101e'],
    vars: { bg: '#2b101e', surface: '#3d1529', surfaceAlt: '#4f162b', text: '#fadcd7', accent: '#d95338', accentText: '#ffffff', secondary: '#ab2b31', border: '#7d1e33' }
  },
  {
    id: 'toxic-slime',
    name: 'TOXIC SLIME',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'block3d',
    stickerPack: 'scenekid',
    swatches: ['#9cf09e', '#5ce075', '#2eb35c', '#227a53', '#1c4d44'],
    vars: { bg: '#13332d', surface: '#1c4d44', surfaceAlt: '#226657', text: '#e3fce4', accent: '#9cf09e', accentText: '#0f2924', secondary: '#5ce075', border: '#2eb35c' }
  },
  {
    id: 'eerie-glow',
    name: 'EERIE GLOW',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'crt',
    stickerPack: null,
    swatches: ['#a6d6b8', '#7fb3a8', '#526b70', '#39424a', '#222429'],
    vars: { bg: '#222429', surface: '#2e3338', surfaceAlt: '#39424a', text: '#e1f5e8', accent: '#a6d6b8', accentText: '#1a1c21', secondary: '#7fb3a8', border: '#526b70' }
  },
  {
    id: 'illumination',
    name: 'ILLUMINATION',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'serif',
    stickerPack: 'vintage',
    swatches: ['#f7f0bd', '#e3c07d', '#756673', '#4f3f52', '#261e2e'],
    vars: { bg: '#261e2e', surface: '#362b40', surfaceAlt: '#4f3f52', text: '#faf6da', accent: '#f7f0bd', accentText: '#261e2e', secondary: '#e3c07d', border: '#756673' }
  },
  {
    id: 'pastry',
    name: 'PASTRY',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'scratch',
    stickerPack: null,
    swatches: ['#fcf2c2', '#e8c274', '#cc8c35', '#965926', '#54321d'],
    vars: { bg: '#fcf2c2', surface: '#fffbe6', surfaceAlt: '#f2dfa7', text: '#422614', accent: '#965926', accentText: '#ffffff', secondary: '#cc8c35', border: '#d9b268' }
  },
  {
    id: 'lavender-bliss',
    name: 'LAVENDER BLISS',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'bitmap',
    stickerPack: 'angel90',
    swatches: ['#ebe6f7', '#cbbbe8', '#b492e0', '#a86bd1', '#894ba3'],
    vars: { bg: '#ebe6f7', surface: '#f7f5fc', surfaceAlt: '#dcd2f0', text: '#381945', accent: '#894ba3', accentText: '#ffffff', secondary: '#b492e0', border: '#cbbbe8' }
  },
  {
    id: 'sweet-dreams',
    name: 'SWEET DREAMS',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'bitmap',
    stickerPack: 'webcore',
    swatches: ['#fcf2e3', '#e3b3f2', '#b375e0', '#6035cc', '#242263'],
    vars: { bg: '#1b194a', surface: '#242263', surfaceAlt: '#362d85', text: '#fcf2e3', accent: '#e3b3f2', accentText: '#1b194a', secondary: '#b375e0', border: '#6035cc' }
  },
  {
    id: 'nectar-jackpot',
    name: 'NECTAR JACKPOT',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'graffiti',
    stickerPack: null,
    swatches: ['#fcf7b6', '#f2bd52', '#e88b23', '#bd4013', '#871127'],
    vars: { bg: '#3b0711', surface: '#540c1a', surfaceAlt: '#701224', text: '#fcf7b6', accent: '#f2bd52', accentText: '#3b0711', secondary: '#e88b23', border: '#bd4013' }
  },
  {
    id: 'berry-jam',
    name: 'BERRY JAM',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'bitmap',
    stickerPack: 'angel90',
    swatches: ['#f7a8e8', '#e65ca8', '#d62761', '#992238', '#4a181c'],
    vars: { bg: '#330f12', surface: '#4a181c', surfaceAlt: '#662127', text: '#fce3f7', accent: '#f7a8e8', accentText: '#330f12', secondary: '#e65ca8', border: '#992238' }
  },
  {
    id: 'stratus',
    name: 'STRATUS',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'bitmap',
    stickerPack: 'angelcore',
    swatches: ['#e8f7eb', '#c7ebe8', '#a3cfe8', '#83a3c7', '#6c75a6'],
    vars: { bg: '#e8f7eb', surface: '#f5fcf7', surfaceAlt: '#d4edea', text: '#262b45', accent: '#6c75a6', accentText: '#ffffff', secondary: '#83a3c7', border: '#a3cfe8' }
  },
  {
    id: 'natures-grasp',
    name: "NATURE'S GRASP",
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'scratch',
    stickerPack: null,
    swatches: ['#6ca644', '#57873c', '#3d6936', '#4a3d31', '#2e2936'],
    vars: { bg: '#221f29', surface: '#2e2936', surfaceAlt: '#3b3545', text: '#e3f5d7', accent: '#6ca644', accentText: '#14210b', secondary: '#57873c', border: '#3d6936' }
  },
  {
    id: 'firecracker',
    name: 'FIRECRACKER',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'led',
    stickerPack: null,
    swatches: ['#fce6d7', '#f29b7e', '#db3b3b', '#7a3b9e', '#29457a'],
    vars: { bg: '#1a2b4d', surface: '#29457a', surfaceAlt: '#385896', text: '#fce6d7', accent: '#f29b7e', accentText: '#1a2b4d', secondary: '#db3b3b', border: '#7a3b9e' }
  },
  {
    id: 'sashimi',
    name: 'SASHIMI',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'bitmap',
    stickerPack: null,
    swatches: ['#f0ede1', '#cfc9c4', '#db8a94', '#bd5b78', '#82436c'],
    vars: { bg: '#f0ede1', surface: '#faf8f2', surfaceAlt: '#e3ded5', text: '#3d1c32', accent: '#82436c', accentText: '#ffffff', secondary: '#db8a94', border: '#cfc9c4' }
  },
  {
    id: 'orange-dreamsicle',
    name: 'ORANGE DREAMSICLE',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'pixel',
    stickerPack: 'angel90',
    swatches: ['#fcf0e3', '#f5c79e', '#eb9b66', '#db5d42', '#bd3b8a'],
    vars: { bg: '#fcf0e3', surface: '#fff9f2', surfaceAlt: '#f7dec6', text: '#4a1435', accent: '#bd3b8a', accentText: '#ffffff', secondary: '#eb9b66', border: '#f5c79e' }
  },
  {
    id: 'tsunami',
    name: 'TSUNAMI',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'led',
    stickerPack: null,
    swatches: ['#96f2d7', '#66bfbd', '#338396', '#244b6e', '#1a233b'],
    vars: { bg: '#1a233b', surface: '#243554', surfaceAlt: '#244b6e', text: '#e0fcf4', accent: '#96f2d7', accentText: '#132421', secondary: '#66bfbd', border: '#338396' }
  },
  {
    id: 'marsh-madness',
    name: 'MARSH MADNESS',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'scratch',
    stickerPack: null,
    swatches: ['#b5aa88', '#969168', '#6b7847', '#3b573c', '#23332b'],
    vars: { bg: '#1a2620', surface: '#23332b', surfaceAlt: '#2f453a', text: '#ede8d5', accent: '#b5aa88', accentText: '#1a2620', secondary: '#969168', border: '#3b573c' }
  },
  {
    id: 'melon-mix',
    name: 'MELON MIX',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'pixel',
    stickerPack: 'scenekid',
    swatches: ['#aae89b', '#b5d66b', '#cc8c3b', '#b54d1d', '#6e2a5c'],
    vars: { bg: '#38132e', surface: '#4f1b41', surfaceAlt: '#6e2a5c', text: '#e8fae3', accent: '#aae89b', accentText: '#182914', secondary: '#cc8c3b', border: '#b54d1d' }
  },
  {
    id: 'arctic-dust',
    name: 'ARCTIC DUST',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'bitmap',
    stickerPack: null,
    swatches: ['#e8f7e1', '#b5e8db', '#9ec4c2', '#8a969c', '#697280'],
    vars: { bg: '#e8f7e1', surface: '#f6fcf3', surfaceAlt: '#d4ede5', text: '#28303b', accent: '#697280', accentText: '#ffffff', secondary: '#9ec4c2', border: '#b5e8db' }
  },
  {
    id: 'creamy',
    name: 'CREAMY',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'serif',
    stickerPack: 'angelcore',
    swatches: ['#fcf7ed', '#f7e6c9', '#f2d3ad', '#e8be9e', '#d6967a'],
    vars: { bg: '#fcf7ed', surface: '#ffffff', surfaceAlt: '#f7e6c9', text: '#4a2e22', accent: '#d6967a', accentText: '#ffffff', secondary: '#e8be9e', border: '#ebd1b5' }
  },
  {
    id: 'wild-west',
    name: 'WILD WEST',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'block3d',
    stickerPack: 'vintage',
    swatches: ['#c2aa88', '#9e8268', '#755b52', '#613330', '#3d242e'],
    vars: { bg: '#2b1820', surface: '#3d242e', surfaceAlt: '#52303d', text: '#f0e4d3', accent: '#c2aa88', accentText: '#2b1820', secondary: '#9e8268', border: '#755b52' }
  },
  {
    id: 'slime-girl',
    name: 'SLIME GIRL',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'pixel',
    stickerPack: 'scenekid',
    swatches: ['#c2f7b5', '#68e382', '#2ec474', '#1f9478', '#145c5e'],
    vars: { bg: '#0d3d3f', surface: '#145c5e', surfaceAlt: '#1b7578', text: '#e8fce3', accent: '#c2f7b5', accentText: '#0d3d3f', secondary: '#68e382', border: '#1f9478' }
  },
  {
    id: 'pb-and-j',
    name: 'PB AND J',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'pixel',
    stickerPack: null,
    swatches: ['#e6b86e', '#d48248', '#b55424', '#8c1973', '#5c0e5c'],
    vars: { bg: '#380738', surface: '#5c0e5c', surfaceAlt: '#751475', text: '#faebd2', accent: '#e6b86e', accentText: '#380738', secondary: '#d48248', border: '#8c1973' }
  },
  {
    id: 'chaos',
    name: 'CHAOS',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'block3d',
    stickerPack: 'manga',
    swatches: ['#f2ba5c', '#d4c41c', '#74a31c', '#3d6924', '#4f2447'],
    vars: { bg: '#2e1329', surface: '#4f2447', surfaceAlt: '#662f5c', text: '#faf0d7', accent: '#f2ba5c', accentText: '#2e1329', secondary: '#74a31c', border: '#3d6924' }
  },
  {
    id: 'urban-haze',
    name: 'URBAN HAZE',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'block3d',
    stickerPack: 'lofi',
    swatches: ['#d4f7c4', '#c2e374', '#a8b545', '#747838', '#3a3b26'],
    vars: { bg: '#262618', surface: '#3a3b26', surfaceAlt: '#4e5034', text: '#eafce3', accent: '#d4f7c4', accentText: '#262618', secondary: '#c2e374', border: '#747838' }
  },
  {
    id: 'mana-rift',
    name: 'MANA RIFT',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'led',
    stickerPack: null,
    swatches: ['#c2bce8', '#968fd4', '#585ec4', '#2a3c94', '#18244f'],
    vars: { bg: '#111a3b', surface: '#18244f', surfaceAlt: '#22336e', text: '#ebe8fa', accent: '#c2bce8', accentText: '#111a3b', secondary: '#585ec4', border: '#2a3c94' }
  },
  {
    id: 'merlot',
    name: 'MERLOT',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'serif',
    stickerPack: 'weird',
    swatches: ['#f2c7d7', '#d94873', '#8c1424', '#590816', '#2b090f'],
    vars: { bg: '#2b090f', surface: '#420e17', surfaceAlt: '#590816', text: '#fae3ec', accent: '#d94873', accentText: '#ffffff', secondary: '#f2c7d7', border: '#8c1424' }
  },
  {
    id: 'evil-curse',
    name: 'EVIL CURSE',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'crt',
    stickerPack: 'manga',
    swatches: ['#9e99ba', '#82789c', '#6e3ba3', '#611c82', '#470d4a'],
    vars: { bg: '#29062b', surface: '#470d4a', surfaceAlt: '#5c1260', text: '#ebe8f7', accent: '#9e99ba', accentText: '#29062b', secondary: '#6e3ba3', border: '#611c82' }
  },
  {
    id: '420-blaze-it',
    name: '420 BLAZE IT',
    category: 'pixelcards',
    isDark: true,
    fontStyle: 'scratch',
    stickerPack: null,
    swatches: ['#f29268', '#b5b8a3', '#889c6b', '#5b8242', '#335924'],
    vars: { bg: '#1e3615', surface: '#335924', surfaceAlt: '#437330', text: '#f7ece6', accent: '#f29268', accentText: '#1e3615', secondary: '#889c6b', border: '#5b8242' }
  },
  {
    id: 'high-heavens',
    name: 'HIGH HEAVENS',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'bitmap',
    stickerPack: 'angelcore',
    swatches: ['#fcf0d7', '#f0bfa8', '#de7ea3', '#a65b82', '#6e5273'],
    vars: { bg: '#fcf0d7', surface: '#fffaf0', surfaceAlt: '#f5dfc1', text: '#3d2840', accent: '#a65b82', accentText: '#ffffff', secondary: '#de7ea3', border: '#e0b099' }
  },
  {
    id: 'rose-gold',
    name: 'ROSE GOLD',
    category: 'pixelcards',
    isDark: false,
    fontStyle: 'serif',
    stickerPack: 'angel90',
    swatches: ['#f2c7c7', '#e3ada8', '#c77d75', '#ab584e', '#6e3a34'],
    vars: { bg: '#f2c7c7', surface: '#faeded', surfaceAlt: '#ebd1d1', text: '#3d1c18', accent: '#6e3a34', accentText: '#ffffff', secondary: '#ab584e', border: '#d69994' }
  }
];

// ============================================================================
// 4. МНОГОЯЗЫЧНЫЙ СЛОВАРЬ (RU, EN, PT, ES, FR, JA, DE, ZH) — ИНТЕРФЕЙС + АНКЕТЫ
// ============================================================================
const LANGUAGES = [
  { code: 'ru', label: 'RU' },
  { code: 'en', label: 'EN' },
  { code: 'pt', label: 'PT' },
  { code: 'es', label: 'ES' },
  { code: 'fr', label: 'FR' },
  { code: 'ja', label: 'JA' },
  { code: 'de', label: 'DE' },
  { code: 'zh', label: 'ZH' }
];

const UI_STRINGS = {
  ru: {
    navMap: 'Карта', navPeople: 'Люди', navPlaces: 'Места', navFeed: 'Лента',
    navForum: 'Форум', navChats: 'Чаты', navNotif: 'Уведомления', navProfile: 'Профиль', navSettings: 'Настройки',
    ageAdult: '18+ Взрослые', ageTeen: '14–17 Подростки', switchAge: 'Сменить режим возраста',
    searchPlaceholder: 'Поиск мест, эстетик, людей...', addPlace: 'Добавить место',
    viewMap: 'Карта', viewList: 'Список', recommendedForYou: 'Тебе может понравиться',
    matchReasons: 'Совпадения', openProfile: 'Открыть профиль', follow: 'Подписаться', following: 'Вы подписаны',
    messageBtn: 'Написать', detailsBtn: 'Подробнее', favBtn: 'В избранное', inFavBtn: 'В избранном',
    feedAll: 'Все события', feedFollowing: 'Подписки', postPlaceholder: 'Поделись вайбом или чек-ином на точке...',
    publishBtn: 'Опубликовать', attachPlace: 'Привязать место',
    installApp: 'Установить приложение', installTitle: 'Установить ECHO//LOCUS на устройство',
    installDesc: 'Работает как нативное приложение на Windows, macOS, Android и iOS с офлайн-кэшем и цветами вашей темы.',
    installNow: 'Установить сейчас',
    paletteTitle: 'Цветовые палитры, шрифты и стикеры',
    catAll: 'Все (57)', catCyber: 'Атмосферные и кибер', catNordic: 'Природные и скандинавские', catUrban: 'Меланхолия и урбан', catPixel: 'Пиксельные карточки',
    moderationQueue: 'Очередь модерации мест', noPending: 'Новых заявок на проверку пока нет.',
    addedBy: 'Добавил:', approveBtn: 'Одобрить на карту',
    myProfile: 'Мой профиль', editProfile: 'Редактировать анкету', saveProfile: 'Сохранить',
    subculturesLabel: 'Субкультуры и эстетики', fandomsLabel: 'Фандомы', hobbiesLabel: 'Увлечения', foodLabel: 'Предпочтения в еде',
    safeZoneNote: 'Точные координаты скрыты (~500м). Строгая изоляция 14–17 и 18+.',
    markAllRead: 'Прочитать все', forumNewTopic: 'Новая тема', replyPlaceholder: 'Написать ответ в ветку...'
  },
  en: {
    navMap: 'Map', navPeople: 'People', navPlaces: 'Places', navFeed: 'Feed',
    navForum: 'Forum', navChats: 'Chats', navNotif: 'Alerts', navProfile: 'Profile', navSettings: 'Settings',
    ageAdult: '18+ Adults', ageTeen: '14–17 Teens', switchAge: 'Switch age sandbox',
    searchPlaceholder: 'Search spots, aesthetics, people...', addPlace: 'Add Spot',
    viewMap: 'Map', viewList: 'List', recommendedForYou: 'Picked For You',
    matchReasons: 'Matches', openProfile: 'Open Profile', follow: 'Follow', following: 'Following',
    messageBtn: 'Message', detailsBtn: 'Details', favBtn: 'Save Spot', inFavBtn: 'Saved',
    feedAll: 'All City', feedFollowing: 'Following', postPlaceholder: 'Share a city vibe or spot check-in...',
    publishBtn: 'Post', attachPlace: 'Tag Spot',
    installApp: 'Install App', installTitle: 'Install ECHO//LOCUS on your device',
    installDesc: 'Runs as a standalone app on Windows, macOS, Android & iOS with offline support and your active theme.',
    installNow: 'Install Now',
    paletteTitle: 'Color Palettes, Typography & Stickers',
    catAll: 'All (57)', catCyber: 'Atmospheric & Cyber', catNordic: 'Nordic & Nature', catUrban: 'Melancholy & Urban', catPixel: 'Pixel Swatches',
    moderationQueue: 'Spot Moderation Queue', noPending: 'No pending spots to review.',
    addedBy: 'Submitted by:', approveBtn: 'Approve to Map',
    myProfile: 'My Profile', editProfile: 'Edit Profile', saveProfile: 'Save',
    subculturesLabel: 'Subcultures & Aesthetics', fandomsLabel: 'Fandoms', hobbiesLabel: 'Hobbies', foodLabel: 'Food Vibes',
    safeZoneNote: 'Exact GPS hidden (~500m radius). Strict 14–17 & 18+ isolation.',
    markAllRead: 'Mark all read', forumNewTopic: 'New Topic', replyPlaceholder: 'Write a reply...'
  },
  pt: {
    navMap: 'Mapa', navPeople: 'Pessoas', navPlaces: 'Lugares', navFeed: 'Feed',
    navForum: 'Fórum', navChats: 'Chats', navNotif: 'Alertas', navProfile: 'Perfil', navSettings: 'Ajustes',
    ageAdult: '18+ Adultos', ageTeen: '14–17 Jovens', switchAge: 'Alternar faixa etária',
    searchPlaceholder: 'Buscar lugares, estéticas, pessoas...', addPlace: 'Adicionar Lugar',
    viewMap: 'Mapa', viewList: 'Lista', recommendedForYou: 'Recomendados para Você',
    matchReasons: 'Afinidades', openProfile: 'Ver Perfil', follow: 'Seguir', following: 'Seguindo',
    messageBtn: 'Mensagem', detailsBtn: 'Detalhes', favBtn: 'Favoritar', inFavBtn: 'Salvo',
    feedAll: 'Toda Cidade', feedFollowing: 'Seguindo', postPlaceholder: 'Compartilhe uma vibe ou check-in...',
    publishBtn: 'Publicar', attachPlace: 'Marcar Lugar',
    installApp: 'Instalar App', installTitle: 'Instalar ECHO//LOCUS no dispositivo',
    installDesc: 'Funciona como aplicativo nativo no PC e celular com suporte offline.',
    installNow: 'Instalar Agora',
    paletteTitle: 'Paletas de Cores, Fontes e Stickers',
    catAll: 'Todas (57)', catCyber: 'Atmosféricas & Cyber', catNordic: 'Nórdicas & Natureza', catUrban: 'Melancolia & Urbano', catPixel: 'Cartões Pixel',
    moderationQueue: 'Fila de Moderação', noPending: 'Nenhum lugar pendente.',
    addedBy: 'Enviado por:', approveBtn: 'Aprovar no Mapa',
    myProfile: 'Meu Perfil', editProfile: 'Editar Perfil', saveProfile: 'Salvar',
    subculturesLabel: 'Subculturas e Estéticas', fandomsLabel: 'Fandoms', hobbiesLabel: 'Hobbies', foodLabel: 'Comidas',
    safeZoneNote: 'GPS exato oculto (~500m). Isolamento estrito 14–17 e 18+.',
    markAllRead: 'Marcar lidas', forumNewTopic: 'Novo Tópico', replyPlaceholder: 'Escrever resposta...'
  },
  es: {
    navMap: 'Mapa', navPeople: 'Gente', navPlaces: 'Lugares', navFeed: 'Muro',
    navForum: 'Foro', navChats: 'Chats', navNotif: 'Alertas', navProfile: 'Perfil', navSettings: 'Ajustes',
    ageAdult: '18+ Adultos', ageTeen: '14–17 Jóvenes', switchAge: 'Cambiar grupo de edad',
    searchPlaceholder: 'Buscar sitios, estéticas, gente...', addPlace: 'Añadir Sitio',
    viewMap: 'Mapa', viewList: 'Lista', recommendedForYou: 'Te Puede Gustar',
    matchReasons: 'Coincidencias', openProfile: 'Abrir Perfil', follow: 'Seguir', following: 'Siguiendo',
    messageBtn: 'Mensaje', detailsBtn: 'Detalles', favBtn: 'Guardar', inFavBtn: 'Guardado',
    feedAll: 'Toda la Ciudad', feedFollowing: 'Siguiendo', postPlaceholder: 'Comparte un vibe o check-in...',
    publishBtn: 'Publicar', attachPlace: 'Etiquetar Sitio',
    installApp: 'Instalar App', installTitle: 'Instalar ECHO//LOCUS en tu dispositivo',
    installDesc: 'Funciona como app independiente en PC y móvil con modo sin conexión.',
    installNow: 'Instalar Ahora',
    paletteTitle: 'Paletas de Colores, Fuentes y Stickers',
    catAll: 'Todas (57)', catCyber: 'Atmosféricas y Cyber', catNordic: 'Nórdicas y Naturaleza', catUrban: 'Melancolía y Urbano', catPixel: 'Tarjetas Pixel',
    moderationQueue: 'Cola de Moderación', noPending: 'No hay sitios pendientes.',
    addedBy: 'Añadido por:', approveBtn: 'Aprobar en Mapa',
    myProfile: 'Mi Perfil', editProfile: 'Editar Perfil', saveProfile: 'Guardar',
    subculturesLabel: 'Subculturas y Estéticas', fandomsLabel: 'Fandoms', hobbiesLabel: 'Pasatiempos', foodLabel: 'Comida',
    safeZoneNote: 'GPS exacto oculto (~500m). Aislamiento estricto 14–17 y 18+.',
    markAllRead: 'Marcar leídas', forumNewTopic: 'Nuevo Tema', replyPlaceholder: 'Escribir respuesta...'
  },
  fr: {
    navMap: 'Carte', navPeople: 'Membres', navPlaces: 'Lieux', navFeed: 'Fil',
    navForum: 'Forum', navChats: 'Messages', navNotif: 'Alertes', navProfile: 'Profil', navSettings: 'Réglages',
    ageAdult: '18+ Adultes', ageTeen: '14–17 Ados', switchAge: "Changer d'âge",
    searchPlaceholder: 'Rechercher lieux, esthétiques, gens...', addPlace: 'Ajouter un lieu',
    viewMap: 'Carte', viewList: 'Liste', recommendedForYou: 'Recommandés pour toi',
    matchReasons: 'Affinités', openProfile: 'Voir le profil', follow: 'Suivre', following: 'Abonné',
    messageBtn: 'Écrire', detailsBtn: 'Détails', favBtn: 'Favoris', inFavBtn: 'Enregistré',
    feedAll: 'Toute la ville', feedFollowing: 'Abonnements', postPlaceholder: 'Partage ton mood ou un check-in...',
    publishBtn: 'Publier', attachPlace: 'Lier un lieu',
    installApp: "Installer l'app", installTitle: 'Installer ECHO//LOCUS sur votre appareil',
    installDesc: 'Fonctionne comme une application native sur ordinateur et mobile.',
    installNow: 'Installer',
    paletteTitle: 'Palettes, Polices & Stickers',
    catAll: 'Toutes (57)', catCyber: 'Atmosphérique & Cyber', catNordic: 'Nordique & Nature', catUrban: 'Mélancolie & Urbain', catPixel: 'Cartes Pixel',
    moderationQueue: 'File de modération', noPending: 'Aucun lieu en attente.',
    addedBy: 'Ajouté par :', approveBtn: 'Approuver',
    myProfile: 'Mon Profil', editProfile: 'Modifier', saveProfile: 'Enregistrer',
    subculturesLabel: 'Sous-cultures & Esthétiques', fandomsLabel: 'Fandoms', hobbiesLabel: 'Loisirs', foodLabel: 'Cuisine',
    safeZoneNote: 'GPS exact masqué (~500m). Isolation stricte 14–17 et 18+.',
    markAllRead: 'Tout lire', forumNewTopic: 'Nouveau sujet', replyPlaceholder: 'Répondre...'
  },
  ja: {
    navMap: 'マップ', navPeople: 'ユーザー', navPlaces: 'スポット', navFeed: 'タイムライン',
    navForum: '掲示板', navChats: 'チャット', navNotif: '通知', navProfile: 'プロフィール', navSettings: '設定',
    ageAdult: '18歳以上', ageTeen: '14〜17歳', switchAge: '年齢モード切替',
    searchPlaceholder: 'スポット・界隈・ユーザー検索...', addPlace: 'スポット追加',
    viewMap: 'マップ', viewList: 'リスト', recommendedForYou: 'あなたへのおすすめ',
    matchReasons: '共通点', openProfile: 'プロフィール', follow: 'フォロー', following: 'フォロー中',
    messageBtn: 'メッセージ', detailsBtn: '詳細', favBtn: 'お気に入り', inFavBtn: '保存済み',
    feedAll: 'すべて', feedFollowing: 'フォロー中', postPlaceholder: '街のバイブスやチェックインを共有...',
    publishBtn: '投稿する', attachPlace: '場所をタグ付け',
    installApp: 'アプリ導入', installTitle: 'ECHO//LOCUS を端末にインストール',
    installDesc: 'PCやスマホにホーム画面追加してネイティブアプリのように使えます。',
    installNow: 'インストール',
    paletteTitle: 'カラーパレット・フォント・ステッカー',
    catAll: 'すべて (57)', catCyber: 'サイバー＆雰囲気', catNordic: '北欧＆ナチュラル', catUrban: 'メランコリー＆都市', catPixel: 'ピクセルカード',
    moderationQueue: 'スポット承認待ち', noPending: '承認待ちはありません。',
    addedBy: '投稿者:', approveBtn: 'マップに公開',
    myProfile: 'マイページ', editProfile: 'プロフィール編集', saveProfile: '保存',
    subculturesLabel: 'サブカル・界隈', fandomsLabel: '推し作品・ファンダム', hobbiesLabel: '趣味', foodLabel: '好きな食べ物',
    safeZoneNote: '正確なGPSは非公開（約500m範囲）。14〜17歳と18歳以上は完全分離。',
    markAllRead: 'すべて既読', forumNewTopic: '新規スレッド', replyPlaceholder: '返信を書く...'
  },
  de: {
    navMap: 'Karte', navPeople: 'Leute', navPlaces: 'Orte', navFeed: 'Feed',
    navForum: 'Forum', navChats: 'Chats', navNotif: 'Hinweise', navProfile: 'Profil', navSettings: 'Optionen',
    ageAdult: '18+ Erwachsene', ageTeen: '14–17 Teens', switchAge: 'Altersmodus wechseln',
    searchPlaceholder: 'Orte, Ästhetik, Leute suchen...', addPlace: 'Ort hinzufügen',
    viewMap: 'Karte', viewList: 'Liste', recommendedForYou: 'Für dich empfohlen',
    matchReasons: 'Übereinstimmungen', openProfile: 'Profil öffnen', follow: 'Folgen', following: 'Gefolgt',
    messageBtn: 'Nachricht', detailsBtn: 'Details', favBtn: 'Merken', inFavBtn: 'Gemerkt',
    feedAll: 'Ganze Stadt', feedFollowing: 'Abonniert', postPlaceholder: 'Teile einen Vibe oder Check-in...',
    publishBtn: 'Posten', attachPlace: 'Ort verknüpfen',
    installApp: 'App installieren', installTitle: 'ECHO//LOCUS auf Gerät installieren',
    installDesc: 'Läuft als eigenständige App auf Desktop und Smartphone.',
    installNow: 'Jetzt installieren',
    paletteTitle: 'Farbpaletten, Schriften & Sticker',
    catAll: 'Alle (57)', catCyber: 'Atmosphärisch & Cyber', catNordic: 'Nordisch & Natur', catUrban: 'Melancholie & Urban', catPixel: 'Pixel-Karten',
    moderationQueue: 'Ort-Moderationsliste', noPending: 'Keine offenen Einträge.',
    addedBy: 'Von:', approveBtn: 'Freigeben',
    myProfile: 'Mein Profil', editProfile: 'Profil bearbeiten', saveProfile: 'Speichern',
    subculturesLabel: 'Subkulturen & Ästhetik', fandomsLabel: 'Fandoms', hobbiesLabel: 'Hobbys', foodLabel: 'Essen',
    safeZoneNote: 'Genaues GPS verborgen (~500m). Strikte Trennung 14–17 & 18+.',
    markAllRead: 'Alle gelesen', forumNewTopic: 'Neues Thema', replyPlaceholder: 'Antwort schreiben...'
  },
  zh: {
    navMap: '地图', navPeople: '同好', navPlaces: '地点', navFeed: '动态',
    navForum: '论坛', navChats: '私信', navNotif: '通知', navProfile: '主页', navSettings: '设置',
    ageAdult: '18+ 成人区', ageTeen: '14–17 青少年区', switchAge: '切换年龄模式',
    searchPlaceholder: '搜索地点、美学、同好...', addPlace: '添加地点',
    viewMap: '地图', viewList: '列表', recommendedForYou: '为你推荐',
    matchReasons: '契合点', openProfile: '查看主页', follow: '关注', following: '已关注',
    messageBtn: '发消息', detailsBtn: '详情', favBtn: '收藏地点', inFavBtn: '已收藏',
    feedAll: '全城动态', feedFollowing: '关注动态', postPlaceholder: '分享此刻的城市氛围或打卡...',
    publishBtn: '发布', attachPlace: '关联地点',
    installApp: '安装应用', installTitle: '将 ECHO//LOCUS 安装到设备',
    installDesc: '支持电脑与手机独立桌面运行，具备离线缓存与主题自适应。',
    installNow: '立即安装',
    paletteTitle: '配色方案、字体与贴纸包',
    catAll: '全部 (57)', catCyber: '氛围与赛博', catNordic: '北欧与自然', catUrban: '忧郁与都市', catPixel: '像素色卡',
    moderationQueue: '地点审核队列', noPending: '暂无待审核地点。',
    addedBy: '提交者：', approveBtn: '批准上线',
    myProfile: '我的主页', editProfile: '编辑资料', saveProfile: '保存',
    subculturesLabel: '亚文化与美学', fandomsLabel: '作品圈 / 同好', hobbiesLabel: '兴趣爱好', foodLabel: '饮食偏好',
    safeZoneNote: '精确坐标已模糊（约500米）。严格隔离 14–17 岁与 18+ 用户。',
    markAllRead: '全部已读', forumNewTopic: '发布新帖', replyPlaceholder: '回复话题...'
  }
};

// Перевод тегов, категорий и анкетных значений
const TERM_TRANSLATIONS = {
  'Кофейни': { en: 'Coffee Shops', pt: 'Cafeterias', es: 'Cafeterías', fr: 'Cafés', ja: 'カフェ', de: 'Cafés', zh: '咖啡馆' },
  'Винил': { en: 'Vinyl Records', pt: 'Discos de Vinil', es: 'Vinilos', fr: 'Vinyles', ja: 'レコード店', de: 'Schallplatten', zh: '黑胶唱片店' },
  'Скейт-парки': { en: 'Skateparks', pt: 'Pistas de Skate', es: 'Skateparks', fr: 'Skateparks', ja: 'スケートパーク', de: 'Skateparks', zh: '滑板公园' },
  'Аниме-магазины': { en: 'Anime Shops', pt: 'Lojas de Anime', es: 'Tiendas Anime', fr: 'Boutiques Anime', ja: 'アニメショップ', de: 'Anime-Shops', zh: '动漫周边店' },
  'Винтаж': { en: 'Vintage Stores', pt: 'Brechós Vintage', es: 'Tiendas Vintage', fr: 'Friperies Vintage', ja: '古着屋', de: 'Vintage-Läden', zh: '复古古着店' },
  'Арт-пространства': { en: 'Art Spaces', pt: 'Espaços de Arte', es: 'Espacios de Arte', fr: 'Espaces Art', ja: 'アート空間', de: 'Kunsträume', zh: '艺术空间' },
  'Книжные': { en: 'Bookstores', pt: 'Livrarias', es: 'Librerías', fr: 'Librairies', ja: '書店', de: 'Buchläden', zh: '独立书店' },
  'Скейтбординг': { en: 'Skateboarding', pt: 'Skate', es: 'Skateboarding', fr: 'Skateboard', ja: 'スケボー', de: 'Skateboarding', zh: '滑板' },
  'Фотография': { en: 'Photography', pt: 'Fotografia', es: 'Fotografía', fr: 'Photographie', ja: '写真撮影', de: 'Fotografie', zh: '摄影' },
  'Рисование': { en: 'Drawing', pt: 'Desenho', es: 'Dibujo', fr: 'Dessin', ja: 'イラスト', de: 'Zeichnen', zh: '绘画' },
  'Коллекционирование винила': { en: 'Vinyl Collecting', pt: 'Coleção de Vinil', es: 'Colección Vinilos', fr: 'Collection Vinyles', ja: 'レコード収集', de: 'Plattensammeln', zh: '黑胶收藏' },
  'Косплей': { en: 'Cosplay', pt: 'Cosplay', es: 'Cosplay', fr: 'Cosplay', ja: 'コスプレ', de: 'Cosplay', zh: '角色扮演' },
  'Чтение': { en: 'Reading', pt: 'Leitura', es: 'Lectura', fr: 'Lecture', ja: '読書', de: 'Lesen', zh: '阅读' },
  'Матча': { en: 'Matcha', pt: 'Matcha', es: 'Matcha', fr: 'Matcha', ja: '抹茶', de: 'Matcha', zh: '抹茶' },
  'Кофе': { en: 'Coffee', pt: 'Café', es: 'Café', fr: 'Café', ja: 'コーヒー', de: 'Kaffee', zh: '咖啡' },
  'Японская кухня': { en: 'Japanese Food', pt: 'Culinária Japonesa', es: 'Comida Japonesa', fr: 'Cuisine Japonaise', ja: '和食・日本料理', de: 'Japanische Küche', zh: '日料' },
  'Выпечка': { en: 'Pastries', pt: 'Confeitaria', es: 'Repostería', fr: 'Pâtisserie', ja: '焼き菓子', de: 'Gebäck', zh: '烘焙甜点' }
};

// ============================================================================
// 5. ДЕМО-ДАННЫЕ (ПОЛЬЗОВАТЕЛИ, МЕСТА, ФОРУМ, ЧАТЫ)
// ============================================================================
const SUBCULTURES_LIST = [
  'Y2K', 'Webcore', 'Cyber Y2K', 'Indie Sleaze', 'Goth', 'Emo', 'Scene', 'Grunge',
  'Dark Academia', 'Light Academia', 'Angelcore', 'Coquette', 'Harajuku', 'Visual Kei',
  'Techwear', 'Gorpcore', 'Vintage', 'Downtown Girl', 'Dreamcore', 'Weirdcore'
];

const FANDOMS_LIST = [
  'Serial Experiments Lain', 'Chainsaw Man', 'Tokyo Ghoul', 'Evangelion',
  'NANA', 'Silent Hill', 'Hollow Knight', 'Night in the Woods',
  'Stranger Things', 'Lord of the Rings', 'Radiohead', 'Deftones'
];

const HOBBIES_LIST = [
  'Фотография', 'Скейтбординг', 'Рисование', 'Коллекционирование винила',
  'Косплей', 'Чтение', 'Игра на гитаре', 'Коллажи', 'Прогулки', 'Ретро-игры'
];

const FOOD_LIST = ['Матча', 'Кофе', 'Японская кухня', 'Выпечка', 'Веганская кухня', 'Острое', 'Десерты'];

const INITIAL_USERS = [
  {
    id: 'u-adult-me',
    username: '@kira_void',
    age: 21,
    isMinor: false,
    gender: { ru: 'Женский', en: 'Female', pt: 'Feminino', es: 'Femenino', fr: 'Féminin', ja: '女性', de: 'Weiblich', zh: '女' },
    city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg', pt: 'São Petersburgo', es: 'San Petersburgo', fr: 'Saint-Pétersbourg', ja: 'サンクトペテルブルク', de: 'Sankt Petersburg', zh: '圣彼得堡' },
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    banner: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=80',
    bio: {
      ru: 'Снимаю на плёнку, ищу редкий винил и уютные кофейни с окнами во двор.',
      en: 'Shooting 35mm film, hunting rare vinyl records and cozy courtyard cafes.',
      pt: 'Fotografando em filme 35mm, caçando discos de vinil raros e cafés aconchegantes.',
      es: 'Fotografía analógica 35mm, buscando vinilos raros y cafeterías acogedoras.',
      fr: 'Photo argentique 35mm, chasse aux vinyles rares et cafés cachés.',
      ja: 'フィルムカメラとレコード集め、路地裏の静かなカフェ巡りが好き。',
      de: '35mm-Analogfotografie, seltene Schallplatten und versteckte Cafés.',
      zh: '胶片摄影爱好者，喜欢淘黑胶唱片和寻找安静的独立咖啡馆。'
    },
    subcultures: ['Y2K', 'Indie Sleaze', 'Vintage', 'Webcore'],
    fandoms: ['Serial Experiments Lain', 'NANA', 'Radiohead'],
    hobbies: ['Фотография', 'Коллекционирование винила', 'Коллажи'],
    food: ['Матча', 'Кофе', 'Выпечка'],
    track: { title: 'Duvet', artist: 'bôa', freq: 329.63 },
    x: 46, y: 42,
    lat: 59.939, lng: 30.359,
    visibleOnMap: true
  },
  {
    id: 'u-teen-me',
    username: '@lain_wired16',
    age: 16,
    isMinor: true,
    gender: { ru: 'Небинарный', en: 'Non-binary', pt: 'Não-binário', es: 'No binario', fr: 'Non-binaire', ja: 'ノンバイナリー', de: 'Nicht-binär', zh: '非二元' },
    city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg', pt: 'São Petersburgo', es: 'San Petersburgo', fr: 'Saint-Pétersbourg', ja: 'サンクトペテルブルク', de: 'Sankt Petersburg', zh: '圣彼得堡' },
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    banner: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=80',
    bio: {
      ru: 'Рисую диджитал-арт, собираю значки и катаюсь на скейте после школы.',
      en: 'Drawing digital art, collecting pins and skating after school.',
      pt: 'Desenhando arte digital, colecionando pins e andando de skate.',
      es: 'Arte digital, coleccionando pines y patinando después de clases.',
      fr: 'Dessin digital, collection de pins et skate après les cours.',
      ja: 'デジタルイラストと缶バッジ集め、放課後はスケボーしてます。',
      de: 'Digital Art, Pins sammeln und nach der Schule skaten.',
      zh: '画数字插画、收集徽章，放学后喜欢滑板。'
    },
    subcultures: ['Webcore', 'Cyber Y2K', 'Scene', 'Emo'],
    fandoms: ['Serial Experiments Lain', 'Chainsaw Man', 'Hollow Knight'],
    hobbies: ['Рисование', 'Скейтбординг', 'Ретро-игры'],
    food: ['Японская кухня', 'Матча', 'Десерты'],
    track: { title: 'Faint', artist: 'Linkin Park', freq: 293.66 },
    x: 52, y: 48,
    lat: 59.927, lng: 30.360,
    visibleOnMap: true
  },
  {
    id: 'u-adult-2',
    username: '@sora_vinyl',
    age: 22,
    isMinor: false,
    gender: { ru: 'Мужской', en: 'Male', pt: 'Masculino', es: 'Masculino', fr: 'Masculin', ja: '男性', de: 'Männlich', zh: '男' },
    city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg', pt: 'São Petersburgo', es: 'San Petersburgo', fr: 'Saint-Pétersbourg', ja: 'サンクトペテルブルク', de: 'Sankt Petersburg', zh: '圣彼得堡' },
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    banner: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    bio: {
      ru: 'Коллекционирую шугейз и пост-панк на кассетах, гуляю по ночным набережным.',
      en: 'Collecting shoegaze & post-punk cassettes, walking night embankments.',
      pt: 'Colecionando fitas shoegaze e pós-punk, caminhadas noturnas.',
      es: 'Colecciono casetes shoegaze y post-punk, paseos nocturnos.',
      fr: 'Cassettes shoegaze et post-punk, balades nocturnes.',
      ja: 'シューゲイザーとポストパンクのカセット収集。夜の散歩が好き。',
      de: 'Shoegaze- & Post-Punk-Kassetten sammeln, Nachtspaziergänge.',
      zh: '收藏自赏与后朋克磁带，喜欢夜游河畔。'
    },
    subcultures: ['Indie Sleaze', 'Grunge', 'Downtown Girl', 'Vintage'],
    fandoms: ['Radiohead', 'Deftones', 'Silent Hill'],
    hobbies: ['Коллекционирование винила', 'Игра на гитаре', 'Фотография'],
    food: ['Кофе', 'Японская кухня'],
    track: { title: 'Cherry-coloured Funk', artist: 'Cocteau Twins', freq: 261.63 },
    x: 34, y: 36,
    lat: 59.922, lng: 30.356,
    visibleOnMap: true
  },
  {
    id: 'u-adult-3',
    username: '@mori_angel',
    age: 20,
    isMinor: false,
    gender: { ru: 'Женский', en: 'Female', pt: 'Feminino', es: 'Femenino', fr: 'Féminin', ja: '女性', de: 'Weiblich', zh: '女' },
    city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg', pt: 'São Petersburgo', es: 'San Petersburgo', fr: 'Saint-Pétersbourg', ja: 'サンクトペテルブルク', de: 'Sankt Petersburg', zh: '圣彼得堡' },
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=300&q=80',
    banner: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?auto=format&fit=crop&w=1200&q=80',
    bio: {
      ru: 'Букинистические развалы, кружево, свечи и тихие залы библиотек.',
      en: 'Second-hand bookstores, lace, candles and quiet library halls.',
      pt: 'Sebos de livros, rendas, velas e bibliotecas silenciosas.',
      es: 'Librerías de segunda mano, encajes, velas y bibliotecas tranquilas.',
      fr: 'Bouquinistes, dentelle, bougies et bibliothèques silencieuses.',
      ja: '古本屋巡りとキャンドル、静かな図書館の雰囲気が好き。',
      de: 'Antiquariate, Kerzen und ruhige Bibliothekssäle.',
      zh: '喜欢旧书店、蜡烛和安静的图书馆大厅。'
    },
    subcultures: ['Angelcore', 'Dark Academia', 'Coquette', 'Vintage'],
    fandoms: ['Lord of the Rings', 'NANA'],
    hobbies: ['Чтение', 'Коллажи', 'Прогулки'],
    food: ['Выпечка', 'Матча', 'Десерты'],
    track: { title: 'Apocalypse', artist: 'Cigarettes After Sex', freq: 246.94 },
    x: 64, y: 31,
    lat: 59.930, lng: 30.344,
    visibleOnMap: true
  },
  {
    id: 'u-teen-2',
    username: '@denji_skate15',
    age: 15,
    isMinor: true,
    gender: { ru: 'Мужской', en: 'Male', pt: 'Masculino', es: 'Masculino', fr: 'Masculin', ja: '男性', de: 'Männlich', zh: '男' },
    city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg', pt: 'São Petersburgo', es: 'San Petersburgo', fr: 'Saint-Pétersbourg', ja: 'サンクトペテルブルク', de: 'Sankt Petersburg', zh: '圣彼得堡' },
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=300&q=80',
    banner: 'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=1200&q=80',
    bio: {
      ru: 'Катка под мостом, манга Человек-бензопила и ретро-консоли.',
      en: 'Skating under the bridge, Chainsaw Man manga and retro consoles.',
      pt: 'Andando de skate, mangá Chainsaw Man e consoles retrô.',
      es: 'Patinando bajo el puente, manga Chainsaw Man y consolas retro.',
      fr: 'Skate sous le pont, manga Chainsaw Man et consoles rétro.',
      ja: '高架下でスケボー、チェンソーマンとレトロゲームが好き！',
      de: 'Skaten unter der Brücke, Chainsaw Man Manga und Retro-Konsolen.',
      zh: '在桥下滑板，喜欢《电锯人》漫画和复古游戏机。'
    },
    subcultures: ['Scene', 'Cyber Y2K', 'Grunge'],
    fandoms: ['Chainsaw Man', 'Tokyo Ghoul', 'Hollow Knight'],
    hobbies: ['Скейтбординг', 'Ретро-игры', 'Рисование'],
    food: ['Японская кухня', 'Острое'],
    track: { title: 'KICK BACK', artist: 'Kenshi Yonezu', freq: 349.23 },
    x: 38, y: 58,
    lat: 59.911, lng: 30.342,
    visibleOnMap: true
  },
  {
    id: 'u-teen-3',
    username: '@miku_ribbon17',
    age: 17,
    isMinor: true,
    gender: { ru: 'Женский', en: 'Female', pt: 'Feminino', es: 'Femenino', fr: 'Féminin', ja: '女性', de: 'Weiblich', zh: '女' },
    city: { ru: 'Санкт-Петербург', en: 'Saint Petersburg', pt: 'São Petersburgo', es: 'San Petersburgo', fr: 'Saint-Pétersbourg', ja: 'サンクトペテルブルク', de: 'Sankt Petersburg', zh: '圣彼得堡' },
    avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=300&q=80',
    banner: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80',
    bio: {
      ru: 'Шью костюмы для косплея, обожаю матчу и магазины с фигурками.',
      en: 'Sewing cosplay outfits, loving matcha and anime figure shops.',
      pt: 'Costurando cosplays, amando matcha e lojas de anime.',
      es: 'Cosiendo trajes de cosplay, amo el matcha y las tiendas de anime.',
      fr: 'Couture cosplay, fan de matcha et de boutiques anime.',
      ja: 'コスプレ衣装制作と抹茶カフェ、アニメショップ巡りが趣味です！',
      de: 'Cosplay-Kostüme nähen, Matcha und Anime-Shops.',
      zh: '自己缝制Cosplay服装，超爱抹茶和动漫周边店。'
    },
    subcultures: ['Harajuku', 'Coquette', 'Webcore', 'Y2K'],
    fandoms: ['Serial Experiments Lain', 'NANA', 'Chainsaw Man'],
    hobbies: ['Косплей', 'Рисование', 'Фотография'],
    food: ['Матча', 'Десерты', 'Японская кухня'],
    track: { title: 'World is Mine', artist: 'supercell', freq: 392.00 },
    x: 60, y: 54,
    lat: 59.928, lng: 30.350,
    visibleOnMap: true
  }
];

const INITIAL_PLACES = [
  {
    id: 'p-1',
    name: 'KISSATEN // CYBER BREW',
    category: 'Кофейни',
    rating: 4.9,
    reviewsCount: 42,
    address: 'ул. Некрасова, 14 (двор-колодец)',
    hours: '09:00 – 23:00',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=800&q=80',
    desc: {
      ru: 'Скрытая кофейня с неоновыми вывесками, CRT-мониторами на барной стойке и лучшим церемониальным матча-латте в городе.',
      en: 'Hidden courtyard coffee shop with neon signs, CRT monitors on the bar and the best ceremonial matcha latte in town.',
      pt: 'Cafeteria escondida com letreiros neon, monitores CRT e o melhor matcha latte da cidade.',
      es: 'Cafetería oculta con neones, monitores CRT y el mejor matcha latte de la ciudad.',
      fr: 'Café caché avec néons, écrans CRT au comptoir et le meilleur matcha latte.',
      ja: 'ネオン看板とCRTモニターが並ぶ隠れ家カフェ。本格抹茶ラテが人気。',
      de: 'Verstecktes Café mit Neonschildern, CRT-Monitoren und bestem Matcha-Latte.',
      zh: '隐藏在庭院里的复古咖啡馆，吧台摆着CRT显示器，有全城最棒的抹茶拿铁。'
    },
    tags: ['Y2K', 'Webcore', 'Матча', 'Кофе'],
    author: '@kira_void',
    x: 42, y: 38,
    lat: 59.9392, lng: 30.3587
  },
  {
    id: 'p-2',
    name: 'WAX & STATIC RECORDS',
    category: 'Винил',
    rating: 4.8,
    reviewsCount: 29,
    address: 'Лиговский пр., 74, этаж 3',
    hours: '12:00 – 21:00',
    image: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    desc: {
      ru: 'Независимый магазин виниловых пластинок, кассет и зинов. Можно послушать любую пластинку на винтажных вертушках.',
      en: 'Independent record, cassette and zine shop. Listen to any vinyl on vintage turntables.',
      pt: 'Loja independente de discos de vinil, fitas cassete e zines.',
      es: 'Tienda independiente de vinilos, casetes y fanzines con tornamesas vintage.',
      fr: 'Disquaire indépendant de vinyles, cassettes et fanzines.',
      ja: 'インディーズのレコード・カセット・ZINE専門店。試聴機あり。',
      de: 'Unabhängiger Platten-, Kassetten- und Zine-Laden mit Hörstation.',
      zh: '独立黑胶唱片、磁带与独立志商店，提供复古唱机试听。'
    },
    tags: ['Indie Sleaze', 'Vintage', 'Коллекционирование винила'],
    author: '@sora_vinyl',
    x: 56, y: 44,
    lat: 59.9225, lng: 30.3563
  },
  {
    id: 'p-3',
    name: 'BETON BRIDGE SPOT',
    category: 'Скейт-парки',
    rating: 4.7,
    reviewsCount: 64,
    address: 'Наб. Обводного канала, под мостом',
    hours: '24/7',
    image: 'https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=800&q=80',
    desc: {
      ru: 'Крытый DIY-спот с гранями, рейлами и граффити. Собираются скейтеры и фотографы после учёбы и на закате.',
      en: 'Covered DIY skate spot with ledges, rails and graffiti. Skaters and photographers gather here at sunset.',
      pt: 'Pico DIY coberto com bordas, corrimãos e grafites.',
      es: 'Spot DIY cubierto con bordillos, barandillas y grafitis.',
      fr: 'Spot DIY couvert avec curbs, rails et graffitis.',
      ja: '高架下のDIYスケートスポット。放課後や夕暮れにスケーターが集まる。',
      de: 'Überdachter DIY-Skatespot mit Ledges, Rails und Graffiti.',
      zh: '桥下遮雨DIY滑板场，有台子和铁杆，日落时分滑手和摄影师常聚于此。'
    },
    tags: ['Scene', 'Grunge', 'Скейтбординг', 'Фотография'],
    author: '@denji_skate15',
    x: 35, y: 55,
    lat: 59.9108, lng: 30.3418
  },
  {
    id: 'p-4',
    name: 'AKIBA BUNKER 2000',
    category: 'Аниме-магазины',
    rating: 4.9,
    reviewsCount: 51,
    address: 'ул. Марата, 22',
    hours: '11:00 – 21:00',
    image: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=800&q=80',
    desc: {
      ru: 'Редкая манга на японском, артбуки, гасяпоны и ретро-мерч нулевых. Есть зона обмена карточками и значками.',
      en: 'Rare Japanese manga, artbooks, gachapon capsules and 2000s retro merch with a pin-trading corner.',
      pt: 'Mangás raros em japonês, artbooks, gachapon e merch retrô dos anos 2000.',
      es: 'Manga raro en japonés, artbooks, gachapon y merch retro de los 2000.',
      fr: 'Mangas rares en japonais, artbooks, gachapons et merch rétro 2000.',
      ja: '希少な原書漫画やアートブック、ガチャポン、2000年代レトロ雑貨が揃う店。',
      de: 'Seltene japanische Mangas, Artbooks, Gachapon und 2000er-Retro-Merch.',
      zh: '稀有日文原版漫画、画集、扭蛋机以及千禧年复古周边，设有徽章交换角。'
    },
    tags: ['Harajuku', 'Cyber Y2K', 'Косплей', 'Chainsaw Man'],
    author: '@miku_ribbon17',
    x: 62, y: 51,
    lat: 59.9278, lng: 30.3504
  },
  {
    id: 'p-5',
    name: 'VELVET ATTIC VINTAGE',
    category: 'Винтаж',
    rating: 4.8,
    reviewsCount: 37,
    address: 'ул. Рубинштейна, 28',
    hours: '12:00 – 22:00',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
    desc: {
      ru: 'Архивный винтаж 90-х и 2000-х, кожаные куртки, кружевные блузы, серебряные кольца и плёночные мыльницы.',
      en: '90s & 2000s archive vintage, leather jackets, lace blouses, silver rings and point-and-shoot film cameras.',
      pt: 'Vintage de arquivo dos anos 90 e 2000, jaquetas de couro e câmeras analógicas.',
      es: 'Vintage de archivo de los 90 y 2000, chaquetas de cuero y cámaras analógicas.',
      fr: 'Vintage années 90/2000, vestes en cuir, dentelle et appareils photo jetables.',
      ja: '90〜2000年代のアーカイブ古着、レザージャケット、銀アクセとフィルムカメラ。',
      de: '90er & 2000er Archiv-Vintage, Lederjacken, Silberringe und Analogkameras.',
      zh: '90年代与千禧年档案级古着、皮衣、蕾丝衬衫、银饰与傻瓜胶片机。'
    },
    tags: ['Vintage', 'Angelcore', 'Dark Academia', 'Фотография'],
    author: '@mori_angel',
    x: 49, y: 31,
    lat: 59.9296, lng: 30.3442
  }
];

const INITIAL_FEED = [
  {
    id: 'f-1',
    authorId: 'u-adult-2',
    authorName: '@sora_vinyl',
    isMinor: false,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    placeId: 'p-2',
    placeName: 'WAX & STATIC RECORDS',
    sticker: '💿',
    text: {
      ru: 'Нашли оригинальный пресс Loveless на 3-м этаже! В 19:00 ставим пластинки на прослушивание.',
      en: 'Found an original Loveless pressing on the 3rd floor! Spinning records at 7 PM.',
      pt: 'Achamos uma prensagem original de Loveless no 3º andar!',
      es: '¡Encontramos una edición original de Loveless en el 3er piso!',
      fr: 'Pressage original de Loveless trouvé au 3e étage !',
      ja: '3階でLovelessのオリジナル盤を発見！19時から試聴会やります。',
      de: 'Originalpressung von Loveless im 3. Stock gefunden!',
      zh: '在三楼淘到了《Loveless》原版黑胶！晚上7点开始试听。'
    },
    likes: 18,
    liked: false,
    time: '14m'
  },
  {
    id: 'f-2',
    authorId: 'u-teen-3',
    authorName: '@miku_ribbon17',
    isMinor: true,
    avatar: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=300&q=80',
    placeId: 'p-4',
    placeName: 'AKIBA BUNKER 2000',
    sticker: '🎀',
    text: {
      ru: 'Принесла кучу значков по Lain и Chainsaw Man на обмен, заходите после уроков!',
      en: 'Brought a bunch of Lain & Chainsaw Man pins to trade, drop by after school!',
      pt: 'Trouxe vários pins de Lain e Chainsaw Man para trocar!',
      es: '¡Traje muchos pines de Lain y Chainsaw Man para intercambiar!',
      fr: "J'ai apporté plein de pins Lain et Chainsaw Man à échanger !",
      ja: 'Lainとチェンソーマンの缶バッジたくさん持ってきたよ、放課後集まろう！',
      de: 'Habe viele Lain- & Chainsaw-Man-Pins zum Tauschen mitgebracht!',
      zh: '带了好多《Lain》和《电锯人》的徽章来交换，放学后来玩！'
    },
    likes: 24,
    liked: true,
    time: '28m'
  }
];

const INITIAL_TOPICS = [
  {
    id: 't-1',
    category: 'Аниме и манга',
    author: '@kira_void',
    title: {
      ru: 'Почему Serial Experiments Lain в 2026 ощущается как документалка?',
      en: 'Why does Serial Experiments Lain feel like a documentary in 2026?',
      pt: 'Por que Serial Experiments Lain parece um documentário em 2026?',
      es: '¿Por qué Serial Experiments Lain parece un documental en 2026?',
      fr: 'Pourquoi Serial Experiments Lain ressemble à un documentaire en 2026 ?',
      ja: '2026年の今、Serial Experiments Lainがドキュメンタリーに感じられる理由',
      de: 'Warum wirkt Serial Experiments Lain 2026 wie eine Dokumentation?',
      zh: '为什么在2026年看《玲音》感觉像一部纪录片？'
    },
    likes: 34,
    replies: [
      { author: '@sora_vinyl', text: 'Present day, present time... Атмосфера гула проводов актуальна как никогда.' }
    ]
  },
  {
    id: 't-2',
    category: 'Музыка',
    author: '@mori_angel',
    title: {
      ru: 'Делимся лучшими треками для ночных прогулок под дождём',
      en: 'Share your best tracks for rainy night walks',
      pt: 'Compartilhe as melhores músicas para caminhadas noturnas na chuva',
      es: 'Comparte tus mejores canciones para caminar de noche bajo la lluvia',
      fr: 'Partagez vos meilleurs morceaux pour marcher sous la pluie la nuit',
      ja: '雨の夜の散歩にぴったりな神曲を共有しよう',
      de: 'Teilt eure besten Tracks für nächtliche Regenspaziergänge',
      zh: '分享最适合雨夜漫步的宝藏歌曲'
    },
    likes: 41,
    replies: [
      { author: '@kira_void', text: 'bôa — Duvet и всё из альбома Heaven or Las Vegas.' }
    ]
  }
];

// ============================================================================
// 6. ГЛАВНЫЙ КОМПОНЕНТ ПРИЛОЖЕНИЯ ECHO//LOCUS
// ============================================================================
export default function App() {
  // Состояние интерфейса и настроек
  const [lang, setLang] = useState('ru');
  const [paletteId, setPaletteId] = useState('speak-to-me');
  const [paletteCatFilter, setPaletteCatFilter] = useState('all');
  const [activeTab, setActiveTab] = useState('map');
  const [isTeenDemo, setIsTeenDemo] = useState(false);

  // Данные приложения (в памяти, без localStorage для безопасности песочницы)
  const [users, setUsers] = useState(INITIAL_USERS);
  const [places, setPlaces] = useState(INITIAL_PLACES);
  const [pendingPlaces, setPendingPlaces] = useState([
    {
      id: 'p-pending-1',
      name: 'ROOFTOP OBSERVATORY #9',
      category: 'Арт-пространства',
      address: 'Васильевский остров, 7-я линия, 42',
      author: '@mori_angel'
    }
  ]);
  const [feedPosts, setFeedPosts] = useState(INITIAL_FEED);
  const [topics, setTopics] = useState(INITIAL_TOPICS);

  // Карта и фильтры
  const [mapViewMode, setMapViewMode] = useState('map'); // 'map' | 'list'
  const [mapScope, setMapScope] = useState('city'); // 'city' | 'world'
  const [userCoords, setUserCoords] = useState(null); // { lat, lng }
  const [focusedLocation, setFocusedLocation] = useState(null); // { lat, lng, label, zoom }
  const [locating, setLocating] = useState(false);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlace, setSelectedPlace] = useState(null);
  const [selectedUserModal, setSelectedUserModal] = useState(null);
  const [showAddPlaceModal, setShowAddPlaceModal] = useState(false);
  const [newPlaceForm, setNewPlaceForm] = useState({ name: '', category: 'Кофейни', address: '', desc: '' });

  // Социальные действия
  const [followingIds, setFollowingIds] = useState(['u-adult-2', 'u-teen-3']);
  const [favoritePlaceIds, setFavoritePlaceIds] = useState(['p-1', 'p-2']);
  const [newPostText, setNewPostText] = useState('');
  const [newPostPlaceId, setNewPostPlaceId] = useState('p-1');

  // Чаты
  const [activeChatUserId, setActiveChatUserId] = useState(null);
  const [chatHistory, setChatHistory] = useState({
    'u-adult-2': [
      { id: 'm1', fromMe: false, text: 'Привет! Видел тебя в списке любителей винила, заглянешь сегодня в Wax & Static?', time: '18:12' }
    ],
    'u-teen-3': [
      { id: 'm2', fromMe: false, text: 'Привет! Какой у тебя любимый персонаж из Chainsaw Man?', time: '16:40' }
    ]
  });
  const [chatInput, setChatInput] = useState('');

  // Форум
  const [replyInputs, setReplyInputs] = useState({});

  // Профиль и редактирование
  const [editingProfile, setEditingProfile] = useState(false);

  // Уведомления
  const [notifications, setNotifications] = useState([
    {
      id: 'n1',
      read: false,
      isMinorOnly: false,
      text: {
        ru: '@sora_vinyl добавил в избранное место «KISSATEN // CYBER BREW»',
        en: '@sora_vinyl saved «KISSATEN // CYBER BREW» to favorites',
        pt: '@sora_vinyl salvou «KISSATEN // CYBER BREW»',
        es: '@sora_vinyl guardó «KISSATEN // CYBER BREW»',
        fr: '@sora_vinyl a enregistré «KISSATEN // CYBER BREW»',
        ja: '@sora_vinyl が「KISSATEN // CYBER BREW」をお気に入りに追加しました',
        de: '@sora_vinyl hat «KISSATEN // CYBER BREW» gespeichert',
        zh: '@sora_vinyl 收藏了地点 «KISSATEN // CYBER BREW»'
      }
    },
    {
      id: 'n2',
      read: false,
      isMinorOnly: true,
      text: {
        ru: '@miku_ribbon17 отметилась рядом с «AKIBA BUNKER 2000»',
        en: '@miku_ribbon17 checked in near «AKIBA BUNKER 2000»',
        pt: '@miku_ribbon17 fez check-in perto de «AKIBA BUNKER 2000»',
        es: '@miku_ribbon17 hizo check-in cerca de «AKIBA BUNKER 2000»',
        fr: '@miku_ribbon17 a fait un check-in près de «AKIBA BUNKER 2000»',
        ja: '@miku_ribbon17 が「AKIBA BUNKER 2000」付近にチェックインしました',
        de: '@miku_ribbon17 hat bei «AKIBA BUNKER 2000» eingecheckt',
        zh: '@miku_ribbon17 在 «AKIBA BUNKER 2000» 附近打卡'
      }
    }
  ]);

  // Вспомогательные состояния (Toast, PWA, аудиоплеер)
  const [toastMsg, setToastMsg] = useState(null);
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showInstallModal, setShowInstallModal] = useState(false);
  const [isPlayingTrack, setIsPlayingTrack] = useState(false);
  const audioCtxRef = useRef(null);

  // Активные настройки: язык, палитра, шрифт, стикеры
  const t = UI_STRINGS[lang] || UI_STRINGS.ru;
  const activePalette = PALETTES.find(p => p.id === paletteId) || PALETTES[0];
  const activeFont = FONT_STYLES[activePalette.fontStyle] || FONT_STYLES.pixel;
  const activeStickers = activePalette.stickerPack ? STICKER_PACKS[activePalette.stickerPack] : null;

  // Текущий пользователь и изолированный список ровесников (14–17 или 18+)
  const currentUser = users.find(u => (isTeenDemo ? u.id === 'u-teen-me' : u.id === 'u-adult-me')) || users[0];
  const visiblePeers = useMemo(
    () => users.filter(u => u.id !== currentUser.id && u.isMinor === currentUser.isMinor),
    [users, currentUser]
  );

  // Перевод тегов/терминов
  const trTerm = (term) => {
    if (lang === 'ru') return term;
    return (TERM_TRANSLATIONS[term] && TERM_TRANSLATIONS[term][lang]) || term;
  };

  // Динамическая ссылка на Google Карту (выбранное место / район пользователя / весь мир)
  const googleMapSrc = useMemo(() => {
    if (focusedLocation) {
      const z = focusedLocation.zoom || 16;
      const q = focusedLocation.query
        ? encodeURIComponent(focusedLocation.query)
        : `${focusedLocation.lat},${focusedLocation.lng}`;
      return `https://maps.google.com/maps?q=${q}&t=&z=${z}&ie=UTF8&iwloc=&output=embed`;
    }
    if (mapScope === 'world') {
      const lat = userCoords ? userCoords.lat : 25;
      const lng = userCoords ? userCoords.lng : 10;
      return `https://maps.google.com/maps?q=${lat},${lng}&t=&z=2&ie=UTF8&iwloc=&output=embed`;
    }
    if (userCoords) {
      return `https://maps.google.com/maps?q=${userCoords.lat},${userCoords.lng}&t=&z=13&ie=UTF8&iwloc=&output=embed`;
    }
    return 'https://maps.google.com/maps?q=59.9311,30.3609&t=&z=13&ie=UTF8&iwloc=&output=embed';
  }, [focusedLocation, mapScope, userCoords]);

  const handleFocusPlace = (place) => {
    setSelectedPlace(place);
    setMapScope('city');
    setFocusedLocation({
      lat: place.lat || 59.9311,
      lng: place.lng || 30.3609,
      query: place.address || `${place.lat},${place.lng}`,
      zoom: 16
    });
  };

  const handleFocusPeer = (peer) => {
    setSelectedUserModal(peer);
    setMapScope('city');
    setFocusedLocation({
      lat: peer.lat || 59.9311,
      lng: peer.lng || 30.3609,
      zoom: 14
    });
  };

  const trField = (obj) => {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] || obj.ru || obj.en || '';
  };

  const notify = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 2600);
  };

  // Расчёт совместимости по эстетикам, фандомам, хобби и еде
  const getCompatibility = (peer) => {
    const sharedSubs = peer.subcultures.filter(s => currentUser.subcultures.includes(s));
    const sharedFandoms = peer.fandoms.filter(f => currentUser.fandoms.includes(f));
    const sharedHobbies = peer.hobbies.filter(h => currentUser.hobbies.includes(h));
    const sharedFood = peer.food.filter(f => currentUser.food.includes(f));
    const reasons = [
      ...sharedSubs.map(s => `#${s}`),
      ...sharedFandoms,
      ...sharedHobbies.map(h => trTerm(h)),
      ...sharedFood.map(f => trTerm(f))
    ];
    return { count: reasons.length, reasons };
  };

  // Отфильтрованные места
  const filteredPlaces = useMemo(() => {
    return places.filter(p => {
      const matchesCat = selectedCategories.length === 0 || selectedCategories.includes(p.category);
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        trField(p.desc).toLowerCase().includes(q) ||
        p.tags.some(tag => tag.toLowerCase().includes(q) || trTerm(tag).toLowerCase().includes(q));
      return matchesCat && matchesQuery;
    });
  }, [places, selectedCategories, searchQuery, lang]);

  // Отфильтрованные пользователи
  const filteredPeers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return visiblePeers
      .map(peer => ({ ...peer, match: getCompatibility(peer) }))
      .filter(peer => {
        if (!q) return true;
        return (
          peer.username.toLowerCase().includes(q) ||
          trField(peer.bio).toLowerCase().includes(q) ||
          peer.subcultures.some(s => s.toLowerCase().includes(q)) ||
          peer.fandoms.some(f => f.toLowerCase().includes(q)) ||
          peer.hobbies.some(h => trTerm(h).toLowerCase().includes(q))
        );
      })
      .sort((a, b) => b.match.count - a.match.count);
  }, [visiblePeers, searchQuery, currentUser, lang]);

  // Персональные рекомендации мест на основе интересов пользователя
  const recommendedPlaces = useMemo(() => {
    const userKeywords = [
      ...currentUser.subcultures,
      ...currentUser.fandoms,
      ...currentUser.hobbies,
      ...currentUser.food
    ];
    return places
      .map(p => {
        const matchedTags = p.tags.filter(tag => userKeywords.includes(tag));
        return { ...p, matchedTags };
      })
      .filter(p => p.matchedTags.length > 0)
      .sort((a, b) => b.matchedTags.length - a.matchedTags.length);
  }, [places, currentUser]);

  // PWA Manifest, Meta-теги, SEO (Open Graph / JSON-LD) и Service Worker
  useEffect(() => {
    document.body.style.fontFamily = activeFont.family;
    const svgIcon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="112" fill="${activePalette.vars.bg}"/><rect x="32" y="32" width="448" height="448" rx="88" fill="none" stroke="${activePalette.vars.accent}" stroke-width="24"/><circle cx="256" cy="236" r="78" fill="${activePalette.vars.accent}"/><path d="M256 340 L196 420 L316 420 Z" fill="${activePalette.vars.secondary}"/></svg>`;
    const iconDataUrl = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgIcon)}`;

    const manifestObj = {
      name: 'ECHO//LOCUS — Social City Map & Community',
      short_name: 'ECHO//LOCUS',
      description: 'Interactive city map, aesthetic profiles, fandoms and safe teen/adult community.',
      start_url: window.location.href,
      scope: '/',
      display: 'standalone',
      orientation: 'any',
      background_color: activePalette.vars.bg,
      theme_color: activePalette.vars.bg,
      icons: [
        { src: iconDataUrl, sizes: '192x192', type: 'image/svg+xml', purpose: 'any maskable' },
        { src: iconDataUrl, sizes: '512x512', type: 'image/svg+xml', purpose: 'any maskable' }
      ]
    };
    const manifestBlob = new Blob([JSON.stringify(manifestObj)], { type: 'application/manifest+json' });
    const manifestUrl = URL.createObjectURL(manifestBlob);

    let manifestLink = document.querySelector('link[rel="manifest"]');
    if (!manifestLink) {
      manifestLink = document.createElement('link');
      manifestLink.rel = 'manifest';
      document.head.appendChild(manifestLink);
    }
    manifestLink.href = manifestUrl;

    const setMeta = (name, content) => {
      let tag = document.querySelector(`meta[name="${name}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.name = name;
        document.head.appendChild(tag);
      }
      tag.content = content;
    };
    setMeta('theme-color', activePalette.vars.bg);
    setMeta('apple-mobile-web-app-capable', 'yes');
    setMeta('apple-mobile-web-app-status-bar-style', activePalette.isDark ? 'black-translucent' : 'default');
    setMeta('apple-mobile-web-app-title', 'ECHO//LOCUS');
    setMeta('mobile-web-app-capable', 'yes');

    let appleIcon = document.querySelector('link[rel="apple-touch-icon"]');
    if (!appleIcon) {
      appleIcon = document.createElement('link');
      appleIcon.rel = 'apple-touch-icon';
      document.head.appendChild(appleIcon);
    }
    appleIcon.href = iconDataUrl;

    // SEO-метатеги и JSON-LD Schema.org для поисковых систем
    const seoByLang = {
      ru: {
        title: 'ECHO//LOCUS — Социальная карта города, фандомы, эстетики и комьюнити',
        description: 'Интерактивная карта локаций, анкеты по эстетикам и фандомам, живая лента города, форум и безопасное общение с разделением возрастных групп.',
        keywords: 'ECHO LOCUS, социальная карта, карта мест, фандомы, эстетики, Y2K, субкультуры, кофейни, винил, аниме магазины, комьюнити'
      },
      en: {
        title: 'ECHO//LOCUS — Social City Map, Aesthetics, Fandoms & Safe Community',
        description: 'Interactive city spots map, aesthetic & fandom matchmaking, live city feed, forum, and safe age-isolated social community.',
        keywords: 'ECHO LOCUS, social map, city spots, fandoms, aesthetics, Y2K, subcultures, vinyl stores, anime shops, safe community'
      },
      pt: {
        title: 'ECHO//LOCUS — Mapa Social da Cidade, Estéticas, Fandoms e Comunidade',
        description: 'Mapa interativo de lugares, perfis por estética e fandoms, feed ao vivo da cidade, fórum e comunidade segura.',
        keywords: 'ECHO LOCUS, mapa social, lugares da cidade, fandoms, estéticas, Y2K, subculturas, comunidade'
      },
      es: {
        title: 'ECHO//LOCUS — Mapa Social de la Ciudad, Estéticas, Fandoms y Comunidad',
        description: 'Mapa interactivo de lugares, perfiles por estética y fandoms, feed en vivo de la ciudad, foro y comunidad segura.',
        keywords: 'ECHO LOCUS, mapa social, lugares de la ciudad, fandoms, estéticas, Y2K, subculturas, comunidad'
      },
      fr: {
        title: 'ECHO//LOCUS — Carte Sociale de la Ville, Esthétiques, Fandoms & Communauté',
        description: 'Carte interactive des lieux, profils par esthétique et fandoms, fil en direct de la ville, forum et communauté sécurisée.',
        keywords: 'ECHO LOCUS, carte sociale, lieux ville, fandoms, esthétiques, Y2K, sous-cultures, communauté'
      },
      ja: {
        title: 'ECHO//LOCUS — ソーシャルシティマップ・界隈・推し活コミュニティ',
        description: '街の隠れ家スポットマップ、界隈・推し作品マッチング、ライブタイムライン、掲示板を備えた安全なコミュニティアプリ。',
        keywords: 'ECHO LOCUS, ソーシャルマップ, 推し活, 界隈, サブカルチャー, Y2K, カフェ巡り, コミュニティ'
      },
      de: {
        title: 'ECHO//LOCUS — Soziale Stadtkarte, Ästhetik, Fandoms & Community',
        description: 'Interaktive Stadtkarte für besondere Orte, Matching nach Ästhetik & Fandoms, Live-Feed, Forum und sichere Community.',
        keywords: 'ECHO LOCUS, Stadtkarte, Fandoms, Ästhetik, Y2K, Subkulturen, Vinyl, Community'
      },
      zh: {
        title: 'ECHO//LOCUS — 城市社交地图、亚文化美学与同好社区',
        description: '探索城市宝藏地点、基于亚文化美学与作品圈的同好匹配、城市实时动态、国际论坛与安全年龄隔离社区。',
        keywords: 'ECHO LOCUS, 城市地图, 同好社交, 亚文化, Y2K美学, 独立咖啡馆, 动漫周边, 社区'
      }
    };

    const currentSeo = seoByLang[lang] || seoByLang.ru;
    document.title = currentSeo.title;
    document.documentElement.lang = lang;

    setMeta('description', currentSeo.description);
    setMeta('keywords', currentSeo.keywords);
    setMeta('robots', 'index, follow, max-image-preview:large');
    setMeta('author', 'ECHO//LOCUS');

    const setMetaProp = (property, content) => {
      let tag = document.querySelector(`meta[property="${property}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute('property', property);
        document.head.appendChild(tag);
      }
      tag.content = content;
    };

    setMetaProp('og:type', 'website');
    setMetaProp('og:site_name', 'ECHO//LOCUS');
    setMetaProp('og:title', currentSeo.title);
    setMetaProp('og:description', currentSeo.description);
    setMetaProp('og:url', window.location.href);
    setMetaProp('og:image', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85');
    setMetaProp('og:locale', lang);

    setMeta('twitter:card', 'summary_large_image');
    setMeta('twitter:title', currentSeo.title);
    setMeta('twitter:description', currentSeo.description);
    setMeta('twitter:image', 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1200&q=85');

    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = window.location.origin + window.location.pathname;

    let ldScript = document.getElementById('echo-locus-jsonld');
    if (!ldScript) {
      ldScript = document.createElement('script');
      ldScript.id = 'echo-locus-jsonld';
      ldScript.type = 'application/ld+json';
      document.head.appendChild(ldScript);
    }
    ldScript.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: 'ECHO//LOCUS',
      applicationCategory: 'SocialNetworkingApplication',
      operatingSystem: 'Web, Android, iOS, Windows, macOS',
      inLanguage: ['ru', 'en', 'pt', 'es', 'fr', 'ja', 'de', 'zh'],
      description: currentSeo.description,
      url: window.location.origin + window.location.pathname
    });

    return () => {
      URL.revokeObjectURL(manifestUrl);
    };
  }, [activePalette, activeFont, lang]);

  // Перехват события установки PWA
  useEffect(() => {
    const handler = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      await deferredPrompt.userChoice;
      setDeferredPrompt(null);
      setShowInstallModal(false);
    } else {
      setShowInstallModal(true);
    }
  };

  // Скачивание SEO файлов robots.txt и sitemap.xml
  const downloadSeoFile = (filename, content, mimeType = 'text/plain;charset=utf-8') => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    notify(`${filename} ✓`);
  };

  const siteOrigin = typeof window !== 'undefined' ? window.location.origin : 'https://echolocus.app';
  const robotsTxtContent = `User-agent: *\nAllow: /\nDisallow: /private/\n\nSitemap: ${siteOrigin}/sitemap.xml\n`;
  const sitemapXmlContent = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${siteOrigin}/</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>1.0</priority>\n  </url>\n</urlset>\n`;

  // Web Audio API мини-плеер в профиле
  const toggleTrackPlay = () => {
    try {
      if (isPlayingTrack) {
        if (audioCtxRef.current) {
          audioCtxRef.current.close();
          audioCtxRef.current = null;
        }
        setIsPlayingTrack(false);
        return;
      }
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(currentUser.track.freq || 329.63, ctx.currentTime);
      gain.gain.setValueAtTime(0.03, ctx.currentTime);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      audioCtxRef.current = ctx;
      setIsPlayingTrack(true);
    } catch {
      setIsPlayingTrack(prev => !prev);
    }
  };

  // Обработчики социальных действий
  const toggleFollow = (userId) => {
    setFollowingIds(prev =>
      prev.includes(userId) ? prev.filter(id => id !== userId) : [...prev, userId]
    );
  };

  const toggleFavoritePlace = (placeId) => {
    setFavoritePlaceIds(prev =>
      prev.includes(placeId) ? prev.filter(id => id !== placeId) : [...prev, placeId]
    );
  };

  const toggleCategory = (cat) => {
    setSelectedCategories(prev =>
      prev.includes(cat) ? prev.filter(c => c !== cat) : [...prev, cat]
    );
  };

  // Определение реального местоположения пользователя (с размытием ~500м для безопасности)
  const handleLocateMe = () => {
    if (!navigator.geolocation) {
      notify('Геолокация не поддерживается браузером');
      return;
    }
    setLocating(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        // Округляем координаты до 2-3 знаков (~500м приватности)
        const lat = Math.round(pos.coords.latitude * 200) / 200;
        const lng = Math.round(pos.coords.longitude * 200) / 200;
        setUserCoords({ lat, lng });
        setMapScope('city');
        setLocating(false);
        notify('Карта центрирована на вас (~500м) ✓');
      },
      () => {
        setLocating(false);
        notify('Разрешите доступ к геолокации в браузере');
      },
      { enableHighAccuracy: false, timeout: 8000 }
    );
  };

  const handlePublishPost = () => {
    if (!newPostText.trim()) return;
    const placeObj = places.find(p => p.id === newPostPlaceId);
    const newEntry = {
      id: `f-${Date.now()}`,
      authorId: currentUser.id,
      authorName: currentUser.username,
      isMinor: currentUser.isMinor,
      avatar: currentUser.avatar,
      placeId: placeObj ? placeObj.id : null,
      placeName: placeObj ? placeObj.name : null,
      sticker: activeStickers ? activeStickers.items[0] : '✨',
      text: newPostText.trim(),
      likes: 1,
      liked: true,
      time: '1m'
    };
    setFeedPosts(prev => [newEntry, ...prev]);
    setNewPostText('');
    notify('OK ✓');
  };

  const handleSendChat = () => {
    if (!chatInput.trim() || !activeChatUserId) return;
    const msg = {
      id: `m-${Date.now()}`,
      fromMe: true,
      text: chatInput.trim(),
      time: new Date().toTimeString().slice(0, 5)
    };
    setChatHistory(prev => ({
      ...prev,
      [activeChatUserId]: [...(prev[activeChatUserId] || []), msg]
    }));
    setChatInput('');
  };

  const handleAddPlaceSubmit = (e) => {
    e.preventDefault();
    if (!newPlaceForm.name.trim() || !newPlaceForm.address.trim()) return;
    setPendingPlaces(prev => [
      {
        id: `p-pend-${Date.now()}`,
        name: newPlaceForm.name.trim(),
        category: newPlaceForm.category,
        address: newPlaceForm.address.trim(),
        author: currentUser.username
      },
      ...prev
    ]);
    setNewPlaceForm({ name: '', category: 'Кофейни', address: '', desc: '' });
    setShowAddPlaceModal(false);
    notify(`${t.moderationQueue} ✓`);
  };

  const approvePendingPlace = (pendingId) => {
    const target = pendingPlaces.find(p => p.id === pendingId);
    if (!target) return;
    setPendingPlaces(prev => prev.filter(p => p.id !== pendingId));
    setPlaces(prev => [
      ...prev,
      {
        id: `p-${Date.now()}`,
        name: target.name,
        category: target.category,
        rating: 5.0,
        reviewsCount: 1,
        address: target.address,
        hours: '10:00 – 22:00',
        image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
        desc: { ru: 'Одобренная точка сообщества.', en: 'Community verified spot.' },
        tags: ['Y2K', 'Фотография'],
        author: target.author,
        x: 48,
        y: 46
      }
    ]);
    notify(`${t.approveBtn} ✓`);
  };

  const toggleUserTag = (field, item) => {
    setUsers(prev =>
      prev.map(u => {
        if (u.id !== currentUser.id) return u;
        const list = u[field] || [];
        const updated = list.includes(item) ? list.filter(x => x !== item) : [...list, item];
        return { ...u, [field]: updated };
      })
    );
  };

  const visibleNotifications = notifications.filter(n => n.isMinorOnly === currentUser.isMinor);
  const unreadNotifCount = visibleNotifications.filter(n => !n.read).length;

  const filteredPalettes = PALETTES.filter(p => paletteCatFilter === 'all' || p.category === paletteCatFilter);
  const categoriesList = ['Кофейни', 'Винил', 'Скейт-парки', 'Аниме-магазины', 'Винтаж', 'Арт-пространства', 'Книжные'];

  return (
    <div
      className="echo-themed-font min-h-screen flex flex-col transition-colors duration-300"
      style={{
        '--c-bg': activePalette.vars.bg,
        '--c-surface': activePalette.vars.surface,
        '--c-surface-alt': activePalette.vars.surfaceAlt,
        '--c-text': activePalette.vars.text,
        '--c-accent': activePalette.vars.accent,
        '--c-accent-text': activePalette.vars.accentText,
        '--c-secondary': activePalette.vars.secondary,
        '--c-border': activePalette.vars.border,
        '--f-display': activeFont.family,
        '--f-scale': activeFont.scale,
        '--f-shadow': activeFont.shadow,
        fontFamily: activeFont.family,
        backgroundColor: 'var(--c-bg)',
        color: 'var(--c-text)'
      }}
    >
      {/* Подключение всех шрифтовых семейств с поддержкой кириллицы, латиницы, каны/кандзи и иероглифов */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=DotGothic16&family=M+PLUS+1+Code:wght@500;700&family=Orbitron:wght@600;800&family=Pangolin&family=Permanent+Marker&family=Playfair+Display:wght@700&family=Press+Start+2P&family=Rubik+Glitch&family=Rubik+Pixels&family=Rubik+Wet+Paint&family=Russo+One&family=Share+Tech+Mono&family=Silkscreen:wght@400;700&family=Tektur:wght@600;800&family=Tiny5&family=VT323&family=Yuji+Syuku&family=ZCOOL+KuaiLe&display=swap');
        html, body, #root, button, input, textarea, select, option,
        .echo-themed-font,
        .echo-themed-font *:not(svg):not(path):not(circle):not(rect):not(line) {
          font-family: ${activeFont.family} !important;
          letter-spacing: 0.02em;
        }
        .echo-themed-font {
          font-size: ${activeFont.scale};
        }
        .echo-display {
          font-family: ${activeFont.family} !important;
          text-shadow: ${activeFont.shadow};
          letter-spacing: 0.02em;
        }
      `}</style>

      {/* Всплывающее уведомление (Toast) */}
      {toastMsg && (
        <div
          className="fixed bottom-20 md:bottom-6 right-6 z-50 px-4 py-2.5 rounded-xl border shadow-xl text-xs font-bold flex items-center gap-2"
          style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)', borderColor: 'var(--c-border)' }}
        >
          <Sparkles className="w-4 h-4" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* ВЕРХНЯЯ ШАПКА */}
      <header
        className="sticky top-0 z-30 border-b px-3 sm:px-6 py-2.5 flex items-center justify-between gap-2 backdrop-blur-md"
        style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
      >
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setActiveTab('map')}
            className="echo-display text-sm sm:text-base font-extrabold px-2.5 py-1 rounded-xl border flex items-center gap-1.5"
            style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)', borderColor: 'var(--c-border)' }}
          >
            <Radio className="w-4 h-4" />
            <span>ECHO{'//'}LOCUS</span>
          </button>

          {/* Переключатель возрастной группы (18+ vs 14-17) */}
          <button
            onClick={() => {
              setIsTeenDemo(prev => !prev);
              setActiveChatUserId(null);
              notify(!isTeenDemo ? t.ageTeen : t.ageAdult);
            }}
            title={t.switchAge}
            className="px-2.5 py-1 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 transition-transform active:scale-95"
            style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
          >
            <ShieldCheck className="w-3.5 h-3.5" style={{ color: 'var(--c-accent)' }} />
            <span className="hidden sm:inline">{isTeenDemo ? t.ageTeen : t.ageAdult}</span>
            <span className="sm:hidden">{isTeenDemo ? '14–17' : '18+'}</span>
          </button>
        </div>

        {/* Правая панель: быстрая смена палитры, PWA установка, колокольчик, язык */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Быстрый выбор палитры */}
          <button
            onClick={() => setActiveTab('settings')}
            className="hidden md:flex items-center gap-1.5 px-2.5 py-1 rounded-xl border text-[11px] font-bold"
            style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
          >
            <div className="flex items-center gap-0.5">
              {activePalette.swatches.slice(0, 4).map((hex, idx) => (
                <span key={idx} className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: hex }} />
              ))}
            </div>
            <span>{activePalette.name}</span>
          </button>

          {/* Кнопка установки PWA */}
          <button
            onClick={handleInstallClick}
            className="px-2.5 py-1 rounded-xl border text-[11px] font-bold flex items-center gap-1"
            style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)', borderColor: 'var(--c-border)' }}
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden lg:inline">{t.installApp}</span>
          </button>

          {/* Колокольчик уведомлений */}
          <button
            onClick={() => setActiveTab('notifications')}
            className="relative p-1.5 rounded-xl border"
            style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
          >
            <Bell className="w-4 h-4" />
            {unreadNotifCount > 0 && (
              <span
                className="absolute -top-1 -right-1 w-4 h-4 rounded-full text-[10px] font-bold flex items-center justify-center"
                style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
              >
                {unreadNotifCount}
              </span>
            )}
          </button>

          {/* Выбор языка (8 языков) */}
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Language"
            className="px-2 py-1 rounded-xl border text-xs font-bold outline-none cursor-pointer"
            style={{ backgroundColor: 'var(--c-surface-alt)', color: 'var(--c-text)', borderColor: 'var(--c-border)' }}
          >
            {LANGUAGES.map(l => (
              <option key={l.code} value={l.code}>{l.label}</option>
            ))}
          </select>
        </div>
      </header>

      {/* ОСНОВНОЙ КОНТЕЙНЕР: БОКОВАЯ ПАНЕЛЬ + КОНТЕНТ */}
      <div className="flex-1 flex max-w-7xl w-full mx-auto">
        {/* Боковая навигация (Desktop) */}
        <aside
          className="hidden md:flex flex-col w-56 shrink-0 border-r p-3 gap-1.5"
          style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
        >
          {[
            { id: 'map', icon: MapPin, label: t.navMap },
            { id: 'people', icon: Users, label: t.navPeople },
            { id: 'places', icon: Compass, label: t.navPlaces },
            { id: 'feed', icon: Flame, label: t.navFeed },
            { id: 'forum', icon: MessageSquare, label: t.navForum },
            { id: 'chats', icon: Send, label: t.navChats },
            { id: 'notifications', icon: Bell, label: t.navNotif, badge: unreadNotifCount },
            { id: 'profile', icon: User, label: t.navProfile },
            { id: 'settings', icon: Settings, label: t.navSettings }
          ].map(item => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-bold transition-all"
                style={{
                  backgroundColor: active ? 'var(--c-accent)' : 'transparent',
                  color: active ? 'var(--c-accent-text)' : 'var(--c-text)'
                }}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                </span>
                {item.badge > 0 && (
                  <span
                    className="px-1.5 py-0.5 rounded-full text-[10px]"
                    style={{
                      backgroundColor: active ? 'var(--c-bg)' : 'var(--c-accent)',
                      color: active ? 'var(--c-text)' : 'var(--c-accent-text)'
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}

          {/* Блок стикеров активной палитры */}
          {activeStickers && (
            <div
              className="mt-auto p-3 rounded-2xl border space-y-1.5"
              style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
            >
              <div className="text-[10px] font-bold opacity-75">{activeStickers.name}</div>
              <div className="flex flex-wrap gap-1.5 text-lg">
                {activeStickers.items.map((st, idx) => (
                  <span key={idx} className="hover:scale-125 transition-transform cursor-default">{st}</span>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* ОСНОВНАЯ РАБОЧАЯ ОБЛАСТЬ */}
        <main className="flex-1 p-3 sm:p-5 pb-24 md:pb-8 overflow-y-auto space-y-5">
          {/* ============================================================== */}
          {/* 1. ИНТЕРАКТИВНАЯ КАРТА                                         */}
          {/* ============================================================== */}
          {activeTab === 'map' && (
            <div className="space-y-4">
              {/* Панель поиска, режима отображения и добавления точки */}
              <div className="flex flex-wrap items-center gap-2">
                <div
                  className="flex-1 min-w-[200px] flex items-center gap-2 px-3 py-2 rounded-xl border"
                  style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                >
                  <Search className="w-4 h-4 opacity-70" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="bg-transparent text-xs w-full outline-none"
                  />
                </div>

                <div
                  className="flex rounded-xl border p-0.5"
                  style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                >
                  <button
                    onClick={() => setMapViewMode('map')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
                    style={{
                      backgroundColor: mapViewMode === 'map' ? 'var(--c-accent)' : 'transparent',
                      color: mapViewMode === 'map' ? 'var(--c-accent-text)' : 'var(--c-text)'
                    }}
                  >
                    <MapIcon className="w-3.5 h-3.5" />
                    <span>{t.viewMap}</span>
                  </button>
                  <button
                    onClick={() => setMapViewMode('list')}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1"
                    style={{
                      backgroundColor: mapViewMode === 'list' ? 'var(--c-accent)' : 'transparent',
                      color: mapViewMode === 'list' ? 'var(--c-accent-text)' : 'var(--c-text)'
                    }}
                  >
                    <List className="w-3.5 h-3.5" />
                    <span>{t.viewList}</span>
                  </button>
                </div>

                <button
                  onClick={() => setShowAddPlaceModal(true)}
                  className="px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                  style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addPlace}</span>
                </button>
              </div>

              {/* Мульти-фильтр категорий */}
              <div className="flex flex-wrap gap-1.5">
                {categoriesList.map(cat => {
                  const selected = selectedCategories.includes(cat);
                  return (
                    <button
                      key={cat}
                      onClick={() => toggleCategory(cat)}
                      className="px-3 py-1 rounded-full border text-xs font-bold transition-all"
                      style={{
                        backgroundColor: selected ? 'var(--c-accent)' : 'var(--c-surface)',
                        color: selected ? 'var(--c-accent-text)' : 'var(--c-text)',
                        borderColor: 'var(--c-border)'
                      }}
                    >
                      {trTerm(cat)}
                    </button>
                  );
                })}
              </div>

              {/* Полотно карты или список */}
              {mapViewMode === 'map' ? (
                <div
                  className="relative w-full h-[420px] sm:h-[480px] rounded-3xl border overflow-hidden select-none"
                  style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                >
                  {/* Настоящая интерактивная Google Карта (Мир, город или выбранная точка) */}
                  <iframe
                    key={googleMapSrc}
                    title="ECHO//LOCUS Google Map"
                    src={googleMapSrc}
                    className="absolute inset-0 w-full h-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />

                  {/* Панель управления масштабом: Мир / Моё местоположение */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5">
                    <button
                      onClick={() => {
                        setFocusedLocation(null);
                        setMapScope(prev => (prev === 'world' ? 'city' : 'world'));
                      }}
                      className="px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 backdrop-blur-md shadow-md"
                      style={{
                        backgroundColor: mapScope === 'world' ? 'var(--c-accent)' : 'var(--c-surface)',
                        color: mapScope === 'world' ? 'var(--c-accent-text)' : 'var(--c-text)',
                        borderColor: 'var(--c-border)'
                      }}
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span>{mapScope === 'world' ? 'Весь мир' : 'Город'}</span>
                    </button>
                    <button
                      onClick={() => {
                        setFocusedLocation(null);
                        handleLocateMe();
                      }}
                      disabled={locating}
                      className="px-2.5 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1 backdrop-blur-md shadow-md"
                      style={{
                        backgroundColor: 'var(--c-accent)',
                        color: 'var(--c-accent-text)',
                        borderColor: 'var(--c-border)'
                      }}
                    >
                      <Compass className={`w-3.5 h-3.5 ${locating ? 'animate-spin' : ''}`} />
                      <span className="hidden sm:inline">{locating ? 'Поиск...' : 'Где я'}</span>
                    </button>
                  </div>

                  {/* Индикатор приватности и радиуса ~500м */}
                  <div
                    className="absolute top-3 left-3 z-10 px-3 py-1.5 rounded-xl border text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-md"
                    style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                  >
                    <Shield className="w-3.5 h-3.5" style={{ color: 'var(--c-accent)' }} />
                    <span>{t.safeZoneNote}</span>
                  </div>

                  {/* Нижняя лента реальных точек и ровесников — клик центрирует Google Карту на реальном адресе */}
                  <div className="absolute bottom-3 inset-x-3 z-20 flex items-center gap-2 overflow-x-auto pb-1">
                    {filteredPlaces.map(place => (
                      <button
                        key={place.id}
                        onClick={() => handleFocusPlace(place)}
                        className="shrink-0 px-2.5 py-1.5 rounded-xl border shadow-lg text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-md transition-transform hover:scale-105"
                        style={{
                          backgroundColor: focusedLocation?.query === place.address ? 'var(--c-accent)' : 'var(--c-surface)',
                          color: focusedLocation?.query === place.address ? 'var(--c-accent-text)' : 'var(--c-text)',
                          borderColor: 'var(--c-border)'
                        }}
                      >
                        <MapPin className="w-3.5 h-3.5" style={{ color: focusedLocation?.query === place.address ? 'var(--c-accent-text)' : 'var(--c-accent)' }} />
                        <span>{place.name}</span>
                      </button>
                    ))}
                    {visiblePeers.map(peer => (
                      <button
                        key={peer.id}
                        onClick={() => handleFocusPeer(peer)}
                        className="shrink-0 pl-1 pr-2.5 py-1 rounded-full border shadow-lg text-[11px] font-bold flex items-center gap-1.5 backdrop-blur-md transition-transform hover:scale-105"
                        style={{
                          backgroundColor: 'var(--c-surface)',
                          color: 'var(--c-text)',
                          borderColor: 'var(--c-secondary)'
                        }}
                      >
                        <img src={peer.avatar} alt={peer.username} className="w-6 h-6 object-cover rounded-full" />
                        <span>{peer.username}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredPlaces.map(place => (
                    <div
                      key={place.id}
                      className="rounded-2xl border overflow-hidden flex flex-col"
                      style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                    >
                      <img src={place.image} alt={place.name} className="w-full h-40 object-cover" />
                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold px-2 py-0.5 rounded-full" style={{ backgroundColor: 'var(--c-surface-alt)' }}>
                              {trTerm(place.category)}
                            </span>
                            <span className="text-xs font-bold flex items-center gap-1">
                              <Star className="w-3.5 h-3.5" style={{ color: 'var(--c-accent)' }} />
                              {place.rating} ({place.reviewsCount})
                            </span>
                          </div>
                          <h3 className="echo-display text-sm font-bold mt-1.5">{place.name}</h3>
                          <p className="text-xs opacity-80 mt-1">{trField(place.desc)}</p>
                        </div>
                        <div className="flex items-center gap-2 pt-2">
                          <button
                            onClick={() => setSelectedPlace(place)}
                            className="flex-1 py-1.5 rounded-xl text-xs font-bold"
                            style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                          >
                            {t.detailsBtn}
                          </button>
                          <button
                            onClick={() => toggleFavoritePlace(place.id)}
                            className="px-3 py-1.5 rounded-xl border text-xs font-bold"
                            style={{ borderColor: 'var(--c-border)' }}
                          >
                            {favoritePlaceIds.includes(place.id) ? t.inFavBtn : t.favBtn}
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Персональные рекомендации мест */}
              <div className="space-y-2.5">
                <h2 className="echo-display text-sm font-bold flex items-center gap-2">
                  <Sparkles className="w-4 h-4" style={{ color: 'var(--c-accent)' }} />
                  <span>{t.recommendedForYou}</span>
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {recommendedPlaces.map(place => (
                    <div
                      key={place.id}
                      onClick={() => setSelectedPlace(place)}
                      className="p-3 rounded-2xl border cursor-pointer hover:opacity-95 transition-opacity flex gap-3 items-center"
                      style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                    >
                      <img src={place.image} alt={place.name} className="w-16 h-16 rounded-xl object-cover shrink-0" />
                      <div className="min-w-0">
                        <div className="text-xs font-bold truncate">{place.name}</div>
                        <div className="text-[11px] opacity-75 truncate">{place.address}</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {place.matchedTags.slice(0, 2).map(tag => (
                            <span
                              key={tag}
                              className="text-[10px] px-1.5 py-0.5 rounded-md font-bold"
                              style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                            >
                              {trTerm(tag)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 2. РЕКОМЕНДАЦИИ ЛЮДЕЙ                                          */}
          {/* ============================================================== */}
          {activeTab === 'people' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="echo-display text-base font-bold">{t.recommendedForYou}</h2>
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl border w-full sm:w-64"
                  style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                >
                  <Search className="w-3.5 h-3.5 opacity-70" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="bg-transparent text-xs w-full outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPeers.map(peer => {
                  const isFollowed = followingIds.includes(peer.id);
                  return (
                    <div
                      key={peer.id}
                      className="rounded-2xl border overflow-hidden flex flex-col"
                      style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                    >
                      <div className="h-24 relative">
                        <img src={peer.banner} alt="" className="w-full h-full object-cover" />
                        {activeStickers && (
                          <span className="absolute top-2 right-2 text-xl">{activeStickers.items[1]}</span>
                        )}
                      </div>
                      <div className="p-4 pt-0 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <div className="flex items-end justify-between -mt-8 mb-2">
                            <img
                              src={peer.avatar}
                              alt={peer.username}
                              className="w-16 h-16 rounded-2xl object-cover border-2"
                              style={{ borderColor: 'var(--c-accent)' }}
                            />
                            <span
                              className="px-2.5 py-1 rounded-full text-[11px] font-bold"
                              style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                            >
                              {t.matchReasons}: {peer.match.count}
                            </span>
                          </div>
                          <div className="flex items-center gap-2">
                            <h3 className="echo-display text-sm font-bold">{peer.username}</h3>
                            <span className="text-xs opacity-75">· {peer.age} · {trField(peer.city)}</span>
                          </div>
                          <p className="text-xs opacity-85 mt-1">{trField(peer.bio)}</p>

                          {/* Общие интересы */}
                          <div className="flex flex-wrap gap-1 mt-2.5">
                            {peer.match.reasons.slice(0, 5).map((r, idx) => (
                              <span
                                key={idx}
                                className="text-[10px] px-2 py-0.5 rounded-full border font-bold"
                                style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                              >
                                {r}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => toggleFollow(peer.id)}
                            className="flex-1 py-1.5 rounded-xl text-xs font-bold"
                            style={{
                              backgroundColor: isFollowed ? 'var(--c-surface-alt)' : 'var(--c-accent)',
                              color: isFollowed ? 'var(--c-text)' : 'var(--c-accent-text)'
                            }}
                          >
                            {isFollowed ? t.following : t.follow}
                          </button>
                          <button
                            onClick={() => {
                              setActiveChatUserId(peer.id);
                              setActiveTab('chats');
                            }}
                            className="px-3 py-1.5 rounded-xl border text-xs font-bold"
                            style={{ borderColor: 'var(--c-border)' }}
                          >
                            {t.messageBtn}
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 3. КАТАЛОГ МЕСТ                                                */}
          {/* ============================================================== */}
          {activeTab === 'places' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="echo-display text-base font-bold">{t.navPlaces} ({filteredPlaces.length})</h2>
                <button
                  onClick={() => setShowAddPlaceModal(true)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1"
                  style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                >
                  <Plus className="w-4 h-4" />
                  <span>{t.addPlace}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredPlaces.map(place => (
                  <div
                    key={place.id}
                    className="rounded-2xl border overflow-hidden"
                    style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                  >
                    <img src={place.image} alt={place.name} className="w-full h-44 object-cover" />
                    <div className="p-4 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold opacity-80">{trTerm(place.category)}</span>
                        <span className="font-bold">★ {place.rating}</span>
                      </div>
                      <h3 className="echo-display text-sm font-bold">{place.name}</h3>
                      <p className="text-xs opacity-80">{trField(place.desc)}</p>
                      <div className="text-[11px] opacity-70">{place.address} · {place.hours}</div>
                      <div className="flex gap-2 pt-2">
                        <button
                          onClick={() => setSelectedPlace(place)}
                          className="flex-1 py-1.5 rounded-xl text-xs font-bold"
                          style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                        >
                          {t.detailsBtn}
                        </button>
                        <button
                          onClick={() => toggleFavoritePlace(place.id)}
                          className="px-3 py-1.5 rounded-xl border text-xs font-bold"
                          style={{ borderColor: 'var(--c-border)' }}
                        >
                          {favoritePlaceIds.includes(place.id) ? t.inFavBtn : t.favBtn}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 4. ЖИВАЯ ЛЕНТА ГОРОДА                                          */}
          {/* ============================================================== */}
          {activeTab === 'feed' && (
            <div className="max-w-2xl mx-auto space-y-4">
              {/* Форма публикации поста / чек-ина */}
              <div
                className="p-4 rounded-2xl border space-y-3"
                style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
              >
                <textarea
                  rows={2}
                  value={newPostText}
                  onChange={(e) => setNewPostText(e.target.value)}
                  placeholder={t.postPlaceholder}
                  className="w-full bg-transparent text-xs outline-none resize-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t" style={{ borderColor: 'var(--c-border)' }}>
                  <select
                    value={newPostPlaceId}
                    onChange={(e) => setNewPostPlaceId(e.target.value)}
                    className="px-2.5 py-1.5 rounded-xl border text-xs outline-none"
                    style={{ backgroundColor: 'var(--c-surface-alt)', color: 'var(--c-text)', borderColor: 'var(--c-border)' }}
                  >
                    {places.map(p => (
                      <option key={p.id} value={p.id}>{t.attachPlace}: {p.name}</option>
                    ))}
                  </select>
                  <button
                    onClick={handlePublishPost}
                    className="px-4 py-1.5 rounded-xl text-xs font-bold"
                    style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                  >
                    {t.publishBtn}
                  </button>
                </div>
              </div>

              {/* Посты (с учётом возрастной группы) */}
              {feedPosts
                .filter(post => post.isMinor === currentUser.isMinor)
                .map(post => (
                  <div
                    key={post.id}
                    className="p-4 rounded-2xl border space-y-2.5"
                    style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <img src={post.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                        <div>
                          <div className="text-xs font-bold">{post.authorName}</div>
                          {post.placeName && (
                            <div className="text-[11px] opacity-75 flex items-center gap-1">
                              <MapPin className="w-3 h-3" style={{ color: 'var(--c-accent)' }} />
                              <span>{post.placeName}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      <span className="text-xl">{post.sticker}</span>
                    </div>
                    <p className="text-xs leading-relaxed">{trField(post.text)}</p>
                    <div className="flex items-center justify-between pt-1 text-xs">
                      <button
                        onClick={() =>
                          setFeedPosts(prev =>
                            prev.map(fp =>
                              fp.id === post.id
                                ? { ...fp, liked: !fp.liked, likes: fp.liked ? fp.likes - 1 : fp.likes + 1 }
                                : fp
                            )
                          )
                        }
                        className="flex items-center gap-1 font-bold"
                        style={{ color: post.liked ? 'var(--c-accent)' : 'var(--c-text)' }}
                      >
                        <Heart className="w-4 h-4" />
                        <span>{post.likes}</span>
                      </button>
                      <span className="opacity-60 text-[11px]">{post.time}</span>
                    </div>
                  </div>
                ))}
            </div>
          )}

          {/* ============================================================== */}
          {/* 5. МЕЖДУНАРОДНЫЙ ФОРУМ                                         */}
          {/* ============================================================== */}
          {activeTab === 'forum' && (
            <div className="max-w-3xl mx-auto space-y-4">
              <h2 className="echo-display text-base font-bold">{t.navForum}</h2>
              {topics.map(topic => (
                <div
                  key={topic.id}
                  className="p-4 rounded-2xl border space-y-3"
                  style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
                >
                  <div className="flex items-center justify-between text-[11px] opacity-75">
                    <span>{topic.category} · {topic.author}</span>
                    <button
                      onClick={() =>
                        setTopics(prev =>
                          prev.map(tp => (tp.id === topic.id ? { ...tp, likes: tp.likes + 1 } : tp))
                        )
                      }
                      className="font-bold flex items-center gap-1"
                      style={{ color: 'var(--c-accent)' }}
                    >
                      <Heart className="w-3.5 h-3.5" />
                      <span>{topic.likes}</span>
                    </button>
                  </div>
                  <h3 className="echo-display text-sm font-bold">{trField(topic.title)}</h3>
                  <div className="space-y-1.5 pl-3 border-l-2" style={{ borderColor: 'var(--c-border)' }}>
                    {topic.replies.map((rep, idx) => (
                      <div key={idx} className="text-xs">
                        <span className="font-bold mr-1.5" style={{ color: 'var(--c-accent)' }}>{rep.author}:</span>
                        <span className="opacity-90">{rep.text}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex gap-2 pt-1">
                    <input
                      type="text"
                      value={replyInputs[topic.id] || ''}
                      onChange={(e) => setReplyInputs(prev => ({ ...prev, [topic.id]: e.target.value }))}
                      placeholder={t.replyPlaceholder}
                      className="flex-1 px-3 py-1.5 rounded-xl border text-xs bg-transparent outline-none"
                      style={{ borderColor: 'var(--c-border)' }}
                    />
                    <button
                      onClick={() => {
                        const txt = (replyInputs[topic.id] || '').trim();
                        if (!txt) return;
                        setTopics(prev =>
                          prev.map(tp =>
                            tp.id === topic.id
                              ? { ...tp, replies: [...tp.replies, { author: currentUser.username, text: txt }] }
                              : tp
                          )
                        );
                        setReplyInputs(prev => ({ ...prev, [topic.id]: '' }));
                      }}
                      className="px-3 py-1.5 rounded-xl text-xs font-bold"
                      style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ============================================================== */}
          {/* 6. ЛИЧНЫЕ СООБЩЕНИЯ (ТОЛЬКО ВНУТРИ СВОЕЙ ВОЗРАСТНОЙ ГРУППЫ)    */}
          {/* ============================================================== */}
          {activeTab === 'chats' && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[480px]">
              <div
                className="rounded-2xl border p-3 space-y-2 overflow-y-auto"
                style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
              >
                {visiblePeers.map(peer => (
                  <button
                    key={peer.id}
                    onClick={() => setActiveChatUserId(peer.id)}
                    className="w-full p-2.5 rounded-xl flex items-center gap-2.5 text-left transition-colors"
                    style={{
                      backgroundColor: activeChatUserId === peer.id ? 'var(--c-accent)' : 'var(--c-surface-alt)',
                      color: activeChatUserId === peer.id ? 'var(--c-accent-text)' : 'var(--c-text)'
                    }}
                  >
                    <img src={peer.avatar} alt="" className="w-9 h-9 rounded-full object-cover" />
                    <div className="min-w-0">
                      <div className="text-xs font-bold truncate">{peer.username}</div>
                      <div className="text-[10px] opacity-75">{peer.age} · {trField(peer.city)}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div
                className="md:col-span-2 rounded-2xl border flex flex-col overflow-hidden"
                style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
              >
                {activeChatUserId ? (
                  <>
                    <div className="flex-1 p-4 space-y-2.5 overflow-y-auto">
                      {(chatHistory[activeChatUserId] || []).map(m => (
                        <div key={m.id} className={`flex ${m.fromMe ? 'justify-end' : 'justify-start'}`}>
                          <div
                            className="max-w-[75%] px-3.5 py-2 rounded-2xl text-xs"
                            style={{
                              backgroundColor: m.fromMe ? 'var(--c-accent)' : 'var(--c-surface-alt)',
                              color: m.fromMe ? 'var(--c-accent-text)' : 'var(--c-text)'
                            }}
                          >
                            <div>{m.text}</div>
                            <div className="text-[9px] opacity-70 text-right mt-0.5">{m.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="p-3 border-t flex gap-2" style={{ borderColor: 'var(--c-border)' }}>
                      <input
                        type="text"
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                        placeholder="..."
                        className="flex-1 px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
                        style={{ borderColor: 'var(--c-border)' }}
                      />
                      <button
                        onClick={handleSendChat}
                        className="px-4 py-2 rounded-xl text-xs font-bold"
                        style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-xs opacity-70 p-4 text-center">
                    {t.messageBtn} ({isTeenDemo ? t.ageTeen : t.ageAdult})
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 7. ЦЕНТР УВЕДОМЛЕНИЙ                                           */}
          {/* ============================================================== */}
          {activeTab === 'notifications' && (
            <div className="max-w-2xl mx-auto space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="echo-display text-base font-bold">{t.navNotif}</h2>
                <button
                  onClick={() => setNotifications(prev => prev.map(n => ({ ...n, read: true })))}
                  className="text-xs font-bold underline"
                  style={{ color: 'var(--c-accent)' }}
                >
                  {t.markAllRead}
                </button>
              </div>
              {visibleNotifications.map(n => (
                <div
                  key={n.id}
                  onClick={() => setNotifications(prev => prev.map(x => (x.id === n.id ? { ...x, read: true } : x)))}
                  className="p-3.5 rounded-2xl border flex items-center justify-between gap-3 cursor-pointer"
                  style={{
                    backgroundColor: n.read ? 'var(--c-surface)' : 'var(--c-surface-alt)',
                    borderColor: 'var(--c-border)'
                  }}
                >
                  <span className="text-xs">{trField(n.text)}</span>
                  {!n.read && <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: 'var(--c-accent)' }} />}
                </div>
              ))}
            </div>
          )}

          {/* ============================================================== */}
          {/* 8. ПРОФИЛЬ ПОЛЬЗОВАТЕЛЯ И РЕДАКТОР АНКЕТЫ                      */}
          {/* ============================================================== */}
          {activeTab === 'profile' && (
            <div className="max-w-3xl mx-auto space-y-4">
              <div
                className="rounded-3xl border overflow-hidden"
                style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
              >
                <div className="h-40 relative">
                  <img src={currentUser.banner} alt="" className="w-full h-full object-cover" />
                  {activeStickers && (
                    <div className="absolute bottom-2 right-3 flex gap-1.5 text-2xl">
                      {activeStickers.items.slice(0, 4).map((st, idx) => (
                        <span key={idx}>{st}</span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="p-5 pt-0 space-y-4">
                  <div className="flex flex-wrap items-end justify-between gap-3 -mt-10">
                    <div className="flex items-end gap-3">
                      <img
                        src={currentUser.avatar}
                        alt={currentUser.username}
                        className="w-20 h-20 rounded-2xl object-cover border-4"
                        style={{ borderColor: 'var(--c-surface)' }}
                      />
                      <div>
                        <h2 className="echo-display text-base font-bold">{currentUser.username}</h2>
                        <div className="text-xs opacity-80">
                          {currentUser.age} · {trField(currentUser.gender)} · {trField(currentUser.city)}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => setEditingProfile(prev => !prev)}
                      className="px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5"
                      style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>{editingProfile ? t.saveProfile : t.editProfile}</span>
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed">{trField(currentUser.bio)}</p>

                  {/* Интерактивный музыкальный виджет профиля */}
                  <div
                    onClick={toggleTrackPlay}
                    className="p-3 rounded-2xl border flex items-center justify-between cursor-pointer"
                    style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                  >
                    <div className="flex items-center gap-2.5">
                      <Music className="w-4 h-4" style={{ color: 'var(--c-accent)' }} />
                      <div>
                        <div className="text-xs font-bold">{currentUser.track.title}</div>
                        <div className="text-[11px] opacity-75">{currentUser.track.artist}</div>
                      </div>
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-xl text-[11px] font-bold flex items-center gap-1"
                      style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                    >
                      {isPlayingTrack ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
                      <span>{isPlayingTrack ? 'ON' : 'PLAY'}</span>
                    </span>
                  </div>

                  {/* Отображение или редактирование тегов анкеты */}
                  {!editingProfile ? (
                    <div className="space-y-3 pt-1">
                      <div>
                        <div className="text-[11px] font-bold opacity-70 mb-1">{t.subculturesLabel}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {currentUser.subcultures.map(s => (
                            <span
                              key={s}
                              className="px-2.5 py-1 rounded-full text-xs font-bold"
                              style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                            >
                              #{s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-bold opacity-70 mb-1">{t.fandomsLabel}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {currentUser.fandoms.map(f => (
                            <span
                              key={f}
                              className="px-2.5 py-1 rounded-full border text-xs font-bold"
                              style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                            >
                              {f}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div>
                        <div className="text-[11px] font-bold opacity-70 mb-1">{t.hobbiesLabel} & {t.foodLabel}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {[...currentUser.hobbies, ...currentUser.food].map(item => (
                            <span
                              key={item}
                              className="px-2.5 py-1 rounded-full border text-xs"
                              style={{ borderColor: 'var(--c-border)' }}
                            >
                              {trTerm(item)}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-4 pt-2 border-t" style={{ borderColor: 'var(--c-border)' }}>
                      <div>
                        <div className="text-xs font-bold mb-1.5">{t.subculturesLabel}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {SUBCULTURES_LIST.map(s => {
                            const active = currentUser.subcultures.includes(s);
                            return (
                              <button
                                key={s}
                                onClick={() => toggleUserTag('subcultures', s)}
                                className="px-2.5 py-1 rounded-full border text-xs font-bold"
                                style={{
                                  backgroundColor: active ? 'var(--c-accent)' : 'var(--c-surface-alt)',
                                  color: active ? 'var(--c-accent-text)' : 'var(--c-text)',
                                  borderColor: 'var(--c-border)'
                                }}
                              >
                                {s}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <div className="text-xs font-bold mb-1.5">{t.fandomsLabel}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {FANDOMS_LIST.map(f => {
                            const active = currentUser.fandoms.includes(f);
                            return (
                              <button
                                key={f}
                                onClick={() => toggleUserTag('fandoms', f)}
                                className="px-2.5 py-1 rounded-full border text-xs font-bold"
                                style={{
                                  backgroundColor: active ? 'var(--c-accent)' : 'var(--c-surface-alt)',
                                  color: active ? 'var(--c-accent-text)' : 'var(--c-text)',
                                  borderColor: 'var(--c-border)'
                                }}
                              >
                                {f}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 9. НАСТРОЙКИ: КАТАЛОГ 57 ПАЛИТР, МОДЕРАЦИЯ И SEO/PWA           */}
          {/* ============================================================== */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              {/* Каталог палитр со звёздочками, шрифтами и стикерпаками */}
              <div
                className="p-5 rounded-2xl border space-y-4"
                style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="echo-display text-sm font-bold">{t.paletteTitle}</h2>
                  <span className="text-xs opacity-75">
                    {activePalette.name} · {activeFont.label}
                  </span>
                </div>

                {/* Фильтр категорий палитр */}
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { id: 'all', label: t.catAll },
                    { id: 'cyber', label: t.catCyber },
                    { id: 'nordic', label: t.catNordic },
                    { id: 'urban', label: t.catUrban },
                    { id: 'pixelcards', label: t.catPixel }
                  ].map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setPaletteCatFilter(cat.id)}
                      className="px-3 py-1 rounded-full border text-xs font-bold"
                      style={{
                        backgroundColor: paletteCatFilter === cat.id ? 'var(--c-accent)' : 'var(--c-surface-alt)',
                        color: paletteCatFilter === cat.id ? 'var(--c-accent-text)' : 'var(--c-text)',
                        borderColor: 'var(--c-border)'
                      }}
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>

                {/* Сетка палитр */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {filteredPalettes.map(pal => {
                    const isSelected = pal.id === paletteId;
                    const pFont = FONT_STYLES[pal.fontStyle] || FONT_STYLES.pixel;
                    const pPack = pal.stickerPack ? STICKER_PACKS[pal.stickerPack] : null;
                    return (
                      <button
                        key={pal.id}
                        onClick={() => setPaletteId(pal.id)}
                        className="p-3.5 rounded-2xl border text-left transition-transform active:scale-98 flex flex-col justify-between gap-2.5"
                        style={{
                          backgroundColor: pal.vars.bg,
                          color: pal.vars.text,
                          borderColor: isSelected ? pal.vars.accent : pal.vars.border,
                          boxShadow: isSelected ? `0 0 0 2px ${pal.vars.accent}` : 'none'
                        }}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className="text-xs font-bold truncate"
                            style={{ fontFamily: pFont.family, textShadow: pFont.shadow }}
                          >
                            {pal.name}
                          </span>
                          {pPack && <span className="text-sm">{pPack.items[0]}</span>}
                        </div>

                        {/* Звёздные свотчи цветов палитры */}
                        <div className="flex items-center gap-1">
                          {pal.swatches.map((hex, idx) => (
                            <Star
                              key={idx}
                              className="w-5 h-5"
                              style={{ color: hex, fill: hex }}
                            />
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-[10px] opacity-80">
                          <span>{pFont.label}</span>
                          <span>{pPack ? pPack.name : 'Clean'}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Очередь модерации пользовательских мест */}
              <div
                className="p-5 rounded-2xl border space-y-3"
                style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
              >
                <h3 className="echo-display text-sm font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" style={{ color: 'var(--c-accent)' }} />
                  <span>{t.moderationQueue} ({pendingPlaces.length})</span>
                </h3>
                {pendingPlaces.length === 0 ? (
                  <p className="text-xs opacity-75">{t.noPending}</p>
                ) : (
                  <div className="space-y-2">
                    {pendingPlaces.map(pp => (
                      <div
                        key={pp.id}
                        className="p-3 rounded-xl border flex items-center justify-between gap-3"
                        style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                      >
                        <div>
                          <div className="text-xs font-bold">{pp.name} ({trTerm(pp.category)})</div>
                          <div className="text-[11px] opacity-75">{t.addedBy} {pp.author} · {pp.address}</div>
                        </div>
                        <button
                          onClick={() => approvePendingPlace(pp.id)}
                          className="px-3 py-1.5 rounded-xl text-xs font-bold"
                          style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                        >
                          {t.approveBtn}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Блок SEO-оптимизации, Open Graph и генерации robots.txt / sitemap.xml */}
              <div
                className="p-5 rounded-2xl border space-y-3"
                style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="echo-display text-sm font-bold flex items-center gap-2">
                      <Globe className="w-4 h-4" style={{ color: 'var(--c-accent)' }} />
                      <span>SEO & Open Graph (Google / Telegram / Discord)</span>
                    </h3>
                    <p className="text-xs opacity-75 mt-0.5">
                      Автоматические метатеги (description, keywords, og:title, og:image, JSON-LD) активны для всех 8 языков.
                    </p>
                  </div>
                  <span
                    className="px-2.5 py-1 rounded-full text-[10px] font-bold"
                    style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                  >
                    SEO READY ✓
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
                  <div
                    className="p-3 rounded-xl border space-y-2"
                    style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">robots.txt</span>
                      <button
                        onClick={() => downloadSeoFile('robots.txt', robotsTxtContent)}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1"
                        style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                      >
                        <Download className="w-3 h-3" />
                        <span>Скачать</span>
                      </button>
                    </div>
                    <pre className="text-[10px] opacity-80 overflow-x-auto leading-relaxed">{robotsTxtContent}</pre>
                  </div>

                  <div
                    className="p-3 rounded-xl border space-y-2"
                    style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold">sitemap.xml</span>
                      <button
                        onClick={() => downloadSeoFile('sitemap.xml', sitemapXmlContent, 'application/xml;charset=utf-8')}
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold flex items-center gap-1"
                        style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                      >
                        <Download className="w-3 h-3" />
                        <span>Скачать</span>
                      </button>
                    </div>
                    <pre className="text-[10px] opacity-80 overflow-x-auto leading-relaxed">{sitemapXmlContent}</pre>
                  </div>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* НИЖНЯЯ МОБИЛЬНАЯ НАВИГАЦИЯ */}
      <nav
        className="md:hidden fixed bottom-0 inset-x-0 z-30 border-t px-2 py-1.5 flex items-center justify-around"
        style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
      >
        {[
          { id: 'map', icon: MapPin, label: t.navMap },
          { id: 'people', icon: Users, label: t.navPeople },
          { id: 'feed', icon: Flame, label: t.navFeed },
          { id: 'chats', icon: Send, label: t.navChats },
          { id: 'profile', icon: User, label: t.navProfile },
          { id: 'settings', icon: Settings, label: t.navSettings }
        ].map(item => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center gap-0.5 px-2.5 py-1 rounded-xl text-[10px] font-bold"
              style={{
                backgroundColor: active ? 'var(--c-accent)' : 'transparent',
                color: active ? 'var(--c-accent-text)' : 'var(--c-text)'
              }}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* МОДАЛЬНОЕ ОКНО: ДЕТАЛИ МЕСТА */}
      {selectedPlace && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="max-w-lg w-full rounded-3xl border overflow-hidden shadow-2xl"
            style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
          >
            <div className="relative h-48">
              <img src={selectedPlace.image} alt={selectedPlace.name} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedPlace(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="flex flex-wrap gap-2 pt-2">
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(selectedPlace.address || `${selectedPlace.lat},${selectedPlace.lng}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2 px-3 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5"
                  style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Google Maps</span>
                </a>
                <button
                  onClick={() => toggleFavoritePlace(selectedPlace.id)}
                  className="flex-1 py-2 rounded-xl text-xs font-bold"
                  style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                >
                  {favoritePlaceIds.includes(selectedPlace.id) ? t.inFavBtn : t.favBtn}
                </button>
                <button
                  onClick={() => setSelectedPlace(null)}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                  style={{ borderColor: 'var(--c-border)' }}
                >
                  OK
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО: КАРТОЧКА ПОЛЬЗОВАТЕЛЯ НА КАРТЕ */}
      {selectedUserModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="max-w-md w-full rounded-3xl border overflow-hidden shadow-2xl"
            style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
          >
            <div className="relative h-28">
              <img src={selectedUserModal.banner} alt="" className="w-full h-full object-cover" />
              <button
                onClick={() => setSelectedUserModal(null)}
                className="absolute top-3 right-3 p-2 rounded-full bg-black/60 text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 pt-0 space-y-3">
              <img
                src={selectedUserModal.avatar}
                alt={selectedUserModal.username}
                className="w-16 h-16 rounded-2xl object-cover border-2 -mt-8"
                style={{ borderColor: 'var(--c-accent)' }}
              />
              <div>
                <h3 className="echo-display text-sm font-bold">{selectedUserModal.username} · {selectedUserModal.age}</h3>
                <p className="text-xs opacity-85 mt-1">{trField(selectedUserModal.bio)}</p>
              </div>
              <div className="flex flex-wrap gap-1">
                {selectedUserModal.subcultures.map(s => (
                  <span
                    key={s}
                    className="text-[10px] px-2 py-0.5 rounded-full font-bold"
                    style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                  >
                    #{s}
                  </span>
                ))}
              </div>
              <div className="flex gap-2 pt-2">
                <button
                  onClick={() => {
                    toggleFollow(selectedUserModal.id);
                    setSelectedUserModal(null);
                  }}
                  className="flex-1 py-2 rounded-xl text-xs font-bold"
                  style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
                >
                  {followingIds.includes(selectedUserModal.id) ? t.following : t.follow}
                </button>
                <button
                  onClick={() => {
                    setActiveChatUserId(selectedUserModal.id);
                    setSelectedUserModal(null);
                    setActiveTab('chats');
                  }}
                  className="px-4 py-2 rounded-xl border text-xs font-bold"
                  style={{ borderColor: 'var(--c-border)' }}
                >
                  {t.messageBtn}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО: ДОБАВИТЬ МЕСТО НА МОДЕРАЦИЮ */}
      {showAddPlaceModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <form
            onSubmit={handleAddPlaceSubmit}
            className="max-w-md w-full rounded-3xl border p-5 space-y-3 shadow-2xl"
            style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="echo-display text-sm font-bold">{t.addPlace}</h3>
              <button type="button" onClick={() => setShowAddPlaceModal(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <input
              type="text"
              required
              value={newPlaceForm.name}
              onChange={(e) => setNewPlaceForm(prev => ({ ...prev, name: e.target.value }))}
              placeholder="Название места / Spot name"
              className="w-full px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
              style={{ borderColor: 'var(--c-border)' }}
            />
            <select
              value={newPlaceForm.category}
              onChange={(e) => setNewPlaceForm(prev => ({ ...prev, category: e.target.value }))}
              className="w-full px-3 py-2 rounded-xl border text-xs outline-none"
              style={{ backgroundColor: 'var(--c-surface-alt)', color: 'var(--c-text)', borderColor: 'var(--c-border)' }}
            >
              {categoriesList.map(cat => (
                <option key={cat} value={cat}>{trTerm(cat)}</option>
              ))}
            </select>
            <input
              type="text"
              required
              value={newPlaceForm.address}
              onChange={(e) => setNewPlaceForm(prev => ({ ...prev, address: e.target.value }))}
              placeholder="Адрес / Address"
              className="w-full px-3 py-2 rounded-xl border text-xs bg-transparent outline-none"
              style={{ borderColor: 'var(--c-border)' }}
            />
            <button
              type="submit"
              className="w-full py-2 rounded-xl text-xs font-bold"
              style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
            >
              {t.publishBtn}
            </button>
          </form>
        </div>
      )}

      {/* МОДАЛЬНОЕ ОКНО: ИНСТРУКЦИЯ ПО УСТАНОВКЕ PWA */}
      {showInstallModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div
            className="max-w-md w-full rounded-3xl border p-5 space-y-4 shadow-2xl"
            style={{ backgroundColor: 'var(--c-surface)', borderColor: 'var(--c-border)' }}
          >
            <div className="flex items-center justify-between">
              <h3 className="echo-display text-sm font-bold">{t.installTitle}</h3>
              <button onClick={() => setShowInstallModal(false)}>
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs opacity-85 leading-relaxed">{t.installDesc}</p>
            <div className="grid grid-cols-2 gap-2.5 text-xs">
              <div className="p-3 rounded-2xl border space-y-1" style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}>
                <div className="font-bold flex items-center gap-1.5">
                  <Monitor className="w-4 h-4" style={{ color: 'var(--c-accent)' }} />
                  <span>Desktop (Chrome/Edge)</span>
                </div>
                <p className="text-[11px] opacity-80">Нажмите иконку установки в адресной строке браузера.</p>
              </div>
              <div className="p-3 rounded-2xl border space-y-1" style={{ backgroundColor: 'var(--c-surface-alt)', borderColor: 'var(--c-border)' }}>
                <div className="font-bold flex items-center gap-1.5">
                  <Smartphone className="w-4 h-4" style={{ color: 'var(--c-accent)' }} />
                  <span>iOS & Android</span>
                </div>
                <p className="text-[11px] opacity-80">«Поделиться» → «На экран „Домой“» (Add to Home Screen).</p>
              </div>
            </div>
            <button
              onClick={() => setShowInstallModal(false)}
              className="w-full py-2 rounded-xl text-xs font-bold"
              style={{ backgroundColor: 'var(--c-accent)', color: 'var(--c-accent-text)' }}
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

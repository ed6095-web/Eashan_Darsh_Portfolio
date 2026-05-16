/**
 * Studio Content Data
 * 
 * This file contains all content items for the Studio monitor tower.
 * Each item will be displayed on a monitor in the tower.
 * 
 * Platforms: 'youtube', 'blog', 'tiktok'
 */

export const PLATFORM_CONFIG = {
    youtube: {
        color: '#FF0000',
        accentColor: '#cc0000',
        icon: '▶',
        label: 'YouTube',
        shape: 'tv', // Wide CRT style
    },
    blog: {
        color: '#4A90D9',
        accentColor: '#2d6cb5',
        icon: '📝',
        label: 'Blog',
        shape: 'monitor', // Thin desktop monitor
    },
    tiktok: {
        color: '#00F2EA',
        accentColor: '#FF0050',
        icon: '🎵',
        label: 'TikTok',
        shape: 'phone', // Vertical phone
    },
};

// Content data - Real projects
const RAW_CONTENT_DATA = [
    {
        id: 'proj-001',
        platform: 'youtube',
        title: 'Wavvy Blog - Social Media Platform',
        description: 'A full-featured social media and blog platform where users can create posts, follow others, and engage with content. Built with React and Firebase.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/blog',
        date: '2025-05-15',
        views: 'Active',
        duration: 'Live',
    },
    {
        id: 'proj-002',
        platform: 'blog',
        title: 'Library Management System',
        description: 'Java-based Library Management System with SQL backend and JDBC connectivity. Handles book inventory, member management, issue and return tracking.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/Library-Management-System',
        date: '2025-04-20',
        readTime: 'Active',
    },
    {
        id: 'proj-003',
        platform: 'tiktok',
        title: 'Droporia - Multi-Platform Downloader',
        description: 'Advanced video downloader supporting YouTube, Instagram, TikTok, and Twitter. Supports MP4 and MP3 output with multiple quality options.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/DROPORIA',
        date: '2025-03-10',
        views: 'Live',
        likes: 'Tools',
    },
    {
        id: 'proj-004',
        platform: 'blog',
        title: 'Cryptarithmetic Solver',
        description: 'Interactive web-based cryptarithmetic puzzle solver. Input any symbolic math equation like SEND + MORE = MONEY and the engine solves it instantly.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/',
        date: '2025-02-15',
        readTime: 'Tools',
    },
    {
        id: 'proj-005',
        platform: 'youtube',
        title: 'Real Time AI Traffic Dashboard',
        description: 'YOLOv8 powered real-time vehicle detection and proportional traffic light optimization system. Full backend infrastructure for high-fidelity flow-based tracking.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/',
        date: '2025-05-01',
        views: 'Demo',
        duration: 'AI',
    },
    {
        id: 'proj-006',
        platform: 'tiktok',
        title: 'Wavvy Music App',
        description: 'High-performance, mobile-native music streaming experience with yt-dlp backend and seamless background audio with native MediaSession controls.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/',
        date: '2025-04-24',
        views: 'Web',
        likes: 'Music',
    },
    {
        id: 'proj-007',
        platform: 'blog',
        title: 'Ghost Intelligence Platform',
        description: 'Professional-grade, data-aware diagnostic tool for URL analysis. Replaces generic analytical output with precise, data-bound insights and a high-visibility verdict system.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/',
        date: '2025-05-03',
        readTime: 'Security',
    },
    {
        id: 'proj-008',
        platform: 'youtube',
        title: 'GPT Image API Tester',
        description: 'A functional UI to test the "GPT Image 2.0" text-to-image API key. Allows for prompt input and image generation to verify API activity.',
        thumbnail: null,
        url: 'https://github.com/ed6095-web/',
        date: '2025-05-05',
        views: 'AI',
        duration: 'API',
    }
];

const ytTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego.webp', '/textures/studio/tvfront_filmikedytowaniezdjec.webp'];
const ytPaintedTextures = ['/textures/studio/tvfront_filmikprojektdlamultiego_painted.webp', '/textures/studio/tvfront_filmikedytowaniezdjec_painted.webp'];
const blogTextures = ['/textures/studio/monitorfront_postnafbdoublewinner.webp'];
const blogPaintedTextures = ['/textures/studio/monitorfront_postnafbdoublewinner_painted.webp'];
const ttTextures = ['/textures/studio/phonefront_followmeontiktok.webp'];
const ttPaintedTextures = ['/textures/studio/phonefront_followmeontiktok_painted.webp'];

let ytIdx = 0, blogIdx = 0, ttIdx = 0;
let ytPIdx = 0, blogPIdx = 0, ttPIdx = 0;

export const CONTENT_DATA = RAW_CONTENT_DATA.map((item) => {
    return {
        ...item,
        frontTexture: item.frontTexture || (
            item.platform === 'youtube' ? ytTextures[ytIdx++ % ytTextures.length] :
                item.platform === 'blog' ? blogTextures[blogIdx++ % blogTextures.length] :
                    ttTextures[ttIdx++ % ttTextures.length]
        ),
        paintedFrontTexture: item.paintedFrontTexture || (
            item.platform === 'youtube' ? ytPaintedTextures[ytPIdx++ % ytPaintedTextures.length] :
                item.platform === 'blog' ? blogPaintedTextures[blogPIdx++ % blogPaintedTextures.length] :
                    ttPaintedTextures[ttPIdx++ % ttPaintedTextures.length]
        )
    };
});

// Helper to get content by platform
export const getContentByPlatform = (platform) => {
    if (platform === 'all') return CONTENT_DATA;
    return CONTENT_DATA.filter(item => item.platform === platform);
};

// Get latest content (for "On Air" indicator)
export const getLatestContent = () => {
    return [...CONTENT_DATA].sort((a, b) => new Date(b.date) - new Date(a.date))[0];
};

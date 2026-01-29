/**
 * KIUMA 2026 - Simple Development Server
 * Mobile-first testing server
 */

const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3003;
const MIME_TYPES = {
    '.html': 'text/html',
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.mp3': 'audio/mpeg',
    '.wav': 'audio/wav'
};

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    let pathname = parsedUrl.pathname;

    // Default to index.html
    if (pathname === '/') {
        pathname = '/index.html';
    }

    // Security: prevent directory traversal
    if (pathname.includes('..')) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
    }

    // Handle API routes
    if (pathname.startsWith('/api/')) {
        handleApiRequest(req, res, pathname, parsedUrl.query);
        return;
    }

    // Serve static files
    const filePath = path.join(__dirname, pathname);
    const ext = path.extname(filePath).toLowerCase();
    const mimeType = MIME_TYPES[ext] || 'text/plain';

    fs.readFile(filePath, (err, data) => {
        if (err) {
            // Try to serve index.html for SPA routes
            if (err.code === 'ENOENT' && !pathname.includes('.')) {
                fs.readFile(path.join(__dirname, 'index.html'), (err, data) => {
                    if (err) {
                        res.writeHead(404);
                        res.end('File not found');
                    } else {
                        res.writeHead(200, { 'Content-Type': 'text/html' });
                        res.end(data);
                    }
                });
            } else {
                res.writeHead(404);
                res.end('File not found');
            }
        } else {
            res.writeHead(200, { 
                'Content-Type': mimeType,
                'Cache-Control': 'no-cache'
            });
            res.end(data);
        }
    });
});

function handleApiRequest(req, res, pathname, query) {
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }

    // Mock API responses
    const routes = {
        '/api/notifications': {
            method: 'GET',
            handler: () => ({
                success: true,
                data: [
                    {
                        id: 1,
                        title: 'Weekly Halaqa',
                        message: 'Join us every Thursday for Islamic studies',
                        type: 'info',
                        date: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
                        read: false
                    },
                    {
                        id: 2,
                        title: 'Ramadan Preparation',
                        message: 'Special programs starting next month',
                        type: 'event',
                        date: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
                        read: false
                    }
                ]
            })
        },
        '/api/events': {
            method: 'GET',
            handler: () => ({
                success: true,
                data: [
                    {
                        id: 1,
                        title: 'Weekly Halaqa',
                        date: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString(),
                        location: 'Main Hall',
                        type: 'study'
                    },
                    {
                        id: 2,
                        title: 'Community Service',
                        date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
                        location: 'Community Center',
                        type: 'service'
                    }
                ]
            })
        },
        '/api/prayer-times': {
            method: 'GET',
            handler: () => ({
                success: true,
                data: {
                    fajr: '5:30 AM',
                    dhuhr: '12:45 PM',
                    asr: '4:00 PM',
                    maghrib: '6:45 PM',
                    isha: '8:00 PM',
                    next: 'fajr',
                    timeUntil: '2h 15m'
                }
            })
        }
    };

    const route = routes[pathname];
    
    if (route && (route.method === req.method || route.method === '*')) {
        try {
            const result = route.handler();
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify(result));
        } catch (error) {
            res.writeHead(500, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ success: false, error: error.message }));
        }
    } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, error: 'API endpoint not found' }));
    }
}

server.listen(PORT, () => {
    console.log(`🚀 KIUMA 2026 Mobile-First Server running on:`);
    console.log(`📱 Local:   http://localhost:${PORT}`);
    console.log(`🌐 Network: http://0.0.0.0:${PORT}`);
    console.log(`📱 Mobile:  http://localhost:${PORT}/index.html`);
    console.log(`\n🔧 Features:`);
    console.log(`   • Mobile-first responsive design`);
    console.log(`   • Touch-optimized interface`);
    console.log(`   • Static prayer times system`);
    console.log(`   • Mock API endpoints`);
    console.log(`\n📱 Test on mobile devices using your network IP`);
});

// Graceful shutdown
process.on('SIGINT', () => {
    console.log('\n👋 Shutting down server...');
    server.close(() => {
        console.log('✅ Server stopped');
        process.exit(0);
    });
});

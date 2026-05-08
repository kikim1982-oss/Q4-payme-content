// Vercel serverless 진입점 — 모든 /api/* 요청을 server.js 의 Express 앱으로 위임
module.exports = require('../server.js');

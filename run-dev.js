const { spawn } = require('child_process');
const path = require('path');

console.log('================================================================');
console.log('🌍 Starting NexTrade EXIM Full-Stack Platform (PostgreSQL)...');
console.log('🐘 PostgreSQL 18: Database exim_db on port 5434');
console.log('🔑 Secret Admin Shortcut: Press Ctrl + Shift + 1');
console.log('🔐 Admin Credentials: Username: Admin.adi | Pass: Aditya@1138');
console.log('================================================================');

const isWindows = process.platform === 'win32';
const npmCmd = isWindows ? 'npm.cmd' : 'npm';

// 1. Start Backend Express Server
const server = spawn(npmCmd, ['start'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit',
  shell: true
});

// 2. Start Frontend Client (Vite React)
const client = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit',
  shell: true
});

const cleanup = () => {
  console.log('\nShutting down NexTrade EXIM servers...');
  server.kill();
  client.kill();
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

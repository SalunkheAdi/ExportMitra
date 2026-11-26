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
const postgresExe = "C:\\Program Files\\PostgreSQL\\18\\bin\\postgres.exe";
const pgDataDir = path.join(__dirname, 'server', 'pgdata');

// 1. Start PostgreSQL server in background
let pgProcess = null;
try {
  pgProcess = spawn(postgresExe, ['-D', pgDataDir, '-p', '5434'], {
    stdio: 'ignore',
    detached: true
  });
  console.log('[PostgreSQL] Database engine running on port 5434');
} catch (e) {
  console.log('[PostgreSQL] Using existing PostgreSQL service...');
}

// 2. Start Backend Express Server
const server = spawn(npmCmd, ['start'], {
  cwd: path.join(__dirname, 'server'),
  stdio: 'inherit',
  shell: true
});

// 3. Start Frontend Client (Vite React)
const client = spawn(npmCmd, ['run', 'dev'], {
  cwd: path.join(__dirname, 'client'),
  stdio: 'inherit',
  shell: true
});

const cleanup = () => {
  console.log('\nShutting down NexTrade EXIM servers...');
  server.kill();
  client.kill();
  if (pgProcess) {
    try { pgProcess.kill(); } catch (e) {}
  }
  process.exit();
};

process.on('SIGINT', cleanup);
process.on('SIGTERM', cleanup);

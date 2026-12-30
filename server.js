const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

// ルート直下の静的ファイル（index.htmlなど）を公開
app.use(express.static(__dirname));

// トップページアクセス時に index.html を返す
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// オンライン要素用の通信処理（今後ここに機能を追加）
io.on('connection', (socket) => {
  console.log('プレイヤーが接続しました:', socket.id);

  // 接続人数を全員に知らせる例
  io.emit('playerCount', io.engine.clientsCount);

  socket.on('disconnect', () => {
    console.log('プレイヤーが切断しました:', socket.id);
    io.emit('playerCount', io.engine.clientsCount);
  });
});

// Render用のポート設定
const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`サーバー起動中: http://localhost:${PORT}`);
});

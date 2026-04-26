/**
 * PM2 設定ファイル
 *
 * 【使い方】
 * 1. PM2をインストール（初回のみ）
 *    npm install -g pm2 pm2-windows-service
 *
 * 2. アプリを起動・保存
 *    pm2 start pm2.config.js
 *    pm2 save
 *
 * 3. Windowsサービスとして登録（PC起動時に自動起動）
 *    pm2-service-install
 *
 * 4. 状態確認
 *    pm2 status
 *    pm2 logs report-system
 *
 * 5. 停止・再起動
 *    pm2 stop report-system
 *    pm2 restart report-system
 */

module.exports = {
  apps: [
    {
      name:        'report-system',        // アプリ名（pm2 statusで表示される）
      script:      'src/server.js',        // 起動スクリプト
      cwd:         __dirname,              // 作業ディレクトリ
      instances:   1,                      // インスタンス数（1で十分）
      autorestart: true,                   // クラッシュ時に自動再起動
      watch:       false,                  // ファイル変更の監視（本番はfalse）
      max_memory_restart: '200M',          // メモリ上限（超えたら再起動）
      env: {
        NODE_ENV:  'production',
        PORT:      3000,
        LOG_LEVEL: 'info',
      },
      error_file:  'logs/error.log',       // エラーログの保存先
      out_file:    'logs/out.log',         // 通常ログの保存先
      time:        true,                   // ログにタイムスタンプを付ける
    },
  ],
};

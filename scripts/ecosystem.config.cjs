/**
 * PM2: конфиг для production (`next start`).
 * Путь к проекту подставляется через cwd — при первом запуске с сервера
 * отредактируйте `cwd` или задавайте DEPLOY_PATH в окружении перед `pm2 start`.
 *
 * Первый запуск:
 *   cd /path/to/project
 *   pm2 start scripts/ecosystem.config.cjs
 *   pm2 save && pm2 startup
 */

const path = require("node:path")

const projectRoot = path.resolve(__dirname, "..")

module.exports = {
  apps: [
    {
      name: "playcrafter-landing",
      cwd: projectRoot,
      script: "node_modules/next/dist/bin/next",
      // Только localhost — снаружи доступ через Nginx по домену
      args: "start --hostname 127.0.0.1",
      instances: 1,
      exec_mode: "fork",
      autorestart: true,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
        PORT: "3000",
      },
    },
  ],
}

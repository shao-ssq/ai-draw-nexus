## 本地开发

### 1. 克隆项目并安装依赖

```bash
git clone https://github.com/your-name/机灵鬼儿
cd 机灵鬼儿
pnpm install
```

### 2. 配置环境变量

在根目录下创建 `.env` 文件（参考 `.env.example`）：

```env
AI_API_KEY=your-api-key
AI_BASE_URL=https://api.anthropic.com
AI_MODEL_ID=claude-sonnet-5
PORT=8081
```

> 支持 OpenAI 协议与 Anthropic 协议及任何兼容服务。base URL 是否带 `/v1` 均可，代码会自动适配。
>
> `PORT` 是后端（Node/Hono）监听端口。**注意**：Windows 会保留 8785-9384 端口段（Hyper-V/WSL），在其中监听会报 `EACCES: permission denied`，因此默认使用 8081。

### 3. 启动开发服务器

```bash
# 同时启动前端和后端
pnpm run dev
# 访问 http://localhost:5173

# 或者分别启动：
pnpm run dev:frontend   # 仅 Vite (http://localhost:5173)
pnpm run dev:backend    # 仅 Node 后端 (http://localhost:8081)
```

**注意**：开发时访问 `http://localhost:5173`（Vite 开发服务器，API 反向代理到 Node 后端 `http://localhost:8081`）。

## 生产部署

### 1. 构建

```bash
pnpm run build        # TypeScript 检查 + Vite 构建 + 编译 server
```

产出 `dist/`（前端静态资源）与 `dist-server/`（后端 JS）。

### 2. 配置环境变量

在部署环境中配置与 `.env.example` 相同的变量（`AI_API_KEY` 等），可通过服务器环境变量或 `.env` 文件注入。

### 3. 启动

```bash
PORT=8081 node dist-server/index.js
```

建议使用 pm2 或 systemd 守护进程。单 Node 进程同源托管前端静态资源与 `/api/*`。

### 支持的 AI 服务

| 服务商       | AI_BASE_URL               | 推荐模型              |
|-----------|---------------------------|-------------------|
| OpenAI    | https://api.openai.com/v1 | gpt-5             |
| Anthropic | https://api.anthropic.com | claude-sonnet-4-5 |
| 其他兼容服务    | 自定义 URL                   | -                 |

## 技术栈

- 前端：React 19 + Vite + TypeScript + Tailwind CSS
- 状态管理：Zustand
- 本地存储：Dexie.js (IndexedDB)
- 后端：Node.js + Hono

## 开源协议

MIT

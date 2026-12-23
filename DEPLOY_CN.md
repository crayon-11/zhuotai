# 桌泰精密官网 · 国内免费部署与 Kimi AI 配置指南

面向国内客户，如果希望**零服务器费用、微信与国内浏览器可直接打开**，推荐优先使用 **腾讯云 EdgeOne Pages**；若习惯 Docker 容器部署，可使用 **Sealos** 或国内轻量应用服务器。

---

## 方案一：腾讯云 EdgeOne Pages（最推荐：免费、支持 Next.js 全栈、国内访问快）

腾讯云 EdgeOne Pages 原生支持 Next.js（含 App Router 与 `/api/ai/chat`、`/api/contact` 接口），提供免费开发者额度与自动 HTTPS 访问链接。

1. 将 `/Users/crayon11/Downloads/琐事/桌泰/code` 推送到 GitHub（或 Gitee/GitLab）仓库。
2. 打开控制台：[https://pages.edgeone.ai/](https://pages.edgeone.ai/) 并使用微信/腾讯云账号登录。
3. 点击 **创建项目** -> **导入 Git 仓库**，选择本项目。
4. 在环境变量（Environment Variables）中添加：
   - `MOONSHOT_API_KEY` = 您的 Kimi API Key（[https://platform.moonshot.cn/](https://platform.moonshot.cn/) 获取，注意账户需正常可用且有余额）
   - `MOONSHOT_BASE_URL` = `https://api.moonshot.cn/v1`
   - `MOONSHOT_MODEL` = `moonshot-v1-8k`（或 `kimi-k3`）
   - （可选）`WECOM_WEBHOOK_URL` = 企业微信群机器人 Webhook
5. 保持默认 Next.js 构建命令 `npm run build`，点击部署。
6. 部署完成后，平台会直接生成一个可访问的 **HTTPS 免费域名**（正式商用时建议再绑定已完成 ICP 备案的自有域名）。

---

## 方案二：Docker 容器托管（Sealos / 阿里云 / 腾讯云轻量服务器）

本工程已开启 `output: "standalone"` 并内置 `Dockerfile`：

```bash
docker build -t zhuotai-web .
docker run -d --name zhuotai-web \
  --restart always \
  -p 3000:3000 \
  --env-file .env.local \
  zhuotai-web
```

- **Sealos（免费体验额度 + 自动分配公网地址）**：访问 [https://cloud.sealos.io/](https://cloud.sealos.io/)，在 App Launchpad 中部署上述镜像并开放 `3000` 端口即可获得访问网址。
- **自有国内服务器**：用 Nginx / 1Panel / 宝塔将备案域名反向代理至 `127.0.0.1:3000` 并开启免费 SSL 证书。

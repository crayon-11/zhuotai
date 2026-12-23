# Render 免费部署

1. 将项目代码放到 GitHub 私有仓库。不要提交 `.env.local`、`.vercel` 或密钥。
2. 在 https://dashboard.render.com 连接 GitHub，选择 New → Blueprint，导入仓库。
3. 读取根目录 `render.yaml`，确认服务为 Free，区域 Singapore。
4. 在环境变量中填写 `MOONSHOT_API_KEY`，然后部署。
5. 部署成功后，打开 Render 提供的 `onrender.com` 地址。请使用中国内地移动网络和微信实测访问。

免费实例闲置 15 分钟会休眠，首次唤醒可能约需一分钟。境外节点的国内访问和微信放行情况无法保证。Kimi API 调用费用由 Moonshot 账户单独计费。

# Vercel 部署与后续修改

本项目使用 Next.js，可从 Git 仓库导入 Vercel。免费 Hobby 仅适用于个人、非商业用途；请按项目实际用途和 Vercel 当前条款选择方案。

## 首次发布

1. 将本项目推送到 GitHub、GitLab 或 Bitbucket 仓库。仓库可以设为私有。`.env*`、`.next`、`node_modules` 和 `.vercel` 已由 `.gitignore` 排除。
2. 登录 [Vercel](https://vercel.com)，选择 **Add New → Project**，导入该仓库。
3. Framework Preset 选 **Next.js**。Build Command 使用 `npm run build`，Output Directory 保持默认。
4. 按下方说明添加 Moonshot 环境变量，再部署。
5. 部署完成后，Vercel 会显示 `https://<项目名>.vercel.app` 公开网址。

## 填写 Kimi API Key

在 Vercel 打开项目 → **Settings → Environment Variables**，添加：

| Name | Value |
| --- | --- |
| `MOONSHOT_API_KEY` | 你在 Moonshot 开放平台申请的 API Key |
| `MOONSHOT_BASE_URL` | `https://api.moonshot.cn/v1` |
| `MOONSHOT_MODEL` | `moonshot-v1-8k`（按账户可用模型调整） |

至少勾选 **Production**。保存后需重新部署，变量才会进入新部署。Key 只填在 Vercel 环境变量设置中，不要发给我，也不要写进源码、网页或 Git 仓库。若暂时不设置 Key，AI 顾问会使用网站内置知识库。

## 部署后修改网站

可以继续修改。本地编辑并提交、推送到已连接的 Git 仓库后，Vercel 会自动构建并发布新版本；也可以在 Vercel 手动重新部署。图片放在 `public/images/`，案例文字和图片对应关系在 `src/data/cases.ts`。如果修改环境变量，记得重新部署。

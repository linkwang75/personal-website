# Link林的实验日记

安装 Node.js 22.12+，运行 npm ci 和 npm run dev。npm run build 构建到 dist，npm run preview 预览成品。

## 发文章

新建 src/posts/my-first-build/index.md。文件夹名用英文短横线，发布后尽量保持不变，它决定文章地址。把 screenshot.webp 放在同一文件夹。

```md
---
title: 我的第一次实验
date: 2026-12-30
tag: AI 实践
draft: true
---

正文。

![产品首页截图](./screenshot.webp)
```

准备好后将 draft 改成 false，保存并检查首页和正文。true 会排除页面，但不保护 Git 仓库里的原文。提交时连同图片一起提交。推荐将图片缩到 1600px 宽以内，上传前去除敏感信息。照片原片、视频和私人笔记放在仓库外。

## 维护

首页作品在 src/layouts/Home.astro 的 projects 数组里，第一项是文章文件夹名。联系页在 src/layouts/Contact.astro。导航和样式在 src/layouts/Base.astro。站点插画已生成，按需运行 node art.mjs 重新生成。示例文章可以删除，相关作品卡会自动隐藏。

## 双语和个人资料

中文 src/posts/slug/index.md 对应英文 src/en/slug.md。两份使用相同的 slug。缺少对应译文时语言切换会回到目标语言首页。头像文件为 public/avatar.png，社媒链接在 src/social.ts。作品卡片在 src/layouts/Home.astro，样式在 src/layouts/style.css。上线前为 RSS 的相对链接配置正式站点地址。

## 联系表单

npm run dev 的测试留言仅写入系统临时目录 link-lab-local/messages.jsonl。npm run preview 仅用于检查静态页面。
部署 Cloudflare Pages 时使用 npm run build 和 dist，保留根目录 functions 文件夹。创建 D1 数据库，执行 schema.sql 并为 Pages 绑定 DB 后重新部署。在 D1 控制台执行 SELECT * FROM messages ORDER BY id DESC 查看留言。没有邮件通知。使用独立的预览数据库，公开推广前为 /api/contact 配置请求限流。

## 当前线上版本

https://linkwang.pages.dev/ 使用 Cloudflare Pages 直接上传。推送 GitHub 后还要执行 npm run build 和 wrangler pages deploy dist --project-name linkwang --branch main。生产环境默认使用邮件草稿。D1 创建并绑定后，构建时设置 CONTACT_D1=true 再部署。切换域名时更新 src/pages/rss.xml.ts。首页产品卡直接维护在 src/layouts/Home.astro。

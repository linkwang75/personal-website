# Link林的实验日记 · Link Wang’s Lab Notes

**Builder & World Explorer** · 独立开发 ｜ AI ｜ 数字游民

[中文首页](https://linkwang.pages.dev/) · [English](https://linkwang.pages.dev/en/) · [博客](https://linkwang.pages.dev/blog/) · [RSS](https://linkwang.pages.dev/rss.xml) · [联系 Link](https://linkwang.pages.dev/contact/)

你好，我是 Link林。我想去不同的地方生活，也想做出一些自己的产品。这里记录我在路上遇到的人、用 AI 做产品的过程，以及那些让我改变想法的实验。

I’m Link Wang. I write about building small products, working with AI and finding a daily rhythm in new places. This repository contains the site and its bilingual Markdown posts.

## 从这里开始

[Markdown 文章目录](blog/) · [首篇中文原文](blog/living-abroad/index.md) · [English Markdown](blog/living-abroad/en.md)

- [为什么我向往旅居的生活](https://linkwang.pages.dev/posts/living-abroad/) · [English translation](https://linkwang.pages.dev/en/posts/living-abroad/) — 从大理、清迈到巴厘岛，我想把工作、网球和探索放进同一种日常。
- [海外说 RunShare](https://runshare.org/) · [产品更新与反馈](https://github.com/linkwang75/runshare-public) — 看看在海外生活、求学和工作的人怎样做选择。
- [X](https://x.com/heylinkwang) · 公众号「Link林的探索日记」· 小红书「Link林在探索」

## 本地运行

使用 Node.js 22.12+ 和 npm。网站基于 Astro、TypeScript 和 Markdown，静态页面无需数据库。

```sh
npm ci
npm run dev
```

运行 `npm run build` 生成 dist，再用 `npm run preview` 预览。线上使用 Cloudflare Pages 直接上传，推送 GitHub 不会自动发布。联系页默认打开访客的邮件草稿。

## 内容结构

| 路径 | 内容 |
| --- | --- |
| blog/slug/index.md | 中文原文，配图保存在同一目录 |
| blog/slug/en.md | 同名英文译文 |
| src/layouts/Home.astro | 首页与产品卡片 |
| src/layouts/Base.astro、style.css | 导航、个人介绍和响应式样式 |
| src/social.ts | 社交账号 |

**这是公开仓库。** `draft: true` 只会让文章从网站和 RSS 隐藏，提交后的文件和 Git 历史仍然公开。私人草稿、读者留言和原始照片请保留在仓库外。

发现错别字、失效链接或显示问题，欢迎[提交 Issue](https://github.com/linkwang75/personal-website/issues)。转载文章或使用头像前请先联系作者。

**Build. Explore. Play.**

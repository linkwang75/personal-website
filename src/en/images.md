---
draft: true
title: A home for my notes and their Markdown images
date: 2026-12-30
tag: Site notes
---
I hate opening an old article and finding broken images. My solution is simple. **Give each post a folder and keep its pictures beside the text.**

## Use relative paths

This little cabin lives in the same folder as the original Chinese article.

![A cabin on a wooded hillside](../posts/images/cabin.png)

In the original post I use `![A cabin on a wooded hillside](./cabin.png)`. The brackets describe the picture and the parentheses hold the path.

## Before publishing

Check photos for location data and crop account details and keys out of screenshots. Commit images alongside the post. Astro processes local images during the build, and relative paths survive a domain change.

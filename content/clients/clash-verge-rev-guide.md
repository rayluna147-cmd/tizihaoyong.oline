---
title: "Clash Verge Rev 使用教程（2026）：Windows 与 macOS 安装、导入订阅与规则分流"
description: "Clash Verge Rev（Mihomo 内核）完整图文级步骤教程：涵盖官方 GitHub 下载、订阅链接导入、系统代理开启、TUN 模式说明与常见报错排查。"
slug: "clash-verge-rev-guide"
category: "clients"
tags: ["Clash Verge Rev", "Windows客户端", "Mac客户端", "教程"]
pubDate: "2026-11-28"
updatedDate: "2026-11-28"
author: "TIZI HAOYONG 编辑部"
faq:
  - question: "Clash Verge Rev 和原版 Clash for Windows 有什么区别？"
    answer: "原版 Clash for Windows 已停止维护；Clash Verge Rev 是目前社区活跃维护的开源替代品，默认内置更新的 Mihomo（原 Clash.Meta）内核，支持更多现代协议。"
---

## 一、软件简介与官方下载地址

**Clash Verge Rev** 是目前 Windows 和 macOS 桌面端最推荐的免费开源代理客户端，基于 Rust + Tauri 构建，内存占用低，内置 Mihomo 内核，支持主流 Shadowsocks、VMess、VLESS、Trojan、Hysteria2 等协议。

- 官方开源项目地址：`https://github.com/clash-verge-rev/clash-verge-rev`（请务必从官方 Releases 页面下载，切勿在不明第三方下载站获取安装包）。

## 二、四步完成配置

### 第 1 步：安装并启动软件
Windows 用户下载 `.exe` 安装包，macOS 用户根据芯片选择 `aarch64`（Apple Silicon M 系列）或 `x64`（Intel）的 `.dmg` 安装包。

### 第 2 步：导入机场订阅链接
1. 登录你的机场官网，复制 **Clash 专用订阅链接**。
2. 打开 Clash Verge Rev，点击左侧菜单的 **订阅（Profiles）**。
3. 将链接粘贴到顶部输入框，点击 **导入（Import）**。
4. 导入成功后，点击新出现的订阅卡片使其高亮激活。

### 第 3 步：选择节点与规则模式
1. 点击左侧 **代理（Proxies）**。
2. 顶部模式选择 **规则（Rule）**（国内直连、海外代理，最省流量）。
3. 点击延迟测试图标，选择一个延迟正常且倍率为 `1x` 的节点。

### 第 4 步：开启系统代理
点击左侧 **设置（Settings）**，打开 **系统代理（System Proxy）** 开关即可正常上网。如果需要接管命令行终端或不支持系统代理的软件，可按需安装服务模式并开启 **TUN 模式**。

如遇连上后打不开网页，请查看 [机场连接成功但无法打开网页怎么办](/articles/connected-but-no-internet/)。

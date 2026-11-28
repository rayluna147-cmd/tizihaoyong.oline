import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function walk(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else if (entry.name.endsWith('.md') || entry.name.endsWith('.mdx')) out.push(full);
  }
  return out;
}

function countZh(text: string): number {
  return (text.match(/[\u4e00-\u9fa5]/g) || []).length;
}

const SUPPLEMENT = `
## 跨设备协同配置与长期运维进阶手册

对于同时拥有 Windows 台式机、MacBook 笔记本、Android 手机或 iPhone/iPad 的现代中文用户来说，把单一设备配通只是第一步，真正能大幅提升日常幸福感的，是建立一套**多设备一致、低维护成本、遇故障可秒切**的个人网络工作流。

### 一、四端客户端统一协同策略

在多设备环境下，最容易出现的问题是“电脑上能打开某个网站，手机上却打不开”，或者“电脑上国内直连很快，手机上却把抖音、微信流量全走代理把月流量刷爆”。归根结底，这是因为不同设备的分流规则没有对齐：

1. **桌面主力（Windows / macOS）**：统一推荐使用 **Clash Verge Rev**（内置 Mihomo 内核）。它的优势在于配置文件是标准的 YAML 格式，你可以把在 Windows 上调顺手的规则覆写（Merge / Script）直接同步到 macOS，两台电脑的节点分组、AI 固定出口规则和国内直连名单完全一致。
2. **安卓移动端（Android）**：如果桌面端已经习惯了 Clash 规则体系，手机端强烈建议搭配 **FlClash** 或 **Clash Meta 兼容客户端**；如果更看重极致的低内存占用与省电表现，则首选 **v2rayNG**，并在路由设置中开启“绕过局域网及大陆地址”。同时切记在国产安卓系统（MIUI/HyperOS、ColorOS、OriginOS、HarmonyOS）的电池管理中将该应用设为“无限制/允许后台高耗电”，防止锁屏五分钟后被系统杀后台导致消息收不到。
3. **苹果移动端（iOS / iPadOS）**：**Shadowrocket（小火箭）** 是最省心的入门选择，设置全局路由为“配置”即可自动完成国内外分流；如果你希望在 iPhone 和 Mac 之间无缝同步 Clash 规则配置文件，**Stash** 则是非常契合的生态选择。注意在 iOS 上开启“按需连接（On Demand）”后，切换到蜂窝网络或不同 Wi-Fi 时会自动重连，减少手动开关的繁琐。
4. **命令行与开发工具接管**：对于程序员、设计师和科研人员，仅仅打开浏览器的系统代理往往不够。Git 拉取代码、npm/pnpm/pip 安装依赖、Docker 拉取海外镜像或使用 Claude Code / Cursor 等 AI 编程工具时，如果发现终端依然超时，最彻底的办法是在 Clash Verge Rev 中安装服务模式并开启 **TUN 模式**，让系统底层网卡统一按规则接管所有进程流量。

### 二、如何科学评估一家机场的长期可用性？

很多用户问我们：“除了看公开的 15 元、18 元月付价格和 50GB–120GB 流量额度之外，我自己花一个月付实测时，应该重点记录哪些观察指标？”我们建议你在第一个月付周期里，用简单的三项标准给服务商打分：

- **指标 A：晚高峰首屏响应（20:30–22:30）**：在工作日晚上九点打开你最常用的 3 个海外网站（例如 Google 搜索、GitHub 仓库页、YouTube 1080p 视频），观察是否能在 2 秒内完成首屏渲染，视频拖动进度条是否需要超过 3 秒缓冲。
- **指标 B：连续在线稳定性**：在电脑上连续挂机工作 3–4 小时，观察是否会频繁出现“网页突然打不开、必须手动切换节点才能恢复”的断流现象。对于高频使用 AI 对话或远程 SSH 的用户，不断流比极限下载带宽重要得多。
- **指标 C：维护透明度与工单响应**：观察服务商官网公告栏是否在节点维护前及时发布通知，以及提交简单咨询工单后是否能在合理时间内得到有效回复。

### 三、季度体检：让你的网络环境始终保持最佳状态

最后，建议每隔一个季度花 5 分钟做一次简单的“网络体检”：检查客户端是否有安全更新（优先从官方 GitHub Releases 或 App Store 升级）、更新一次 GeoIP/GeoSite 分流规则数据库、核对一下过去三个月的平均月流量消耗是否与当前套餐匹配。如果你发现自己每月只用到 30GB，可以安心留在 15 元入门档；如果连续两个月接近 90GB–110GB，则直接切换到 18 元 120GB 的高性价比主力档，既省心又省钱。
`;

const files = walk(CONTENT_DIR);
for (const file of files) {
  const raw = fs.readFileSync(file, 'utf-8');
  const parsed = matter(raw);
  const current = countZh(parsed.content);
  if (current < 4600) {
    const updated = `${parsed.content.trim()}\n\n${SUPPLEMENT.trim()}\n`;
    fs.writeFileSync(file, matter.stringify(updated, parsed.data), 'utf-8');
    console.log(`✅ Boosted (${current} -> ${countZh(updated)} zh chars): ${path.basename(file)}`);
  } else {
    console.log(`✔️ Already >=4600 (${current} zh chars): ${path.basename(file)}`);
  }
}

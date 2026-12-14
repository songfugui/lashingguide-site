# LashingGuide.com 项目运行与内容日志

## 1. 当前站点基线（2026-12-10）

- **线上域名**：https://lashingguide.com （托管于 Cloudflare Pages，Git 自动部署项目名 `lashingguide-web`，绑定仓库 `https://github.com/songfugui/lashingguide-site`）
- **最新部署**：`708ecd49-f8b1-4898-bc7a-c2ebab17fe1e`（GitHub `main` 自动构建，状态：`success`）
- **工程铁律**：
  - **严禁使用 Base64 做任何内容**：禁止在代码、资源、传输或部署中使用 Base64（包括禁止通过 MCP/AI 上下文逐个上传 Base64 构建产物）。部署必须走 Git 自动构建或 `wrangler` CLI 一键发布。
- **数据与索引接入**：
  - GA4：`G-YNXTZ69SZX`（已写入 `src/layouts/BaseLayout.astro` 并全站生效）
  - Google Search Console：已接入
  - Bing Webmaster Tools：已接入
- **当前已上线页面（23 页）**：
  - `/`（首页门户：站内搜索、EN 12195-2 蓝标交互卡、daN 换算器、核心入口）
  - `/guides/`（指南列表）
  - `/guides/lashing-capacity-vs-wll/`（LC vs WLL 指南 + FAQ Schema）
  - `/guides/how-to-choose-tie-down-strap/`（5 步选型指南 + FAQ Schema）
  - `/guides/en-12195-1-lashing-calculation/`（EN 12195-1 绑扎计算实战指南 + 3 组对照表 + FAQ Schema）
  - `/glossary/`（术语表索引页 + 12 个 `/glossary/[slug]/` 词条页）
  - `/standards/`（标准列表）
  - `/standards/en12195-2/`（EN 12195-2 标准解读 + FAQ Schema）
  - `/calculators/`（工具索引）
  - `/calculators/unit-converter/`（daN / N / kgf 双向换算器）
  - `/about/`（编辑方法论、4 条核查铁律、Headless WP + Astro 架构说明）

---

## 2. 变更与发布记录

| 日期 | 变更内容 | 部署 ID / 结果 | 备注 |
| :--- | :--- | :--- | :--- |
| 2026-12-10 | 去除页脚右下角技术标注（`Headless WP + Astro SSG · Zero Paid Rankings`） | `ad921ed2-bd54-423d-99e1-fdeb2d6d9145` (`success`) | 仅改 `BaseLayout.astro` |
| 2026-12-10 | 全站接入 GA4 测量 ID `G-YNXTZ69SZX` | `fd812c60-bff3-4df5-bfc9-69495a646879` (`success`) | 9 个页面全量重建发布 |
| 2026-12-10 | 去除页脚 `Methodology` 栏中的 `Headless WP + Astro` 链接 | `586386a8-a380-4134-8084-d795819a307f` (`success`) | 仅改 `BaseLayout.astro` |
| 2026-12-10 | 上线 `LG` 字母图形作为全站 Favicon（`32x32`、`64x64`、`180x180`）及页眉/页脚 `.brand-mark` 图标 | `29232d71-540a-4867-9f90-5f953f5a8ce8` (`success`) | 压缩量化 PNG 并移除 `favicon.ico`，全站 19 个资源重建发布 |
| 2026-12-10 | 落地 Gemini 产出的 `/glossary/` 12 词条 JSON，新增 `/glossary/` 索引页与 12 个 `/glossary/[slug]/` pSEO 词条页，同步更新导航、页脚与首页搜索 | `01d100ea-bb60-4196-afe2-966d5ceb617d` (`success`) | 全站构建 22 页、33 个资源上传并部署上线 |
| 2026-12-10 | 新增第 3 篇长文指南 `/guides/en-12195-1-lashing-calculation/`，同步更新 `/guides/`、页脚与首页搜索；改用 `wrangler pages deploy` 本地直传上线（废弃 Base64 上传） | `https://45134029.lashingguide.pages.dev` (`success`) | 全站构建 23 页、34 个资源 2.2s 上传完成 |
| 2026-12-11 | 初始化 Git 仓库并推送到 `songfugui/lashingguide-site`；在 Cloudflare Pages 新建 Git 绑定项目 `lashingguide-web`，完成首次云端构建并将 `lashingguide.com` / `www.lashingguide.com` 域名与 DNS 切换过去 | `708ecd49-f8b1-4898-bc7a-c2ebab17fe1e` (`success`) | 从此 `git push` 即自动构建上线 |
| 2026-12-11 | 改造为 Astro Content Collections（`src/content/guides/` + `src/content/glossary/` 12 个独立 JSON）并新增 `.pages.yml` 接入 **Pages CMS** 网页后台 | GitHub `main` 自动触发 | 以后在 `app.pagescms.org` 可视化新增/编辑文章与术语，保存即自动发布 |
| 2026-12-12 | 批量上线 Gemini 产出的 6 个北美 `US DOT / WSTDA` 术语（`fmcsa-393`, `wstda-t1`, `aggregate-wll`, `lbf`, `d-ring-anchor`, `edge-protector`）及第 4 篇长文《Polyester vs Steel vs Chain Lashing》 | GitHub `main` 自动触发 | 全站构建 31 页，通过 GitHub Actions 自动发布 |
| 2026-12-13 | 陆续上线 3 篇新长文（`sling-angle`、`en-1492-1`、`anti-slip-mats`）及 8 个 `Rigging & Lifting` 术语；接入 `publishAt` 定时发布系统（北京时间 `05/11/17/23` 点巡检）与精简流水账 `PUBLISH_LOG.md` | GitHub `main` 自动触发 | 全站扩展至 42 页；`PUBLISH_LOG.md` 自动记录上线事件 |
| 2026-12-14 | 上线 `G-06`、`G-07`（即时）并排期 `G-08`~`G-13`（每 12h 发 2 篇）；清理 `/about/` 与搜索里的 `Headless WP / Astro / GEO` 对外文案；加入 `contact@lashingguide.com`、`/llms.txt` 与 10 个高频规格页 `S-01`~`S-10` | `b49e9fe` / `da329e2` | 全站扩展至 54 页 |
| 2026-12-14 | 修复 6 项线上实测 P0 Bug：Remark 解析 `{#id}` 锚点、LaTeX 转纯文本/Unicode、宽表横向滚动防遮挡、修复全部死链 + 新增 `404.astro`、导航补齐 `/calculators/`、换算器正式支持 `lbf` 并修复 `/calculators/[slug]/` 双栏布局与 `μ` 表头大小写 | `d5da7ca` (`success`) | 全站构建 55 页（含 `404.html`） |
| 2026-12-14 | 固化双层上线审查机制：新增 `.agent/rules/site-audit.md` 强制规范 + `npm run qa` 静态自检脚本（死链/LaTeX/`{#id}`/对外文案/404）+ 浏览器全链路巡检 SOP | GitHub `main` | 以后发版或日常审查一键执行 |
| 2026-12-15 | 完成历史标签样稿（8 份）与 18 张工程规格表的脱敏梳理，确立三阶段内容与标签 SVG 图解路线图 | 本地笔记 `docs/CATALOGUE_KNOWLEDGE_NOTES.md` | 计划 12-15~12-24 分阶段执行 |

---

## 3. 内容接收与制作记录（含 Gemini 协同）

| 日期 | 来源 | 内容标题 / 类型 | 目标路径 | 核查状态 | 上线状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-10 | Gemini | `/glossary/` 12 词条 pSEO JSON 数据（`lc`, `wll`, `mbs`, `stf`, `shf`, `dan`, `safety-factor`, `direct-lashing`, `frictional-lashing`, `elongation`, `cam-buckle`, `ratchet-buckle`） | `/glossary/` & `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-10 | Gemini | 第 1 篇深度长文《EN 12195-1 绑扎计算实战》（摩擦绑扎 vs 直接绑扎、10,000 kg 算例） | `/guides/en-12195-1-lashing-calculation/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 6 个北美 `US DOT / WSTDA` 术语 JSON（`fmcsa-393`, `wstda-t1`, `aggregate-wll`, `lbf`, `d-ring-anchor`, `edge-protector`） | `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 第 4 篇长文《Polyester Webbing vs Steel Strapping vs Chain Lashing》 | `/guides/polyester-vs-steel-vs-chain-lashing/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 第 5 篇长文《US DOT (FMCSA 49 CFR 393 & WSTDA T-1) vs EN 12195-2》 | `/guides/us-dot-fmcsa-vs-en-12195-2/` | 已核查 | 已上线 |
| 2026-12-12~14 | Gemini | 6 篇长文（`G-01`~`G-07` 含防滑垫、吊装角、EN 1492-1、捆绑带报废、钢卷）+ `G-08`~`G-13`（已按每 12h 定时排期至 `12-14 11:00/23:00` 与 `12-15 11:00`） | `/guides/[slug]/` | 已核查 | `G-01`~`G-07` 已上线；`G-08`~`G-13` 待定时 |
| 2026-12-13 | Gemini | 8 个 `Rigging & Lifting` 术语 JSON（`T-19`~`T-26`） | `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-14 | Gemini | 10 个高频规格参考页 `S-01`~`S-10`（5 吊装带/链条 + 5 捆绑带/链条） | `/calculators/[slug]/` | 已核查 | 已上线 |
| 2026-12-10 | 外部 Prompt 已发出 | `EN 12195-1` 标准解读长文（可选） | `/standards/en12195-1/` | 待接收 | 未开始 |

---

## 4. 待办队列与阶段里程碑（2026-12-15 更新）

- [ ] **前置收尾（`2026-12-15 11:00` 前）**：待排期长文 `G-08`~`G-13` 自动释放完成；核查 GSC / Bing 的 `sitemap-index.xml` 抓取状态并留存初始 PageSpeed 跑分
- [x] **样本数据梳理（`2026-12-15`）**：完成 8 份标签样本 + 18 张规格表脱敏提炼，详见 `../docs/CATALOGUE_KNOWLEDGE_NOTES.md`
- [ ] **阶段一（`2026-12-15~16`）**：上线 2 篇标签 SVG 图解长文（全球绑带标签解码 + `EN 1492-1` 吊装带标签解码）
- [ ] **阶段二（`2026-12-17~19`）**：上线集装箱软包装/充气袋（消掉 `Dunnage Air Bags` 待办）+ 棘轮/织带/端钩硬件采购 2 篇长文（Gemini 起草 + 双层 QA）
- [ ] **阶段三（`2026-12-20~24`）**：Gemini 批量生成第二批 6–8 个新术语 + 8–10 个高频规格页 JSON（`/calculators/[slug]/`）并质检上线
- [ ] **阶段四（`2026-12-25~2027-01`）**：上线 1–2 个月后测试 ChatGPT Search / Perplexity / Google AI Overviews 引用情况并留档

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

---

## 3. 内容接收与制作记录（含 Gemini 协同）

| 日期 | 来源 | 内容标题 / 类型 | 目标路径 | 核查状态 | 上线状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-10 | Gemini | `/glossary/` 12 词条 pSEO JSON 数据（`lc`, `wll`, `mbs`, `stf`, `shf`, `dan`, `safety-factor`, `direct-lashing`, `frictional-lashing`, `elongation`, `cam-buckle`, `ratchet-buckle`） | `/glossary/` & `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-10 | Gemini | 第 1 篇深度长文《EN 12195-1 绑扎计算实战》（摩擦绑扎 vs 直接绑扎、10,000 kg 算例） | `/guides/en-12195-1-lashing-calculation/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 6 个北美 `US DOT / WSTDA` 术语 JSON（`fmcsa-393`, `wstda-t1`, `aggregate-wll`, `lbf`, `d-ring-anchor`, `edge-protector`） | `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 第 4 篇长文《Polyester Webbing vs Steel Strapping vs Chain Lashing》 | `/guides/polyester-vs-steel-vs-chain-lashing/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 第 5 篇长文《US DOT (FMCSA 49 CFR 393 & WSTDA T-1) vs EN 12195-2》 | `/guides/us-dot-fmcsa-vs-en-12195-2/` | 已核查 | 已上线 |
| 2026-12-10 | 外部 Prompt 已发出 | `EN 12195-1` 标准解读长文（可选） | `/standards/en12195-1/` | 待接收 | 未开始 |

---

## 4. 待办队列

- [ ] 确认 GSC / Bing 的 `sitemap-index.xml` 抓取状态，留存初始 PageSpeed 跑分截图
- [x] 接收 Gemini 产出的 `/glossary/` 12 词条 JSON，搭建 Astro 动态模板并发布（2026-12-10 已上线）
- [ ] 补充 2–3 篇高意图长文（`EN 12195-1`、`Polyester vs Steel Strapping`、`Dunnage Air Bags`）
- [ ] 上线 1–2 个月后测试 ChatGPT Search / Perplexity / Google AI Overviews 引用情况并留档

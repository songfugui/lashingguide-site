# LashingGuide.com 项目运行与内容日志

## 1. 当前站点基线（2026-12-22）

- **线上域名**：https://lashingguide.com （托管于 Cloudflare Pages，Git 自动部署项目名 `lashingguide-web`，绑定仓库 `https://github.com/songfugui/lashingguide-site`）
- **最新提交**：`ac1eebb`（GitHub `main` 自动构建，全站 **100 页**，含 `G-01`~`G-21`、34 条术语、20 个规格页、4 篇权威标准速查页、西语 `/es/` 部分页面、新版 50 mm `STF` 三档基准预设、`npm run qa` SVG 空行自动拦截及 SEO P0 全量修复）
- **工程铁律**：
  - **严禁使用 Base64 做任何内容**：禁止在代码、资源、传输或部署中使用 Base64（包括禁止通过 MCP/AI 上下文逐个上传 Base64 构建产物）。部署必须走 Git 自动构建或 `wrangler` CLI 一键发布。
- **数据与索引接入**：
  - GA4：`G-YNXTZ69SZX`（已写入 `src/layouts/BaseLayout.astro` 并全站生效）
  - Google Search Console：已接入（`2026-12-20` 读取 `sitemap-index.xml` 状态**成功**，已发现 **95 页**；仅剩 `G-21` 待下轮抓取）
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
| 2026-12-15 | 排期长文 `G-08`~`G-13` 全部释放完毕；完成**阶段一**（`A1/G-14` 全球三大绑带标签 SVG 解码、`A2/G-15` EN 1492-1 吊装带标签 SVG 解码）与**阶段二**（`B1/G-16` 集装箱柔性捆扎与充气袋、`B2/G-17` 棘轮绑带解剖与采购规格），并补齐脱敏 WebP 产品实拍图 | `145ef6a` / `6f532a6` / `2a0a8c8` / `73ec970` / `77bb493` (`success`) | 4 篇长文均已通过 `npm run qa` 与浏览器实测上线；全站已达 17 篇长文、26 条术语、10 个规格页 |
| 2026-12-15 | 完成**阶段三**：上线第二批 8 条术语（`T-27`~`T-34`：`ergo-ratchet`、`composite-cord-strapping`、`dunnage-air-bag`、`system-breaking-strength`、`double-j-hook`、`container-twistlock`、`cmu`、`phosphated-vs-galvanized-buckle`）与 10 个高频规格页（`S-11`~`S-20`） | `169bc3f` (`success`) | `npm run qa` 通过、`astro build` 全站扩展至 **83 页**（17 长文 + 34 术语 + 20 规格页），线上实测通过 |
| 2026-12-16 | 完成 83 页全站双层自检（`npm run qa` + 线上浏览器全链路实测），并修复 `/calculators/unit-converter/` 底部旧版 `lbf` 禁用文案矛盾（P2） | `a58589a` + `06dfc31` | 0 死链、0 Base64、8 张 SVG 与 5 张 WebP 实拍图均 200 正常加载 |
| 2026-12-20 | 完成行业基准**阶段 2 P0**：基于 Muse/Grok/Gemini 交叉核验清洗结论，升级全站 16 个文件的欧标 50 mm（`LC 2,500 daN`）`STF` 三档基准预设（标准 `300–450` / Ergo `500–600` / 重型 `900 daN`），并上线指南 `G-18`《Same 50 mm, Same LC 2,500 daN: Why Ratchet Strap STF Can Differ by 3×》（严格分离部件/整机值，禁将 `5,000 daN` 当 `MBS`） | `bbc1950` / `1934179` (`success`) | `npm run qa` 通过、`astro build` 全站 **94 页**；首轮检出 Fig. 1 SVG 右侧裁切已于 `1934179` 修复并复检通过 |
| 2026-12-20 | 固化真相源文件 `../网上收集数据/交叉核验总表-2026-12-20.md`（Muse/Grok/Gemini A/B/C 核验总表与去重官方 PDF 清单），并完成行业基准**阶段 3 P1 首篇**指南 `G-19`《Why "5000" Isn't Break Strength — and Why Lifting Chains Aren't Lashing Chains》（含 1 张对照 SVG、5 表、5 FAQ，覆盖 `5,000 daN` 环绕 LC、10mm G10 链条 `EN 818` `4,000 kg` vs `EN 12195-3` `80 kN`、美标 4" `5,400/6,600 lbs` 细分、部件值≠整机值与 `TF` 表头提示） | `1c9b071` (`success`) | `astro build` 全站 **95 页**、`npm run qa` PASS（0 死链、0 LaTeX 残留、0 `{#id}` 泄露） |
| 2026-12-20 | 完成行业基准**阶段 3 P1 第 2 篇**指南 `G-20`《What Major Lashing Manufacturers Don't Print in Catalogs (MBS, Gear Teeth, GSM & Throat Opening)》（含 1 张公开度审计 SVG、4 表、5 FAQ，拆解 `N/A` 缺口、20 齿手柄力臂、GSM/喉口验货清单及跨品类盲区） | `e2eb5d7` (`success`) | `astro build` 全站 **96 页**、`npm run qa` PASS、0 Base64、0 内部词泄露 |
| 2026-12-21 | 完成行业基准**阶段 3 P1 第 3 篇**指南 `G-21`《Why One-Way Container Lashing Uses CTU Code, DNV-GL & AAR Instead of EN 12195-2》（含 1 张对比 SVG、4 表、5 FAQ，涵盖 `System Break 2,600–20,000 daN` 与 `MSL 50%` 阶梯表、`ISO 1496 1,000 daN` 地环瓶颈、充气袋工作压力与 PDF 错印核查） | `458df96` (`success`) | `astro build` 全站 **97 页**、`npm run qa` PASS、0 Base64、0 内部词泄露 |
| 2026-12-21 | 线上浏览器实测（`G-19`/`G-20`/`G-21`）检出 P0 SVG 渲染 Bug：Markdown `<svg>` 内部空行导致 CommonMark 提前闭合 `</svg>`；已一次性移除 3 篇指南 SVG 内全部空行并通过线上复检（`19`/`14`/`19` 个 `<text>` 均完整在 `<svg>` 内、0 泄露、0 裁切） | `22fc313` (`success`) | 其余项（HTTP 200、双栏、宽表横滚、目录跳转、FAQ、内链）均 PASS |
| 2026-12-21 | 固化 SVG 防踩坑规则：更新 `.agent/rules/site-audit.md`（`always_on`）并在 `scripts/audit-content.mjs` 新增 `<svg>` 内部空行自动拦截 | `d7c5e3c` (`success`) | `npm run qa` 全站 PASS，后续新分支自动生效 |
| 2026-12-22 | 核查 GSC 站点地图：`https://lashingguide.com/sitemap-index.xml` 状态**成功**（上次读取 `2026-12-20`），已发现 **95 页**（对应 `G-20` 时 96 页减 `404.html`） | 截图核验 | 仅 `12-21` 新增的 `G-21` 待下轮抓取，可手动请求编入索引 |
| 2026-12-22 | 修复锚点跳转被固定顶栏略挡的小瑕疵：`global.css` 调整 `scroll-padding-top: 96px` 并补 `scroll-margin-top: 96px` | `652ceef` (`success`) | `astro build`（97 页）与 `npm run qa` PASS |
| 2026-12-22 | 留存首页 Mobile **PageSpeed Insights** 基线跑分：**Performance `99` / Accessibility `100` / Best Practices `100` / SEO `100` / Agentic Browsing `3/3`** | 截图核验 | FCP/LCP/SI `1.7 s`、TBT `30 ms`、CLS `0.001`；仅 Google Fonts CSS 有轻度渲染阻塞提示（暂无需为 1 分折腾） |
| 2026-12-22 | SEO & AI 搜索专项 P0 全量修复（6 项）：① 规格页互链改为环形邻接均衡分配 + 补链 `G-21`/`G-15`/`T-31`/`T-33`（`ctx=0` 孤立页 13→0）；② 首页新增 `04 / Latest Benchmarks & Label Guides` 6 卡直链 `G-14~G-21` 并对 `/guides/` 按 `entryId` 倒序置顶新文；③ `404.astro` 加 `noindex` 去 canonical、`/calculators/` 补 `BreadcrumbList` 与 Title；④ 统一 EN 术语侧栏 `STF 300–900 daN` 与 ES 首页 `LC/STF` 新口径，清除 `FAQPage Schema` 与 `/es/` `Piloto` 字样；⑤ 精简 EN/ES 术语 Title 后缀与 meta description（超长 61→0），`/llms.txt` 补齐 13 个缺失入口达 96/96；⑥ 新增 1200×630 静态图 `public/images/og-default.jpg`（无 Base64）并全站接入 OG/Twitter 标签 | `407e44c` (`success`) | 涉及 19 个修改文件 + 1 新静态图；`astro build` 与 `npm run qa` PASS，线上 7/7 复检 PASS |
| 2026-12-26 | 基于 GSC 真实展示数据做 2 处精准微调：`steel-coil-cargo-securement-guide` `metaTitle` 121→61 / `description` 167→143 字符并前置 `Flatbed`（命中词 `steel coil securement flatbed`）；`/standards/en12195-2/`（AI 展示占 96%）`metaTitle` 71→61 字符并在底部 `related` 补齐 `G-14`/`G-18`/`G-19` 导流（正文未动） | `b5051bc` (`success`) | 仅提交该 2 文件，`astro build` + `npm run qa` PASS；工作区另 6 `.md` + 12 `.webp` 待实拍图分支验收后再合入 |
| 2026-12-26 | 方案 A 上线第一批 3 篇权威标准速查页（`/standards/en12195-1/`、`/standards/en1492-1/`、`/standards/fmcsa-393/`），全站达 **100 页**；每页配齐脱敏矢量 SVG 模板/力学图（`en1492-1` 另配 2 张脱敏 WebP 实拍图）与跨厂商交叉核验基准提醒；同步联动 `/standards/` 4 卡索引、`/standards/en12195-2/` 孪生内链、首页搜索、`/llms.txt`（99/99）与 `audit-content.mjs` 白名单；线上浏览器巡检检出 `en12195-1` SVG 末行 `+3.7px` 溢出与 2 页 TOC `&amp;` 双重转义，已于 `ac1eebb` 一次性热修并复检 5/5 全部通过 | `2ea9975` + `ac1eebb` (`success`) | 仅提交本次 8 文件；未触碰工作区另 6 `.md` + 12 `.webp` 配图 |
| 2026-12-26 | 上线第二批 **12 张脱敏精修实拍 WebP 配图**（16–139 KB，7 张白底图已提亮至纯白背景，零 Base64），覆盖 6 篇重点长文（彩色吊带对照、G70/G80 链条与紧链器、合金链径对比、棘轮双齿机构、吊带环眼缝线与织带微距、集装箱复合/编织带与钢丝扣） | `742f9bc` (`success`) | 涉及 6 `.md` + 12 `.webp`；线上实测 6/6 长文、12/12 图片 200 PASS |
| 2026-12-26 | 为 `G-17`（棘轮绑带解剖与采购规格）新增 **5 秒静音循环织机微距视频**（`polyester-webbing-loom-weaving-loop.mp4`，609 KB）及高清封面图（`polyester-webbing-loom-weaving-macro.webp`，75 KB） | 本次提交 | `astro build`（100 页）与 `npm run qa` PASS；零 Base64 |

---

## 3. 内容接收与制作记录（含 Gemini 协同）

| 日期 | 来源 | 内容标题 / 类型 | 目标路径 | 核查状态 | 上线状态 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 2026-12-10 | Gemini | `/glossary/` 12 词条 pSEO JSON 数据（`lc`, `wll`, `mbs`, `stf`, `shf`, `dan`, `safety-factor`, `direct-lashing`, `frictional-lashing`, `elongation`, `cam-buckle`, `ratchet-buckle`） | `/glossary/` & `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-10 | Gemini | 第 1 篇深度长文《EN 12195-1 绑扎计算实战》（摩擦绑扎 vs 直接绑扎、10,000 kg 算例） | `/guides/en-12195-1-lashing-calculation/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 6 个北美 `US DOT / WSTDA` 术语 JSON（`fmcsa-393`, `wstda-t1`, `aggregate-wll`, `lbf`, `d-ring-anchor`, `edge-protector`） | `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 第 4 篇长文《Polyester Webbing vs Steel Strapping vs Chain Lashing》 | `/guides/polyester-vs-steel-vs-chain-lashing/` | 已核查 | 已上线 |
| 2026-12-12 | Gemini | 第 5 篇长文《US DOT (FMCSA 49 CFR 393 & WSTDA T-1) vs EN 12195-2》 | `/guides/us-dot-fmcsa-vs-en-12195-2/` | 已核查 | 已上线 |
| 2026-12-12~14 | Gemini | 6 篇长文（`G-01`~`G-07` 含防滑垫、吊装角、EN 1492-1、捆绑带报废、钢卷）+ `G-08`~`G-13`（定时排期释放） | `/guides/[slug]/` | 已核查 | 已全部上线 |
| 2026-12-15 | Antigravity 分支 | 阶段一 `A1 (G-14)` 全球三大绑带标签 SVG 解码 + `A2 (G-15)` EN 1492-1 吊装带标签 SVG 解码 | `/guides/[slug]/` | 已核查 | 已上线实测（`145ef6a` / `6f532a6`） |
| 2026-12-15 | Antigravity 分支 | 阶段二 `B1 (G-16)` 集装箱柔性捆扎与充气袋 + `B2 (G-17)` 棘轮绑带解剖与采购规格 + 脱敏 WebP 产品实拍图 | `/guides/[slug]/` | 已核查 | 已上线实测（`2a0a8c8` / `73ec970` / `77bb493`） |
| 2026-12-15 | Antigravity 分支 | 阶段三 8 条术语 JSON（`T-27`~`T-34`）+ 10 个高频规格页 JSON（`S-11`~`S-20`） | `/glossary/[slug]/` & `/calculators/[slug]/` | 已核查 | 已上线实测（`169bc3f`） |
| 2026-12-20 | Antigravity 分支 | 行业基准指南 `G-18`《Same 50 mm, Same LC 2,500 daN: Why Ratchet Strap STF Can Differ by 3×》+ 全站 50 mm `STF` 三档预设升级（16 文件联动） | `/guides/same-50mm-lc-2500-dan-why-ratchet-strap-stf-differs-3x/` & 计算器/术语/规格页 | 已核查 | 已上线实测（`bbc1950` / `1934179`） |
| 2026-12-20 | Antigravity 核验分支 | 固化真相源文件 `网上收集数据/交叉核验总表-2026-12-20.md` + 阶段 3 P1 首篇 `G-19`《Why "5000" Isn't Break Strength — and Why Lifting Chains Aren't Lashing Chains》 | `/guides/why-5000-not-mbs-and-lifting-chains-not-lashing-chains/` | 已核查 | 已推送上线（`1c9b071`） |
| 2026-12-20 | Antigravity 核验分支 | 阶段 3 P1 第 2 篇 `G-20`《What Major Lashing Manufacturers Don't Print in Catalogs (MBS, Gear Teeth, GSM & Throat Opening)》 | `/guides/what-lashing-manufacturers-omit-from-catalogs-mbs-teeth-gsm-throat/` | 已核查 | 已推送上线（`e2eb5d7`） |
| 2026-12-21 | Antigravity 核验分支 | 阶段 3 P1 第 3 篇 `G-21`《Why One-Way Container Lashing Uses CTU Code, DNV-GL & AAR Instead of EN 12195-2》 | `/guides/why-one-way-container-lashing-uses-ctu-code-gl-aar-not-en-12195-2/` | 已核查 | 已上线实测（`458df96` / `22fc313`） |
| 2026-12-13 | Gemini | 8 个 `Rigging & Lifting` 术语 JSON（`T-19`~`T-26`） | `/glossary/[slug]/` | 已核查 | 已上线 |
| 2026-12-14 | Gemini | 10 个高频规格参考页 `S-01`~`S-10`（5 吊装带/链条 + 5 捆绑带/链条） | `/calculators/[slug]/` | 已核查 | 已上线 |
| 2026-12-26 | Antigravity 分支 | 方案 A 第一批 3 篇权威标准速查页（`EN 12195-1` / `EN 1492-1` / `FMCSA 49 CFR 393`） | `/standards/en12195-1/`、`en1492-1/`、`fmcsa-393/` | 已核查 | 已上线实测（`2ea9975` + `ac1eebb`，5/5 PASS） |

---

## 4. 待办队列与阶段里程碑（2026-12-21 更新）

- [x] **前置定时发布（`2026-12-15`）**：待排期长文 `G-08`~`G-13` 已全部自动释放上线
- [x] **GSC 站点地图核查（`2026-12-22`）**：`sitemap-index.xml` 状态成功，已发现 **95 页**（仅 `G-21` 待抓取）
- [x] **PageSpeed 跑分基线留档（`2026-12-22`）**：首页 Mobile **`99 / 100 / 100 / 100`** + Agentic Browsing **`3/3`**（LCP `1.7 s` / CLS `0.001`）
- [x] **SEO & AI 搜索专项 P0 全量修复（`2026-12-22`）**：孤立页清零、`04` 精选区、`/guides/` 倒序置顶、`404` noindex、`og-default.jpg` 全站 OG、`/llms.txt` 补齐 96/96、Title/Description 超长清零
- [x] **权威标准库第一批（`2026-12-26` 上线，破 100 页）**：新增 `/standards/en12195-1/`、`en1492-1/`、`fmcsa-393/`（含 SVG 与实拍图，`/llms.txt` 99/99），线上 5/5 复检通过
- [x] **实拍图第二批验收上线（`2026-12-26`）**：12 张去标精修 WebP 已合入 6 篇重点长文并推送上线（Obsidian 日志含完整可点击 URL 清单）
- [ ] **Bing 站点地图核查**：顺带确认 Bing Webmaster Tools 中 `sitemap-index.xml` 状态
- [x] **样本数据梳理（`2026-12-15`）**：完成 8 份标签样本 + 18 张规格表脱敏提炼，详见 `../docs/CATALOGUE_KNOWLEDGE_NOTES.md`
- [x] **阶段一（`2026-12-15` 提前完成）**：上线 2 篇标签 SVG 图解长文（`A1/G-14` 全球绑带标签解码 + `A2/G-15` `EN 1492-1` 吊装带标签解码）
- [x] **阶段二（`2026-12-15` 提前完成）**：上线集装箱软包装/充气袋（`B1/G-16`，已消掉 `Dunnage Air Bags` 待办）+ 棘轮/织带/端钩硬件采购（`B2/G-17`）+ 脱敏 WebP 产品实拍图
- [x] **阶段三（`2026-12-15` 提前完成）**：新增 8 条术语 JSON（`T-27`~`T-34`）+ 10 个高频规格页 JSON（`S-11`~`S-20`），`169bc3f` 质检上线，全站达 **83 页**
- [x] **行业基准 · 阶段 2 P0（`2026-12-20` 完成）**：Muse/Grok/Gemini 交叉核验清洗落地——升级全站 50 mm `STF` 三档基准预设 + 上线指南 `G-18`（`bbc1950` / `1934179`），全站达 **94 页**
- [x] **行业基准 · 真相源固化 & 阶段 3 P1 首篇 `G-19`（`2026-12-20` 已上线）**：导出 `网上收集数据/交叉核验总表-2026-12-20.md`；`G-19` 已推送至 `origin/main`（`1c9b071`），全站 **95 页**
- [x] **行业基准 · 阶段 3 P1 第 2 篇 `G-20`（`2026-12-20` 已上线）**：《官方不公布什么（MBS / 齿数 / GSM / 钩喉开口）》，已推送至 `origin/main`（`e2eb5d7`），全站 **96 页**
- [x] **行业基准 · 阶段 3 P1 第 3 篇 `G-21`（`2026-12-21` 已上线实测）**：《为什么一次性集装箱绑带用 CTU Code / DNV-GL / AAR 而不是 EN 12195-2》，全站 **97 页**，且已完成 `G-19`/`G-20`/`G-21` 线上 SVG 复检与 `npm run qa` 空行拦截（`22fc313` / `d7c5e3c`）
- [ ] **行业基准 · 阶段 3 术语补强（可选）**：按 `交叉核验总表-2026-12-20.md` 视需要补齐相关术语（如 `MSL`）
- [ ] **阶段四（`2026-12-25~2027-01`）**：上线 1–2 个月后测试 ChatGPT Search / Perplexity / Google AI Overviews 引用情况并留档

---
name: paper-motion
description: "制作中文信息图、循环 GIF、静态 PNG 和可编辑 HTML。用每行的开始时间和持续时间安排同步、错峰或接续播放，支持任务进度、数据对比、原理演示、动态连线和分步演示。Use for animated infographics, explainers and row timelines."
---

# 纸上动图

所有卡片共用一条时间轴。每行的 `delay` 是从整张图开始算的秒数，`duration` 是该行动画持续的秒数。起点相同就一起动，区间重叠就错峰，下一行从上一行的结束时间开始就能接续播放。只需设置时间，无需选择播放模式。完成后保持末态，不额外添加汇总行。

参考 [四行错峰动图](examples/timeline.json)、[三行同时开始](examples/parallel.json) 和 [时间轴说明](references/explain.md)。按用户材料替换标题、图标、数据、来源和角标。复现参考动图时先测每帧时长和各行变化区间，再对比首帧、重叠区间和末帧。

用随附的本地渲染器交付可直接播放的成品。无需模型 API、npm 安装或网络。要求 Node.js 18+、近期版本的 Edge / Chrome / Chromium，以及覆盖内容所用文字的系统字体。中文可用微软雅黑、苹方或 Noto Sans CJK SC。

## 工作方式

当用户要求演示原理、展示内部过程、解释算法如何运作时，先读 [原理演示指南](references/explain.md)，默认选 `"mode":"explain"`。用一个具体例子串联步骤，按需要选拆分、向量、定向连线、顺序传递或逐轮选择。需要在画面中解释步骤时，用卡片内的 `subtitle`。进度条下方仅保留可选的来源脚注。参考 [Transformer](examples/transformer.json) 和 [旁路缓存](examples/cache.json)。用户明确要普通数据卡片或提供了已有配置时尊重其选择。

1. 从用户材料提炼一个清楚的标题和 1–6 行要点，一般 3–4 行。保留数值、单位、基准、时间和限定条件。缺少数据时选文字或阶段标签，勿补造数字、来源或品牌。不同口径分开画。只在使用示例数据时标明为示例。
2. 在用户的输出目录创建 UTF-8 项目 JSON。下列命令中的 `ROOT` 指本文件所在的实际目录，执行时换成绝对路径。项目和成品均放在 Skill 目录外。
3. 运行渲染，检查返回的尺寸、帧数和文件。打开 PNG 或 GIF 查看中文、字号、单位和末帧。内容太长时精简或拆图，保留事实。输出前缀勿与输入同名，避免覆盖已有文件。
4. 交付 GIF、静态 PNG、可双击编辑的 HTML 和 JSON。若只要求单一格式，按要求导出。说明 HTML 可离线修改卡片、配色、顺序并重新导出。JSON 可作为下次修改的输入。

```sh
node "ROOT/scripts/render.mjs" "project.json" -o "output/figure"
node "ROOT/scripts/render.mjs" --demo -o "output/demo"
node "ROOT/scripts/render.mjs" "ROOT/examples/timeline.json" -o "output/timeline"
```

第一条用于自己的项目，后两条用于体验普通信息图和时间轴示例。支持 `--format check` 校验排版、`--format png`、`--format gif` 和 `--format all`。已有同名文件会被拒绝，确实需要替换时再使用 `--force`。找不到浏览器时将环境变量 `PAPER_MOTION_BROWSER` 指向可执行文件。无 Node 时用浏览器直接打开 `assets/paper-motion.html`，点击「打开 JSON」或在「JSON 源码」粘贴项目，应用后导出。

渲染 [Transformer 双头注意力示例](examples/transformer-multihead.json) 时，两行注意力头共用 `delay: 5.28` 和 `duration: 7.2`，从第 5.28 秒同步播放到第 12.48 秒。

```sh
node "ROOT/scripts/render.mjs" "ROOT/examples/transformer-multihead.json" -o "output/transformer-multihead"
```

## 选择主题

普通信息图和原理演示都可用根字段 `theme` 选择主题。省略时使用 `paper`（暖白），也可选 `ink`（浅蓝）、`dusk`（深色）或 `cima`（CIMA 淡彩）。离线 HTML 中可在「编辑卡片」的「配色」下拉框选择「CIMA 淡彩」，另存 HTML 或保存 JSON 会保留选择。

[中国免疫细胞图谱](examples/cima.json) 使用 `"theme":"cima"`。浅色卡片配深色文字，蓝、紫、粉、绿、杏、黄用于图标、数据条、步骤和底部进度条。进度条的颜色分段仅作装饰，播放时间由时间轴控制。

```sh
node "ROOT/scripts/render.mjs" "ROOT/examples/cima.json" -o "output/cima"
```

## 普通信息图格式

```json
{
  "title": "接口提速后，哪些指标有变化？",
  "badge": "性能测试",
  "source": "示例数据 · 同一压测环境",
  "theme": "paper",
  "rows": [
    {"type":"compare","icon":"clock","label":"P95 延迟","names":["优化前","优化后"],"values":[320,180],"unit":" ms"},
    {"type":"progress","icon":"target","label":"缓存命中率","value":86,"text":"命中率"},
    {"type":"trend","icon":"chart","label":"每分钟请求量","values":[120,136,134,161,180],"text":"120 → 180 次"},
    {"type":"steps","icon":"flow","label":"当前进度","items":["压测","灰度","全量"],"active":1}
  ]
}
```

`title` 和 `rows` 必填，`badge`、`source`、`theme` 可选。每行需要 `type` 和 `label`，图标 `icon` 可选。建议标题 18 个汉字以内，行标题 8 个字以内，全部文字为单行。普通信息图统一使用标准版式，无需填写 `layout`。画布宽 1080，高度按行数自动调整，普通信息图 4 行时为 809。普通信息图使用默认时间时每轮 75 帧、5.88 秒。

| type | 专用字段和含义 |
| --- | --- |
| metric | `"text":"8B 续训 1.7T Token"`。强调一个关键数字，色条是揭示动画，无数值刻度。 |
| compare | 同单位的两个非负数 `values`、两个名称 `names`、可选单位 `unit`。条长以二者最大值为满宽，顺序由输入决定，颜色不代表优劣。 |
| progress | `"value":65,"text":"已完成"`。0–100 的百分数，自动加 %。 |
| trend | 等间隔的 2–40 个数值 `values` 和结论 `text`。折线按最小值和最大值缩放，适合呈现走势。 |
| curve | `"shape":"quadratic","text":"计算量呈平方增长"`。仅作示意，支持 quadratic、linear、decay、plateau。勿作为实测曲线。 |
| steps | `items` 含 2–4 个短标签，`active` 为当前标签下标，可用 `emphasis` 指定需要强调描边的标签。下标从 0 开始。 |
| task | 自动显示等待、进度和完成状态。可用 `delay` 和 `duration` 标记实测或示例时间。 |
| note | `"text":"仅支持单卡验证"`。适合一句短结论。 |

支持 `code`、`hourglass`、`chip`、`server`、`chart`、`clock`、`target`、`check`、`doc`、`bolt`、`layers`、`flow`、`cohort`（人群）和 `dna`（遗传）图标。原理演示版式可混用以上卡片与五种原理演示组件。HTML 可修改每行时间，点击预览下方的时间条可跳到该行起点。

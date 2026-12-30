---
name: color-harmony
description: 为网页、图表、PPT 和信息图搭配 CIMA 淡彩。用户要淡彩配色、将 CIMA 六色映射到界面角色、导出对应 CSS 变量或检查这套配色的对比度时使用。
---

# CIMA 淡彩

仅提供 CIMA 一套。先确定承载信息的元素，再按角色分配色值。保留用户指定的内容、布局与品牌约束。只问配色时给出角色、HEX 和关键对比度；要求落地时把配色应用到目标文件。

[离线预览](assets/preview.html) 可直接打开，需与 [cima.css](assets/cima.css) 放在一起。程序读取 [cima.json](assets/cima.json)，颜色路径 `base.paper` 对应 CSS 变量 `--cima-base-paper`，其余同理。所有相对路径从本技能目录起算。

## 选色

- 背景用暖白 `base.paper`，中性卡片用白色 `base.card`，选区用浅青 `base.tint`。
- 标题和正文用 `base.ink`，注释用 `base.muted`。彩色卡片用 `cards` 浅底配同名 `text` 深色数字。六色实底统一用 `base.ink`。
- 装饰分隔线用 `base.border`，数据条底轨用 `base.track`。控件边界、焦点环和有意义的图形轮廓用深色，核对相邻两侧。
- 主按钮或趋势线用 `base.primary`，次强调或趋势点用 `base.secondary`。按钮可配白字，趋势点与线相接时加白色间隔。标签用黄底深字。

| accents 键 | 固定强调色 | cards 卡片 | text 数字 |
|---|---|---|---|
| blue 蓝 | #94D7EA | #EFF9FC | #205E78 |
| purple 紫 | #B39DCB | #F5F1FA | #67427F |
| pink 粉 | #FADAE7 | — | — |
| leaf 绿 | #93C594 | #F1F8F0 | #37664B |
| apricot 杏 | #EAB883 | #FFF3ED | #8B492E |
| yellow 黄 | #F3F0B9 | — | — |

## 跨场景复用

- **图表**。四类数据条按 `fills` 从 `accents` 取蓝、紫、绿、杏。条形用同名深色描边，数值放在白底条外，直接标类别。跨图保持同类同色，连续量用长度或位置表达。
- **网页**。引入 CSS 后，活动页用暖白背景、白色主卡、深青报名按钮。四个分区按上表配卡片和人数。步骤按 `steps` 取黄、粉、蓝、绿，用编号和深色轮廓标明当前项。
- **PPT**。沿用网页的分区映射，将标题和结论放在暖白底上，右侧放白底图表。导出时用 JSON 的 HEX 实色，复核投影下的图形边界。

## 扩展与核验

仅在缺少悬停、浅底或深色变体时扩展。把最近的强调色转为 OKLCH，固定色相 H，浅底提高 L 并减小 C，深色逐步降低 L。若超出 sRGB，先降低 C 至入域。另命名派生色，保留六个原值。网页浅底示例为 `oklch(from var(--cima-accents-pink) 97% calc(c * 0.4) h)`。

用 Node.js 运行 [contrast.mjs](scripts/contrast.mjs)，无第三方依赖。无参数检查预设组合，指定前景、背景可检查实际输出。透明层先与背景合成，渐变取最差位置。按 WCAG AA，正文至少 4.5∶1，大字（18 pt 或粗体 14 pt 起）及必要图形边界至少 3∶1。脚本按原始比值判定，未达标返回 1。

```sh
node scripts/contrast.mjs
node scripts/contrast.mjs "#1F3143" "#94D7EA"
node scripts/contrast.mjs "#205E78" "#E5E9ED" 3
```

例如蓝色实底配白字只有 1.595∶1，换为 `base.ink` 可达 8.341∶1。调整后复测实际色对，并保留文字、形状或编号等辅助标识。

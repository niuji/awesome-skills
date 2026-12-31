---
name: color-harmony
description: 为网页、图表、PPT 和信息图搭配颜色，默认保留 CIMA 淡彩。用户需要主题切换、深色模式、分类配色、顺序或发散色阶、CSS 变量、HEX 或对比度检查时使用。
---

# 配色主题与数据色阶

先保留用户指定的主题、品牌色、内容和布局。未指定时默认 CIMA，需要推荐时按任务选一套并说明理由。一页先用纸面、正文和一个主强调，第二强调只留给明确的对照。只问配色时给主题 ID、角色、HEX、图例和关键对比度。要求落地时应用到目标文件。

[离线预览](assets/preview.html) 与同目录两份 CSS 一起打开。用同一场城市阅读节比较主题，点色块复制。[研究与边界](references/research.md) · [验证记录](references/verification.md)

| ID 与名称 | 推荐 | 避免 |
|---|---|---|
| `cima` CIMA 淡彩 | 活动页、亲子信息图 | 密集细线图 |
| `ink` 墨蓝学术 | 研究报告、长文与论文答辩 | 需要多块鲜艳底色的海报 |
| `pine` 松林自然 | 生态监测、户外指南 | 绿色已专指通过状态的审批页 |
| `clay` 陶土暖纸 | 人文展签、编辑型 PPT | 需中性白底比色的商品图录 |
| `duo` 蓝橙对照 | 两组实验、相对目标差值 | 无基准的多级排序用双色分叉 |
| `polar` 极夜深色 | 暗室看板、夜间大屏 | 白纸打印、强光投影 |

## 从请求到角色

1. 先问数据在表达什么。比较类别时固定类别映射，表示多少时用顺序色阶，只有偏离明确基准时才用发散色阶。
2. 按用户要求、媒介和观看环境选主题。先配背景、文字和主操作，再给数据分色，保留直接标签。最后对照实际底色和显示尺寸复核。

例如「做一页 A/B 实验汇报，对比两组转化率」选 `duo`。白卡 `#FFFFFF` 上用 `#152032` 标题，A 组蓝条 `#074EB2`、B 组橙条 `#AF4700`，条外直标组名和百分比。两组按类别分色，用条长表示转化率。只有改画「较目标的百分点差」才用 `duo.diverging`，以 0 为中心。

## 调用

相对路径从本技能目录起算。网页加载 [themes.css](assets/themes.css)，在容器设置 `data-harmony`，切换只改该属性。相邻或嵌套容器可独立取值。新接口须显式写 ID，默认写 `cima`。旧接口仍直接加载 [cima.css](assets/cima.css)，[cima.json](assets/cima.json) 的 `base.paper` 对应 `--cima-base-paper`。

```html
<link rel="stylesheet" href="assets/themes.css">
<section data-harmony="polar" style="background:var(--ch-ui-paper);color:var(--ch-ui-ink)">
  夜场预约
  <button style="background:var(--ch-ui-primary);color:var(--ch-ui-on-primary)">选择时段</button>
</section>
```

图表、PPT、信息图从 [themes.json](assets/themes.json) 按 ID 取 HEX。例如 `node -p "require('./assets/themes.json').duo.diverging"`。用墨蓝做答辩时，母版背景取 `ink.ui.paper`，标题取 `ink.ui.ink`，结论取 `ink.ui.primary`。数组从 0 起，CSS 从 1 起。

- `ui` 中 paper、card、tint 是页面、卡片、选区底色，ink、muted 用于正文和注释。primary 实底配 on-primary，secondary 用于次强调文字。border 只作装饰，track 用作底轨。极夜单独配浅按钮和深字。
- `category` 按类别绑定四种条色，如 `duo.category[0]` 对应 `--ch-category-1`。蓝橙实验组对照只用前两色，直接标组名并区分点形、线型。跨图锁定映射，勿按排序重新着色。
- `sequential` 从低到高五级，图例标 0%、25%、50%、75%、100%。浅主题逐级变暗，极夜逐级变亮。例 `--ch-sequential-3` 为中档。
- `diverging` 从负到正，例为实际减目标，−40、−20、0、+20、+40 人，`--ch-diverging-3` 表示达标。按实际量程标单位和分界。无有意义的中点时用顺序色阶。
- 色阶用于填色。数字放在卡片底上，补充符号、长度或纹理，尤其不能只靠红绿。检查实际尺寸和灰度效果，必要边界逐对验算。勿把界面强调色自动当成数据等级。

运行 `node scripts/verify.mjs` 校验所有主题。编辑 JSON 后用 `node scripts/verify.mjs --write` 重新生成 themes.css，再复核预览与实际成品。

## CIMA 兼容用法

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

### CIMA 跨场景复用

- **图表**。四类数据条按 `fills` 从 `accents` 取蓝、紫、绿、杏。条形用同名深色描边，数值放在白底条外，直接标类别。跨图保持同类同色，连续量用长度或位置表达。
- **网页**。引入 CSS 后，活动页用暖白背景、白色主卡、深青报名按钮。四个分区按上表配卡片和人数。步骤按 `steps` 取黄、粉、蓝、绿，用编号和深色轮廓标明当前项。
- **PPT**。沿用网页的分区映射，将标题和结论放在暖白底上，右侧放白底图表。导出时用 JSON 的 HEX 实色，复核投影下的图形边界。

### CIMA 派生色

仅在缺少悬停、浅底或深色变体时扩展。把最近的强调色转为 OKLCH，固定色相 H，浅底提高 L 并减小 C，深色逐步降低 L。若超出 sRGB，先降低 C 至入域。另命名派生色，保留六个原值。网页浅底示例为 `oklch(from var(--cima-accents-pink) 97% calc(c * 0.4) h)`。

## 各主题的对比度核验

用 Node.js 运行 [contrast.mjs](scripts/contrast.mjs)，无第三方依赖。无参数检查 CIMA 原预设，指定前景、背景可检查任意主题。透明层先与背景合成，渐变取最差位置。按 WCAG AA，正文至少 4.5∶1，大字（18 pt 或粗体 14 pt 起）及必要图形边界至少 3∶1。脚本按原始比值判定，未达标返回 1。

```sh
node scripts/contrast.mjs
node scripts/contrast.mjs "#1F3143" "#94D7EA"
node scripts/contrast.mjs "#205E78" "#E5E9ED" 3
```

例如蓝色实底配白字只有 1.595∶1，换为 `base.ink` 可达 8.341∶1。调整后复测实际色对，并保留文字、形状或编号等辅助标识。

# 研究如何影响选色

论文帮助选择方法。主题名、HEX、级数与建议场景是本技能的设计选择，未经这些研究逐套验证。颜色与情绪的联想会受受众和语境影响。

## 从色板到页面

- Peter O’Donovan、Aseem Agarwala、Aaron Hertzmann（2011），[Color Compatibility From Large Datasets](https://dgp.toronto.edu/~donovan/color/colorcomp.pdf)，ACM Transactions on Graphics 30(4)，SIGGRAPH，图 8。在线五色组合到最近色相模板的距离和评分关联很弱。评分任务无法直接预测页面可读性。因此保留 CIMA 六色供选择，正文、实底按钮和图形分配独立角色，用同一阅读节页面对照，避免按互补关系自动给色板打分。
- Sharon Lin、Julie Fortuna、Chinmay Kulkarni、Maureen Stone、Jeffrey Heer（2013），[Selecting Semantically-Resonant Colors for Data Visualization](https://idl.cs.washington.edu/files/2013-SemanticColor-EuroVis.pdf)，Computer Graphics Forum 32(3)，EuroVis。实验中，符合类别语义的配色在部分读图任务上比标准色板更快。图像样本、类别和受众都会限制外推。松林主题可把植被分给第三色、河流分给第一色。先核实行业约定，再保存类别到色号的映射，排序或翻页时沿用。
- Danielle Albers Szafir（2018，2017 在线发表），[Modeling Color Difference for Visualization Design](https://cmci.colorado.edu/visualab/papers/colordiff_vis2017.pdf)，IEEE Transactions on Visualization and Computer Graphics 24(1)，图 1 及三组实验。点、条、线的大小与形状影响色差辨识。大色块的表现不能保证小点可辨。蓝橙双线采用实线圆点与虚线方点，末端直接标组名。在成品尺寸复核，必要时加粗或拆图。预览用条长和数字双重编码。

## 图例与可读性

[ColorBrewer 的方案说明](https://colorbrewer2.org/learnmore/schemes_full.html) 区分无序类别、连续等级和有关键中点的两侧偏差。此处将制图指南用于离散图例。极夜有意反转顺序明度，明示低高。单调只检查相对亮度方向，不保证感知等距、两侧视觉权重相等或插值后仍适用。

网页依据 W3C [WCAG 2.2 1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum) 检查普通文字 4.5∶1 和大字 3∶1，[1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast) 检查辨识控件、状态和理解图形所需的视觉信息相对相邻颜色 3∶1。纯装饰线无此用途。浅色块边界若必需就另加合格轮廓。[1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color) 要求颜色之外的可见提示。数值检查和灰度预览均不能保证所有色觉条件下可辨，也不能证明整个页面符合 WCAG。PPT 和印刷品需单独打样。

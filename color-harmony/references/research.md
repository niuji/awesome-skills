# 研究如何影响选色

论文帮助选择方法。主题名、HEX、级数与建议场景是本技能的设计选择，未经这些研究逐套验证。颜色与情绪的联想会受受众和语境影响。

## 近色能协调，能否分得清？

Karen B. Schloss、Stephen E. Palmer（2011）在 [Aesthetic response to color combinations: preference, harmony, and similarity](https://doi.org/10.3758/s13414-010-0027-0)（Attention, Perception, & Psychophysics 73）中区分色对和谐、整组喜好与特定背景上的前景喜好。实验中，色相越接近，色对通常越协调，整组喜好还更受明暗对比和单色偏好影响。由此让 CIMA 亮色版绘本条用浅蓝填充、深蓝描边。色对实验无法保证读者能看清边界，描边还要对填充和底轨分别验算。

- Peter O’Donovan、Aseem Agarwala、Aaron Hertzmann（2011），[Color Compatibility From Large Datasets](https://dgp.toronto.edu/~donovan/color/colorcomp.pdf)，ACM Transactions on Graphics 30(4)，SIGGRAPH，图 8。在线五色组合到最近色相模板的距离和评分关联很弱。评分任务无法直接预测页面可读性。因此保留 CIMA 六色供选择，正文、实底按钮和图形分配独立角色，用同一阅读节页面对照，避免按互补关系自动给色板打分。

## 给类别分色

Connor C. Gramazio、David H. Laidlaw、Karen B. Schloss（2017）在 [Colorgorical: Creating discriminable and preferable color palettes for information visualization](https://pubmed.ncbi.nlm.nih.gov/27875168/)（IEEE TVCG 23(1)）中分别评估区分度与偏好，展示二者之间的取舍。相近色适合同一条的填充和描边，若用四种近蓝代表四间书房却可能混淆。因此 CIMA 分类横跨蓝、紫、绿、杏并直标类别。群体平均评分无法保证个体辨识。

- Sharon Lin、Julie Fortuna、Chinmay Kulkarni、Maureen Stone、Jeffrey Heer（2013），[Selecting Semantically-Resonant Colors for Data Visualization](https://idl.cs.washington.edu/files/2013-SemanticColor-EuroVis.pdf)，Computer Graphics Forum 32(3)，EuroVis。实验中，符合类别语义的配色在部分读图任务上比标准色板更快。图像样本、类别和受众都会限制外推。松林主题可把植被分给第三色、河流分给第一色。先核实行业约定，再保存类别到色号的映射，排序或翻页时沿用。
- Danielle Albers Szafir（2018，2017 在线发表），[Modeling Color Difference for Visualization Design](https://cmci.colorado.edu/visualab/papers/colordiff_vis2017.pdf)，IEEE Transactions on Visualization and Computer Graphics 24(1)，图 1 及三组实验。点、条、线的大小与形状影响色差辨识。大色块的表现不能保证小点可辨。蓝橙双线采用实线圆点与虚线方点，末端直接标组名。在成品尺寸复核，必要时加粗或拆图。预览用条长和数字双重编码。

## 图例与可读性

**何时换色阶？** Mark Harrower、Cynthia A. Brewer（2003），[ColorBrewer.org: An Online Tool for Selecting Colour Schemes for Maps](https://doi.org/10.1179/000870403235002042)，The Cartographic Journal 40(1)。制图方案随数据关系、等级数和输出环境选择。借用[三类图例](https://colorbrewer2.org/learnmore/schemes_full.html)，书房用分类色，预约率用顺序色，较目标人数的差值才用以零为中心的发散色。五级是本例的取舍，地图指南没有规定网页必须分五级。

**极夜为何标明低高？** K. B. Schloss、C. C. Gramazio、A. T. Silverman、M. L. Parker、A. S. Wang（2019），[Mapping Color to Meaning in Colormap Data Visualizations](https://schlosslab.discovery.wisc.edu/wp-content/uploads/2018/09/SchlossGramazioSilvermanParkerWanginPress.pdf)，IEEE TVCG 25(1)。没有透明感变化时，受试者倾向把深色理解为更多，即使背景很暗。若色阶看起来像透明度渐变，更不透明的一端也会被解读为更多。极夜及其余五套暗色版用亮端突出高预约率，暗底本身不能保证这一解读。保留「低 0% → 高 100%」图例及数值，跨底色时保留数据索引与正负方向，同步更新色块和刻度，避免沿用旧图例。

**为什么不套彩虹？** Fabio Crameri、Grace E. Shephard、Philip J. Heron（2020），[The misuse of colour in science communication](https://doi.org/10.1038/s41467-020-19160-7)，Nature Communications 11。非均匀渐变可能突出虚假边界，红绿变化在部分色觉条件或灰度输出下会损失信息。松林监测图用单向明度配数值，并在灰度下检查。脚本只验证相对亮度单调，不保证感知等距、色觉无障碍或插值后仍适用。

网页依据 W3C [WCAG 2.2 1.4.3](https://www.w3.org/TR/WCAG22/#contrast-minimum) 检查普通文字 4.5∶1 和大字 3∶1，[1.4.11](https://www.w3.org/TR/WCAG22/#non-text-contrast) 检查辨识控件、状态和理解图形所需的视觉信息相对相邻颜色 3∶1。纯装饰线无此用途。浅色块边界若必需就另加合格轮廓。[1.4.1](https://www.w3.org/TR/WCAG22/#use-of-color) 要求颜色之外的可见提示。数值检查和灰度预览均不能保证所有色觉条件下可辨，也不能证明整个页面符合 WCAG。PPT 和印刷品需单独打样。

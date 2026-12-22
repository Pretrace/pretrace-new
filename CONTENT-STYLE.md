# Pretrace 网站文案规范（Content Style Baseline）

适用于 pretrace.com 全部页面。新页面先过这份规范，再进 HTML。

## 1. 语气基线

B2B 工程公司技术文档的调子：陈述式、名词短语为主、信息密度高、不问句、不喊口号。
读者是采购、集成商、车队运营和 OEM 项目负责人，他们需要判断“这东西能不能用在我的场景里”，不需要被激励。

## 2. 标题层级

| 层级 | 规则 | 示例 |
| --- | --- | --- |
| Title | 可以含 GPS / 品类词，服务于搜索 | `TC58 OBD Tracker (4G GPS) | Pretrace` |
| H1 | 产品名 + 类别，不堆网络 / GPS / 参数 | `TC58 OBD Tracker`、`TC86 Industrial Asset Tracker` |
| H2 | 名词短语，或 `X vs Y` | `TC58 Applications`、`TC86 Variants: N, Q, S`、`TC58 vs TC58 Pro` |
| H3 | 卡片名，2–4 词 | `Standard Features`、`Optional Integration`、`Firmware Customization` |
| eyebrow | 一个词或极短短语，不与同级 H2 重名 | `Overview`、`Applications`、`Adaptation`、`Technical Data` |

GPS 的出现位置：Title、Meta description、Lead 第一句、正文技术描述（GNSS 星座、频段、天线）。
GPS 不出现的位置：主导航与下拉、H1、H2、页脚产品列。

## 3. 段落

- Lead 三段顺序：是什么 → 核心差异 → 适用场景。第一句必须能独立说清产品类别。
- 正文少用破折号后的口语补充；一句话只承载一个判断。
- 参数按客户决策顺序排（安装方式 → 供电 → 续航 → 定位 → 网络 → 接口），不按数据表顺序。

## 4. CTA

- 一个区块一个按钮。
- 标题陈述动作对象，不用营销短句：`Request a TC86 Quote`、`Request a Volume Quote`、`Request an Engineering Review`。
- 按钮文字与区块标题一致；产品页带型号。
- 标题下补一句“你会收到什么”：`Tell us the model, quantity and destination country. We reply with sample and volume pricing.`

## 5. 禁止清单

| 类型 | 禁止 | 改写方向 |
| --- | --- | --- |
| 问句标题 | `TC58 or TC58 Pro?`、`Which TC86 Variant Is Right for You?`、`Interested in the TC86?` | `TC58 vs TC58 Pro`、`TC86 Variants: N, Q, S`、`Request a TC86 Quote` |
| 口号 / 三段式 | `Plug In. Track. Protect.`、`Protect Your Car in Style`、`Build a Smarter Fleet` | 直接删除，只留动作标题 |
| 数字结构 | `Three Kinds of Buyer`、`Five Stages`、`Three Ways to Start`、`Two Devices…` | `Who We Work With`、`From Requirement to Production Coordination`、`How Projects Start` |
| 口语 / 演讲腔 | `Where the TC59 Works`、`TC86 in the Field`、`Every Trip, Automatically Recorded`、`nobody watches` | `TC59 Applications`、`TC86 Deployment: …`、`TC58 Pro Journey Data`、`unmonitored` |
| AI 对称句 | `What Each One Is Actually For`、`Not the Chipset`、`Not a Login to Ours` | 名词短语，去掉对偶结构 |
| 模板流水账 | `Key Features`、`Successful Case`、`Explore More Trackers`、`Need a sample or a volume price?` | `Features`、`Deployment Example`、`Related Trackers`、`Samples and Volume Pricing` |
| 全站一字不差的 H2 | 五页同一条 `Built for Standard Tracking. Designed for Integration.` | 每页带型号：`TCxx Adaptation Options` |
| 拟人 / 口语动词 | `survives wash-down bays`、`actually moves`、`hold a fix`、`stay powered` | `is rated for`、`moves`、`maintain a position fix`、`remain powered` |
| 未确认事实 | `A Tracker Designer and Manufacturer in Shenzhen` | 写已核实的能力（设计、固件、平台），制造模式未确认前不自称工厂 |

## 6. 词汇表

| 不用 | 用 |
| --- | --- |
| survives wash-down bays | is rated for wash-down bays |
| nobody on site to check | unattended sites |
| nobody watches | unmonitored |
| hold a fix | maintain a position fix |
| actually moves | moves |
| Sensor-ready | Sensor-capable |
| Successful Case | Deployment Example |
| stay powered while working | remain powered during operation |
| no wiring and no installer visit | no wiring or workshop visit |
| Integration-Ready Features | Optional Integration |
| Key Features | Features |
| Explore More Trackers | Related Trackers |

## 6.5 页面角色与内容归属（定调版）

| 页面 | 唯一角色 | 不承担 |
| --- | --- | --- |
| `/` 首页 | 公司是谁 + 标准品 / 定制双路径入口 | 完整规格、行业细节 |
| `/products` | 产品导航层 | 抢首页 / Solutions 关键词 |
| `/products/tcXX-…` | 选型 + 规格 + RFQ | 行业解决方案长文 |
| `/solutions` | 按应用分流 | 产品参数表 |
| `/solutions/…` | 行业问题 + 配置建议 + 部署限制 | 完整规格表 |
| `/services` | 工程能力 + 合作模式 + 流程 | 产品参数 |
| `/services/white-label-…` | 平台能力 + 白标范围 | 硬件规格 |
| `/contact` | 转化入口 | 关键词覆盖 |
| `/about` | 公司身份 + 制造模式 + 认证 + 历史 | 产品选型 |

内容只在一页详写：制造身份、混合生产、CE/IP 认证 → `/about`；规格表与变体 → 产品页；行业问题与配置 → Solutions 应用页；工程能力与流程 → `/services`；平台功能与白标范围 → White-Label；案例 → 产品页放 1–2 个短例、Solutions 放行业案例、About 放里程碑；询盘表单只在 `/contact`。

## 6.6 全站统一口径

| 主题 | 统一表述 |
| --- | --- |
| 定位 | GPS Tracking Devices & Tailored Solutions Provider |
| 品牌主张 | Reliable Products. Flexible Development. |
| 制造身份 | Manufacturer of record for CE and IP testing（对规格、合规、质量负责） |
| 生产安排 | Small volumes produced in-house; volume orders produced with qualified manufacturing partners under Pretrace production coordination |
| GPS / GNSS | GPS 用于 Title、Meta、lead 第一句、商业入口；GNSS 用于技术描述与规格表 |
| OEM / ODM | 客户采购与合作模式，正文可用，标题不用 |
| 标准品 / 定制 | 两条并列路径：标准品可直接采购，适配开发是独立工程服务 |
| 白标承诺 | Your platform can be presented under your brand；全流程可兑现才用 never see Pretrace |
| 电池 / 精度 / IP / 温度 | 数字必须同屏条件：报告频率、天空视野、温度范围、测试深度 |
| ATEX | Client-led certification，Pretrace 只提供硬件配置支持 |
| 案例数字 | 必须可核实；8,000+ 须带年份、代际、用途、授权说明 |

## 7. 交付前自检

1. 页内 H1 是否只有一个，且是产品名而不是关键词串。
2. 页内是否有重复 H2；相邻两页是否有完全相同的 H2。
3. 标题里是否还有 `?`、`.` 分段口号、`Three/Two/Five + 名词`。
4. 导航、H1、H2 是否出现 GPS。
5. 每个 CTA 区块是否只有一个按钮，且标题与按钮文字一致。
6. 新增数值是否来自数据表或测试记录，没来源的写“按型号与目的地报价”。

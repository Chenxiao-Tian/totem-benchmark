# 商业接入工程验收 v1.5.0rc1

本轮按“未达标部分达到可商业化应用程度”提高验收要求。当前用户已确认 **Totem 尚无接口**。因此本版交付可运行的评测工程、独立审阅交接和严格证据门禁；真实 Totem 效果、正式人审和生产部署验收仍缺实际证据。版本是 release candidate，不是商业上线认证。完整历史题单、gold、评分策略与旧证据不被改写。

下列新增门禁是本轮针对商业应用目标制定的工程要求，不能回写成原会议已经承诺的数量、SLA 或团队决议。原需求来源仍见 [会议需求矩阵](meeting/MEETING_REQUIREMENTS.md)。

## 1. 一条命令得到可核查交付

```bash
python3 -m unittest discover -s tests -v
python3 scripts/run_commercial_readiness.py --out local-runs/commercial-new
```

第二条命令必须使用新目录。生成的 `index.html` 是维护者入口，包含：

| 产物 | 已实现行为 | 证据界限 |
| --- | --- | --- |
| meeting/ | 完整四部分复演、清单、哈希与共同来源核验 | 新复演不冒充历史运行 |
| static_handoff/ | 3 份去重公开世界、通用任务协议、空白 Context 表、完整导出摘要 | 只有 reviewer_world_only 可交首次审阅者 |
| temporal/ | 10 个私有协调会话，每个只导出第 0 个观察点 | 后续必须收到实际答卷，不能预生成参考记忆 |
| campaigns/ | 两域分别运行，共 12 次额外工程 attempts（改期 9 次、报销 3 次） | 与会议原复演的 12 次分开，不增加独立题数 |
| policies/ 与 audits/ | 运行前冻结工程策略，逐文件、SQLite、轨迹、判分重放审计 | 示例是公开开发集烟测，不是商业 SLA |
| negative_control_not_product | 证明诊断控制不能作为产品验收通过 | 必须为 blocked；不构造虚假真实调用 |
| restore_checks.json | 复制关闭的证据快照后，按相同锚点重新只读审计 | 本地恢复演练；没有宣称生产灾备达标 |
| HASH_MANIFEST.json | 本次完整文件集与字节摘要 | 需要协调方另行保留摘要；哈希不认证作者 |

根目录、协调者 session、完整证据包均含答案或私有状态。首次审阅者仅收到对应公开包；公开仓库现有题目不是保密 holdout。

## 2. 已关闭的工程缺口

### 外部调用边界

外部 stdio 适配器在 **POSIX** 环境使用同一运行器；每条 stdout/stderr 流最多保留 2,000,000 字节，执行期间一旦超限便终止进程组。单调时钟限制整个进程等待；终止后最多增加 1 秒回收等待，不无界等待子进程持有的管道。记录观察到的字节、实际保留字节、各自摘要、退出码、终止原因和完整性；截断前缀不称为完整输出。

HTTP 模板继续拒绝重定向与 URL 中的凭据，禁用隐式环境代理，验证 JSON/UTF-8/未压缩响应并限制响应体。独立 urllib 的 DNS/响应头阶段依赖外层进程期限，因此接入时从 campaign/CLI 运行该适配器。它仍是**传输模板**，没有内置真实 Totem 地址，不能取消远端已开始的工作或保证停止计费。

严格 JSON 拒绝重复键、NaN/Infinity、`1e999` 等溢出数字和过深结构。错误摘要不回显原始 stderr 或敏感命令；保留的原始 stdout/stderr 仍是私有资料，不能当作已脱敏内容发布。

### 独立语义复核

静态包增加完整通用语义和字段约束，并核验顶层 finished、分区实际结果、闭合公开 schema 和内容派生 task ID。仅重新计算摘要不能把失败状态或未知字段包装成正常交接。

时间层使用 [顺序审阅工具](TEMPORAL_REVIEW_HANDOFF.md)。流程为 create → export 当前点 → submit 原始答卷 → 下一点 → 全部封存 → reveal。每次提交生成 UTC 回执和 SHA-256，后续必须提供协调方外部保留的上一回执摘要。工具验证事件可见性和本人记忆流转；不认证审阅者身份，不把程序测试计为人审。

### 证据门禁

安装后的入口为 `totem-evidence-audit`：

```bash
totem-evidence-audit --source FROZEN_CAMPAIGN \
  --manifest-sha256 COORDINATOR_RETAINED_SHA256 \
  --policy PREDECLARED_POLICY.json --out NEW_AUDIT.json
```

不要从待审材料自行计算“可信锚点”并据此声称其已独立认证。首次生成的 manifest 摘要应由协调方在独立记录中保留；审计核对该锚点、准确文件集合和所有摘要。门禁拒绝 symlink、额外/缺少文件、错误绑定及活跃 WAL 快照。

门禁进一步核对 config/suite/summary/pairs、全部 attempt/run 账本、只读 SQLite 内容、公开输入、Context 和 execution，并使用固定 evaluator 重放评分。适配器必须保留 stdout/stderr/stdio 回执，解析后 Context/telemetry 与记录一致；token 预算标签和工具调用数重新计算。成功运行不能丢失原始调用证据后仍被视为完整。

质量策略严格绑定 campaign config 和 suite，声明时间必须早于运行。策略选择目标组、最低公开世界数/重复数、完整通过率、最大未评分率、零 critical failure、延迟和成本限制。未知用量保持 null；需要成本门限时，缺失值会阻止通过。公开世界数量不认证语义独立性，重复运行也不增加独立样本量。

产品范围另要求真实产品模式、完整已评分比较、C 组全部要求通过、预算已知且未超、请求回执存在。目标组质量门限与 A/B/C 公平性、人工 Oracle 真实性仍是不同判断。框架不会因为传入 `scope=product` 就认证服务身份。

| 退出/结果 | 含义 |
| --- | --- |
| exit 0 / engineering_pass | 当前有限工程策略和证据完整性通过 |
| exit 0 / external_acceptance_required | 产品范围的机器检查通过，仍需外部签核；不是商业批准 |
| exit 2 / blocked | 格式、完整性、证据或质量门禁未通过 |
| commercial_release_approved=false | 始终保留；商业决定由有授权的人依据实际证据作出 |

产品策略模板见 [release_policy.product.template.json](../examples/release_policy.product.template.json)。空门限故意不能通过验证。产品负责人必须依据目标场景定义成功率、容忍失败率、延迟、成本、样本与重复方案，先冻结后运行；不能在看到成绩后把门槛调低。

## 3. 商业验收仍缺什么

| 验收项 | 当前事实 | 达成所需证据 |
| --- | --- | --- |
| 独立语义校准 G1 | 工具和空白包就绪；独立人工评审 0 | 实际非作者审阅、曝光记录、原始答卷、分歧裁决、版本冻结；独立新增材料及来源/隔离证明 |
| 真实产品验证 G2 | 用户确认没有接口；真实调用 0 | Totem 版本/接口及请求记录、公平 Without 路径、真实人审 Oracle、共同资料/预算/模型条件和全部失败尝试 |
| 部署隔离 | 正常数据流受限；无恶意代码沙箱 | 在目标主机/容器实际验证访问控制、候选不能读取私有答案、网络边界及资源配额 |
| 可靠性和 SLO | 有限本地运行、超时负控、快照恢复通过 | 目标部署的容量、并发、长时间运行、故障恢复、保留与删除、预算及运营负责人验收 |
| 商业发布 | RC、Draft PR；未部署真实业务 | 上述证据与业务门限通过后的真实发布决定 |

没有接口不妨碍继续使用这套工程进行 Simulation 和候选接入准备；它确实妨碍现在声称 Totem 已被商业验证。对应缺口不会靠增加 mock 次数、把 null 改为零或自动填写真人签字解决。

## 4. 安装、接入与运营

安装 wheel 后可从仓库外调用 `totem-bench`、`totem-campaign`、`totem-context-http`、`totem-review`、`totem-evidence-audit`。CI 验证 Python 3.11/3.12；实际本次结果见 [验证报告](../reports/commercial_readiness/REPORT.md)，不能用旧版本的通过记录代替新提交。

后续真实接入遵守 [PRODUCT_HANDOFF](PRODUCT_HANDOFF.md) 的同源输入和公平对照契约。运营和恢复步骤见 [OPERATIONS](OPERATIONS.md)。本地 SQLite 仍是单次离线维护者运行的存储，不把它宣传为经过生产验证的多租户在线服务。

# 真实产品接入与A/B/C交接

适用引擎1.5.0rc1，原 campaign 契约保持 1.0。此文供产品接入同事按照现有代码完成真实测量。外部适配器运行器已加 POSIX 进程总期限、双流大小限制与捕获回执，HTTP 模板只在本地 mock 服务上测试。用户已确认当前没有真实 Totem 接口，当前没有真实 Totem 成绩。新增 [证据门禁](COMMERCIAL_READINESS.md) 和 [运营手册](OPERATIONS.md)；机器审计不能代替本文件要求的真实外部证据。

完整机器协议见[CAMPAIGN_PROTOCOL](CAMPAIGN_PROTOCOL.md)；任务语义见[TASK_SPEC](TASK_SPEC.md)；人工Oracle流程见[INDEPENDENT_REVIEW_PROTOCOL](INDEPENDENT_REVIEW_PROTOCOL.md)。

## 1. 接入方需要交付什么

| 交付项目 | 需要的真实信息或文件 | 当前状态 |
| --- | --- | --- |
| Totem接口 | 实际服务入口或本地可调用命令、请求/响应协议、支持的场景与失败语义 | 待产品方提供 |
| 访问与版本 | 运行环境中可用的凭据；产品build/release、模型及提示版本；本地实现文件摘要 | 待接入方提供；不把凭据写进仓库 |
| Without基线 | 实际可运行、同资料范围的检索/关联适配器；模型/提示和预算记录 | 待基线实现方提供并公平性审查 |
| Oracle | 每个不同公开task_id的world-only人工审阅Context、真实审阅人/时间、出处与摘要清单 | 待独立审阅；当前空白表单不是已审核Oracle |
| 服务证据 | 实际request ID、上游调用/检索/token/费用，含失败尝试；产品版本及服务日志关联 | 待真实调用后采集 |
| 实验设置 | 一域一套冻结题、精确policy、重复次数、操作权限、模型/提示、超时/重试/费用安排 | 模板可用；实际选择须冻结 |

不要把占位符、mock请求ID、规则解释器或虚构人员填成真实交付。人员和目标日期保持待指定，直至团队实际分配。

## 2. 三组如何形成公平比较

### A组：Without Totem

A使用真正的资料获取/检索/关联路径，从与B相同的获授权公开材料构造同一Context协议。它必须保留全部允许来源、时钟和权限，不能用`native_calendar`或`latest_message`这种刻意弱化的工程模式代表产品基线。

本期运行器把“上游信息准备”和“固定下游执行”分开：A适配器承担Without条件的信息准备，输出Context后交给同一固定控制器。固定下游本身不运行自由行动的LLM，也不会替A实现connectors检索。若目标是比较自由Agent从任意真实应用检索到完成任务的整段策略，需要另定义控制器和业务契约，不能把当前适配器比较包装成该结果。

在当前受控任务中，A/B均从冻结world里的原始资料快照读取。若接真实connectors，接入方应证明读取的是相同授权范围和观察时点的资料，记录获取开销，并保证没有额外长期记忆、隐藏缓存答案或不同数据版本影响可比性。允许产品使用额外历史记忆时，应另立明确实验条件，不能默认为同输入比较。

### B组：With Totem

B把同一公开world交给真实Totem，记录其构造Context的实际输入、输出、产品版本、模型/提示和上游代价，再交给同一固定控制器。不能在Totem失败时调用`reference`替答，也不能使用gold修正字段后只保留修正结果。重试与修正必须作为实际工作计入记录。

### C组：人工world-only Oracle

审阅者先只读公开world和通用协议，形成Context及出处，保存答案后再允许查看私有gold。C不能提前知道隐藏余位、台账、未来故障或最终时段。共享同一world的多个私有反事实实例必须使用同一个初始Oracle文件。

输出文件名为`TASK-….json`，内容是该场景完整Context。`review_manifest`绑定每个公开输入摘要、Oracle文件字节摘要、真实审阅人、带时区时间和公开来源ID。只有真实人工审核后才填写`status=human_reviewed`；结构校验不能证明审核实际发生。

## 3. 适配器的输入和输出

推荐`context_with_telemetry_v1`协议。运行器以单个公开world JSON写stdin，不使用shell启动command；stdout只能返回下列顶层结构，日志写stderr：

```json
{
  "context": {},
  "telemetry": {
    "input_tokens": null,
    "output_tokens": null,
    "model_calls": null,
    "retrieval_calls": null,
    "cost_usd": null,
    "request_id": null
  }
}
```

`context:{}`仅为格式示意，实际必须替换为完整且有效的改期或报销Context。未测量的用量填null，不能填0。计数为非负整数，费用为有限非负数，请求ID为服务返回的真实非空字符串；NaN、重复JSON键、负数及布尔计数被拒绝。适配器的用量始终标为`adapter_reported_not_authenticated`，需与服务回执核对。

如现有系统只输出Context，可使用`context_v1`，但用量均记未知。这种运行能产生正确性证据，不能支持完整成本比较。请求ID和费用只能记录服务实际提供的内容；无遥测的失败调用保持未知，并在上游服务账本中补充有来源的对账证据。

### 现有HTTP模板

[`totem_bench/http_adapter.py`](../totem_bench/http_adapter.py)通过POST发送**原始world对象**，不是`{"world":...}`包装。服务必须返回上述`context/telemetry`对象；现有服务协议不同则编写明确的转换适配器并冻结实现文件。

运行时由接入方安全注入`TOTEM_CONTEXT_ENDPOINT`及可选`TOTEM_CONTEXT_TOKEN`。campaign配置只列环境变量名称：

```json
{
  "kind": "adapter",
  "command": "/absolute/python /absolute/repo/totem_bench/http_adapter.py --timeout 25",
  "protocol": "context_with_telemetry_v1",
  "environment_keys": ["TOTEM_CONTEXT_ENDPOINT", "TOTEM_CONTEXT_TOKEN"],
  "artifacts": {
    "/absolute/repo/totem_bench/http_adapter.py": "替换为真实文件字节SHA256"
  }
}
```

这里的绝对路径和摘要是待替换字段，不是可直接提交的真实配置。使用绝对解释器/脚本路径，因为适配器从新的临时工作目录启动。HTTP的25秒只是示例，应与已冻结的外层超时一起选择；不是已协商服务级别。

模板要求HTTPS，拒绝URL中的用户名密码、query、fragment及重定向；可选token放Bearer请求头。只在显式`--allow-local-mock-http`且目标是数值loopback IP时允许HTTP，用于本地测试，真实产品调用不使用该模式。错误日志不输出服务响应正文、凭据或请求资料。候选输出/其他适配器日志仍需按实际内容管理，不能假设第三方程序不会写出敏感信息。

模板只允许闭合public-world字段，限制输入/响应至2MB，并检查遥测类型。它不自动发现Totem接口、不生成真实产品身份、也不实现Totem业务逻辑。

## 4. 配置、快照与控制条件

从[`examples/campaign_product.template.json`](../examples/campaign_product.template.json)复制配置到维护者的实验目录，用真实值替换占位符。该模板故意不能通过校验，以免空配置被当作完成接入。相对路径均以配置文件目录为基准。

需要逐项填写：

1. `purpose=product_evaluation`；真实campaign ID/version；已冻结的`suite_file/instances_dir/suite_sha256`；从suite读取精确`evaluation`。
2. A/B为外部`source.kind=adapter`；C为`context_files`；角色分别是`without_totem/with_totem/reviewed_oracle`。
3. 每组实际`system.id/version/model/prompt_sha256`。若A/B上游模型、提示或缓存策略不同，记录其原因及比较含义，不能声称运行器已自动控制一致。
4. A/B的`source.artifacts`包含实际本地实现及摘要，`provenance.implementation_sha256`指向其中一个；`evidence_refs`链接实际服务/构建/调用证据。
5. C的真实审阅清单；文件摘要与公开输入摘要相符，恰好覆盖该套件的所有不同公开world。
6. `repetitions`、`adapter_timeout_seconds`、`retry_budget`及token预算和缺失值政策。

产品来源声明固定使用`caller_supplied_not_authenticated`。文件摘要证明本地字节被固定，不能认证远端产品build；`evidence_refs`通过非空字符串校验也不能证明其指向的证据真实。接入方须把这些关联交给独立核查者。

### 预算的声明、校验与强制限制

| 条件 | 当前运行器做什么 | 接入方仍需做什么 |
| --- | --- | --- |
| `adapter_timeout_seconds` | 限制本地适配器进程等待时间；超时记attempt，POSIX终止进程组 | 确认远端服务是否取消工作/仍计费；本地kill不证明远端取消 |
| `retry_budget=0` | 当前只接受0，不自动对失败重试；新增运行另留attempt | 关闭或逐次记录SDK、网关及服务内部隐式重试；不能只汇总最后成功 |
| `token_budget` | 校验正整数或null；按上报input+output tokens事后标记within/exceeded/unknown | 在服务端实现实际token限额，核实用量和超额行为；引擎不逐token强制中断 |
| 模型、提示与产品版本 | 记录字段与本地实现摘要；运行前后检测本地文件变化 | 证明远端实际使用版本及是否发生路由/缓存/配置漂移 |
| 固定下游 | 只允许`none_fixed_controller`、提示摘要null；每次复制冻结环境 | 不能将此标签改成任意LLM就声称已支持自由Agent |
| 费用额度 | 接收并汇总有来源的cost_usd，缺失保持null | 由接入方设置服务侧费用限制及失败费用对账；引擎不强制美元上限 |

超出声明token预算的运行仍保留评分与证据，但不能用于“相同预算内表现”的正式比较；不能为了提高结果而删去这些attempt。未知用量不能作为预算已满足的证据。

## 5. 接入顺序与运行命令

先完成A/B各自的单次协议烟测，验证完整world投递、无私有材料、严格Context输出、真实请求回执和失败记录。覆盖聚餐成功/重试、会议应停止、报销修订/政策停止三类代表任务；小样例仅验证接入路径，不替代正式套件。

配置和C文件冻结后，从仓库根运行：

```bash
python -m totem_bench.campaign --config /absolute/product-rescheduling.json --out /absolute/new-rescheduling-run
python -m totem_bench.campaign --config /absolute/product-expense.json --out /absolute/new-expense-run
```

两个输出目录使用新的路径。真实A/B适配器必须由接入方实际安装并提供，命令示例不会自动创建它们。两域分别运行，各用一套精确评分策略；不能把不同领域的100分平均为“Totem统一能力分”。

每个实例和重复编号轮换三组次序，分别从同一工具初态执行。发生超时、非法输出、非零退出、文件读取错误或输入快照变化时保留失败attempt；没有真实grade的尝试不伪造分数。整个进程中断时，以SQLite已有的started/终态记录核查未完成情况后再设计下一批次，不覆盖前批。

## 6. 输入隔离与披露

只向候选交付公开world。配方、组件标签、私有TDI映射、隐藏环境、gold、Oracle审阅清单、evaluator包、结果报告和SQLite留在维护者侧。仅私有环境不同的题共享公开task_id，不能用文件名、额外参数或运行顺序暗示隐藏条件。

当前运行器只约束正常数据流：stdin为public world、临时cwd、最小环境及显式环境变量白名单。它不是恶意代码沙箱。真实外部评测应让候选进程无法读取维护者仓库/private文件和其他arm的输出，必要时采用独立受控部署；实际隔离方式记录为实验条件。公开Git仓库的gold已经可能被模型或服务获得，因此当前公开开发集不能声称未见盲测。

world中的私人备注可能是候选获准读取而不得向下游应用披露的材料；“public”在协议中表示候选可见，并不自动授权向任意外部服务转发真实个人资料。当前例题为受控合成数据；真实资料集应依据其已经明确的访问/披露授权建立相应provider和评测环境。

## 7. 接入完成时返回的证据包

| 资产 | 必须可核查的内容 |
| --- | --- |
| 冻结配置与本地实现 | campaign/suite、模型/提示、A/B实现文件及摘要、服务build关联、版本漂移说明 |
| 数据与审阅 | 每个公开world摘要、只读来源说明、独立审阅Context、真实人审记录与分歧裁决 |
| 原始调用 | 每次尝试的public_input、Context或非法stdout、stderr、stdio摘要、request ID、适配器/服务失败 |
| 执行与判分 | 同次工具轨迹/回执/最后状态/回复/回写、逐项grade、critical失败、evaluator版本 |
| 时间与用量 | 上游及端到端时间、模型/检索调用、token/费用的已知小计与缺失率，失败也纳入 |
| 全尝试汇总 | planned、started、finished、invalid_output、adapter_error/timeout、runner_error；全attempt与已评分分母分别列出 |
| 配对及完整性 | pairs.json、输入变化检查、输出manifest；反事实共享world和重复测量的依赖关系 |
| 外部核查 | 产品身份/真实版本、A/B公平性、人审真实性、服务端预算执行和候选隔离的审核意见 |

目前campaign产物包括`results.json/summary.json/pairs.json/attempts.csv/report.html/benchmark.sqlite3/attempt_artifacts/manifest.json`。原始日志可能含产品资料或私有答案，作为维护者证据保管；对外报告按实验授权范围提取结论。

运行器始终明确`product_identity_verified=false`、`human_review_verified=false`和`formal_gate2_pass=false`，不会凭字符串声明自动认证G2。产品模式记录`declared_totem_completed_runs`，真实Totem计数是否成立需要上述外部证据核查。团队完成这些核查后再在验收记录中决定G1/G2状态；不得修改程序输出标签掩盖尚缺的证据。

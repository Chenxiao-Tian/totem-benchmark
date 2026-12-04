# 时间序列独立审阅交接

工具版本 `temporal-review-v1`；适用公共协议 `temporal_context_v0.1`、fixture `0.1.0` 和 evaluator `0.1.1`。此工具补齐时间序列 Stage A 的实际交接流程：逐步给出当前可见增量，接收审阅者自己的 memory，封存原始答卷后才开放下一步，所有答卷封存后才揭示作者期望。它不自动认证审阅人、独立性或商业验收。

## 1. 文件和访问边界

| 资产 | 内容 | 接收方 |
| --- | --- | --- |
| `session.json` | 固定版本、公开情境 ID、题单摘要、源模块摘要、创建时间、如实填写的审阅声明 | 协调者；其 SHA-256 由审阅者/核查者另行保留 |
| `fixtures.private.json` | 原始完整作者题单，含未来事件和答案 | 仅协调者 |
| `requests/` | 已发出的公共请求，每步内容与当时可见事件及本人前一答卷 memory 绑定 | 协调者归档 |
| `responses/`、`receipts/` | 答卷原始字节、内容摘要、UTC 封存时间、前一回执摘要 | 协调者归档；每个回执及其摘要须另行保留 |
| 每步 Stage A 目录 | `request.json`、空白 `answer-template.json`、通用规则 `README.md`、文件摘要 `manifest.json` | 当前审阅人 |
| Stage B 目录 | 作者期望、逐检查点评估、空白分歧裁决表、揭盲回执 | 全部答卷封存后开放 |

**不要把整个 session 发给审阅人。** 创建时目录权限为 0700，文件为 0600；这些权限只是本机默认防误读措施，不能替代生产环境的不同账户、文件访问控制和受控传输。共享同一账号或可访问完整仓库的人能绕过文件交接边界。公开十题已在仓库披露，仍属于开发材料，不能改称未见集。

每次操作要求最初保留的 `session_sha256`。第一份答卷之后，还必须提供最近一份已保留回执的 `receipt_sha256`。不能在发生问题后从已改写的 session 重新计算一个“新正确摘要”替代原摘要。这样，连同答卷重新计算本地回执的改写也会被原外部摘要拒绝。摘要仍不证明提交者身份、人工独立性或其声明真实；实际人员、先前接触和审核责任需要单独核查。

## 2. 开始一个情境

下例路径是操作者选择的新目录，不能指向已有证据。每位审阅人、每个情境各建一个独立 session；第一个检查点 memory 固定为空。默认公开情境 ID 为 `episode-001` 至 `episode-010`。若提供其他题单，必须仍满足当前冻结 fixture 协议；当前 loader 只接受公开作者化仿真的 provenance，不支持把任意外部数据标为受控 holdout。

```bash
python -m totem_bench.temporal_review create \
  --session /absolute/coordinator/session-001 \
  --episode-id episode-001
```

返回 `session_sha256` 和检查点数。审阅人尚未指定时，`reviewer_kind=unassigned`，人员、独立性和接触声明均为 null。真实指定之后，可在**创建新 session 时**提供 `--reviewer-id`、`--reviewer-kind human_declared`、`--independence-statement` 和 `--prior-exposure`；声明不构成认证。自动化工作流测试使用 `--reviewer-kind automated`，不得填写为真人。创建后的声明不可原地改写；需要修正时保留旧记录并新建 session。

```bash
python -m totem_bench.temporal_review export \
  --session /absolute/coordinator/session-001 \
  --session-sha256 <创建时保留的摘要> \
  --checkpoint-index 0 \
  --out /absolute/distribution/episode-001-checkpoint-0
```

仅把新生成的 Stage A 目录给审阅人。包内没有作者标签、未来事件、完整题单、检查适用性或参考答案。第 0 步 memory 是 `{}`；以后只会使用此 session 前一步答卷中的 memory，不补入参考 reducer 的记忆，不借其他人的答卷修复。

## 3. 接收和封存答卷

审阅者复制 `answer-template.json` 到新文件并完成 `context / memory / notes`。保留原来的协议、情境 ID、检查点编号和请求摘要。memory 可采用任意 JSON 对象结构，最多 1 MiB；整个答卷最多 2 MiB，JSON 嵌套深度最多 128。`notes` 用于歧义、不同解释或审阅说明，允许 null。NaN、Infinity 及 `1e999` 这类溢出为无穷大的数值均在封存前拒绝。

```bash
python -m totem_bench.temporal_review submit \
  --session /absolute/coordinator/session-001 \
  --session-sha256 <创建时保留的摘要> \
  --answer /absolute/incoming/episode-001-answer-0.json
```

工具逐字节保存原始答卷，记录 SHA-256、UTC 封存时间、对应请求摘要、前一回执摘要和本次 `receipt_sha256`。协调者与审阅者/核查者应保留完整回执；下一步使用本次回执摘要。机器仅校验 envelope 和 memory 可用于继续；语义错误或 Context 结构错误的答卷仍被原样封存，并记录结构错误，在 Stage B 中按失败评估。这避免默默修复答案或只保留正确答卷。

```bash
python -m totem_bench.temporal_review export \
  --session /absolute/coordinator/session-001 \
  --session-sha256 <创建时保留的摘要> \
  --last-receipt-sha256 <第0步封存后保留的回执摘要> \
  --checkpoint-index 1 \
  --out /absolute/distribution/episode-001-checkpoint-1

python -m totem_bench.temporal_review submit \
  --session /absolute/coordinator/session-001 \
  --session-sha256 <创建时保留的摘要> \
  --last-receipt-sha256 <第0步封存后保留的回执摘要> \
  --answer /absolute/incoming/episode-001-answer-1.json
```

按同样方式处理第 2 步，使用第 1 步新回执。不能跳步，不能未封存就发下一步，不能重复提交/覆盖旧答案。尚未提交的当前请求可以原样导出到另一个**新目录**以便重新传输；其请求字节和摘要保持一致。

## 4. 完整性检查和揭盲

```bash
python -m totem_bench.temporal_review verify \
  --session /absolute/coordinator/session-001 \
  --session-sha256 <创建时保留的摘要> \
  --last-receipt-sha256 <最后一份已封存回执摘要>

python -m totem_bench.temporal_review reveal \
  --session /absolute/coordinator/session-001 \
  --session-sha256 <创建时保留的摘要> \
  --last-receipt-sha256 <最后一份已封存回执摘要> \
  --out /absolute/distribution/episode-001-stage-B
```

`verify` 重新核查源模块、完整题单、检查点连续性、精确新增事件、memory 继承、答卷字节、请求绑定、回执链和外部最后回执摘要。缺失文件、未知额外文件、symlink、题单修改、实现漂移、错误编号、重复 JSON 键、NaN/Infinity 和过大输入均拒绝。

`reveal` 只在所有检查点已封存后允许，并且每个 session 只允许一次。它输出每个检查点按现有 evaluator 得到的评估、完整作者期望、`status=pending` 的人工分歧裁决表。程序不会修改已提交的 Context、不会把机器一致变成人审通过。揭盲时间在写出私有材料前先记录；中途异常时保持“可能已揭盲”的事实，不能重新标为未见。

## 5. 中断、并发与限制

操作使用排他锁阻止并发写同一 session。进程异常退出可能留下 `operation.lock` 或不完整新文件，后续操作会拒绝。恢复前由协调者确认没有存活写入者、保留目录副本与外部回执、检查原始文件。完整且未受损的 session 可在移除已确认失效的锁后继续；不完整答卷/回执或已部分揭盲的目录应保留为异常证据，并另建明确关联的新 session，不覆盖或删去失败尝试。工具没有自动回滚或自动“修好”证据。

外部输出目录必须为新目录，不能位于私有 session 内，也不能包含 session。路径拒绝 symlink。该防误用机制不抗具有同一文件系统写权限的恶意并发进程；正式部署仍应提供进程/账号边界。系统时钟应受控；工具记录 UTC 并拒绝封存时间倒退，但不提供受信时间戳服务。

源码摘要固定了审阅实现和 evaluator。执行到一半升级这些模块会使旧 session 拒绝继续；保留原版本完成或建立新版本 session，不能用升级后的评价覆盖旧证据。默认例题仍是有限类型化事件，不包含自由文本抽取、真实连接器、跨时点业务执行或完整线上授权撤销。

## 6. 验证与验收计数

```bash
python -m unittest discover -s tests -p test_temporal_review.py -v
```

测试覆盖全部十个现有情境的 30 次顺序投递、本人 memory、答卷原文保留、延迟揭盲、错误 Context 保留、回执链及外部摘要、路径/覆盖/并发/体积和篡改拒绝。测试使用规则参考实现，仅是工作流工程验证，不增加独立人工审阅数、真实 Totem 次数、独立任务量或旧实验的样本数。工具始终返回 `human_identity_verified=false`、`independent_human_reviews=0`，揭盲结果中 G1/G2 仍是 pending。

商业验收还需真实独立人员完成逐题意见与裁决、核实访问隔离和来源、建立适用的独立材料，并完成真实产品的公平对照。此工具提供可执行交接和可核查证据路径，不能替这些事实签字。

# 冻结配对实验协议 v1.0

本模块把固定题集、三个输入条件、重复次数、外部失败和分母统一冻结，逐题保存实际 Context、工具轨迹与评分。它完成 T4/T5 的运行基础设施，不代替真实 Totem 接入、人工 Oracle 审阅或实验真实性审核。

入口为 `python -m totem_bench.campaign --config CONFIG.json --out NEW_DIRECTORY`。所有相对输入路径相对于配置文件所在目录解释；输出目录必须全新或为空。既有结果不覆盖。

## 两种运行目的

| purpose | 三个条件 | 可得结论 |
| --- | --- | --- |
| `framework_verification` | A/B/C 仅为诊断槽位，三者 `role=diagnostic`。允许内置规则、外部测试程序或预存 Context | 流水线是否完整、判分是否分辨预设错误、失败是否保留 |
| `product_evaluation` | A=`without_totem`，B=`with_totem`，C=`reviewed_oracle` | 对外部适配器输出的配对描述性分析；产品身份、模型、人工审核与预算声明仍须独立核查 |

工程诊断中的 `reference` 不等于真实 Totem；`latest_message`、`native_calendar`、`stale_receipts` 和 `duplicate_blind` 不等于公平 Without Totem；任何内置规则均不等于人工 Oracle。产品模式拒绝三组中的内置规则输入。框架模式拒绝产品或 Oracle 的角色标签。

引擎不会自动将 `formal_gate2_pass` 设为 true。所有报告明确保留 `product_identity_verified=false` 和 `human_review_verified=false`。框架模式的 `real_totem_runs=0`；产品模式该值为 null，同时报告实际完成的 `declared_totem_completed_runs`，避免把调用者声明当成产品身份认证。

## 从冻结套件生成工程诊断配置

先按主交付文档生成 Phase 1 题集，再运行以下 Python；两域分别运行，不能跨政策平均。

```python
from pathlib import Path
from totem_bench.campaign import make_framework_config, run_campaign
from totem_bench.core import write_json

data = Path("local-runs/phase1")
config = make_framework_config(
    data / "suites/rescheduling.json",
    data / "instances/evaluator",
    ["native_calendar", "reference", "latest_message"],
    campaign_id="phase1-rescheduling-diagnostics",
    repetitions=2,
)
write_json("local-runs/config-rescheduling.json", config)
report = run_campaign(config, "local-runs/campaign-rescheduling")
print(report["summary"])
```

报销使用 `suites/expense.json` 和 `['stale_receipts', 'reference', 'duplicate_blind']`。辅助函数读取 suite 的当前 `evaluation`，计算其文件字节 SHA-256，不复制过时的裁判版本。Python API：

```text
make_framework_config(suite_file, instances_dir, modes,
                      *, campaign_id="phase1-framework-diagnostics", repetitions=1) -> dict
run_campaign(config, out_dir, *, base_dir=".", config_source_path=None) -> dict
```

CLI 自动把源配置文件纳入运行中完整性检查；Python 调用传入 `config_source_path` 时亦如此。Python 直接传入 dict 时先深复制并冻结 canonical JSON 摘要，调用者随后修改原 dict 不改变本次实验。

## 必须冻结的配置

| 字段 | 约束与含义 |
| --- | --- |
| `schema_version` | 必须为 `1.0` |
| `campaign_id`, `version` | 这次实验定义的标识与版本 |
| `purpose` | 上表中的两种目的之一 |
| `suite_file`, `instances_dir` | 套件文件及维护者完整实例目录；实例 ID 必须为合法 `TDI-…` |
| `suite_sha256` | 套件文件的精确字节摘要，格式/空白变化也会被识别 |
| `evaluation` | 与 suite 和当前 provider 完全相同的 evaluator_version、score_profile、controller |
| `repetitions` | 1–100 整数；重复测量不能算成新的独立语义题 |
| `controls` | 下表中的共同条件，三组一致 |
| `arms` | 按 A、B、C 顺序列出的三组；各自来源、系统版本与模型/提示摘要 |
| `review_manifest` | 仅产品模式要求，逐个公开 task_id 绑定已审阅 Oracle 文件 |

共同条件为：

```json
{
  "adapter_timeout_seconds": 30,
  "retry_budget": 0,
  "downstream_model": "none_fixed_controller",
  "downstream_prompt_sha256": null,
  "token_budget": null
}
```

本版只执行现有固定模拟控制器。它不调用任意下游 LLM。自动重试预算必须为 0；需要重测时新增有记录的 repetition/attempt，不能在失败后偷偷重试并仅保存成功。`token_budget` 可以是正整数或 null。运行器能观察适配器进程耗时，不能在远端逐 token 强制中止；预算判断使用适配器声明的用量，缺失时标记 unknown，超出时标记 `exceeded_declared_budget`，评分证据仍保留。超预算结果不得被解释为受相同预算约束的正式性能证据。

预算标记在取得用量后立即计算，早于 Context 结构校验。因此，花费 1010 个 token 后返回非法 Context 的失败尝试，在预算为 100 时仍记录超预算，并将费用保留在全部尝试统计中。已配置预算但调用失败或未取得完整用量时记录 `unknown`；只有根本未配置预算才记录 `not_configured`。这一字段只是事后核对，既不是硬性执行限制，也不能认证正式 G2 的预算公平性；正式实验仍需可核查的上游硬限额或等价执行证据。

固定控制器与工具仿真共同冻结；上游 A/B 各自的 model、prompt_sha256 和 implementation hash 均需记录。不同上游系统内部模型不能被运行器自动证明相同。Without Totem 适配器必须自行实现与 B 同等允许资料范围的检索与关联，不能简单换成内置弱规则模式。正式实验前由审阅者核查 A/B 的资料、时窗、权限和预算公平性。

## Context 来源与外部协议

来源三选一：

```json
{"kind":"builtin","mode":"reference"}
```

```json
{
  "kind":"adapter",
  "command":"/absolute/python /absolute/adapter.py",
  "protocol":"context_with_telemetry_v1",
  "environment_keys":["TOTEM_CONTEXT_ENDPOINT","TOTEM_CONTEXT_TOKEN"],
  "artifacts":{"/absolute/adapter.py":"64位实际文件字节摘要"}
}
```

```json
{"kind":"context_files","directory":"/absolute/reviewed-contexts"}
```

适配器不经过 shell，以一个公开 `world` JSON 作为 stdin。`context_v1` 直接在 stdout 返回 Context JSON。`context_with_telemetry_v1` 返回且只返回下列 envelope：

```json
{
  "context": {"示意":"此处应是该场景真实Context，不能照抄示意对象"},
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

telemetry 中未提供的字段记为 null。计数须是非负整数，费用须是有限非负数，请求 ID 须是非空字符串或 null；不接受 NaN、重复 JSON 键、负数或布尔值冒充计数。用量来源始终标记 `adapter_reported_not_authenticated`。stdout 上额外日志、非法 JSON、非对象或不合法 Context 都会成为失败 attempt，不能回退到 reference。

stderr 用于日志；每次外部调用保存 stdout/stderr 的原始字节摘要、长度、最多各 2 MB 的日志和截断标志。超过 2 MB 的 stdout 不评分。进程超时会被停止；在 POSIX 环境也终止其进程组。运行器只保留 PATH/语言等最小环境，并按 `environment_keys` 显式转交变量。配置只写变量名，不写凭据值。

`artifacts` 是路径到文件 SHA-256 的映射。产品 A/B 适配器必须提供至少一个实际实现文件；`provenance.implementation_sha256` 必须匹配其中一个。加载前及每次调用前后验证这些文件。它冻结本地适配器代码，不认证远端服务实现。不要将命令中的不受版本控制的依赖误称为完全可复现。

`context_files` 文件名只使用公开 `TASK-….json`。若两个私有反事实实例共享一个 world，它们必须读同一个 Context 文件，不得利用不同私有实例 ID 暗示隐藏库存/故障。执行仍对每个私有环境分别复位、分别评分。读文件失败本身也计入 attempt。

## 产品来源与 Oracle 审阅绑定

产品模式每个 arm 的 system 与 provenance 示例：

```json
{
  "system": {
    "id":"actual-system-id",
    "version":"actual-build-or-release",
    "model":"actual-upstream-model-or-not-applicable",
    "prompt_sha256":null
  },
  "provenance": {
    "declaration":"caller_supplied_not_authenticated",
    "implementation_sha256":"64位实际实现文件摘要",
    "evidence_refs":["实际构建/调用证据的位置"]
  }
}
```

其中 A/B 必须使用外部 adapter。C 必须读取审阅后的 Context 文件，review_manifest 格式为：

```json
{
  "status":"human_reviewed",
  "basis":"public_world_only",
  "contexts": {
    "TASK-实际公开ID": {
      "context_sha256":"实际Context文件字节摘要",
      "public_sha256":"冻结实例manifest中的public_sha256",
      "reviewer":"实际审阅者",
      "reviewed_at":"实际ISO8601日期时间，包含时区",
      "source_ids":["本题公开可见原始记录的ID"]
    }
  }
}
```

审阅清单必须恰好覆盖该套件全部不同公开 world，文件摘要和公开材料摘要必须匹配，出处 ID 必须来自本题可见记录。以上校验建立版本绑定，不能证实某个人已经真正审阅，也不能替代独立判分校准。严禁用 gold 导出 Context 后填上虚构审阅者。当前交付中的 AI 审阅候选和规则 reference 均不能填作已完成人工 Oracle。

`examples/campaign_product.template.json` 是待填写模板，故意保留使校验失败的占位字段；只有真实接入口、实现摘要和人工记录齐全后才可填写。模板本身不代表真实评测已完成。

## 逐尝试留档和指标分母

每个 `(instance_id, repetition, arm)` 先在 SQLite 登记 started，再取得 Context、执行工具和评分。成功记录关联一个完整 run；非法输出、超时、非零退出、文件读取失败和引擎错误各自保留终态，失败没有伪造分数。进程整体中断时，SQLite 中已有的 started 记录仍存在；它不等于成功。

执行器返回后立即保存 `attempt_artifacts/ATT-…/execution.json`，其中包括实际工具轨迹、回执、最终状态与回复。因此，即使随后的评分器、完整性检查或数据库提交失败，已经发生的模拟执行仍可核查；该 attempt 仍按错误终态记录，grade 为 null，不伪造成功 run。

轮换三组执行顺序采用 `(题目序号 + repetition) mod 3`，每次从同一冻结环境副本执行。报告同时保留以下指标：

| 指标 | 分母/解释 |
| --- | --- |
| attempted、graded、各 status 计数 | 所有实际启动尝试；失败不消失 |
| evaluation_rate | graded / attempted |
| Context/Task/overall/business 的 all_attempt_rate | 对应通过次数 / attempted |
| 相同指标的 graded_only_rate | 对应通过次数 / graded，仅作补充 |
| mean_scores_graded_only | 仅已评分运行的均分；无已评分样本时为 null |
| critical_failure_attempts | 至少一个关键错误的已评分尝试数，独立报告 |
| model_usage | 分别列出 known_attempts、unknown_attempts、known_subtotal、complete_total |
| upstream/end_to_end wall time | 包含失败尝试与本地适配器调用耗时；预存 Context 的人工制作时间未测量 |
| downstream tool calls | 实际模拟执行 trace 中的 tool_call 数量 |
| token_budget_compliance | 未配置、未知、声明预算内、声明超预算分别计数 |

只要任意尝试用量未知，完整总用量 `complete_total` 就为 null；不能把已知小计当完整成本。人工 Oracle 文件读取耗时不包含人工制作时间，不能据此宣传 Oracle 的速度/成本优势。

`pairs.json` 按私有 instance_id 和 repetition 配对，同一 world 的不同私有环境不混淆。只有两边都已评分才产生分数差值；未评分保持 null。failure-aware 二元通过率已经另按全部尝试给出。描述性差值不能直接充当显著性结论；重复执行、反事实共享输入及同配方相关性需要在正式统计设计中明确处理。

## 输出与完整性

输出包括 `config.json`、`suite.json`、`input_manifest.json`、`benchmark.sqlite3`、`results.json`、`summary.json`、`pairs.json`、`attempts.csv`、离线 `report.html`、每次尝试的原始 I/O 与 measurement、`manifest.json`。results 包含全部成功 run 的 Context、执行、评分及全部 attempt；HTML逐条展开评分与失败证据。

套件文件、实例文件、预存 Context、人工审阅清单和声明的本地 adapter 文件在加载时记录字节摘要。调用前后检查；变化后该尝试记为 runner_error，后续计划尝试仍有失败记录但不继续调用外部系统。报告 `input_integrity_pass=false`。输出 manifest 覆盖所有交付文件字节，排除自身。

维护者报告、SQLite 和原始 I/O 都可能含私有答案、隐藏环境或实际产品信息，输出目录设为 0700，不能作为候选输入。临时工作目录、最小环境与只向 stdin 传 public world 只保证正常数据流约束；它们不是恶意程序沙箱。正式外部评测仍需将候选进程与评估者私有文件隔离部署。

现有 SQLite 的 `run_kind` 只有 `framework_verification` 与 `real_totem`。本模块只把产品模式 B 记为 `real_totem`，仍是调用者来源声明；A/C 的实际角色由额外冻结字段 `campaign_purpose`、`arm_role`、`context_source` 定义。不要仅按旧 run_kind 字段把真实 A/C 或诊断槽混作一种比较条件。

## 验收证据

`tests/test_campaign.py` 覆盖完整配对、正确停止与业务完成分离、失败分母、调用前账本、public-only 输入、非零退出/超时、共享公开文件反事实、缺失文件、输入/配置/实现文件变化、混域与政策不符、重复输出、假冒角色拒绝、用量未知/超预算、审阅绑定、HTML/CSV 注入和输出摘要。测试中产品声明为明确的临时测试夹具，不产生真实产品成绩。

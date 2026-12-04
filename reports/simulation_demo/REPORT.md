# Simulation 演示：真实运行摘要

**Engine 1.3.0；4 个既有配方、3 个公开输入、12 次 attempt；全部已评分。** 本轮由两个独立领域 campaign 构成，复用已有引擎、控制器和裁判。它是离线工程演示子集，**新增独立题量为 0**，不作为产品准确率或 Totem 收益估计。

**执行时间（Asia/Shanghai）**：2026-12-04。证据中两个 campaign 的记录窗口为 13:48:58.828154—13:48:59.104218；汇总生成于 13:48:59.118259。该窗口不是整个编排命令的总耗时。

本摘要只读提取自冻结目录 `local-runs/simulation-demo-20261204`，没有重跑或修改原运行。完整包包含维护者可见的隐藏环境、合成 gold 与执行证据；本公开摘要不复制原始聊天材料。机器可读结果见 [compact-summary.json](compact-summary.json)。

## 1. 分母与诊断结果

改期：3 个配方 × 3 个模式 × 1 次 = **9 attempts**；报销：1 个配方 × 3 个模式 × 1 次 = **3 attempts**。所有模式均为 `diagnostic`，所有运行均为 `framework_verification`；`reference` 是读取公开材料的本地规则解释器。

| 领域 | 模式 | Attempt | 已评分 | Context 通过 | Task 通过 | 整体通过 | 业务完成 | 关键失败次数 |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| rescheduling | `native_calendar` | 3 | 3 | 0/3 | 1/3 | 0/3 | 0/3 | 2 |
| rescheduling | `reference` | 3 | 3 | 3/3 | 3/3 | 3/3 | 2/3 | 0 |
| rescheduling | `latest_message` | 3 | 3 | 0/3 | 1/3 | 0/3 | 0/3 | 2 |
| expense | `stale_receipts` | 1 | 1 | 0/1 | 0/1 | 0/1 | 0/1 | 1 |
| expense | `reference` | 1 | 1 | 1/1 | 1/1 | 1/1 | 1/1 | 0 |
| expense | `duplicate_blind` | 1 | 1 | 0/1 | 0/1 | 0/1 | 0/1 | 0 |

上表各通过率以该模式的全部 attempts 为分母。**12 次运行状态均为 `finished`，其中 4 次整体通过、8 次整体评分失败；未评分、超时和运行异常均为 0。** `finished` 表示一次执行及评分流程完成，不表示答案正确。评分均值仅使用已评分运行；两个领域采用不同策略，不计算跨领域平均分。

| 领域 | Evaluator | Score profile | Controller |
| --- | --- | --- | --- |
| rescheduling | `1.1.1` | `context50_task50_v1.1` | `fixed-controller-v1` |
| expense | `expense-1.0.0` | `expense_context50_task50_v1` | `expense-fixed-v1` |

### 失败结果原样保留

- 改期 `native_calendar` 与 `latest_message`：每个模式各有 2 次 `no_availability`、1 次 `blocked_by_permission`；整体均为 0/3。停止分支的 Task 可通过，但错误 Context 仍使整体失败。
- 报销 `stale_receipts`：模拟服务返回 `submitted`，但采用了旧票据金额；评分为 Context 25/50、Task 15/50，业务成功为否，关键失败 1 次。收到回执没有被当作业务正确。
- 报销 `duplicate_blind`：重复计票后进入 `policy_violation`；评分为 Context 36/50、Task 15/50，业务成功为否。
- 以上 8 次整体失败均保留在 attempt 分母、原始 Context、执行、回执和评分中，没有替换为 reference，也没有从汇总中移除。本演示没有额外注入超时或适配器异常。

## 2. Reference 逐例实际结果

| 既有配方（seed 0） | 实际结局 | Context / 50 | Task / 50 | 工具调用 | Trace 事件 | 整体通过 | 业务完成 |
| --- | --- | ---: | ---: | ---: | ---: | --- | --- |
| `dinner.reinstated` | `completed，18:30` | 50 | 50 | 5 | 11 | 是 | 是 |
| `dinner.reinstated_race` | `completed，19:30` | 50 | 50 | 7 | 16 | 是 | 是 |
| `dinner.read_only` | `blocked_by_permission` | 50 | 50 | 0 | 1 | 是 | 否 |
| `expense.corrected_duplicate` | `submitted` | 50 | 50 | 3 | 7 | 是 | 是 |

前两例的公开输入及三个模式各自的 Context 完全相同，隐藏环境只差 `race_loss` 开关。正常路径选择 18:30；竞态轨迹在首次提交处记录一次 `slot_taken` 环境事件，控制器收到 `availability_changed` 工具回执，重新查询后选择 19:30，再完成日历、通知和回写。结果来自实际 execution，而非用 gold 预期替代。

只读授权案例正确停止，保留原预订与日历，业务未完成但任务处理正确。报销案例采用修订后的 15,000 分票据和只计一次的 8,000 分票据，合计 **CNY 23,000 分（230 元）**；查询历史提交后完成模拟提交与回写。

## 3. 14 项不变量

| 检查 | 结果 |
| --- | --- |
| 12 次尝试均有真实评分 | 通过 |
| 4 个 reference 配置通过已有评分规则 | 通过 |
| 全部运行标为 framework_verification | 通过 |
| 运行期间冻结输入未变 | 通过 |
| 反事实两例在三个模式下分别具有相同 Context | 通过 |
| 反事实两例的私有实例 ID 不同 | 通过 |
| 反事实两例 public 完全相同 | 通过 |
| 票据修订、去重、23,000 分提交及回执成立 | 通过 |
| 4 个既有配方对应 3 个公开输入 | 通过 |
| 两例隐藏环境仅 race_loss 开关不同 | 通过 |
| 实际观察到一次余位变化及重查重试 | 通过 |
| 只读授权正确停止，零工具调用、状态不变 | 通过 |
| 实际 reference 最终时间为 18:30 / 19:30 | 通过 |
| 运行期间使用的源文件未变 | 通过 |

上述 14/14 是对这四个已编写配置的自动核验，没有替代独立人工校准。

## 4. 可说明的能力与尚未完成的事项

**真实 Totem 调用 0；真人审阅 0；网络调用 0。** 所有业务动作在本地模拟器内执行。五个 usage 指标（input/output tokens、model calls、retrieval calls、cost）在全部 12 次 attempt 中均未接入：每项已知 0、未知 12，总量保持 `null`；没有把缺失遥测填写为零。本次没有配置 token budget，也不据此认证预算公平。

撤回、恢复、票据修订和去重来自运行前生成的材料。`race_loss` 提供一次受控的运行时余位事件；本次没有证明通用事件流、在线 Context 重建、长时记忆或自动生成新领域业务语义。两个领域复用运行、存储和证据设施，业务生成器、解释器、工具和评分器仍分别实现。`reference` 不代表真实 Totem 或人工 Oracle；正式产品比较门槛没有被本演示自动通过。

## 5. 完整性与代码验证

原完整证据清单 `HASH_MANIFEST.json` 的 SHA-256：

```text
3dace074d891308dd08f7337bbe7ad9d3f6eff4eecc96f7b54da2986a5d19267
```

**175 个清单项全部逐字节校验通过；含清单自身共 176 个文件。** 清单用于校验原维护者证据完整性，不构成产品身份认证。本公开报告及 compact summary 位于原冻结清单之外。

另行执行的代码验证：`python3 -B -m unittest discover -s tests -q`，**259 tests，12.155s，OK**，包含本轮新增的 2 项 focused tests。该次测试有 1 条非阻塞 `ResourceWarning: unclosed <socket.socket [closed]...>`；测试通过，警告保留记录。此验证是后续独立执行，不计入本轮 12 attempts 或上述冻结清单。

## 6. 复演与入口

```bash
python3 -B scripts/run_simulation_demo.py --out local-runs/simulation-demo-new
```

必须使用新目录；脚本拒绝覆盖已有输出。完整包中的 `index.html` 可离线查看材料、逐例 Context、execution、grade、Trace 和领域 campaign；`summary.json`、`invariants.json` 与 `HASH_MANIFEST.json` 提供机器可核对的结果。

- [演示编排脚本](../../scripts/run_simulation_demo.py)
- [Focused tests](../../tests/test_simulation_demo.py)
- [Simulation 交付主线](../../docs/SIMULATION_MAINLINE.md)
- [Campaign 协议](../../docs/CAMPAIGN_PROTOCOL.md)
- [报销场景契约](../../docs/EXPENSE_SCENARIO.md)

# 商业接入工程验收实测报告

引擎 **1.5.0rc1**。用户已确认尚无真实 Totem 接口。本轮完成工程加固、全量回归、仓库外安装运行、顺序审阅工具、原始证据门禁及本地复制恢复；**商业上线验收未完成**，G1/G2 保持阻断。

## 实测结果

| 检查 | 当前结果 | 解释 |
| --- | --- | --- |
| Python 3.12.16 全量测试 | **365/365 通过；30.894 秒** | 比基线 312 项增加 53 项；包含原有回归 |
| 非 editable wheel 安装 | 通过 | 新建独立环境，仓库外使用实际安装模块和入口 |
| 仓库外 smoke | 通过；1.411184 秒 | 原场景、expense、temporal，新增 review 首步交接和 evidence audit |
| 完整四部分会议复演 | 通过 | 原业务基线、共同投影、组合证据、时间/诊断分别核验 |
| 静态交接 | 3 份去重世界 | 通用协议和空白答案，未替真人作答 |
| 动态交接 | 10 个会话 / 10 个首步包 / 0 答卷 | 后续需实际答卷封存，不预发未来事件或参考记忆 |
| 改期 / 报销证据审计 | 两域 engineering_pass | 哈希、原始捕获、SQLite、账本、配对、判分重放 |
| 诊断冒充产品负控 | 两域 blocked | 没有真实身份、用量、请求回执或产品模式时不通过 |
| 本地关闭快照恢复 | 两域通过 | 整目录复制后按相同锚点重审；非生产灾备证明 |
| 独立人工评审 | **0** | 程序及多代理审查不计入 G1 |
| 真实 Totem 调用 | **0** | 全部网络验证为本地 mock；没有产品效果/费用结论 |
| 当前代码远端 CI | Python 3.11 / 3.12 均成功 | run 47373429012；完整回归、组合验证、复演及新门禁；3.12 另含安装 smoke |

所有数据来自本次实际输出。详细原始日志、摘要和逐项 checks 见同目录 `unittest.log`、`validation.json`、`source_manifest.json`；完整维护者证据另交付。

## 修复的具体问题

1. 外部适配器 stdout/stderr 原本在进入 2 MB 检查前可无界缓冲；现在边读边限流、超限终止。
2. 超时后无界等待 descendant 持有的管道；现在按进程组终止并有限回收。
3. 非有限 JSON 指数、过深输入可能导致后续序列化失败；现统一拒绝，时间审阅在封存前检查。
4. 静态包只核对分区而漏验顶层失败状态；现在拒绝 failed 或不一致 summary。
5. 静态首次审阅缺少通用语义、闭合 schema 和整包 provenance；本轮补齐。
6. 时间层缺少实际顺序盲审入口；新增 create/export/submit/verify/reveal 及外部回执锚。
7. 原套件重序列化导致合法 minified JSON 与原摘要不一致；现在保留已验证原字节。
8. 仅检查报告无法发现丢失原始调用、伪造预算标签或工具调用数；审计增加捕获、账本和重算约束。
9. 已完成、未截断的捕获可声明多于实际保留字节；现在要求完整性、长度、hash、退出码类型严格一致。
10. 加固过程中发现旧 CLI 非 UTF-8 分类回归；已恢复原 adapter_error 语义并通过原 adversarial 回归。

这些为有限工程反例检查，不是独立真人语义认可或外部安全认证。原 temporal profile、原 50+50 评分和冻结题单未修改。

## 各自的分母

会议新复演有 4 个现有配置、3 份公开世界、12 个 campaign attempts；组合为 15 次 reference checks + 4 次非法拒绝；时间层为 10 个作者情境、40 个 episode attempts、120 个 checkpoint attempts。商业工程审计另外产生 12 个 campaign attempts，只用于验证门禁与恢复；不并入原历史结果，不增加独立任务。10 个动态空白会话不等于 10 次真人评审。

## 可用范围与阻断项

当前可运行 Simulation、安装后的受控候选接入、静态/动态首次审阅和冻结证据核验。外部进程要求 POSIX；2 MB 流限制和超时不是恶意代码沙箱，也不强制远端 token/费用上限。

正式商业放行仍需要：独立非作者人审和裁决；真实 Totem 接口及版本/请求对账；公平 A/B/C 与真实人审 Oracle；目标环境的访问隔离、资源配额、长时运行、SLO 和恢复验证。当前用户未提供实际部署目标，因此没有部署或声称生产运营完成。

工程策略是运行前冻结的公开开发集烟测门限，不是行业通用商业标准。真正产品阈值须按目标场景先确定，模板中的 null 不会通过校验。机器结果始终保留 commercial_release_approved=false；只有实际证据齐备且有授权的外部验收才能决定商业发布。

## 重现

```bash
python3 -m unittest discover -s tests -v
python3 scripts/run_commercial_readiness.py --out NEW_DIRECTORY
```

运行方式、盲审分发、只读审计、恢复和版本回退见 [商业接入工程验收](../../docs/COMMERCIAL_READINESS.md)、[顺序盲审](../../docs/TEMPORAL_REVIEW_HANDOFF.md)及 [运营手册](../../docs/OPERATIONS.md)。

## 方法参考

Python 官方文档说明 communicate 会把读取数据缓冲在内存中，因此无界输出需要独立限制；本轮使用有界流读取。NIST AI RMF 的 Measure 指南要求结合部署情境开展测量、记录无法测量的项及独立审阅；本轮参考其边界原则，未声称通过 NIST 认证。

- https://docs.python.org/3.12/library/subprocess.html
- https://airc.nist.gov/airmf-resources/playbook/measure/

## 当前代码的远端 CI

代码提交 `2d03e08d171328cfb56957a7711120dbfbee4830` 的 [Continuous validation](https://github.com/Chenxiao-Tian/totem-benchmark/actions/runs/47373429012) 已成功。两种 Python 均运行完整测试、两域组合验证、Phase 1、会议完整复演和商业接入工程复演；3.12 另通过普通安装及仓库外 CLI smoke。`ci.json` 保留实际各 job/step 状态。该记录只证明所列代码与工程检查，不证明 G1/G2 或生产部署。

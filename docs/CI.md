# 持续验证

GitHub Actions 工作流 `.github/workflows/ci.yml` 在向 `main` 推送、向 `main` 提交 Pull Request，以及手动运行时执行。每次运行重新产生验证结果；仓库中的 `verification/` 保留 v1.1.0 交付时的历史证据。`MANIFEST.json` 仍描述该交付包，本轮新增的 CI 文件由 Git 提交记录追踪。

## 验证内容

| 检查 | Python | 验证范围 |
| --- | --- | --- |
| `unittest discover` | 3.11、3.12 | 源码中的全部单元及集成测试，包含外部适配器、失败账本、评分、版本与存储回归 |
| `verify_combinations.py` | 3.11、3.12 | 两个现有场景、目录固定顺序的全部组件子集、seed=0、默认参数，以及隐藏状态反事实边界 |
| `verify_expense_combinations.py` | 3.11、3.12 | 报销场景全部 256 个组件子集及其逆序、seed=0、默认参数、隐藏账本/失败状态、两个故意错误的诊断模式 |
| 安装后 CLI 检查 | 3.12 | 非 editable 安装后，在源码目录之外运行目录查询，分别完成改期和报销的实例生成、校验、执行与记录核查 |

组合检查发现失败会退出 1；测试失败或未捕获异常也会使检查失败。日志管道启用 `pipefail`，避免 `tee` 掩盖命令失败。

安装检查使用当前 Python 对应的已安装命令行入口，验证导入来源不在源码树中，并显式检查评分通过和 attempt 的完成状态。评测 CLI 的退出码表示运行是否形成记录，所以安装检查同时读取结果内容。

这组检查用于工程回归和内部一致性验证。它不测量真实 Totem 产品表现，也不覆盖任意组件排列、其他参数、开放文本或未实现的业务领域。改期与报销使用不同评分配置，不合并为一个平均分。

## 查看本次结果

在仓库的 **Actions → Continuous validation** 中打开对应提交的运行。每个 Python 版本会保存一个 `validation-python-<版本>-<尝试编号>` artifact，保留 7 天，包含本轮测试日志、组合检查 JSON，以及适用时的安装检查记录。

每个 job 最长运行 10 分钟。同一分支的新运行会取消尚未完成的旧运行；两个 Python 版本分别报告结果。工作流只请求读取仓库内容的权限，不需要配置产品 API 密钥。

GitHub Actions 的通过状态与仓库分支保护规则是独立配置。本工作流提供自动检查；是否要求检查通过后才能合并，取决于仓库规则。

## 本地复现

在仓库根目录运行现有检查：

```bash
python3 -m unittest discover -s tests -v
python3 scripts/verify_combinations.py --out local-runs/combinations.json
python3 scripts/verify_expense_combinations.py --out local-runs/expense-combinations.json
```

使用新的虚拟环境进行非 editable 安装检查：

```bash
TOTEM_SMOKE_ROOT="$(mktemp -d)"
python3 -m venv "$TOTEM_SMOKE_ROOT/venv"
"$TOTEM_SMOKE_ROOT/venv/bin/python" -m pip install --no-deps .
"$TOTEM_SMOKE_ROOT/venv/bin/python" scripts/smoke_installed.py --out "$TOTEM_SMOKE_ROOT/result"
```

`--out` 必须指向源码树之外的新目录。检查结果写入该目录，已有目录会被拒绝，避免覆盖先前记录。引擎和检查脚本使用 Python 标准库；构建安装过程按照 `pyproject.toml` 获取构建依赖。

GitHub Actions 组件固定到完整 commit SHA；版本更新时应核对官方仓库并更新对应 SHA 和注释。

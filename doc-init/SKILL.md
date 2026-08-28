---
name: doc-init
description: 项目文档体系初始化（从零开发第一步）。创建文档骨架：README 导航（文件级）+ 主文档模板（L2 目标层，由 architecture-doc-generator 填充）+ 现状文档模板（L3，与代码同步）+ 项目 AGENTS.md（地图）+ CHANGELOG。当用户新建项目/从零开发/初始化文档体系时加载。
---

# 项目文档体系初始化（doc-init）

> 目标：新项目第一天就有完整文档骨架，后续由 architecture-doc-generator（主文档）、requirement-change（变更）、doc-audit（体检）自动维护。

## 骨架结构

```
<project>/
├── AGENTS.md                  # 项目地图（当前位置 + 文档导航 + 变更路由）
├── docs/
│   ├── README.md              # 文件级导航（唯一入口）
│   ├── <主文档>.md            # L2 目标层（architecture-doc-generator 填充）
│   ├── architecture-current.md # L3 现状（与代码同步）
│   ├── CHANGELOG.md           # 变更记录
│   └── archive/               # 归档目录
└── .github/PULL_REQUEST_TEMPLATE.md  # PR 文档清单
```

## 步骤 1：创建 docs/ 目录

```bash
mkdir -p <project>/docs/archive
```

## 步骤 2：创建 README.md（文件级导航）

```markdown
# docs — 文档索引

---
文档状态：active
最后更新：YYYY-MM-DD
---

| 文件 | 层级 | 状态 | 职责 | 何时读 |
|------|------|------|------|--------|
| <主文档>.md | L2 目标 | draft | 设计意图（需求/架构/契约/测试/部署） | 开发前、变更时 |
| architecture-current.md | L3 现状 | active | 代码实际（唯一与代码同步） | 每次开发 |
| CHANGELOG.md | L5 历史 | active | 变更记录 | 追溯时 |
| archive/ | L5 历史 | archived | 历史快照 | 不读 |

> 文档导航：文件级看本表，章节级看主文档头部「阅读指引」。
```

## 步骤 3：创建主文档模板（L2，占位）

创建 `<主文档>.md`，包含标准目录（阅读指引 / 章节所有权表 / §1-§6 占位），由 `architecture-doc-generator` 填充：

```markdown
# <项目名> 技术方案（主文档）

---
文档状态：draft
版本：V0.1
最后更新：YYYY-MM-DD
---

## 阅读指引（待填充）
## 章节所有权表（待填充）
## 1. 功能需求（待 prd-generator 填充）
## 2. 架构设计（待 architecture-doc-generator 填充）
## 3. 接口契约（待 api-spec-generator 填充）
## 4. 测试方案（待 test-plan-generator 填充）
## 5. 部署运维（待 deploy-runbook 填充）
## 6. 变更记录（空）
```

## 步骤 4：创建现状文档模板（L3）

```markdown
# <项目名> 架构现状

---
文档状态：active
版本：V0.1
最后更新：YYYY-MM-DD
实现自：主文档 vX（交叉引用）
---

## 1. 项目概览
## 2. 目录/分层结构（ls 快照）
## 3. 核心链路（待填充）
## 4. 数据模型（待填充）
## 5. 已知注意点（待填充）
```

## 步骤 5：创建项目 AGENTS.md（地图）

```markdown
# <项目名> — 项目工作协议

> 通用协议见全局 `~/.pi/agent/AGENTS.md`；本文件只提供项目映射。

## 项目身份
- <一句话定位> / 技术栈：<...>

## 文档导航
| 概念 | 位置 |
|------|------|
| 主文档（L2 目标） | docs/<主文档>.md |
| 现状文档（L3，唯一与代码同步） | docs/architecture-current.md |
| 文件级导航 | docs/README.md |
| 变更记录 | docs/CHANGELOG.md |

## 变更路由
| 变更类型 | 更新 |
|---------|------|
| 需求/功能 | 主文档 §1 |
| 架构/接口/测试/部署 | 主文档 §2/§3/§4/§5 |
| 涉架构/契约/数据 | 现状文档 + 主文档交叉引用 |

## 项目特有规则
- <错误码体系、目录约定、迁移规则等>
```

## 步骤 6：创建 PR 模板与 CHANGELOG

- `.github/PULL_REQUEST_TEMPLATE.md`：文档清单勾选（主文档 / 现状 / CHANGELOG）
- `docs/CHANGELOG.md`：Keep a Changelog 格式 + 状态头

## 步骤 7：收尾自检

- [ ] README 登记全部骨架文档
- [ ] 主文档模板含 6 章节占位 + 状态头
- [ ] 现状文档模板存在（即使只有骨架）
- [ ] 项目 AGENTS.md 有文档导航 + 变更路由
- [ ] PR 模板带文档清单
- [ ] docs/ 已纳入版本控制（git add）

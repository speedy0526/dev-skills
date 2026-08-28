---
name: api-spec-generator
description: API 接口契约生成器。与 architecture-doc-generator 配合：架构文档第 5 章定义接口域/契约原则/总览，本 skill 产出逐接口详细契约（schema/参数/响应/错误码，OpenAPI 兼容），是开发/测试/前端的直接参照物。当用户要求"接口文档/API 规范/API 设计/OpenAPI 契约/详细接口定义"时加载。支持从需求/架构生成（设计期）与从代码导出核对（实现后）。生成后按 doc-maintain 登记索引。
---

# API 接口契约生成器（api-spec-generator）


## 章节模式（输出为主文档章节）

> 在主文档（architecture-doc-generator 产出）场景下，本 skill 以**章节模式**输出：
> 内容写入主文档 **§3 接口契约章节**，不带独立状态头/标题，格式对齐主文档目录。
> 独立使用（生成独立文档）与章节模式二选一，由上下文决定。


> 产出接口契约（L2 目标层）。**与架构文档的分工**：
> - 架构文档（architecture-doc-generator §5）定义：接口域划分、契约原则（鉴权/错误格式/分页/版本化）、接口总览
> - 本 skill 产出：逐接口的**详细契约**（请求/响应 schema、错误码映射），OpenAPI 兼容
> 契约是前后端、测试与 LLM 开发的共同依据，变更必须走 `requirement-change` skill。

## 路径选择

| 路径 | 适用 | 输入 | 动作 |
|------|------|------|------|
| A. 从需求生成 | 设计期（从零开发） | PRD 功能列表 + 产品目标 | 按下方章节设计接口 |
| B. 从代码导出 | 实现后核对 | FastAPI 自动 OpenAPI（`/openapi.json`）/ 路由源码 | 生成规范并对照 `doc-audit` 检查漂移 |

## 输出章节

```markdown
---
文档标题：<产品> API 契约
文档状态：draft
版本：V0.1
最后更新：YYYY-MM-DD
关联文档：<架构文档>（接口域与契约原则定义处）
---

## 0. 契约原则摘要（引用架构文档 §5，不重复；仅列接口域表）
## 1. 接口详情（每个接口一节，逐接口 schema）
   - 请求：method + path / path 参数 / query 参数 / body schema（字段/类型/必填/约束）
   - 响应：成功 2xx（示例 JSON）/ 失败（错误码 + 状态码映射）
   - 特殊：流式（SSE 格式）、文件（multipart）
## 2. 错误码表（错误码 / HTTP 状态 / 含义 / 处理建议）
## 3. 变更记录（版本 / 日期 / 变更说明，后续由 requirement-change 追加）
```

## 规则

1. **每个接口**：路径、方法、鉴权、请求 schema、成功/失败响应五要素齐全
2. **错误码统一**：错误码走统一格式；新增错误码必须登记到错误码表
3. **权限标注**：每个接口标注所需角色（公开/登录/管理）
4. **契约即事实**：实现与契约冲突时按 `requirement-change` 更新契约（不是改代码绕过）；`doc-audit` 周期核对
5. **生成后**：按 `doc-maintain` 登记索引，状态 `draft`；接口稳定后转 `active`

## 路径 B 特别说明（从代码导出）

```bash
# FastAPI 自动生成 OpenAPI
curl http://localhost:8000/openapi.json | jq '.paths' 
```

- 导出后提取：路径 / 方法 / schema / 错误码
- 对照现有契约文档，用 `doc-audit` 检查漂移点，输出差异清单
- 差异处理：预期变更 → requirement-change；非预期 → 提示代码与契约不一致

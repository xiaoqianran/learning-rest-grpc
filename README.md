# REST & gRPC 实战学习

交互式中文 REST / gRPC 教程：课程 + 测验 + 进度 + HTTP 演练场 + REST 工坊。

**在线访问：** [https://xiaoqianran.github.io/learning-rest-grpc/](https://xiaoqianran.github.io/learning-rest-grpc/)  
**仓库：** [https://github.com/xiaoqianran/learning-rest-grpc](https://github.com/xiaoqianran/learning-rest-grpc)

> 姊妹项目：[learning-vue3](https://github.com/xiaoqianran/learning-vue3)

---

## 这是什么

面向想系统学习 **HTTP / REST** 并过渡到 **gRPC / Protobuf** 的同学。内容以「读一点、动手一点、测一点」组织。

你可以：

- 按路径学完主修课程（**讲解 + 源码示例 + 交互 Demo + 小测验**）
- 在 **HTTP 演练场** 对模拟 API 发真实 `fetch`
- 在 **REST 工坊** 练登录、401、笔记 CRUD
- 用 **速查表 / 学习中心 / 错题本 / 结业证明** 跟进度

---

## 功能一览

| 模块 | 路径 | 说明 |
|------|------|------|
| 课程 | `/lesson/:slug` | 正文、示例、Demo、测验、笔记 |
| 首页大纲 | `/` | 搜索、路径筛选、进度条 |
| HTTP 演练 | `/playground` | 真实请求构造器（MSW） |
| REST 工坊 | `/studio` | 模拟 API + 闯关任务 |
| 文档地图 | `/docs` | 官方文档 ↔ 本站课 |
| 速查表 | `/cheatsheet` | HTTP / REST / gRPC 一页纸 |
| 学习中心 | `/hub` | 打卡、收藏、路径进度 |
| 练习场 | `/lab` | 综合测验 |
| 错题本 | `/mistakes` | 测验错题回顾 |
| 结业证明 | `/certificate` | 主修课掌握后解锁 |

### 工坊演示账号

```text
邮箱：demo@api.dev
密码：password123
```

---

## 学习路径

| 路径 | 你学到什么 |
|------|------------|
| **HTTP 基础** | 报文、方法、状态码、头、JSON、查询参数 |
| **REST 设计** | 资源建模、CRUD、幂等、分页、错误、版本、CORS |
| **REST 实战** | Bearer、客户端封装、工坊、安全、缓存 |
| **gRPC 入门** | 全景、Protobuf、unary、选型、状态码、metadata |
| **gRPC 进阶** | 流式、LB/超时、gRPC-Web、安全、测试 |
| **工程化** | OpenAPI、契约优先、可观测、网关、毕业清单 |
| **对照补全** | RFC / 映射卡片（可选，不阻塞结业） |

---

## 本地运行

```bash
git clone https://github.com/xiaoqianran/learning-rest-grpc.git
cd learning-rest-grpc
npm install
npm run dev
```

开发服务：`http://127.0.0.1:8080`（绑定 `0.0.0.0:8080`）。

```bash
npm run dev          # 开发
npm run build        # 生产构建
npm run build:pages  # GitHub Pages 静态构建
npm run typecheck    # TypeScript
```

---

## 技术栈

- React 19 · TanStack Start / Router · Vite
- Tailwind CSS v4 · Catppuccin 主题
- Zustand（学习进度）
- MSW（浏览器内模拟 REST API）

---

## 部署

推送到 `main` 后，Actions 工作流 **Deploy to GitHub Pages** 会构建并发布。


## GitHub Pages

- 部署方式：GitHub Actions 工作流 `Deploy to GitHub Pages`（`push` 到 `main` 或手动 `workflow_dispatch`）
- Pages 源：**GitHub Actions**
- 站点：https://xiaoqianran.github.io/learning-rest-grpc/

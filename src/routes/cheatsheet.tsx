import { createFileRoute, Link } from "@tanstack/react-router";
import { BookMarked } from "lucide-react";

export const Route = createFileRoute("/cheatsheet")({
  component: CheatsheetPage,
});

const SECTIONS: { title: string; items: { k: string; v: string }[] }[] = [
  {
    title: "HTTP 方法",
    items: [
      { k: "GET", v: "读；安全、幂等；可缓存" },
      { k: "POST", v: "创建/动作；默认不幂等" },
      { k: "PUT", v: "全量替换；幂等" },
      { k: "PATCH", v: "部分更新；幂等视实现" },
      { k: "DELETE", v: "删除；幂等" },
      { k: "OPTIONS", v: "CORS 预检 / 能力发现" },
      { k: "HEAD", v: "同 GET 无 body" },
    ],
  },
  {
    title: "常用状态码",
    items: [
      { k: "200 / 201 / 204", v: "OK / Created / No Content" },
      { k: "400 / 401 / 403", v: "参数 / 未认证 / 无权限" },
      { k: "404 / 409 / 422", v: "不存在 / 冲突 / 业务校验" },
      { k: "429", v: "限流 Too Many Requests" },
      { k: "500 / 502 / 503", v: "内部 / 网关 / 不可用" },
    ],
  },
  {
    title: "REST 设计",
    items: [
      { k: "资源路径", v: "/users/{id}/orders — 名词化" },
      { k: "查询参数", v: "过滤、排序、分页" },
      { k: "Idempotency-Key", v: "POST 安全重试" },
      { k: "ETag", v: "条件请求 → 304" },
      { k: "错误体", v: "code + message + request_id" },
      { k: "版本", v: "/v1 或 Accept 版本" },
    ],
  },
  {
    title: "鉴权与头",
    items: [
      { k: "Authorization", v: "Bearer <token>" },
      { k: "Content-Type", v: "application/json" },
      { k: "Accept", v: "内容协商" },
      { k: "X-Request-Id", v: "链路追踪" },
      { k: "CORS", v: "浏览器跨域；服务端配置 ACAO" },
    ],
  },
  {
    title: "gRPC",
    items: [
      { k: ".proto", v: "契约；字段号稳定" },
      { k: "unary", v: "1 请求 1 响应" },
      { k: "server stream", v: "订阅 / 推送" },
      { k: "client stream", v: "分块上传" },
      { k: "bidi", v: "双向流" },
      { k: "metadata", v: "类似 HTTP 头" },
      { k: "deadline", v: "超时取消" },
      { k: "status", v: "NOT_FOUND / INVALID_ARGUMENT…" },
    ],
  },
  {
    title: "gRPC ↔ HTTP",
    items: [
      { k: "OK", v: "200" },
      { k: "INVALID_ARGUMENT", v: "400" },
      { k: "UNAUTHENTICATED", v: "401" },
      { k: "PERMISSION_DENIED", v: "403" },
      { k: "NOT_FOUND", v: "404" },
      { k: "RESOURCE_EXHAUSTED", v: "429" },
      { k: "UNAVAILABLE", v: "503" },
      { k: "DEADLINE_EXCEEDED", v: "504" },
    ],
  },
  {
    title: "工程化",
    items: [
      { k: "OpenAPI", v: "REST 契约与代码生成" },
      { k: "buf breaking", v: "proto 破坏性检查" },
      { k: "OTel", v: "trace / metrics / logs" },
      { k: "网关", v: "鉴权 · 限流 · 转码" },
      { k: "Connect / gRPC-Web", v: "浏览器可达" },
    ],
  },
];

function CheatsheetPage() {
  return (
    <div className="mx-auto max-w-3xl pb-16">
      <header className="mb-6">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <BookMarked className="h-3.5 w-3.5" />
          速查 · REST / gRPC
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold text-fg sm:text-3xl">
          API 速查表
        </h1>
        <p className="mt-2 text-sm text-muted">
          写接口时扫一眼。详细交互见课程；动手见{" "}
          <Link to="/studio" className="text-primary no-underline hover:underline">
            REST 工坊
          </Link>
          与{" "}
          <Link to="/playground" className="text-primary no-underline hover:underline">
            HTTP 演练
          </Link>
          。
        </p>
      </header>

      <div className="grid gap-4">
        {SECTIONS.map((sec) => (
          <section
            key={sec.title}
            className="overflow-hidden rounded-xl border border-border bg-surface"
          >
            <h2 className="border-b border-border bg-surface-2 px-4 py-2.5 font-display text-sm font-semibold text-fg">
              {sec.title}
            </h2>
            <ul className="divide-y divide-border">
              {sec.items.map((it) => (
                <li key={it.k} className="grid gap-1 px-4 py-2.5 sm:grid-cols-[12rem_1fr] sm:gap-3">
                  <code className="font-mono text-xs text-primary">{it.k}</code>
                  <span className="text-sm text-muted">{it.v}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <p className="mt-6 text-center text-xs text-subtle">
        建议路径：HTTP → REST 设计 → REST 实战 → gRPC 入门 → gRPC 进阶 → 工程化
      </p>
    </div>
  );
}

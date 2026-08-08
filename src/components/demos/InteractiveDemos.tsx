import type { ReactNode } from "react";
import { useMemo, useState, useEffect, useRef } from "react";
import type { DemoKind } from "@/data/lessons";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Play, RotateCcw, Zap, Radio } from "lucide-react";

export function InteractiveDemo({
  kind,
  title,
  hint,
}: {
  kind: DemoKind;
  title: string;
  hint?: string;
}) {
  return (
    <section className="overflow-hidden rounded-xl border border-border bg-surface shadow-soft">
      <div className="border-b border-border px-4 py-3">
        <p className="text-xs font-medium uppercase tracking-wider text-primary">
          交互 Demo
        </p>
        <h3 className="mt-0.5 font-display text-base font-semibold text-fg">{title}</h3>
        {hint ? <p className="mt-1 text-sm text-muted">{hint}</p> : null}
      </div>
      <div className="p-4 sm:p-5">
        <DemoBody kind={kind} />
      </div>
    </section>
  );
}

function DemoBody({ kind }: { kind: DemoKind }) {
  switch (kind) {
    case "http-anatomy":
      return <HttpAnatomyDemo />;
    case "methods":
      return <MethodsDemo />;
    case "status":
      return <StatusDemo />;
    case "headers":
      return <HeadersDemo />;
    case "json-body":
      return <JsonBodyDemo />;
    case "query-path":
      return <QueryPathDemo />;
    case "rest-resource":
      return <RestResourceDemo />;
    case "crud":
      return <CrudDemo />;
    case "idempotent":
      return <IdempotentDemo />;
    case "pagination":
      return <PaginationDemo />;
    case "errors":
      return <ErrorsDemo />;
    case "auth-bearer":
      return <AuthDemo />;
    case "content-type":
      return <ContentTypeDemo />;
    case "cors":
      return <CorsDemo />;
    case "versioning":
      return <VersioningDemo />;
    case "rest-vs-rpc":
      return <RestVsRpcDemo />;
    case "protobuf":
      return <ProtobufDemo />;
    case "grpc-unary":
      return <GrpcUnaryDemo />;
    case "grpc-stream":
      return <GrpcStreamDemo />;
    case "grpc-status":
      return <GrpcStatusDemo />;
    case "grpc-metadata":
      return <GrpcMetadataDemo />;
    case "contract":
      return <ContractDemo />;
    case "openapi":
      return <OpenApiDemo />;
    case "latency":
      return <LatencyDemo />;
    default:
      return <p className="text-sm text-muted">Demo 暂未实现：{kind}</p>;
  }
}

function Panel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-lg border border-border bg-surface-2 p-3 sm:p-4", className)}>
      {children}
    </div>
  );
}

function Label({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">{children}</p>;
}

function HttpAnatomyDemo() {
  const [method, setMethod] = useState("POST");
  const [path, setPath] = useState("/api/notes");
  const [body, setBody] = useState('{"title":"hello"}');
  const [sent, setSent] = useState(false);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel>
        <Label>请求</Label>
        <div className="flex flex-wrap gap-2">
          <select
            value={method}
            onChange={(e) => setMethod(e.target.value)}
            className="h-10 rounded-md border border-border bg-bg px-2 text-sm"
          >
            {["GET", "POST", "PUT", "DELETE"].map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
          <input
            value={path}
            onChange={(e) => setPath(e.target.value)}
            className="min-w-0 flex-1 rounded-md border border-border bg-bg px-2 font-mono text-sm"
          />
        </div>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          rows={3}
          className="mt-2 w-full rounded-md border border-border bg-bg p-2 font-mono text-xs"
        />
        <Button className="mt-2" size="sm" onClick={() => setSent(true)}>
          <Play className="mr-1 h-3.5 w-3.5" /> 发送
        </Button>
      </Panel>
      <Panel>
        <Label>报文预览</Label>
        <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-code-fg">
          {`${method} ${path} HTTP/1.1\nHost: api.local\nContent-Type: application/json\n\n${method === "GET" || method === "DELETE" ? "" : body}\n\n${
            sent
              ? `HTTP/1.1 ${method === "POST" ? "201 Created" : "200 OK"}\nContent-Type: application/json\n\n{"ok":true}`
              : "（点击发送查看响应）"
          }`}
        </pre>
      </Panel>
    </div>
  );
}

const METHOD_META: Record<string, { safe: boolean; idempotent: boolean; note: string }> = {
  GET: { safe: true, idempotent: true, note: "读资源，可缓存" },
  HEAD: { safe: true, idempotent: true, note: "同 GET 无 body" },
  OPTIONS: { safe: true, idempotent: true, note: "能力发现 / CORS" },
  PUT: { safe: false, idempotent: true, note: "全量替换" },
  DELETE: { safe: false, idempotent: true, note: "删除资源" },
  POST: { safe: false, idempotent: false, note: "创建或动作" },
  PATCH: { safe: false, idempotent: false, note: "部分更新（实现决定幂等）" },
};

function MethodsDemo() {
  const [m, setM] = useState("GET");
  const meta = METHOD_META[m]!;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {Object.keys(METHOD_META).map((k) => (
          <button
            key={k}
            type="button"
            onClick={() => setM(k)}
            className={cn(
              "rounded-full px-3 py-1.5 font-mono text-xs font-medium transition-colors",
              m === k ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted hover:text-fg",
            )}
          >
            {k}
          </button>
        ))}
      </div>
      <div className="mt-4 grid gap-2 sm:grid-cols-3">
        <Panel>
          <Label>安全</Label>
          <p className={cn("text-lg font-semibold", meta.safe ? "text-success" : "text-warn")}>
            {meta.safe ? "是" : "否"}
          </p>
        </Panel>
        <Panel>
          <Label>幂等</Label>
          <p className={cn("text-lg font-semibold", meta.idempotent ? "text-success" : "text-warn")}>
            {meta.idempotent ? "是" : "否"}
          </p>
        </Panel>
        <Panel>
          <Label>说明</Label>
          <p className="text-sm text-fg">{meta.note}</p>
        </Panel>
      </div>
    </div>
  );
}

const STATUSES = [
  { code: 200, t: "OK", d: "成功" },
  { code: 201, t: "Created", d: "已创建" },
  { code: 204, t: "No Content", d: "成功无正文" },
  { code: 301, t: "Moved Permanently", d: "永久重定向" },
  { code: 400, t: "Bad Request", d: "参数错误" },
  { code: 401, t: "Unauthorized", d: "未认证" },
  { code: 403, t: "Forbidden", d: "无权限" },
  { code: 404, t: "Not Found", d: "不存在" },
  { code: 409, t: "Conflict", d: "冲突" },
  { code: 429, t: "Too Many Requests", d: "限流" },
  { code: 500, t: "Internal Error", d: "服务端错误" },
  { code: 503, t: "Unavailable", d: "不可用" },
];

function StatusDemo() {
  const [code, setCode] = useState(200);
  const s = STATUSES.find((x) => x.code === code)!;
  const cls =
    code < 300 ? "text-success" : code < 400 ? "text-accent" : code < 500 ? "text-warn" : "text-danger";
  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {STATUSES.map((x) => (
          <button
            key={x.code}
            type="button"
            onClick={() => setCode(x.code)}
            className={cn(
              "rounded-md border px-2 py-1 font-mono text-xs",
              code === x.code ? "border-primary bg-primary-soft text-primary" : "border-border text-muted",
            )}
          >
            {x.code}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <p className={cn("font-mono text-3xl font-semibold tabular-nums", cls)}>{s.code}</p>
        <p className="mt-1 text-lg font-medium text-fg">{s.t}</p>
        <p className="text-sm text-muted">{s.d}</p>
      </Panel>
    </div>
  );
}

function HeadersDemo() {
  const [auth, setAuth] = useState(true);
  const [json, setJson] = useState(true);
  const [idem, setIdem] = useState(false);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel>
        <Label>开关</Label>
        {[
          { k: "Authorization", v: auth, set: setAuth },
          { k: "Content-Type: json", v: json, set: setJson },
          { k: "Idempotency-Key", v: idem, set: setIdem },
        ].map((row) => (
          <label key={row.k} className="mb-2 flex items-center justify-between gap-2 text-sm">
            <span className="font-mono text-xs text-fg">{row.k}</span>
            <input type="checkbox" checked={row.v} onChange={(e) => row.set(e.target.checked)} />
          </label>
        ))}
      </Panel>
      <Panel>
        <Label>实际请求头</Label>
        <pre className="font-mono text-xs text-code-fg whitespace-pre-wrap">
          {[
            json ? "Content-Type: application/json" : null,
            "Accept: application/json",
            auth ? "Authorization: Bearer tok_demo" : null,
            idem ? "Idempotency-Key: pay_42_1" : null,
          ]
            .filter(Boolean)
            .join("\n") || "（无头）"}
        </pre>
        <p className="mt-2 text-xs text-muted">
          {!auth ? "缺少 Authorization → 接口可能返回 401" : "已带鉴权"}
          {idem ? " · 带幂等键可安全重试" : ""}
        </p>
      </Panel>
    </div>
  );
}

function JsonBodyDemo() {
  const [raw, setRaw] = useState('{\n  "title": "hello",\n  "body": "world"\n}');
  const parsed = useMemo(() => {
    try {
      return { ok: true as const, value: JSON.parse(raw) };
    } catch (e) {
      return { ok: false as const, error: (e as Error).message };
    }
  }, [raw]);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <textarea
        value={raw}
        onChange={(e) => setRaw(e.target.value)}
        rows={8}
        className="w-full rounded-lg border border-border bg-code-bg p-3 font-mono text-xs text-code-fg"
      />
      <Panel>
        <Label>解析结果</Label>
        {parsed.ok ? (
          <pre className="overflow-x-auto font-mono text-xs text-success">
            {JSON.stringify(parsed.value, null, 2)}
          </pre>
        ) : (
          <p className="text-sm text-danger">{parsed.error}</p>
        )}
      </Panel>
    </div>
  );
}

function QueryPathDemo() {
  const [id, setId] = useState("42");
  const [status, setStatus] = useState("paid");
  const [page, setPage] = useState(1);
  const url = `/v1/users/${id}/orders?status=${encodeURIComponent(status)}&page=${page}`;
  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-3">
        <label className="text-sm">
          <span className="text-muted">user id</span>
          <input
            value={id}
            onChange={(e) => setId(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-2 font-mono text-sm"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted">status</span>
          <input
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-2 font-mono text-sm"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted">page</span>
          <input
            type="number"
            min={1}
            value={page}
            onChange={(e) => setPage(Number(e.target.value) || 1)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-2 font-mono text-sm"
          />
        </label>
      </div>
      <Panel>
        <Label>结果 URL</Label>
        <code className="break-all font-mono text-sm text-primary">{url}</code>
      </Panel>
    </div>
  );
}

function RestResourceDemo() {
  const actions = [
    { a: "列出用户", bad: "/getUsers", good: "GET /users" },
    { a: "获取用户 7", bad: "/getUser?id=7", good: "GET /users/7" },
    { a: "创建订单", bad: "/createOrder", good: "POST /orders" },
    { a: "取消订单", bad: "/doCancel", good: "POST /orders/9:cancel" },
  ];
  const [i, setI] = useState(0);
  const cur = actions[i]!;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {actions.map((x, idx) => (
          <button
            key={x.a}
            type="button"
            onClick={() => setI(idx)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs",
              i === idx ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            {x.a}
          </button>
        ))}
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        <Panel>
          <Label>动作式（差）</Label>
          <code className="font-mono text-sm text-danger">{cur.bad}</code>
        </Panel>
        <Panel>
          <Label>资源式（好）</Label>
          <code className="font-mono text-sm text-success">{cur.good}</code>
        </Panel>
      </div>
    </div>
  );
}

function CrudDemo() {
  const [items, setItems] = useState<{ id: string; title: string }[]>([
    { id: "n1", title: "第一篇" },
  ]);
  const [title, setTitle] = useState("");
  const [log, setLog] = useState<string[]>([]);
  function push(s: string) {
    setLog((L) => [s, ...L].slice(0, 6));
  }
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel>
        <Label>资源 /notes</Label>
        <div className="flex gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="标题"
            className="min-w-0 flex-1 rounded-md border border-border bg-bg px-2 py-2 text-sm"
          />
          <Button
            size="sm"
            onClick={() => {
              if (!title.trim()) return;
              const id = `n_${Date.now().toString(36)}`;
              setItems((xs) => [...xs, { id, title: title.trim() }]);
              push(`POST /notes → 201 ${id}`);
              setTitle("");
            }}
          >
            POST
          </Button>
        </div>
        <ul className="mt-3 space-y-2">
          {items.map((it) => (
            <li
              key={it.id}
              className="flex items-center justify-between gap-2 rounded-md border border-border bg-bg px-2 py-2 text-sm"
            >
              <span className="truncate">
                <span className="font-mono text-xs text-subtle">{it.id}</span> {it.title}
              </span>
              <button
                type="button"
                className="text-xs text-danger"
                onClick={() => {
                  setItems((xs) => xs.filter((x) => x.id !== it.id));
                  push(`DELETE /notes/${it.id} → 204`);
                }}
              >
                DELETE
              </button>
            </li>
          ))}
        </ul>
      </Panel>
      <Panel>
        <Label>HTTP 日志</Label>
        <ul className="space-y-1 font-mono text-xs text-muted">
          {log.length === 0 ? <li>操作后显示</li> : log.map((l, i) => <li key={i}>{l}</li>)}
        </ul>
      </Panel>
    </div>
  );
}

function IdempotentDemo() {
  const [withKey, setWithKey] = useState(true);
  const [charges, setCharges] = useState(0);
  const [calls, setCalls] = useState(0);
  const seen = useRef(new Set<string>());
  function pay() {
    setCalls((c) => c + 1);
    if (withKey) {
      if (seen.current.has("pay_1")) return;
      seen.current.add("pay_1");
    }
    setCharges((c) => c + 1);
  }
  function reset() {
    seen.current.clear();
    setCharges(0);
    setCalls(0);
  }
  return (
    <div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={withKey} onChange={(e) => setWithKey(e.target.checked)} />
        使用 Idempotency-Key
      </label>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" onClick={pay}>
          <Zap className="mr-1 h-3.5 w-3.5" /> 支付 POST
        </Button>
        <Button size="sm" variant="secondary" onClick={reset}>
          <RotateCcw className="mr-1 h-3.5 w-3.5" /> 重置
        </Button>
      </div>
      <div className="mt-3 grid grid-cols-2 gap-2">
        <Panel>
          <Label>客户端调用次数</Label>
          <p className="font-mono text-2xl">{calls}</p>
        </Panel>
        <Panel>
          <Label>实际扣款次数</Label>
          <p className={cn("font-mono text-2xl", charges > 1 ? "text-danger" : "text-success")}>
            {charges}
          </p>
        </Panel>
      </div>
      <p className="mt-2 text-xs text-muted">连点「支付」模拟超时重试。有幂等键时只扣一次。</p>
    </div>
  );
}

function PaginationDemo() {
  const all = Array.from({ length: 23 }, (_, i) => `item_${i + 1}`);
  const [mode, setMode] = useState<"offset" | "cursor">("offset");
  const [page, setPage] = useState(1);
  const [cursor, setCursor] = useState(0);
  const size = 5;
  const slice =
    mode === "offset"
      ? all.slice((page - 1) * size, page * size)
      : all.slice(cursor, cursor + size);
  const nextCursor = cursor + size;
  return (
    <div>
      <div className="flex gap-2">
        {(["offset", "cursor"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => setMode(m)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs",
              mode === m ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            {m}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <ul className="font-mono text-sm">
          {slice.map((x) => (
            <li key={x}>{x}</li>
          ))}
        </ul>
        <div className="mt-3 flex flex-wrap gap-2">
          {mode === "offset" ? (
            <>
              <Button size="sm" variant="secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
                上一页
              </Button>
              <Button
                size="sm"
                variant="secondary"
                disabled={page * size >= all.length}
                onClick={() => setPage((p) => p + 1)}
              >
                下一页 page={page + 1}
              </Button>
              <span className="self-center text-xs text-muted">
                ?page={page}&page_size={size}
              </span>
            </>
          ) : (
            <>
              <Button
                size="sm"
                variant="secondary"
                disabled={nextCursor >= all.length}
                onClick={() => setCursor(nextCursor)}
              >
                next_cursor
              </Button>
              <Button size="sm" variant="secondary" onClick={() => setCursor(0)}>
                重置
              </Button>
              <span className="self-center text-xs text-muted">
                cursor={cursor} has_more={String(nextCursor < all.length)}
              </span>
            </>
          )}
        </div>
      </Panel>
    </div>
  );
}

function ErrorsDemo() {
  const cases = [
    { name: "缺 token", status: 401, code: "UNAUTHENTICATED", msg: "未登录" },
    { name: "无权限", status: 403, code: "FORBIDDEN", msg: "不能访问该资源" },
    { name: "不存在", status: 404, code: "NOTE_NOT_FOUND", msg: "笔记不存在" },
    { name: "校验失败", status: 400, code: "VALIDATION_FAILED", msg: "title 必填" },
  ];
  const [i, setI] = useState(0);
  const c = cases[i]!;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {cases.map((x, idx) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setI(idx)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs",
              i === idx ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            {x.name}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <p className="font-mono text-2xl text-warn">{c.status}</p>
        <pre className="mt-2 overflow-x-auto font-mono text-xs">
          {JSON.stringify({ error: { code: c.code, message: c.msg, request_id: "req_demo" } }, null, 2)}
        </pre>
      </Panel>
    </div>
  );
}

function AuthDemo() {
  const [token, setToken] = useState<string | null>(null);
  const [result, setResult] = useState<string>("尚未请求");
  function login() {
    setToken("tok_" + Math.random().toString(36).slice(2, 8));
    setResult("登录成功，已获得 token");
  }
  function me() {
    if (!token) setResult("GET /api/me → 401 Unauthorized");
    else setResult(`GET /api/me → 200 {"name":"学员","token":"${token}"}`);
  }
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <Button size="sm" onClick={login}>
          登录
        </Button>
        <Button size="sm" variant="secondary" onClick={me}>
          GET /me
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setToken(null);
            setResult("已清除 token");
          }}
        >
          登出
        </Button>
      </div>
      <Panel>
        <p className="font-mono text-xs text-muted">token: {token ?? "（无）"}</p>
        <p className="mt-2 text-sm text-fg">{result}</p>
      </Panel>
    </div>
  );
}

function ContentTypeDemo() {
  const [accept, setAccept] = useState("application/json");
  const supported = ["application/json"];
  const ok = supported.includes(accept);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["application/json", "application/xml", "text/csv"].map((a) => (
          <button
            key={a}
            type="button"
            onClick={() => setAccept(a)}
            className={cn(
              "rounded-full px-3 py-1.5 font-mono text-[11px]",
              accept === a ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            Accept: {a}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        {ok ? (
          <pre className="font-mono text-xs text-success">{`HTTP/1.1 200 OK\nContent-Type: application/json\n\n{"id":"n1"}`}</pre>
        ) : (
          <pre className="font-mono text-xs text-danger">{`HTTP/1.1 406 Not Acceptable\n\n{"message":"only application/json"}`}</pre>
        )}
      </Panel>
    </div>
  );
}

function CorsDemo() {
  const [origin, setOrigin] = useState("https://app.example.com");
  const allow = ["https://app.example.com", "http://localhost:5173"];
  const pass = allow.includes(origin);
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["https://app.example.com", "https://evil.test", "http://localhost:5173"].map((o) => (
          <button
            key={o}
            type="button"
            onClick={() => setOrigin(o)}
            className={cn(
              "rounded-full px-3 py-1.5 text-[11px]",
              origin === o ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            {o}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <p className="text-sm">
          OPTIONS 预检 · Origin: <span className="font-mono">{origin}</span>
        </p>
        <p className={cn("mt-2 font-mono text-sm", pass ? "text-success" : "text-danger")}>
          {pass
            ? "Access-Control-Allow-Origin: " + origin
            : "无 ACAO → 浏览器拦截响应"}
        </p>
      </Panel>
    </div>
  );
}

function VersioningDemo() {
  const [v, setV] = useState<"v1" | "v2">("v1");
  const body =
    v === "v1"
      ? { id: "42", name: "Ada" }
      : { id: "42", display_name: "Ada", profile: { locale: "zh-CN" } };
  return (
    <div>
      <div className="flex gap-2">
        {(["v1", "v2"] as const).map((x) => (
          <button
            key={x}
            type="button"
            onClick={() => setV(x)}
            className={cn(
              "rounded-full px-3 py-1.5 font-mono text-xs",
              v === x ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            /{x}/users/42
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <pre className="font-mono text-xs">{JSON.stringify(body, null, 2)}</pre>
      </Panel>
    </div>
  );
}

function RestVsRpcDemo() {
  const scenarios = [
    {
      name: "公开移动端 API",
      pick: "REST",
      why: "缓存、工具链、人类可读调试成熟",
    },
    {
      name: "内部订单同步",
      pick: "gRPC",
      why: "强契约、低延迟、多语言 stub",
    },
    {
      name: "实时行情推送",
      pick: "gRPC stream",
      why: "原生服务端流，背压与取消清晰",
    },
    {
      name: "第三方 Webhook",
      pick: "REST",
      why: "HTTP 回调简单，生态通用",
    },
  ];
  const [i, setI] = useState(0);
  const s = scenarios[i]!;
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {scenarios.map((x, idx) => (
          <button
            key={x.name}
            type="button"
            onClick={() => setI(idx)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs",
              i === idx ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            {x.name}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <p className="text-sm text-muted">推荐</p>
        <p className="font-display text-xl font-semibold text-primary">{s.pick}</p>
        <p className="mt-1 text-sm text-fg">{s.why}</p>
      </Panel>
    </div>
  );
}

function ProtobufDemo() {
  const [includeEmail, setIncludeEmail] = useState(false);
  const [reuseDeleted, setReuseDeleted] = useState(false);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel>
        <Label>字段演进实验</Label>
        <label className="mb-2 flex items-center gap-2 text-sm">
          <input type="checkbox" checked={includeEmail} onChange={(e) => setIncludeEmail(e.target.checked)} />
          新增 email = 5
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={reuseDeleted}
            onChange={(e) => setReuseDeleted(e.target.checked)}
          />
          复用已删字段号 3（危险）
        </label>
      </Panel>
      <Panel>
        <Label>.proto 预览</Label>
        <pre className="font-mono text-[11px] leading-relaxed text-code-fg">{`message User {
  string id = 1;
  string name = 2;
  reserved 3; // 曾用 phone
  int64 created = 4;${includeEmail ? "\n  string email = 5;" : ""}${
          reuseDeleted ? "\n  // ⚠ string phone = 3;  // 破坏兼容" : ""
        }
}`}</pre>
        {reuseDeleted ? (
          <p className="mt-2 text-xs text-danger">复用编号会导致旧二进制被错误解码。</p>
        ) : (
          <p className="mt-2 text-xs text-success">使用 reserved 保护已删编号。</p>
        )}
      </Panel>
    </div>
  );
}

function GrpcUnaryDemo() {
  const [ms, setMs] = useState(800);
  const [deadline, setDeadline] = useState(1000);
  const [log, setLog] = useState("尚未调用");
  const [busy, setBusy] = useState(false);
  async function call() {
    setBusy(true);
    setLog("调用 GetNote…");
    await new Promise((r) => setTimeout(r, ms));
    if (ms > deadline) setLog(`DEADLINE_EXCEEDED（耗时 ${ms}ms > deadline ${deadline}ms）`);
    else setLog(`OK · Note{id:"n1", title:"hello"} · ${ms}ms`);
    setBusy(false);
  }
  return (
    <div className="space-y-3">
      <div className="grid gap-2 sm:grid-cols-2">
        <label className="text-sm">
          <span className="text-muted">模拟服务耗时 {ms}ms</span>
          <input
            type="range"
            min={100}
            max={2000}
            step={100}
            value={ms}
            onChange={(e) => setMs(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>
        <label className="text-sm">
          <span className="text-muted">deadline {deadline}ms</span>
          <input
            type="range"
            min={100}
            max={2000}
            step={100}
            value={deadline}
            onChange={(e) => setDeadline(Number(e.target.value))}
            className="mt-1 w-full"
          />
        </label>
      </div>
      <Button size="sm" disabled={busy} onClick={call}>
        调用 unary RPC
      </Button>
      <Panel>
        <p className="font-mono text-sm">{log}</p>
      </Panel>
    </div>
  );
}

function GrpcStreamDemo() {
  const [events, setEvents] = useState<string[]>([]);
  const [running, setRunning] = useState(false);
  const timer = useRef<number | null>(null);
  useEffect(() => () => {
    if (timer.current) window.clearInterval(timer.current);
  }, []);
  function start() {
    setEvents([]);
    setRunning(true);
    let n = 0;
    timer.current = window.setInterval(() => {
      n += 1;
      setEvents((e) => [`NoteEvent#${n} update`, ...e].slice(0, 8));
      if (n >= 6) {
        if (timer.current) window.clearInterval(timer.current);
        setRunning(false);
        setEvents((e) => ["[stream closed]", ...e]);
      }
    }, 400);
  }
  function stop() {
    if (timer.current) window.clearInterval(timer.current);
    setRunning(false);
    setEvents((e) => ["[cancelled by client]", ...e]);
  }
  return (
    <div>
      <div className="flex gap-2">
        <Button size="sm" disabled={running} onClick={start}>
          <Radio className="mr-1 h-3.5 w-3.5" /> 订阅 server stream
        </Button>
        <Button size="sm" variant="secondary" disabled={!running} onClick={stop}>
          取消
        </Button>
      </div>
      <Panel className="mt-3">
        <ul className="space-y-1 font-mono text-xs text-muted">
          {events.length === 0 ? <li>等待事件…</li> : events.map((e, i) => <li key={i}>{e}</li>)}
        </ul>
      </Panel>
    </div>
  );
}

const GRPC_HTTP: { g: string; h: number; d: string }[] = [
  { g: "OK", h: 200, d: "成功" },
  { g: "INVALID_ARGUMENT", h: 400, d: "参数错误" },
  { g: "UNAUTHENTICATED", h: 401, d: "未认证" },
  { g: "PERMISSION_DENIED", h: 403, d: "无权限" },
  { g: "NOT_FOUND", h: 404, d: "不存在" },
  { g: "ALREADY_EXISTS", h: 409, d: "已存在" },
  { g: "RESOURCE_EXHAUSTED", h: 429, d: "限流/配额" },
  { g: "DEADLINE_EXCEEDED", h: 504, d: "超时" },
  { g: "UNAVAILABLE", h: 503, d: "不可用" },
  { g: "INTERNAL", h: 500, d: "内部错误" },
];

function GrpcStatusDemo() {
  const [i, setI] = useState(0);
  const c = GRPC_HTTP[i]!;
  return (
    <div>
      <div className="flex flex-wrap gap-1.5">
        {GRPC_HTTP.map((x, idx) => (
          <button
            key={x.g}
            type="button"
            onClick={() => setI(idx)}
            className={cn(
              "rounded-md border px-2 py-1 font-mono text-[10px]",
              i === idx ? "border-primary bg-primary-soft text-primary" : "border-border text-muted",
            )}
          >
            {x.g}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <p className="font-mono text-lg text-primary">{c.g}</p>
        <p className="mt-1 text-sm text-fg">
          → HTTP <span className="font-mono font-semibold">{c.h}</span> · {c.d}
        </p>
      </Panel>
    </div>
  );
}

function GrpcMetadataDemo() {
  const [token, setToken] = useState("tok_demo");
  const [rid, setRid] = useState("req_01H");
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <Panel>
        <label className="mb-2 block text-sm">
          authorization
          <input
            value={token}
            onChange={(e) => setToken(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-2 font-mono text-xs"
          />
        </label>
        <label className="block text-sm">
          x-request-id
          <input
            value={rid}
            onChange={(e) => setRid(e.target.value)}
            className="mt-1 w-full rounded-md border border-border bg-bg px-2 py-2 font-mono text-xs"
          />
        </label>
      </Panel>
      <Panel>
        <Label>outgoing metadata</Label>
        <pre className="font-mono text-xs">{`metadata.Pairs(
  "authorization", "Bearer ${token}",
  "x-request-id", "${rid}",
)`}</pre>
      </Panel>
    </div>
  );
}

function ContractDemo() {
  const items = [
    { t: "新增可选字段", risk: "低", note: "向后兼容" },
    { t: "删除字段", risk: "高", note: "需版本或 reserved" },
    { t: "改字段类型", risk: "高", note: "破坏解码" },
    { t: "新增 RPC 方法", risk: "低", note: "旧客户端忽略" },
    { t: "改 URL 语义", risk: "中", note: "需文档与弃用期" },
  ];
  return (
    <div className="space-y-2">
      {items.map((x) => (
        <div
          key={x.t}
          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border bg-surface-2 px-3 py-2 text-sm"
        >
          <span className="font-medium text-fg">{x.t}</span>
          <span
            className={cn(
              "rounded-full px-2 py-0.5 text-[11px]",
              x.risk === "低"
                ? "bg-primary/15 text-primary"
                : x.risk === "中"
                  ? "bg-warn/15 text-warn"
                  : "bg-danger/15 text-danger",
            )}
          >
            风险 {x.risk}
          </span>
          <span className="w-full text-xs text-muted sm:w-auto">{x.note}</span>
        </div>
      ))}
    </div>
  );
}

function OpenApiDemo() {
  const [path, setPath] = useState("/notes/{id}");
  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {["/notes", "/notes/{id}", "/auth/login"].map((p) => (
          <button
            key={p}
            type="button"
            onClick={() => setPath(p)}
            className={cn(
              "rounded-full px-3 py-1.5 font-mono text-xs",
              path === p ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted",
            )}
          >
            {p}
          </button>
        ))}
      </div>
      <Panel className="mt-3">
        <pre className="overflow-x-auto font-mono text-[11px] leading-relaxed">{
          path === "/notes"
            ? `paths:
  /notes:
    get:
      summary: List notes
      responses:
        "200":
          description: OK`
            : path === "/notes/{id}"
              ? `paths:
  /notes/{id}:
    get:
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: string }
      responses:
        "200": { description: OK }
        "404": { description: Not Found }`
              : `paths:
  /auth/login:
    post:
      requestBody:
        content:
          application/json:
            schema:
              type: object
              required: [email, password]
      responses:
        "200": { description: token }`
        }</pre>
      </Panel>
    </div>
  );
}

function LatencyDemo() {
  const [cache, setCache] = useState(false);
  const [hits, setHits] = useState(0);
  const [miss, setMiss] = useState(0);
  const [last, setLast] = useState<number | null>(null);
  function req() {
    if (cache && hits + miss > 0) {
      setHits((h) => h + 1);
      setLast(3);
    } else {
      setMiss((m) => m + 1);
      setLast(120);
    }
  }
  return (
    <div>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={cache} onChange={(e) => setCache(e.target.checked)} />
        启用 ETag 缓存（第二次起 304）
      </label>
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={req}>
          GET /resource
        </Button>
        <Button
          size="sm"
          variant="secondary"
          onClick={() => {
            setHits(0);
            setMiss(0);
            setLast(null);
          }}
        >
          重置
        </Button>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        <Panel>
          <Label>延迟</Label>
          <p className="font-mono text-xl">{last == null ? "—" : `${last}ms`}</p>
        </Panel>
        <Panel>
          <Label>未命中</Label>
          <p className="font-mono text-xl">{miss}</p>
        </Panel>
        <Panel>
          <Label>命中</Label>
          <p className="font-mono text-xl text-success">{hits}</p>
        </Panel>
      </div>
    </div>
  );
}

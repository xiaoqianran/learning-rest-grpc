import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Code2, Play, Trash2 } from "lucide-react";

type Preset = {
  id: string;
  title: string;
  summary: string;
  method: string;
  path: string;
  headers: string;
  body: string;
};

const PRESETS: Preset[] = [
  {
    id: "get-notes",
    title: "GET 列表",
    summary: "未鉴权会 401",
    method: "GET",
    path: "/api/notes",
    headers: "Accept: application/json",
    body: "",
  },
  {
    id: "login",
    title: "登录",
    summary: "拿 Bearer token",
    method: "POST",
    path: "/api/auth/login",
    headers: "Content-Type: application/json\nAccept: application/json",
    body: '{\n  "email": "demo@api.dev",\n  "password": "password123"\n}',
  },
  {
    id: "create",
    title: "创建笔记",
    summary: "需要 Authorization",
    method: "POST",
    path: "/api/notes",
    headers:
      "Content-Type: application/json\nAccept: application/json\nAuthorization: Bearer <paste-token>",
    body: '{\n  "title": "from playground",\n  "body": "hello REST"\n}',
  },
  {
    id: "me",
    title: "当前用户",
    summary: "GET /api/me",
    method: "GET",
    path: "/api/me",
    headers: "Accept: application/json\nAuthorization: Bearer <paste-token>",
    body: "",
  },
];

export const Route = createFileRoute("/playground")({
  component: PlaygroundPage,
});

function parseHeaders(raw: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of raw.split("\n")) {
    const i = line.indexOf(":");
    if (i <= 0) continue;
    const k = line.slice(0, i).trim();
    const v = line.slice(i + 1).trim();
    if (k) out[k] = v;
  }
  return out;
}

function apiUrl(path: string) {
  const base = import.meta.env.BASE_URL || "/";
  const root = base.endsWith("/") ? base : `${base}/`;
  return `${root}${path.replace(/^\//, "")}`;
}

function PlaygroundPage() {
  const [active, setActive] = useState(PRESETS[0]!.id);
  const preset = useMemo(() => PRESETS.find((p) => p.id === active) ?? PRESETS[0]!, [active]);
  const [method, setMethod] = useState(preset.method);
  const [path, setPath] = useState(preset.path);
  const [headers, setHeaders] = useState(preset.headers);
  const [body, setBody] = useState(preset.body);
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<string>("发送请求后显示响应（需 MSW 已启动，首页加载后可用）");

  function loadPreset(id: string) {
    const p = PRESETS.find((x) => x.id === id)!;
    setActive(id);
    setMethod(p.method);
    setPath(p.path);
    setHeaders(p.headers);
    setBody(p.body);
    setResult("已加载预设");
  }

  async function send() {
    setBusy(true);
    const t0 = performance.now();
    try {
      const init: RequestInit = {
        method,
        headers: parseHeaders(headers),
      };
      if (method !== "GET" && method !== "HEAD" && body.trim()) {
        init.body = body;
      }
      const res = await fetch(apiUrl(path), init);
      const text = await res.text();
      let pretty = text;
      try {
        pretty = JSON.stringify(JSON.parse(text), null, 2);
      } catch {
        /* keep */
      }
      const hs: string[] = [];
      res.headers.forEach((v, k) => hs.push(`${k}: ${v}`));
      setResult(
        [
          `HTTP ${res.status} ${res.statusText}`,
          `time: ${Math.round(performance.now() - t0)}ms`,
          "",
          hs.join("\n") || "(no headers)",
          "",
          pretty || "(empty body)",
        ].join("\n"),
      );
    } catch (e) {
      setResult(`Network error: ${(e as Error).message}`);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mx-auto max-w-5xl pb-16">
      <header className="mb-5">
        <p className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-primary">
          <Code2 className="h-3.5 w-3.5" />
          HTTP 演练场
        </p>
        <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-fg sm:text-3xl">
          请求构造器
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
          对站内模拟 API（MSW）发真实 fetch。先「登录」复制 token，再贴到 Authorization 头。
        </p>
      </header>

      <div className="mb-4 flex flex-wrap gap-2">
        {PRESETS.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => loadPreset(p.id)}
            className={cn(
              "rounded-full px-3 py-1.5 text-xs font-medium transition-colors",
              active === p.id ? "bg-primary text-primary-fg" : "bg-surface-3 text-muted hover:text-fg",
            )}
          >
            {p.title}
          </button>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-3 rounded-xl border border-border bg-surface p-4 shadow-soft">
          <div className="flex flex-wrap gap-2">
            <select
              value={method}
              onChange={(e) => setMethod(e.target.value)}
              className="h-10 rounded-md border border-border bg-bg px-2 font-mono text-sm"
            >
              {["GET", "POST", "PUT", "PATCH", "DELETE"].map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
            <input
              value={path}
              onChange={(e) => setPath(e.target.value)}
              className="min-w-0 flex-1 rounded-md border border-border bg-bg px-3 font-mono text-sm"
            />
          </div>
          <div>
            <p className="mb-1 text-xs text-muted">Headers（每行 Key: Value）</p>
            <textarea
              value={headers}
              onChange={(e) => setHeaders(e.target.value)}
              rows={5}
              className="w-full rounded-md border border-border bg-code-bg p-2 font-mono text-xs text-code-fg"
            />
          </div>
          <div>
            <p className="mb-1 text-xs text-muted">Body</p>
            <textarea
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows={8}
              className="w-full rounded-md border border-border bg-code-bg p-2 font-mono text-xs text-code-fg"
            />
          </div>
          <div className="flex gap-2">
            <Button onClick={send} disabled={busy}>
              <Play className="mr-1 h-4 w-4" />
              {busy ? "发送中…" : "发送"}
            </Button>
            <Button variant="secondary" onClick={() => setResult("")}>
              <Trash2 className="mr-1 h-4 w-4" />
              清空输出
            </Button>
          </div>
          <p className="text-xs text-subtle">{preset.summary}</p>
        </div>
        <div className="rounded-xl border border-border bg-code-bg p-4 shadow-soft">
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-subtle">Response</p>
          <pre className="max-h-[480px] overflow-auto whitespace-pre-wrap font-mono text-xs leading-relaxed text-code-fg">
            {result || "—"}
          </pre>
        </div>
      </div>
    </div>
  );
}

export type QuizQuestion = {
  id: string;
  question: string;
  options: string[];
  answer: number;
  explain: string;
};

export type DemoKind =
  | "http-anatomy"
  | "methods"
  | "status"
  | "headers"
  | "json-body"
  | "query-path"
  | "rest-resource"
  | "crud"
  | "idempotent"
  | "pagination"
  | "errors"
  | "auth-bearer"
  | "content-type"
  | "cors"
  | "versioning"
  | "rest-vs-rpc"
  | "protobuf"
  | "grpc-unary"
  | "grpc-stream"
  | "grpc-status"
  | "grpc-metadata"
  | "contract"
  | "openapi"
  | "latency";

export type LessonBlock =
  | { type: "text"; title?: string; body: string }
  | { type: "code"; title?: string; lang?: string; code: string }
  | { type: "tip"; body: string }
  | { type: "demo"; kind: DemoKind; title: string; hint?: string }
  | { type: "quiz"; questions: QuizQuestion[] };

export type Lesson = {
  slug: string;
  title: string;
  summary: string;
  level: "入门" | "进阶" | "实战";
  track: "HTTP 基础" | "REST 设计" | "REST 实战" | "gRPC 入门" | "gRPC 进阶" | "工程化" | "对照补全";
  format?: "course" | "reference";
  minutes: number;
  official?: string;
  blocks: LessonBlock[];
};

function q(
  id: string,
  question: string,
  options: string[],
  answer: number,
  explain: string,
): QuizQuestion {
  return { id, question, options, answer, explain };
}

export const LESSONS: Lesson[] = [
  // ───────── HTTP 基础 ─────────
  {
    slug: "intro",
    title: "REST 与 gRPC 是什么",
    summary: "两种主流 API 风格的定位与取舍。",
    level: "入门",
    track: "HTTP 基础",
    minutes: 8,
    official: "https://restfulapi.net/",
    blocks: [
      {
        type: "text",
        title: "一句话定位",
        body: "REST 是基于 HTTP 资源语义的接口风格，浏览器与网关天然友好；gRPC 是基于 HTTP/2 + Protobuf 的 RPC 框架，默认二进制、强类型、擅长服务间通信与流式场景。\n\n本站目标：读一点 → 动手一点 → 测一点。你会在浏览器里真正发出 REST 请求（MSW 模拟），并用交互 Demo 理解 gRPC 的消息、流与状态码。",
      },
      {
        type: "code",
        title: "对照：同一业务两种表达",
        lang: "http",
        code: `# REST
GET /v1/users/42 HTTP/1.1
Accept: application/json

# gRPC (概念)
rpc GetUser(GetUserRequest) returns (User);
// message GetUserRequest { int64 id = 1; }`,
      },
      { type: "demo", kind: "rest-vs-rpc", title: "动手：REST vs RPC 一眼对比" },
      {
        type: "quiz",
        questions: [
          q("i1", "REST 主要依托？", ["自定义二进制协议", "HTTP 资源语义", "仅 WebSocket", "仅 SMTP"], 1, "REST 与 HTTP 方法/状态码/URI 深度绑定。"),
          q("i2", "gRPC 默认载荷？", ["纯文本 HTML", "Protobuf 二进制", "仅 CSV", "仅 YAML"], 1, "Protobuf 序列化紧凑且有 schema。"),
        ],
      },
    ],
  },
  {
    slug: "http-anatomy",
    title: "HTTP 报文解剖",
    summary: "请求行、头、体与响应结构。",
    level: "入门",
    track: "HTTP 基础",
    minutes: 10,
    official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Messages",
    blocks: [
      {
        type: "text",
        title: "请求与响应",
        body: "一次 HTTP 调用 = 请求行（方法 + 路径 + 版本）+ 请求头 + 可选请求体；服务器返回状态行 + 响应头 + 可选响应体。\n\nAPI 调试时先看：方法对不对、路径对不对、状态码、Content-Type、以及 body 是否真的是 JSON。",
      },
      {
        type: "code",
        title: "原始报文示意",
        lang: "http",
        code: `POST /api/notes HTTP/1.1
Host: api.example.com
Content-Type: application/json
Authorization: Bearer tok_xxx

{"title":"hello","body":"world"}

HTTP/1.1 201 Created
Content-Type: application/json
Location: /api/notes/n_9

{"id":"n_9","title":"hello"}`,
      },
      { type: "demo", kind: "http-anatomy", title: "动手：拼装一条 HTTP 报文" },
      {
        type: "quiz",
        questions: [
          q("ha1", "请求行包含？", ["仅 Host", "方法 + 路径 + 版本", "仅 Cookie", "仅 TLS"], 1, "例如 GET /path HTTP/1.1。"),
          q("ha2", "201 常见含义？", ["永久删除", "已创建资源", "网关超时", "未找到"], 1, "Created，常伴随 Location。"),
        ],
      },
    ],
  },
  {
    slug: "methods",
    title: "HTTP 方法语义",
    summary: "GET / POST / PUT / PATCH / DELETE 与安全、幂等。",
    level: "入门",
    track: "HTTP 基础",
    minutes: 12,
    official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
    blocks: [
      {
        type: "text",
        title: "方法不是随便选",
        body: "GET：读（安全、幂等）；POST：创建/动作（通常不幂等）；PUT：全量替换（幂等）；PATCH：部分更新；DELETE：删除（幂等）。\n\n安全 = 不改变服务端状态；幂等 = 同一请求重复执行效果相同。缓存、重试、网关都依赖你选对方法。",
      },
      {
        type: "code",
        title: "典型映射",
        lang: "http",
        code: `GET    /users          # 列表
POST   /users          # 创建
GET    /users/42       # 详情
PUT    /users/42       # 全量替换
PATCH  /users/42       # 部分字段
DELETE /users/42       # 删除`,
      },
      { type: "demo", kind: "methods", title: "动手：选方法，看安全/幂等" },
      {
        type: "quiz",
        questions: [
          q("m1", "默认安全的方法？", ["POST", "GET", "PATCH", "CONNECT"], 1, "GET/HEAD/OPTIONS 等为安全方法。"),
          q("m2", "PUT 相对 POST？", ["更不幂等", "通常幂等", "不能带 body", "只能删除"], 1, "同一资源重复 PUT 结果一致。"),
        ],
      },
    ],
  },
  {
    slug: "status-codes",
    title: "状态码速通",
    summary: "2xx / 3xx / 4xx / 5xx 与 API 实践。",
    level: "入门",
    track: "HTTP 基础",
    minutes: 12,
    official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
    blocks: [
      {
        type: "text",
        title: "别只会用 200 与 500",
        body: "2xx 成功：200 OK、201 Created、204 No Content。\n4xx 客户端错：400 参数、401 未认证、403 无权限、404 不存在、409 冲突、422 业务校验、429 限流。\n5xx 服务端错：500 未知、502 网关、503 不可用。\n\n客户端应分支处理；日志与监控按类别聚合。",
      },
      {
        type: "code",
        title: "JSON 错误体约定（示例）",
        lang: "json",
        code: `{
  "error": {
    "code": "VALIDATION_FAILED",
    "message": "email is invalid",
    "fields": { "email": "must be a valid email" }
  }
}`,
      },
      { type: "demo", kind: "status", title: "动手：点状态码看含义" },
      {
        type: "quiz",
        questions: [
          q("s1", "未带 token 应返回？", ["200", "401", "500", "301"], 1, "401 Unauthorized（未认证）。"),
          q("s2", "限流常用？", ["418", "429", "206", "102"], 1, "Too Many Requests。"),
        ],
      },
    ],
  },
  {
    slug: "headers",
    title: "请求/响应头",
    summary: "Content-Type、Accept、Authorization、缓存与追踪。",
    level: "入门",
    track: "HTTP 基础",
    minutes: 10,
    official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers",
    blocks: [
      {
        type: "text",
        title: "头决定「怎么传」",
        body: "Content-Type：我发的是什么；Accept：我能收什么；Authorization：我是谁；Idempotency-Key：重试安全；Cache-Control / ETag：缓存；X-Request-Id / traceparent：链路追踪。\n\ngRPC 也有 metadata，概念对等。",
      },
      {
        type: "code",
        title: "常见头",
        lang: "http",
        code: `Content-Type: application/json
Accept: application/json
Authorization: Bearer eyJhbGciOi...
Idempotency-Key: 8f3c-...
X-Request-Id: req_01H...`,
      },
      { type: "demo", kind: "headers", title: "动手：开关请求头观察影响" },
      {
        type: "quiz",
        questions: [
          q("h1", "Bearer Token 放在？", ["URL 查询串最佳", "Authorization 头", "仅 Cookie 名 Host", "TLS SNI"], 1, "Authorization: Bearer <token>。"),
          q("h2", "Accept 的作用？", ["指定 TLS 版本", "内容协商：客户端可接受的类型", "压缩算法强制", "DNS"], 1, "内容协商。"),
        ],
      },
    ],
  },
  {
    slug: "json-body",
    title: "JSON 请求体",
    summary: "序列化、字段约定与常见坑。",
    level: "入门",
    track: "HTTP 基础",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "body 的纪律",
        body: "REST 里 JSON 最常见：UTF-8、对象/数组、字段命名风格团队统一（snake_case 或 camelCase）。注意：数字精度（大整数用 string）、日期用 ISO-8601、null 与缺省字段语义不同、别在 GET 里塞 body。",
      },
      {
        type: "code",
        title: "fetch 示例",
        lang: "ts",
        code: `const res = await fetch("/api/notes", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    Authorization: \`Bearer \${token}\`,
  },
  body: JSON.stringify({ title: "hi", body: "world" }),
});
if (!res.ok) throw new Error(await res.text());
const note = await res.json();`,
      },
      { type: "demo", kind: "json-body", title: "动手：编辑 JSON 并校验" },
      {
        type: "quiz",
        questions: [
          q("j1", "JSON body 常配？", ["Content-Type: text/plain", "Content-Type: application/json", "仅 Accept-Encoding", "Transfer-Encoding: chunked 必须"], 1, "声明 JSON。"),
          q("j2", "GET 带 body？", ["规范推荐、到处可用", "多数中间件/缓存不期待，应避免", "比 POST 更快", "强制缓存"], 1, "语义与缓存工具均不友好。"),
        ],
      },
    ],
  },
  {
    slug: "query-path",
    title: "路径与查询参数",
    summary: "资源定位 vs 过滤排序分页。",
    level: "入门",
    track: "HTTP 基础",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "path 定资源，query 定视图",
        body: "路径标识资源层次：/users/42/orders/7。查询参数做过滤、排序、分页：?status=paid&sort=-created_at&page=2&page_size=20。\n\n敏感信息不要放 query（会进日志/Referer）。",
      },
      {
        type: "code",
        title: "示例",
        lang: "http",
        code: `GET /v1/orders?status=paid&sort=-created_at&page=1&page_size=20
GET /v1/users/u_42
POST /v1/users/u_42/orders`,
      },
      { type: "demo", kind: "query-path", title: "动手：拼 URL" },
      {
        type: "quiz",
        questions: [
          q("qp1", "资源 ID 更适合？", ["全部放 query", "路径片段", "仅自定义头", "TLS 扩展"], 1, "/users/42 比 ?id=42 更 REST。"),
          q("qp2", "分页参数通常？", ["必须 POST body", "query 参数", "只能 cookie", "只能 gRPC metadata"], 1, "page / cursor 常见于 query。"),
        ],
      },
    ],
  },
  {
    slug: "content-type",
    title: "内容协商",
    summary: "Accept / Content-Type 与多格式 API。",
    level: "进阶",
    track: "HTTP 基础",
    minutes: 8,
    blocks: [
      {
        type: "text",
        title: "同一资源多种表示",
        body: "客户端 Accept: application/json 或 application/xml；服务器 Content-Type 声明实际返回。406 表示无法满足 Accept。文件上传用 multipart/form-data；gRPC 则是 application/grpc。",
      },
      {
        type: "code",
        title: "协商失败",
        lang: "http",
        code: `GET /report HTTP/1.1
Accept: application/pdf

HTTP/1.1 406 Not Acceptable
Content-Type: application/json
{"message":"only application/json supported"}`,
      },
      { type: "demo", kind: "content-type", title: "动手：切换 Accept" },
      {
        type: "quiz",
        questions: [
          q("ct1", "客户端期望类型用？", ["Content-Type", "Accept", "Host", "Server"], 1, "Accept 是请求端期望。"),
        ],
      },
    ],
  },

  // ───────── REST 设计 ─────────
  {
    slug: "rest-resource",
    title: "资源建模",
    summary: "名词化 URI、集合与成员。",
    level: "入门",
    track: "REST 设计",
    minutes: 11,
    official: "https://restfulapi.net/resource-naming/",
    blocks: [
      {
        type: "text",
        title: "面向资源，而非动作",
        body: "好：/orders、/orders/{id}、/orders/{id}/items。\n差：/getOrder、/createOrder、/doSomething。\n\n动作可用子资源或谨慎使用 POST /orders/{id}:cancel（Google AIP 风格）/ 或 /orders/{id}/cancellation。",
      },
      {
        type: "code",
        title: "资源树",
        lang: "text",
        code: `/users
/users/{userId}
/users/{userId}/projects
/users/{userId}/projects/{projectId}
/users/{userId}/projects/{projectId}:archive`,
      },
      { type: "demo", kind: "rest-resource", title: "动手：给动作选资源路径" },
      {
        type: "quiz",
        questions: [
          q("rr1", "更 REST 的路径？", ["/getUsers", "/users", "/fetch_all_user", "/api.do?act=list"], 1, "名词集合。"),
          q("rr2", "成员资源？", ["/users", "/users/42", "/userList", "/POST_user"], 1, "集合/id。"),
        ],
      },
    ],
  },
  {
    slug: "crud",
    title: "CRUD 与 REST 映射",
    summary: "创建读改删的标准动词搭配。",
    level: "入门",
    track: "REST 设计",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "经典四件套",
        body: "Create→POST 集合；Read→GET；Update→PUT/PATCH；Delete→DELETE。列表与详情分开。创建成功常 201 + Location；删除成功 204 或 200。",
      },
      {
        type: "code",
        title: "笔记 CRUD",
        lang: "http",
        code: `POST   /api/notes
GET    /api/notes
GET    /api/notes/{id}
PUT    /api/notes/{id}
DELETE /api/notes/{id}`,
      },
      { type: "demo", kind: "crud", title: "动手：模拟 CRUD 状态机" },
      {
        type: "quiz",
        questions: [
          q("c1", "创建资源首选？", ["GET 集合", "POST 集合", "DELETE", "HEAD"], 1, "POST /resources。"),
          q("c2", "删除成功常见？", ["201", "204 或 200", "101", "302 必须"], 1, "204 No Content 很常见。"),
        ],
      },
    ],
  },
  {
    slug: "idempotent",
    title: "幂等与重试",
    summary: "网络抖动下如何安全重试。",
    level: "进阶",
    track: "REST 设计",
    minutes: 12,
    blocks: [
      {
        type: "text",
        title: "超时 ≠ 失败",
        body: "客户端超时后不知道服务端是否已处理。对 POST 支付/下单等，用 Idempotency-Key：服务端对同一 key 返回同一结果，避免双扣。\n\nGET/PUT/DELETE 天然更易重试；POST 需显式幂等设计。",
      },
      {
        type: "code",
        title: "幂等键",
        lang: "http",
        code: `POST /v1/charges HTTP/1.1
Idempotency-Key: order_42_pay_1
Content-Type: application/json

{"amount":1000,"currency":"JPY"}`,
      },
      { type: "demo", kind: "idempotent", title: "动手：连点支付，看是否双扣" },
      {
        type: "quiz",
        questions: [
          q("id1", "POST 支付重试靠？", ["多发几次就行", "Idempotency-Key / 业务幂等键", "改用 GET 支付", "关掉 TLS"], 1, "服务端去重。"),
          q("id2", "天然较幂等？", ["任意 POST", "PUT 同一资源", "随机 PATCH 副作用", "非安全自定义 RPC 无键"], 1, "PUT 全量替换。"),
        ],
      },
    ],
  },
  {
    slug: "pagination",
    title: "分页、过滤、排序",
    summary: "page/size 与 cursor 两种流派。",
    level: "进阶",
    track: "REST 设计",
    minutes: 11,
    blocks: [
      {
        type: "text",
        title: "列表 API 的标配",
        body: "Offset 分页：?page=3&page_size=20，实现简单，深翻页成本高。\nCursor 分页：?cursor=eyJ...&limit=20，适合无限滚动与稳定遍历。\n过滤 status=active；排序 sort=-created_at。返回 total 可选（昂贵时省略）。",
      },
      {
        type: "code",
        title: "cursor 响应",
        lang: "json",
        code: `{
  "data": [{ "id": "n_1" }, { "id": "n_2" }],
  "next_cursor": "eyJpZCI6Im5fMiJ9",
  "has_more": true
}`,
      },
      { type: "demo", kind: "pagination", title: "动手：切换 offset / cursor" },
      {
        type: "quiz",
        questions: [
          q("p1", "无限滚动更推荐？", ["巨大 offset", "cursor/keyset", "只返回全部", "禁用 GET"], 1, "稳定且可扩展。"),
        ],
      },
    ],
  },
  {
    slug: "errors-design",
    title: "错误模型设计",
    summary: "机器可读 code + 人类可读 message。",
    level: "进阶",
    track: "REST 设计",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "统一错误信封",
        body: "状态码表达大类，body 给细节。提供稳定 error.code 供客户端分支；message 可本地化；可选 details / field_errors / request_id。\n\n不要用 200 + {success:false} 掩盖错误（除非遗留兼容）。",
      },
      {
        type: "code",
        title: "错误 JSON",
        lang: "json",
        code: `{
  "error": {
    "code": "NOTE_NOT_FOUND",
    "message": "笔记不存在",
    "request_id": "req_01HXYZ"
  }
}`,
      },
      { type: "demo", kind: "errors", title: "动手：触发不同错误" },
      {
        type: "quiz",
        questions: [
          q("e1", "资源不存在？", ["200 + null", "404 + 错误体", "500 一律", "301"], 1, "404。"),
        ],
      },
    ],
  },
  {
    slug: "versioning",
    title: "API 版本策略",
    summary: "URL / Header / 无版本 + 兼容演进。",
    level: "进阶",
    track: "REST 设计",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "破坏性变更要可演进",
        body: "常见：/v1/users（直观）、Accept: application/vnd.api+json; version=2、或仅向后兼容扩展字段。\n\n优先：加字段不删字段；弃用窗口 + 文档；监控旧版本流量。",
      },
      {
        type: "code",
        title: "URL 版本",
        lang: "http",
        code: `GET /v1/users/42
GET /v2/users/42`,
      },
      { type: "demo", kind: "versioning", title: "动手：v1 / v2 响应差异" },
      {
        type: "quiz",
        questions: [
          q("v1", "破坏性删字段应？", ["静默删、不告知", "版本升级或长弃用期", "只改文档标题", "改 HTTPS 端口"], 1, "兼容策略。"),
        ],
      },
    ],
  },
  {
    slug: "cors",
    title: "CORS 与浏览器",
    summary: "预检、凭证与 API 网关配置要点。",
    level: "进阶",
    track: "REST 设计",
    minutes: 10,
    official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
    blocks: [
      {
        type: "text",
        title: "跨域不是服务器拒绝，是浏览器拦截",
        body: "同源策略下，前端域名与 API 域名不同时需 CORS 响应头。复杂请求先 OPTIONS 预检。Access-Control-Allow-Origin / Methods / Headers / Credentials 需正确配置。\n\n移动 App、服务端之间调用通常无 CORS 限制。",
      },
      {
        type: "code",
        title: "响应头示例",
        lang: "http",
        code: `Access-Control-Allow-Origin: https://app.example.com
Access-Control-Allow-Methods: GET,POST,PUT,DELETE
Access-Control-Allow-Headers: Authorization,Content-Type
Access-Control-Allow-Credentials: true`,
      },
      { type: "demo", kind: "cors", title: "动手：预检是否通过" },
      {
        type: "quiz",
        questions: [
          q("co1", "CORS 主要保护？", ["数据库磁盘", "浏览器中的用户", "DNS 根", "仅 gRPC 流"], 1, "浏览器同源策略。"),
        ],
      },
    ],
  },

  // ───────── REST 实战 ─────────
  {
    slug: "auth-bearer",
    title: "Bearer 鉴权",
    summary: "登录拿 token，请求带 Authorization。",
    level: "入门",
    track: "REST 实战",
    minutes: 12,
    blocks: [
      {
        type: "text",
        title: "会话的两种常见形态",
        body: "Bearer Token（JWT 或不透明 token）：前端存 memory/httpOnly cookie，请求头携带。401 表示未认证或过期；403 表示身份有效但无权限。\n\n工坊会让你真实体验 login → 带 token CRUD → 401。",
      },
      {
        type: "code",
        title: "登录与带鉴权请求",
        lang: "ts",
        code: `const { token } = await apiLogin(email, password);
const me = await fetch("/api/me", {
  headers: { Authorization: \`Bearer \${token}\` },
}).then((r) => r.json());`,
      },
      { type: "demo", kind: "auth-bearer", title: "动手：有无 token 的差异" },
      {
        type: "quiz",
        questions: [
          q("a1", "token 过期常见状态？", ["204", "401", "301", "100"], 1, "重新登录/刷新。"),
          q("a2", "有身份无权限？", ["401", "403", "404 必须", "502"], 1, "Forbidden。"),
        ],
      },
    ],
  },
  {
    slug: "rest-client",
    title: "客户端封装",
    summary: "统一 baseURL、错误、拦截器。",
    level: "进阶",
    track: "REST 实战",
    minutes: 11,
    blocks: [
      {
        type: "text",
        title: "不要满天飞 fetch",
        body: "封装：baseURL、默认头、token 注入、超时、错误归一、重试策略。TypeScript 用 zod 校验响应。React Query / SWR 管缓存与并发。",
      },
      {
        type: "code",
        title: "迷你客户端",
        lang: "ts",
        code: `async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(\`/api\${path}\`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: token ? \`Bearer \${token}\` : "",
      ...(init.headers || {}),
    },
  });
  if (!res.ok) throw new ApiError(res.status, await res.text());
  if (res.status === 204) return undefined as T;
  return res.json() as Promise<T>;
}`,
      },
      { type: "demo", kind: "crud", title: "动手：走统一客户端心智" },
      {
        type: "quiz",
        questions: [
          q("rc1", "客户端封装应处理？", ["仅 UI 颜色", "鉴权头与错误归一", "仅 DNS", "仅 TCP 窗口"], 1, "横切关注点。"),
        ],
      },
    ],
  },
  {
    slug: "rest-lab-notes",
    title: "笔记 API 实战导读",
    summary: "为工坊闯关做准备。",
    level: "实战",
    track: "REST 实战",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "工坊任务预告",
        body: "打开「工坊」：使用 demo@api.dev / password123 登录，观察 Network 中的真实 HTTP；故意输错密码触发 401；完成笔记的创建/编辑/删除；退出登录。\n\n所有 /api/* 由浏览器内 MSW 拦截，无需真实后端。",
      },
      {
        type: "code",
        title: "工坊端点",
        lang: "http",
        code: `POST /api/auth/login
POST /api/auth/logout
GET  /api/me
GET|POST /api/notes
PUT|DELETE /api/notes/:id`,
      },
      { type: "demo", kind: "auth-bearer", title: "预热：鉴权开关" },
      {
        type: "tip",
        body: "学完本节去顶部「工坊」完成闯关，进度会记在本机。",
      },
      {
        type: "quiz",
        questions: [
          q("rl1", "工坊 API 由谁拦截？", ["必须公网服务器", "浏览器 MSW Service Worker", "仅 curl", "仅 DNS"], 1, "本地模拟。"),
        ],
      },
    ],
  },
  {
    slug: "rest-security",
    title: "REST 安全要点",
    summary: "TLS、输入校验、最小权限、防注入。",
    level: "实战",
    track: "REST 实战",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "清单",
        body: "全站 HTTPS；校验所有输入；鉴权 + 鉴权对象级授权（不能只信客户端传的 userId）；速率限制；不把密钥放前端；日志脱敏；CORS 白名单；文件上传类型与大小限制。",
      },
      {
        type: "code",
        title: "对象级授权反例",
        lang: "ts",
        code: `// 危险：只验证登录，未验证归属
app.delete("/notes/:id", auth, async (req, res) => {
  await db.notes.delete(req.params.id); // 可能删到别人的
});
// 正确：where id AND owner_id = req.user.id`,
      },
      { type: "demo", kind: "errors", title: "动手：403 vs 404 选择" },
      {
        type: "quiz",
        questions: [
          q("rs1", "登录后删别人资源应？", ["200 静默", "403 或 404（策略一致）", "一律 500", "302 到首页即可"], 1, "授权检查。"),
        ],
      },
    ],
  },
  {
    slug: "rest-performance",
    title: "REST 性能与缓存",
    summary: "ETag、条件请求、压缩、字段裁剪。",
    level: "进阶",
    track: "REST 实战",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "少传、少算、可缓存",
        body: "ETag + If-None-Match → 304；Cache-Control 区分公开/私有；gzip/br；?fields= 或 GraphQL 风格稀疏字段；避免 N+1；列表用游标；CDN 缓存公开 GET。",
      },
      {
        type: "code",
        title: "条件 GET",
        lang: "http",
        code: `GET /v1/users/42
If-None-Match: "abc123"

HTTP/1.1 304 Not Modified`,
      },
      { type: "demo", kind: "latency", title: "动手：缓存命中 vs 未命中" },
      {
        type: "quiz",
        questions: [
          q("rp1", "ETag 匹配可返回？", ["201", "304", "101", "418"], 1, "Not Modified。"),
        ],
      },
    ],
  },

  // ───────── gRPC 入门 ─────────
  {
    slug: "grpc-intro",
    title: "gRPC 全景",
    summary: "HTTP/2、Protobuf、四种 RPC 类型。",
    level: "入门",
    track: "gRPC 入门",
    minutes: 12,
    official: "https://grpc.io/docs/what-is-grpc/introduction/",
    blocks: [
      {
        type: "text",
        title: "为什么服务间爱用 gRPC",
        body: "契约优先（.proto）、多语言代码生成、二进制高效、原生流式、截止时间与取消、丰富的状态码与 metadata。浏览器需 gRPC-Web 或 Connect 协议才能直连。",
      },
      {
        type: "code",
        title: "service 定义",
        lang: "protobuf",
        code: `syntax = "proto3";
package notes.v1;

service NoteService {
  rpc GetNote(GetNoteRequest) returns (Note);
  rpc ListNotes(ListNotesRequest) returns (ListNotesResponse);
  rpc CreateNote(CreateNoteRequest) returns (Note);
}`,
      },
      { type: "demo", kind: "grpc-unary", title: "动手：一元 RPC 调用模拟" },
      {
        type: "quiz",
        questions: [
          q("g1", "gRPC 默认传输？", ["SMTP", "HTTP/2", "FTP", "ICMP"], 1, "多路复用与流。"),
          q("g2", "接口定义文件？", [".vue", ".proto", ".csv", ".ini"], 1, "Protocol Buffers。"),
        ],
      },
    ],
  },
  {
    slug: "protobuf",
    title: "Protobuf 消息",
    summary: "字段编号、类型、兼容演进。",
    level: "入门",
    track: "gRPC 入门",
    minutes: 14,
    official: "https://protobuf.dev/programming-guides/proto3/",
    blocks: [
      {
        type: "text",
        title: "编号是契约的一部分",
        body: "字段号一旦发布尽量不改；删除用 reserved；新字段用新号且对旧客户端表现为默认值。类型：string、int32/64、bool、bytes、enum、message、repeated、map。\n\njson_name / 可选字段在 proto3 有明确语义。",
      },
      {
        type: "code",
        title: "消息定义",
        lang: "protobuf",
        code: `message Note {
  string id = 1;
  string title = 2;
  string body = 3;
  int64 updated_at_unix = 4;
  reserved 5; // 曾用字段，禁止复用
}`,
      },
      { type: "demo", kind: "protobuf", title: "动手：改字段看兼容" },
      {
        type: "quiz",
        questions: [
          q("pb1", "字段号能否随意重排？", ["可以，名字相同就行", "不可以，编号是线上契约", "仅本地可以线上随意", "必须从 100 起"], 1, "wire 用编号。"),
          q("pb2", "删除字段应？", ["立刻复用编号", "reserved 占用", "改名即可", "改 package 即可"], 1, "防止脏数据解码错乱。"),
        ],
      },
    ],
  },
  {
    slug: "grpc-unary",
    title: "一元 RPC",
    summary: "请求-响应，最接近 REST 单次调用。",
    level: "入门",
    track: "gRPC 入门",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "Unary",
        body: "客户端发一条请求消息，服务器回一条响应消息。最常见。配合 deadline：超时自动取消。错误用 gRPC status（如 NOT_FOUND）而非 HTTP 404（对浏览器/代理另有映射）。",
      },
      {
        type: "code",
        title: "Go 客户端伪码",
        lang: "go",
        code: `ctx, cancel := context.WithTimeout(ctx, 2*time.Second)
defer cancel()
note, err := client.GetNote(ctx, &pb.GetNoteRequest{Id: "n1"})
if status.Code(err) == codes.NotFound { /* ... */ }`,
      },
      { type: "demo", kind: "grpc-unary", title: "动手：设置 deadline 观察超时" },
      {
        type: "quiz",
        questions: [
          q("u1", "一元 RPC 消息数？", ["双向无限", "1 请求 + 1 响应", "仅服务端流", "仅客户端流"], 1, "request/response。"),
        ],
      },
    ],
  },
  {
    slug: "rest-vs-grpc",
    title: "REST 与 gRPC 选型",
    summary: "公开 API、浏览器、微服务内部。",
    level: "进阶",
    track: "gRPC 入门",
    minutes: 11,
    blocks: [
      {
        type: "text",
        title: "决策启发式",
        body: "公开 Web/移动端、缓存、CDN、人类可读调试 → REST/JSON（或 Connect/JSON）。\n内部服务网格、强契约、流式、多语言、低延迟 → gRPC。\n\n也可同时提供：gRPC 主服务 + gRPC-Gateway/Connect 生成 HTTP。",
      },
      {
        type: "code",
        title: "对照表（摘要）",
        lang: "text",
        code: `契约   REST: OpenAPI    gRPC: .proto
载荷   JSON 文本        Protobuf 二进制
流式   SSE/WS 另接      原生 4 种 RPC
浏览器 原生友好         需 grpc-web/Connect
缓存   HTTP 缓存成熟    通常不走 CDN 语义`,
      },
      { type: "demo", kind: "rest-vs-rpc", title: "动手：场景选型" },
      {
        type: "quiz",
        questions: [
          q("rvg1", "内部高频服务间？", ["只上 SOAP", "gRPC 很合适", "必须纯 HTML", "仅 FTP"], 1, "契约与性能。"),
        ],
      },
    ],
  },
  {
    slug: "grpc-status",
    title: "gRPC 状态码",
    summary: "OK、NOT_FOUND、INVALID_ARGUMENT…",
    level: "入门",
    track: "gRPC 入门",
    minutes: 10,
    official: "https://grpc.io/docs/guides/status-codes/",
    blocks: [
      {
        type: "text",
        title: "与 HTTP 状态映射",
        body: "OK、CANCELLED、INVALID_ARGUMENT、DEADLINE_EXCEEDED、NOT_FOUND、ALREADY_EXISTS、PERMISSION_DENIED、UNAUTHENTICATED、RESOURCE_EXHAUSTED、UNAVAILABLE、INTERNAL…\n\n客户端用 status.Code(err) 分支；可附带 rich error details。",
      },
      {
        type: "code",
        title: "返回错误",
        lang: "go",
        code: `return nil, status.Errorf(codes.NotFound, "note %s not found", id)`,
      },
      { type: "demo", kind: "grpc-status", title: "动手：状态码对照 HTTP" },
      {
        type: "quiz",
        questions: [
          q("gs1", "参数非法常用？", ["OK", "INVALID_ARGUMENT", "UNAVAILABLE 一律", "仅 HTTP 418"], 1, "客户端参数问题。"),
          q("gs2", "未登录？", ["UNAUTHENTICATED", "OK", "NOT_FOUND 必须", "DATA_LOSS"], 0, "对应 401 语义。"),
        ],
      },
    ],
  },
  {
    slug: "grpc-metadata",
    title: "Metadata 与拦截器",
    summary: "传 token、trace id；AOP 鉴权。",
    level: "进阶",
    track: "gRPC 入门",
    minutes: 11,
    blocks: [
      {
        type: "text",
        title: "像 HTTP 头一样的键值对",
        body: "metadata 可在客户端出站附加 authorization、x-request-id；服务端入站读取。Unary/Stream interceptor 统一做鉴权、日志、度量。注意：metadata 键小写；二进制值有 -bin 后缀约定。",
      },
      {
        type: "code",
        title: "附加 metadata",
        lang: "go",
        code: `md := metadata.Pairs("authorization", "Bearer "+token, "x-request-id", reqID)
ctx = metadata.NewOutgoingContext(ctx, md)
resp, err := client.GetNote(ctx, req)`,
      },
      { type: "demo", kind: "grpc-metadata", title: "动手：metadata 键值" },
      {
        type: "quiz",
        questions: [
          q("gm1", "gRPC 传 token 常见位置？", ["仅 URL", "metadata", "TLS SNI 密码", "DNS TXT"], 1, "类似 Authorization 头。"),
        ],
      },
    ],
  },

  // ───────── gRPC 进阶 ─────────
  {
    slug: "grpc-streaming",
    title: "流式 RPC",
    summary: "服务端流、客户端流、双向流。",
    level: "进阶",
    track: "gRPC 进阶",
    minutes: 14,
    official: "https://grpc.io/docs/what-is-grpc/core-concepts/#server-streaming-rpc",
    blocks: [
      {
        type: "text",
        title: "四种 RPC",
        body: "Unary；Server streaming（订阅行情、日志尾巴）；Client streaming（上传分块）；Bidirectional（聊天、协同）。流在同一 HTTP/2 stream 上多消息。注意背压与取消。",
      },
      {
        type: "code",
        title: "服务端流",
        lang: "protobuf",
        code: `rpc FollowNotes(FollowRequest) returns (stream NoteEvent);
rpc UploadChunks(stream Chunk) returns (UploadSummary);
rpc Chat(stream ChatMsg) returns (stream ChatMsg);`,
      },
      { type: "demo", kind: "grpc-stream", title: "动手：服务端流事件泵" },
      {
        type: "quiz",
        questions: [
          q("st1", "服务端持续推送？", ["仅 unary", "server streaming", "只能轮询 REST", "SMTP"], 1, "stream 响应。"),
          q("st2", "双向聊天适合？", ["bidi streaming", "仅 GET", "仅 HEAD", "DNS"], 0, "双 stream。"),
        ],
      },
    ],
  },
  {
    slug: "grpc-loadbalance",
    title: "负载均衡与超时",
    summary: "客户端 LB、重试、hedging 概念。",
    level: "进阶",
    track: "gRPC 进阶",
    minutes: 11,
    blocks: [
      {
        type: "text",
        title: "长连接改变 LB 思路",
        body: "gRPC 多路复用长连接，传统 L4 轮询可能粘在一台。常用客户端负载均衡（lookaside / xDS）在连接上选子通道。配置 deadline、重试策略（可重试状态码）、对幂等 RPC 谨慎重试。",
      },
      {
        type: "code",
        title: "service config 片段",
        lang: "json",
        code: `{
  "methodConfig": [{
    "name": [{"service": "notes.v1.NoteService"}],
    "timeout": "2s",
    "retryPolicy": {
      "maxAttempts": 3,
      "initialBackoff": "0.1s",
      "retryableStatusCodes": ["UNAVAILABLE"]
    }
  }]
}`,
      },
      { type: "demo", kind: "latency", title: "动手：超时与重试可视化" },
      {
        type: "quiz",
        questions: [
          q("lb1", "gRPC 超时靠？", ["仅睡 1 小时", "deadline/context 取消", "改 HTTP 方法", "关 HTTP/2"], 1, "context deadline。"),
        ],
      },
    ],
  },
  {
    slug: "grpc-web",
    title: "浏览器中的 gRPC",
    summary: "gRPC-Web 与 Connect。",
    level: "进阶",
    track: "gRPC 进阶",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "浏览器限制",
        body: "浏览器不能完整说原生 gRPC（HTTP/2 帧与 trailer 限制）。方案：Envoy 转 gRPC-Web；或使用 Connect 协议（HTTP/1.1 友好，JSON/Protobuf 可选）。本站用模拟层帮助理解消息流，不绑定具体 SDK。",
      },
      {
        type: "code",
        title: "Connect 风格 HTTP",
        lang: "http",
        code: `POST /notes.v1.NoteService/GetNote HTTP/1.1
Content-Type: application/json

{"id":"n1"}`,
      },
      { type: "demo", kind: "grpc-unary", title: "动手：类 Connect 调用" },
      {
        type: "quiz",
        questions: [
          q("gw1", "浏览器直连原生 gRPC？", ["完全无障碍", "通常需要 grpc-web/Connect 等", "只能 FTP", "必须 SMTP"], 1, "有兼容层。"),
        ],
      },
    ],
  },
  {
    slug: "grpc-security",
    title: "gRPC 安全",
    summary: "TLS、mTLS、鉴权插件。",
    level: "实战",
    track: "gRPC 进阶",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "传输与应用层",
        body: "生产启用 TLS；服务网格里常见 mTLS。应用层：JWT 校验 interceptor、SPIFFE 身份。反射服务勿对公网暴露。proto 不替代授权模型。",
      },
      {
        type: "code",
        title: "凭证",
        lang: "go",
        code: `creds, _ := credentials.NewClientTLSFromFile("ca.pem", "api.example.com")
conn, _ := grpc.Dial(addr, grpc.WithTransportCredentials(creds))`,
      },
      { type: "demo", kind: "grpc-metadata", title: "动手：鉴权 metadata" },
      {
        type: "quiz",
        questions: [
          q("gsec1", "生产 gRPC 应？", ["明文跑公网", "TLS/mTLS", "关闭所有认证", "只用 ping"], 1, "加密传输。"),
        ],
      },
    ],
  },
  {
    slug: "grpc-testing",
    title: "gRPC 测试",
    summary: "bufconn、契约测试、反射。",
    level: "实战",
    track: "gRPC 进阶",
    minutes: 9,
    blocks: [
      {
        type: "text",
        title: "测什么",
        body: "单测：内存 bufconn 起 server；契约：buf breaking 防破坏性变更；集成：testcontainers；前端：mock unary/stream。保持 .proto 为单一事实来源。",
      },
      {
        type: "code",
        title: "buf breaking 概念",
        lang: "bash",
        code: `buf breaking --against '.git#branch=main'`,
      },
      { type: "demo", kind: "protobuf", title: "动手：破坏性变更警示" },
      {
        type: "quiz",
        questions: [
          q("gt1", "防 .proto 破坏？", ["忽略编号", "breaking 检查 / reserved", "随意删字段", "只改 README"], 1, "契约测试。"),
        ],
      },
    ],
  },

  // ───────── 工程化 ─────────
  {
    slug: "openapi",
    title: "OpenAPI 与契约",
    summary: "REST 的 schema 与代码生成。",
    level: "进阶",
    track: "工程化",
    minutes: 12,
    official: "https://spec.openapis.org/oas/latest.html",
    blocks: [
      {
        type: "text",
        title: "契约优先 vs 代码优先",
        body: "OpenAPI 描述路径、参数、响应与安全方案。可生成客户端/Mock/文档。与 gRPC 的 .proto 对等。保持 CI 校验示例与 breaking。",
      },
      {
        type: "code",
        title: "OpenAPI 片段",
        lang: "yaml",
        code: `paths:
  /notes/{id}:
    get:
      parameters:
        - name: id
          in: path
          required: true
          schema: { type: string }
      responses:
        "200":
          description: OK
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Note"`,
      },
      { type: "demo", kind: "openapi", title: "动手：读懂 OpenAPI 路径" },
      {
        type: "quiz",
        questions: [
          q("oa1", "REST 契约常用？", ["仅 .proto", "OpenAPI", "仅 Makefile", "hosts 文件"], 1, "Swagger/OAS。"),
        ],
      },
    ],
  },
  {
    slug: "contract-first",
    title: "契约优先工作流",
    summary: "设计 → 评审 → 生成 → 实现 → 兼容。",
    level: "实战",
    track: "工程化",
    minutes: 11,
    blocks: [
      {
        type: "text",
        title: "一条流水线",
        body: "1) 写 OpenAPI 或 proto 2) PR 评审 3) 生成 stub 4) 实现业务 5) 兼容检查 6) 发布版本。Mock Server 让前后端并行。",
      },
      {
        type: "code",
        title: "并行开发",
        lang: "text",
        code: `设计契约
  ├─ 前端：Mock / 生成 client
  └─ 后端：生成 server interface → 实现`,
      },
      { type: "demo", kind: "contract", title: "动手：契约变更影响面" },
      {
        type: "quiz",
        questions: [
          q("cf1", "契约优先好处？", ["无法并行", "前后端可并行 + 类型安全", "消灭测试", "不用版本"], 1, "单一事实来源。"),
        ],
      },
    ],
  },
  {
    slug: "observability",
    title: "可观测性",
    summary: "日志、指标、追踪贯穿 REST/gRPC。",
    level: "实战",
    track: "工程化",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "三大支柱",
        body: "Logs：结构化 + request_id；Metrics：QPS、延迟直方图、错误率；Traces：OpenTelemetry 贯穿 HTTP 与 gRPC interceptor。\n\n统一：traceparent / x-request-id。",
      },
      {
        type: "code",
        title: "日志字段",
        lang: "json",
        code: `{
  "level": "info",
  "msg": "request",
  "method": "GET",
  "path": "/v1/notes/1",
  "status": 200,
  "latency_ms": 12,
  "request_id": "req_01H",
  "trace_id": "4bf92f..."
}`,
      },
      { type: "demo", kind: "latency", title: "动手：看延迟分布直觉" },
      {
        type: "quiz",
        questions: [
          q("ob1", "跨服务串联靠？", ["仅美化 CSS", "trace id / context 传播", "随机端口", "关闭日志"], 1, "分布式追踪。"),
        ],
      },
    ],
  },
  {
    slug: "gateway",
    title: "API 网关",
    summary: "鉴权、限流、路由、协议转换。",
    level: "实战",
    track: "工程化",
    minutes: 10,
    blocks: [
      {
        type: "text",
        title: "边缘统一治理",
        body: "网关做 TLS 终结、鉴权、限流、WAF、路由、金丝雀、gRPC-JSON 转码。业务服务保持干净。注意网关超时 < 上游超时链。",
      },
      {
        type: "code",
        title: "路由概念",
        lang: "yaml",
        code: `- id: notes
  uri: http://notes-svc:8080
  predicates: [Path=/v1/notes/**]
  filters: [name: RequestRateLimiter]`,
      },
      { type: "demo", kind: "cors", title: "动手：边缘策略直觉" },
      {
        type: "quiz",
        questions: [
          q("gw2", "网关常见职责？", ["写业务 SQL 为主", "鉴权限流路由", "取代数据库", "编译内核"], 1, "横切治理。"),
        ],
      },
    ],
  },
  {
    slug: "capstone",
    title: "毕业设计清单",
    summary: "做一个带 REST + gRPC 的小服务。",
    level: "实战",
    track: "工程化",
    minutes: 12,
    blocks: [
      {
        type: "text",
        title: "建议作品",
        body: "笔记服务：gRPC 内部 API + REST/Connect 对外；OpenAPI 或 proto 仓库；登录 + CRUD；统一错误；追踪头；README 架构图；压测报告各一页。\n\n完成本站主修课测验后可领结业证明。",
      },
      {
        type: "code",
        title: "验收清单",
        lang: "text",
        code: `[ ] 契约文件（OpenAPI 或 proto）
[ ] REST CRUD + 鉴权
[ ] 至少一个 gRPC unary
[ ] 错误模型与状态码正确
[ ] 基础测试 + 说明文档
[ ] 本地一键启动`,
      },
      { type: "demo", kind: "contract", title: "动手：对照验收项" },
      {
        type: "quiz",
        questions: [
          q("cap1", "毕业作品最少应有？", ["仅 PPT", "可运行 API + 契约 + 鉴权 CRUD", "仅颜色主题", "仅域名"], 1, "可演示。"),
        ],
      },
    ],
  },

  // ───────── 对照补全（reference） ─────────
  {
    slug: "ref-http-methods",
    title: "RFC：方法速查卡",
    summary: "HEAD、OPTIONS、TRACE 等补充。",
    level: "进阶",
    track: "对照补全",
    format: "reference",
    minutes: 6,
    official: "https://www.rfc-editor.org/rfc/rfc9110.html",
    blocks: [
      {
        type: "text",
        title: "补充方法",
        body: "HEAD：同 GET 无 body，探活/缓存校验。OPTIONS：CORS 预检与能力发现。TRACE：调试用，生产常禁用。CONNECT：隧道。",
      },
      {
        type: "code",
        title: "OPTIONS",
        lang: "http",
        code: `OPTIONS /api/notes HTTP/1.1
Origin: https://app.example.com
Access-Control-Request-Method: POST`,
      },
      { type: "demo", kind: "methods", title: "对照：方法属性" },
      {
        type: "quiz",
        questions: [
          q("rfm1", "CORS 预检方法？", ["TRACE", "OPTIONS", "CONNECT 支付", "PATCH 必须"], 1, "预检。"),
        ],
      },
    ],
  },
  {
    slug: "ref-status-extra",
    title: "更多状态码卡片",
    summary: "207、226、418、451 等趣味与实用。",
    level: "进阶",
    track: "对照补全",
    format: "reference",
    minutes: 5,
    blocks: [
      {
        type: "text",
        title: "选读",
        body: "207 Multi-Status（WebDAV）；226 IM Used；418 I'm a teapot（愚人节）；451 法律原因不可用；499 客户端关闭（nginx）。API 设计优先用主流码。",
      },
      { type: "demo", kind: "status", title: "对照：状态码板" },
      {
        type: "quiz",
        questions: [
          q("rfs1", "API 优先选用？", ["越冷门越好", "语义清晰的主流状态码", "全 200", "全 500"], 1, "可维护性。"),
        ],
      },
    ],
  },
  {
    slug: "ref-proto-types",
    title: "Protobuf 类型卡片",
    summary: "标量、枚举、oneof、map。",
    level: "进阶",
    track: "对照补全",
    format: "reference",
    minutes: 7,
    official: "https://protobuf.dev/programming-guides/proto3/#scalar",
    blocks: [
      {
        type: "text",
        title: "类型笔记",
        body: "int32/int64、uint*、sint*（zigzag）、fixed*、float/double、bool、string（UTF-8）、bytes。enum 从 0 起。oneof 互斥。map<key,value>。well-known types：Timestamp、Duration、Any、Struct。",
      },
      {
        type: "code",
        title: "oneof 示例",
        lang: "protobuf",
        code: `message Auth {
  oneof factor {
    string password = 1;
    string otp = 2;
  }
}`,
      },
      { type: "demo", kind: "protobuf", title: "对照：消息字段" },
      {
        type: "quiz",
        questions: [
          q("rpt1", "oneof 含义？", ["必须全有", "一组互斥字段", "仅 map", "仅 stream"], 1, "互斥。"),
        ],
      },
    ],
  },
  {
    slug: "ref-grpc-codes",
    title: "gRPC ↔ HTTP 映射卡",
    summary: "网关转码时的状态对应。",
    level: "进阶",
    track: "对照补全",
    format: "reference",
    minutes: 6,
    official: "https://grpc.io/docs/guides/status-codes/",
    blocks: [
      {
        type: "text",
        title: "常用映射",
        body: "OK→200；INVALID_ARGUMENT→400；UNAUTHENTICATED→401；PERMISSION_DENIED→403；NOT_FOUND→404；ALREADY_EXISTS→409；RESOURCE_EXHAUSTED→429；UNAVAILABLE→503；DEADLINE_EXCEEDED→504；INTERNAL→500。",
      },
      { type: "demo", kind: "grpc-status", title: "对照：点选映射" },
      {
        type: "quiz",
        questions: [
          q("rgc1", "NOT_FOUND 常映射？", ["200", "404", "101", "206"], 1, "HTTP 404。"),
        ],
      },
    ],
  },
  {
    slug: "ref-idempotency-http",
    title: "幂等性深度卡",
    summary: "RFC 语境下的方法属性。",
    level: "进阶",
    track: "对照补全",
    format: "reference",
    minutes: 5,
    blocks: [
      {
        type: "text",
        title: "安全 vs 幂等",
        body: "安全方法不应有副作用。幂等方法副作用可重复。POST 默认两者皆否。实际系统还需业务层幂等（去重表、唯一约束）。",
      },
      { type: "demo", kind: "idempotent", title: "对照：连点实验" },
      {
        type: "quiz",
        questions: [
          q("rid1", "安全一定幂等？", ["在 RFC 方法属性里安全方法也是幂等的", "安全可以不幂等", "无关", "仅 POST 安全"], 0, "GET 等安全且幂等。"),
        ],
      },
    ],
  },
];

export const TRACKS = [
  "HTTP 基础",
  "REST 设计",
  "REST 实战",
  "gRPC 入门",
  "gRPC 进阶",
  "工程化",
  "对照补全",
] as const;

export function getLesson(slug: string): Lesson | undefined {
  return LESSONS.find((l) => l.slug === slug);
}

export function getLessonIndex(slug: string): number {
  return LESSONS.findIndex((l) => l.slug === slug);
}

export function getAdjacent(slug: string): { prev?: Lesson; next?: Lesson } {
  const i = getLessonIndex(slug);
  if (i < 0) return {};
  return {
    prev: i > 0 ? LESSONS[i - 1] : undefined,
    next: i < LESSONS.length - 1 ? LESSONS[i + 1] : undefined,
  };
}

export function getLessonsByTrack(track: Lesson["track"]) {
  return LESSONS.filter((l) => l.track === track);
}

export function getAllQuizQuestions(): Array<
  QuizQuestion & { lessonSlug: string; lessonTitle: string }
> {
  const out: Array<QuizQuestion & { lessonSlug: string; lessonTitle: string }> = [];
  for (const lesson of LESSONS) {
    for (const block of lesson.blocks) {
      if (block.type === "quiz") {
        for (const qq of block.questions) {
          out.push({ ...qq, lessonSlug: lesson.slug, lessonTitle: lesson.title });
        }
      }
    }
  }
  return out;
}

export function isCourseLesson(l: Lesson): boolean {
  if (l.format === "reference") return false;
  if (l.format === "course") return true;
  return l.track !== "对照补全";
}

export function getCourseLessons(): Lesson[] {
  return LESSONS.filter(isCourseLesson);
}

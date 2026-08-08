/** 官方文档对照地图 · REST / HTTP / gRPC / Protobuf */

export type DocLink = {
  title: string;
  official: string;
  lessonSlug?: string;
  note?: string;
};

export type DocSection = {
  title: string;
  items: DocLink[];
};

export const DOC_SECTIONS: DocSection[] = [
  {
    title: "HTTP",
    items: [
      {
        title: "HTTP Messages",
        official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Messages",
        lessonSlug: "http-anatomy",
      },
      {
        title: "HTTP Methods",
        official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods",
        lessonSlug: "methods",
      },
      {
        title: "HTTP Status Codes",
        official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Status",
        lessonSlug: "status-codes",
      },
      {
        title: "HTTP Headers",
        official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers",
        lessonSlug: "headers",
      },
      {
        title: "CORS",
        official: "https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS",
        lessonSlug: "cors",
      },
      {
        title: "RFC 9110 Semantics",
        official: "https://www.rfc-editor.org/rfc/rfc9110.html",
        lessonSlug: "ref-http-methods",
      },
    ],
  },
  {
    title: "REST",
    items: [
      {
        title: "REST 概览",
        official: "https://restfulapi.net/",
        lessonSlug: "intro",
      },
      {
        title: "Resource Naming",
        official: "https://restfulapi.net/resource-naming/",
        lessonSlug: "rest-resource",
      },
      {
        title: "OpenAPI Specification",
        official: "https://spec.openapis.org/oas/latest.html",
        lessonSlug: "openapi",
      },
    ],
  },
  {
    title: "gRPC",
    items: [
      {
        title: "What is gRPC",
        official: "https://grpc.io/docs/what-is-grpc/introduction/",
        lessonSlug: "grpc-intro",
      },
      {
        title: "Core concepts",
        official: "https://grpc.io/docs/what-is-grpc/core-concepts/",
        lessonSlug: "grpc-streaming",
      },
      {
        title: "Status codes",
        official: "https://grpc.io/docs/guides/status-codes/",
        lessonSlug: "grpc-status",
      },
      {
        title: "gRPC-Web",
        official: "https://grpc.io/docs/platforms/web/",
        lessonSlug: "grpc-web",
      },
    ],
  },
  {
    title: "Protocol Buffers",
    items: [
      {
        title: "Proto3 guide",
        official: "https://protobuf.dev/programming-guides/proto3/",
        lessonSlug: "protobuf",
      },
      {
        title: "Scalar types",
        official: "https://protobuf.dev/programming-guides/proto3/#scalar",
        lessonSlug: "ref-proto-types",
      },
    ],
  },
];


export function getDocsCoverage() {
  let total = 0;
  let linked = 0;
  for (const sec of DOC_SECTIONS) {
    for (const it of sec.items) {
      total += 1;
      if (it.lessonSlug) linked += 1;
    }
  }
  return {
    total,
    linked,
    percent: total ? Math.round((linked / total) * 100) : 0,
  };
}

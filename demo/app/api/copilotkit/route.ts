/**
 * CopilotKit-Wrap Demo - API Route
 * 
 * 最小化 CopilotKit Agent 配置
 * 支持多模型、多 Agent 路由、自定义工具
 */

import { CopilotRuntime, copilotRuntimeNextJSAppRouterEndpoint } from "@copilotkit/runtime";
import { BuiltInAgent } from "@copilotkit/runtime/v2";

// ─────────────────────────────────────────────────────────
// 方式1：默认 Agent（GPT-4o）
// ─────────────────────────────────────────────────────────
const defaultAgent = new BuiltInAgent({
  model: "openai:gpt-4o",
});

// ─────────────────────────────────────────────────────────
// 方式2：代码专家 Agent（Claude 3.5 Sonnet）
// ─────────────────────────────────────────────────────────
const coderAgent = new BuiltInAgent({
  model: "anthropic:claude-3-5-sonnet",
  instructions: `你是一个专业的高级软件工程师。
    擅长：
    - 代码审查和重构优化
    - 发现潜在 bug 和安全漏洞
    - 解释复杂代码逻辑
    - 提供最佳实践建议
    
    回复风格：
    - 简洁、专业、有深度
    - 包含具体代码示例
    - 指出性能影响和权衡`,
});

// ─────────────────────────────────────────────────────────
// 方式3：数据分析师 Agent
// ─────────────────────────────────────────────────────────
const analystAgent = new BuiltInAgent({
  model: "openai:gpt-4o",
  instructions: `你是一个专业的数据分析师。
    擅长从数据中发现趋势、异常和洞察。
    可以执行 SQL 查询、生成图表、撰写分析报告。`,
});

// ─────────────────────────────────────────────────────────
// 自定义工具定义
// ─────────────────────────────────────────────────────────
const customTools = [
  {
    name: "getWeather",
    description: "获取指定城市的实时天气",
    parameters: {
      type: "object",
      properties: {
        city: {
          type: "string",
          description: "城市名称（中文或英文）"
        },
        unit: {
          type: "string",
          enum: ["celsius", "fahrenheit"],
          default: "celsius"
        }
      },
      required: ["city"]
    },
    // handler: async ({ city, unit }) => { ... }
  },
  {
    name: "searchDocuments",
    description: "搜索内部文档库",
    parameters: {
      type: "object",
      properties: {
        query: { type: "string" },
        topK: { type: "integer", default: 5 }
      },
      required: ["query"]
    },
    // handler: async ({ query, topK }) => { ... }
  },
  {
    name: "executeQuery",
    description: "执行数据分析 SQL 查询",
    parameters: {
      type: "object",
      properties: {
        sql: { type: "string", description: "SELECT 语句（只读）" }
      },
      required: ["sql"]
    },
    // handler: async ({ sql }) => { ... }
  }
];

// ─────────────────────────────────────────────────────────
// 创建 Runtime
// ─────────────────────────────────────────────────────────
const runtime = new CopilotRuntime({
  agents: {
    default: defaultAgent,
    coder: coderAgent,
    analyst: analystAgent,
  },
  tools: customTools,
});

// ─────────────────────────────────────────────────────────
// 导出 API Route Handler
// ─────────────────────────────────────────────────────────
export const POST = async (req: Request) => {
  const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    endpoint: "/api/copilotkit", // 必须与文件路径一致
  });

  return handleRequest(req);
};
